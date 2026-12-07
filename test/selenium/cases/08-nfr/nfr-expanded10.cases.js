import assert from 'node:assert/strict';
import { By } from 'selenium-webdriver';
import { scenario } from '../../common/ui/ui.js';
import { Blocked } from '../../common/runner/core.js';
import { labels } from '../../common/flows/support/common/nfr.js';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';

export const cases = {
  NFR_001_FORGOT_PASSWORD: scenario('admin', async (ctx, ui) => {
    await ctx.step('Nhãn và kiểm tra bắt buộc trên biểu mẫu Quên mật khẩu (/forgot-password)', async () => {
      await ctx.driver.get(new URL('/forgot-password', ctx.baseUrl).href);
      await ctx.driver.executeScript('localStorage.clear();sessionStorage.clear()');
      await ctx.driver.get(new URL('/forgot-password', ctx.baseUrl).href);
      await ui.visible('input[type=email]');
      const fields = await labels(ctx, 'main form, form');
      await ctx.evidence('forgot-password-labels', fields);
      assert.ok(fields.length > 0 && fields.every(f => f.visible && f.label));
    });
  }),

  NFR_001_RESET_PASSWORD: scenario('admin', async (ctx, ui) => {
    await ctx.step('Kiểm tra hiển thị biểu mẫu Đặt lại mật khẩu (/reset-password)', async () => {
      await ctx.driver.get(new URL('/reset-password', ctx.baseUrl).href);
      await ui.ready();
      await ui.path('/reset-password');
      await ui.visible('input[type=password]');
      const fields = await labels(ctx, 'main form, form');
      assert.equal(fields.filter(field => field.type === 'password').length, 2,
        'Reset must expose new-password and confirmation controls');
      assert.ok(fields.every(field => field.visible && field.label), 'Reset controls need visible labels');
      await ctx.evidence('reset-password-ui', {
        url: await ctx.driver.getCurrentUrl(), fields,
        verified: 'Initial reset form labels only',
        missingFixture: 'Real valid password-reset token for a dedicated account',
      });
      throw new Blocked('Đã kiểm form/nhãn, nhưng thiếu token reset thật còn hiệu lực cho tài khoản thử nghiệm; chưa xác minh luồng reset hợp lệ. Không dùng body không rỗng để PASS hoặc dựng token giả.');
    });
  }),

  NFR_001_ADMIN_TEACHER_CREATE: scenario('admin', async (ctx, ui) => {
    await ctx.step('Nhãn biểu mẫu Tạo giáo viên (/admin/teachers/create)', async () => {
      await ui.nav('/admin/teachers/create');
      await ui.visible('main input[type=email]');
      const fields = await labels(ctx, 'main form, main');
      await ctx.evidence('create-teacher-labels', fields);
      assert.ok(fields.length > 0 && fields.every(f => f.visible && f.label));
    });
  }),

  NFR_001_ADMIN_STUDENT_CREATE: scenario('admin', async (ctx, ui) => {
    await ctx.step('Nhãn biểu mẫu Tạo học viên (/admin/students/create)', async () => {
      await ui.nav('/admin/students/create');
      await ui.visible('main input[type=email]');
      const fields = await labels(ctx, 'main form, main');
      await ctx.evidence('create-student-labels', fields);
      assert.ok(fields.length > 0 && fields.every(f => f.visible && f.label));
    });
  }),

  NFR_002_PROFILE_UPDATE: scenario('admin', async (ctx, ui) => {
    await ctx.step('Lưu hồ sơ cá nhân hiển thị phản hồi trạng thái rõ ràng không báo lỗi giả', async () => {
      await ui.nav('/admin/profile');
      await ui.visible('main input');
      await ui.button(/Lưu|Cập nhật|Save|Update/i);
      await ui.has(/thành công|đã lưu|cập nhật|success|saved/i);
      await ctx.evidence('profile-save-feedback', { url: await ctx.driver.getCurrentUrl() });
    });
  }),

  NFR_002_PASSWORD_VALIDATION_FAIL: scenario('admin', async (ctx, ui) => {
    await ctx.step('Đổi mật khẩu sai mật khẩu hiện tại hiển thị thông báo lỗi rõ ràng', async () => {
      await ui.nav('/admin/profile?tab=security');
      const inputs = await ctx.driver.findElements(By.css('main input[type=password]'));
      assert.ok(inputs.length >= 2, 'Security tab must expose password inputs');
      await inputs[0].sendKeys('WrongCurrentPass1!');
      await inputs[1].sendKeys('NewPass123!');
      if (inputs[2]) await inputs[2].sendKeys('NewPass123!');
      await ui.button(/Đổi mật khẩu|Cập nhật|Save|Change/i);
      await ui.error(/không đúng|sai|không hợp lệ|incorrect|invalid|failed/i);
      await ctx.evidence('password-change-error-feedback', { checked: true });
    });
  }),

  NFR_009_ADMIN_CLASSES: scenario('admin', async (ctx, ui) => {
    await ctx.step('Tìm rỗng và khôi phục danh sách Lớp học (/admin/classes)', async () => {
      await ui.nav('/admin/classes');
      const sel = 'main input[type=search], main input';
      await ui.fill(sel, 'zzzzz_no_class_999');
      await ui.has(/Không tìm thấy|Chưa có lớp|No .*found|No classes/i);
      await ui.clearSearch(sel);
      await ui.has(new RegExp(ctx.pool.class.name));
    });
  }),

  NFR_009_ADMIN_TEACHERS: scenario('admin', async (ctx, ui) => {
    await ctx.step('Tìm rỗng và khôi phục danh sách Giáo viên (/admin/teachers)', async () => {
      await ui.nav('/admin/teachers');
      const sel = 'main input[type=search], main input';
      await ui.fill(sel, 'zzzzz_no_teacher_999');
      await ui.has(/Không tìm thấy|No .*found|No teachers/i);
      await ui.clearSearch(sel);
      await ui.has(new RegExp(ctx.pool.users.teacher.email, 'i'));
    });
  }),

  NFR_009_ADMIN_STUDENTS: scenario('admin', async (ctx, ui) => {
    await ctx.step('Tìm rỗng và khôi phục danh sách Học viên (/admin/students)', async () => {
      await ui.nav('/admin/students');
      const sel = 'main input[type=search], main input';
      await ui.fill(sel, 'zzzzz_no_student_999');
      await ui.has(/Không tìm thấy|No .*found|No students/i);
      await ui.clearSearch(sel);
      await ui.has(new RegExp(ctx.pool.users.student.email, 'i'));
    });
  }),

  NFR_009_ADMIN_AUDIT_GRADINGS: scenario('admin', async (ctx, ui) => {
    await ctx.step('Kiểm tra bộ lọc không có kết quả trên Nhật ký chấm điểm (/admin/audit/gradings)', async () => {
      await ui.nav('/admin/audit/gradings');
      await ui.ready();
      const search = 'main input.adm-search-input';
      await ui.visible(search);
      const baselineRows = await ctx.driver.findElements(By.css('main .adm-table tbody tr'));
      if (!baselineRows.length) throw new Blocked('Cần ít nhất một hồ sơ chấm điểm trong danh sách gốc để kiểm xóa bộ lọc khôi phục dữ liệu; danh sách rỗng không chứng minh restore.');
      const baselineId = (await baselineRows[0].findElement(By.css('td')).getText()).trim();
      assert.ok(baselineId, 'Baseline grading must expose its identifier');
      await ui.fill(search, 'zzzzz_no_audit_999');
      await ui.ready();
      await ui.has(/Không tìm thấy hồ sơ chấm điểm|No grading records found/i);
      assert.equal((await ctx.driver.findElements(By.css('main .adm-table tbody tr'))).length, 0,
        'Unmatched search must remove result rows');
      await ui.button(/^(Đặt lại bộ lọc|Reset Filters)$/i);
      await ui.ready();
      assert.equal(await (await ui.visible(search)).getAttribute('value'), '', 'Reset must clear search');
      assert.ok((await ui.text('main')).includes(baselineId), 'Reset must restore the original grading record');
      await ctx.evidence('audit-gradings-empty-filter', {
        baselineCount: baselineRows.length, baselineId, searchCleared: true, originalRecordRestored: true,
      });
    });
  }),

  NFR_009_TEACHER_CLASSES: scenario('teacher', async (ctx, ui) => {
    await ctx.step('Tìm rỗng và khôi phục danh sách lớp Giáo viên (/teacher/classes)', async () => {
      await ui.nav('/teacher/classes');
      await ui.fill('.teacher-search-input', 'zzzzz_no_tclass_999');
      await ui.has(/Không tìm thấy|Chưa có lớp|No .*found|No classes/i);
      await ui.clearSearch('.teacher-search-input');
      await ui.has(new RegExp(ctx.pool.class.name));
    });
  })
};
