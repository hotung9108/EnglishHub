import assert from 'node:assert/strict';

import { By, Key } from 'selenium-webdriver';



import { scenario } from "../../../common/ui/ui.js";

import { name, phone, save, fresh, personal, passwordForm, assertPassword } from "../../../common/flows/support/common/profile.js";

const nameBoundaryAction = length => async (ctx, ui, data) => {
  const value = 'A'.repeat(length);
  await ctx.step(`Nhập tên ${length} ký tự bằng bàn phím; quy tắc đã chốt 2–50`, async () => {
    const input = await ui.visible(name);
    await input.sendKeys(Key.chord(Key.CONTROL, 'a'), Key.BACK_SPACE, value);
    const entered = await input.getAttribute('value');
    await (await ui.visible(save)).click();
    const valid = length >= 2 && length <= 50;
    if (valid) {
      assert.equal(entered, value);
      await ui.feedback(/thành công|success/i);
      assert.equal((await ctx.pool.get('profile', '/users/me')).fullName, value);
      await ctx.driver.navigate().refresh();
      await ctx.driver.wait(async () => (await ui.visible(name)).getAttribute('value').then(v => v === value), 10000);
    } else if (entered === value) {
      const native = await ctx.driver.executeScript('return {invalid:!arguments[0].validity.valid,message:arguments[0].validationMessage}', input);
      if (native.invalid) assert.ok(native.message); else await ui.error(/họ.*tên|full name|2|50|ký tự|character|invalid/i);
      assert.equal((await ctx.pool.get('profile', '/users/me')).fullName, data.user.fullName);
    } else {
      // A real maxlength control may truncate; assert the exact accepted prefix,
      // not a failed request that normal keyboard input cannot produce.
      assert.equal(length, 51);
      assert.equal(entered, value.slice(0, 50));
      await ui.feedback(/thành công|success/i);
      assert.equal((await ctx.pool.get('profile', '/users/me')).fullName, entered);
    }
  });
};
const nameBoundary = length => personal(nameBoundaryAction(length));

const invalidNewPassword = value => personal(async (ctx, ui, data) => {
  ctx.secrets.push(value);
  await ctx.step('Mật khẩu mới không đạt chính sách đã chốt; giữ nguyên form và mật khẩu cũ', async () => {
    await passwordForm(ctx, ui, data.user.password, value);
    const fields = await ctx.driver.findElements(By.css('.profile-password-form input'));
    assert.equal(fields.length, 3);
    const native = await ctx.driver.executeScript('return {invalid:!arguments[0].validity.valid,message:arguments[0].validationMessage}', fields[1]);
    if (native.invalid) assert.ok(native.message); else await ui.error(/mật khẩu|password|8|chữ hoa|uppercase|số|number/i);
    await assertPassword(ctx, data, data.user.password);
  });
});

const roleProfile = role => personal(async (ctx, ui, data) => {
  await ctx.step(`Đọc và cập nhật hồ sơ ${role}; đọc lại qua API và F5`, async () => {
    const before = await ctx.pool.get('profile', '/users/me');
    assert.equal(before.id, data.user.id); assert.equal(before.role, role);
    const value = `Selenium ${role} Profile`;
    await ui.fill(name, value); await (await ui.visible(save)).click(); await ui.feedback(/thành công|success/i);
    await ctx.driver.navigate().refresh();
    await ctx.driver.wait(async () => (await ui.visible(name)).getAttribute('value').then(v => v === value), 10000);
    const after = await ctx.pool.get('profile', '/users/me');
    assert.equal(after.fullName, value); assert.equal(after.id, data.user.id); assert.equal(after.role, role);
  });
}, role);

export const cases = {
PROF_013_MIN_BELOW: nameBoundary(1),
PROF_013_MIN_AT: nameBoundary(2),
PROF_013_MIN_ABOVE: nameBoundary(3),
PROF_014_NO_UPPERCASE: invalidNewPassword('abc12345'),
PROF_014_NO_DIGIT: invalidNewPassword('Abcdefgh'),
PROF_015_TEACHER: roleProfile('TEACHER'),
PROF_015_STUDENT: roleProfile('STUDENT'),
PROF_001: personal(async (ctx, ui, data) => {
    await ctx.step(`Đối chiếu trường ${ctx.variant.field} với API`, async () => {
      const expected = await ctx.pool.get('profile', '/users/me');
      await ctx.evidence('profile', expected);
      for (const [field, value] of [[name, expected.fullName], ['.profile-form-card input[type=email]', expected.email], [phone, expected.phone ?? '']].filter((_,i)=>i===['name','email','phone'].indexOf(ctx.variant.field))) {
        await ctx.driver.wait(async () => await (await ui.visible(field)).getAttribute('value') === value, 10000);
      }
      assert.equal(expected.id, data.user.id);
    });
  }),
PROF_002: personal(async (ctx, ui) => {
    const next = 'Selenium Updated Profile';
    await ctx.step('Sửa họ tên và lưu', async () => { await ui.fill(name, next); await (await ui.visible(save)).click(); await ui.feedback(/thành công|success/i); });
    await ctx.step('F5 và đọc lại API; họ tên phải giữ đúng', async () => {
      await ctx.driver.navigate().refresh();
      await ctx.driver.wait(async () => await (await ui.visible(name)).getAttribute('value') === next, 10000);
      const saved = await ctx.pool.get('profile', '/users/me'); await ctx.evidence('saved-profile', saved); assert.equal(saved.fullName, next);
    });
  }),
PROF_003: personal(async (ctx, ui, data) => {
    await ctx.step('Xóa tên rồi lưu; phải báo bắt buộc và giữ dữ liệu cũ', async () => {
      await ui.fill(name, ''); await (await ui.visible(save)).click();
      const input = await ui.visible(name);
      const native = await ctx.driver.executeScript('return {missing:arguments[0].validity.valueMissing,message:arguments[0].validationMessage}', input);
      if (native.missing) assert.ok(native.message); else await ui.error(/họ.*tên|full name|required|bắt buộc/i);
      assert.equal((await ctx.pool.get('profile', '/users/me')).fullName, data.user.fullName);
    });
  }),
PROF_004: personal(async (ctx, ui, data) => nameBoundaryAction(50 + ctx.variant.offset)(ctx, ui, data)),
PROF_005: personal(async (ctx, ui) => {
    const before = await ctx.pool.get('profile', '/users/me');
    await ctx.step('Nhập số điện thoại chứa chữ và lưu', async () => {
      await ui.fill(phone, 'abcxyz'); await (await ui.visible(save)).click(); await ui.error(/điện thoại|phone|định dạng|invalid/i);
      assert.equal((await ctx.pool.get('profile', '/users/me')).phone ?? '', before.phone ?? '');
    });
  }),
PROF_006: personal(async (ctx, ui) => {
    const payload = '<img src=x onerror="window.__srsXss=true">';
    await ctx.step('Nhập XSS vào tên, lưu và reload; script không được chạy', async () => {
      await ui.fill(name, payload); await (await ui.visible(save)).click();
      await ctx.driver.navigate().refresh(); await ui.visible(name);
      assert.equal(await ctx.driver.executeScript('return window.__srsXss === true'), false);
      const saved = await ctx.pool.get('profile', '/users/me'); await ctx.evidence('xss-readback', saved);
      assert.equal(await ctx.driver.executeScript('return !!document.querySelector("main img[onerror],main script")'), false);
    });
  }),
PROF_007: personal(async (ctx, ui, data) => {
    const next = 'SrsNewPassword123!'; ctx.secrets.push(next);
    await ctx.step('Đổi mật khẩu với mật khẩu cũ đúng', async () => { await passwordForm(ctx, ui, data.user.password, next); await ui.feedback(/thành công|success/i); });
    await ctx.step('Đăng nhập API bằng mật khẩu mới; cũ phải bị từ chối', async () => {
      await assertPassword(ctx, data, next);
      const old = await ctx.pool.request(null, 'POST', '/auth/login', { email: data.user.email, password: data.user.password }, { allowError: true }); assert.ok([400, 401, 403].includes(old.status));
      await ctx.pool.request('profile', 'PATCH', '/users/me/password', { currentPassword: next, newPassword: data.user.password });
      await assertPassword(ctx, data, data.user.password);
    });
  }),
PROF_008: personal(async (ctx, ui, data) => {
    await ctx.step('Đổi mật khẩu với mật khẩu cũ sai; không được cập nhật', async () => {
      await passwordForm(ctx, ui, data.user.password + 'x', 'SrsNewPassword123!'); await ui.error(/mật khẩu.*(sai|không)|incorrect|invalid|current password/i);
      assert.equal(await (await ui.visible('.profile-password-form')).isDisplayed(), true); await assertPassword(ctx, data, data.user.password);
    });
  }),
PROF_009: invalidNewPassword('Abc1234'),
PROF_010: personal(async (ctx, ui, data) => {
  const next = 'Abc12345'; ctx.secrets.push(next);
  await ctx.step('Mật khẩu 8 ký tự có chữ hoa và số được chấp nhận theo tài liệu đã chốt', async () => {
    await passwordForm(ctx, ui, data.user.password, next); await ui.feedback(/thành công|success/i);
    await assertPassword(ctx, data, next);
  });
}),
PROF_011: personal(async (ctx, ui, data) => {
    await ctx.step('Mật khẩu mới và xác nhận khác nhau; phải giữ mật khẩu cũ', async () => {
      await passwordForm(ctx, ui, data.user.password, 'SrsNewPassword123!', 'Different123!'); await ui.error(/khớp|match/i); await assertPassword(ctx, data, data.user.password);
    });
  }),
PROF_012: personal(async (ctx, ui, data) => {
  await ctx.step('Mật khẩu mới trùng mật khẩu cũ phải bị từ chối theo quyết định 20/11', async () => {
    await passwordForm(ctx, ui, data.user.password, data.user.password);
    await ui.error(/mật khẩu|password|trùng|different|same|reuse/i);
    assert.equal(await (await ui.visible('.profile-password-form')).isDisplayed(), true);
    await assertPassword(ctx, data, data.user.password);
  });
})
};
