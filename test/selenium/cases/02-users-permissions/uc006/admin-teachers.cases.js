import assert from 'node:assert/strict';

import { By, Key } from 'selenium-webdriver';

import { scenario } from "../../../common/ui/ui.js";

import { Blocked } from "../../../common/runner/core.js";

import { reserve, readUser } from "../../../common/flows/support/admin/accounts.js";

import { businessDate } from "../../../common/time.js";

import { openPerson, createPerson, classForm, reserveClass, classRead, openClass, members, admin, dateCase } from "../../../common/flows/management.js";



export const cases = {
TCHR_005:admin(async(ctx,ui)=>{
  await ctx.step('Tìm giáo viên không tồn tại rồi xóa điều kiện tìm kiếm',async()=>{
    await ui.nav('/admin/teachers'); await ui.fill('main input.adm-search-input',`${ctx.pool.prefix}-absent`);
    await ctx.driver.wait(async()=>(await ctx.driver.findElements(By.css('.adm-cards-grid .eh-card'))).length===0,10000);
    await ui.clearSearch('main input.adm-search-input');
    await ui.fill('main input.adm-search-input',ctx.pool.users.teacher.email);
    await ui.has(new RegExp(ctx.pool.users.teacher.fullName));
  });
}),
TCHR_006:admin(async(ctx,ui)=>{
  await ctx.step('Mở đúng hồ sơ giáo viên và so thông tin với API',async()=>{
    const user=ctx.pool.users.teacher;const actual=await readUser(ctx,user);
    await ui.nav('/admin/teachers');await ui.fill('main input.adm-search-input',user.email);await openPerson(ctx,ui,'teachers',user);
    const text=await ui.text();assert.ok(text.includes(actual.fullName));assert.ok(text.includes(actual.email));assert.equal(actual.role,'TEACHER');
    await ctx.evidence('teacher-profile-readback',actual);
  });
}),
TCHR_001:admin(async(ctx,ui)=>{await ctx.step('Tìm giáo viên fixture và kiểm tra danh sách đúng',async()=>{await ui.nav('/admin/teachers');await ui.fill('main input.adm-search-input',ctx.pool.users.teacher.email);await ui.has(new RegExp(ctx.pool.users.teacher.fullName));assert.doesNotMatch(await ui.text(),new RegExp(ctx.pool.users.outsider.email));});}),
TCHR_002:admin(async(ctx,ui)=>{await ctx.step('Thêm giáo viên từ form chuyên biệt và đối chiếu API',()=>createPerson(ctx,ui,'teachers'));}),
TCHR_003:admin(async(ctx,ui)=>{
    const missing = ctx.variant.missing;
    if(missing !== 'duplicate') await ctx.step(`Thêm giáo viên thiếu trường bắt buộc ${missing}; phải đánh dấu lỗi và không tạo tài khoản`,async()=>{
      const user=await reserve(ctx,'TEACHER');await ui.nav('/admin/teachers');await ui.button(/^(Thêm giáo viên|Thêm giảng viên|Add Teacher)$/i);
      const selectors={name:'main input[placeholder="Nguyễn Văn A..."]',email:'main input[type=email]',password:'main input[type=password]'};
      for(const [key,value] of Object.entries({name:user.fullName,email:user.email,password:user.password}))await ui.fill(selectors[key],key===missing?'':value);
      const field=await ui.visible(selectors[missing]);await ctx.driver.executeScript('window.__teacherInvalid=0;arguments[0].addEventListener("invalid",()=>window.__teacherInvalid++)',field);
      const next=await ui.button(/^(Tiếp theo|Tiếp tục|Next|Continue)/i,'main',false);if(await next.isEnabled())await next.click();
      const validation=await ctx.driver.executeScript('return {missing:arguments[0].validity.valueMissing,message:arguments[0].validationMessage,invalidEvents:window.__teacherInvalid}',field);await ctx.evidence(`teacher-missing-${missing}`,validation);
      if(validation.invalidEvents||(validation.missing&&!(await next.isEnabled())))assert.ok(validation.message);else await ui.has(missing==='name'?/Vui lòng nhập họ và tên|name.*required|enter.*name/i:/Vui lòng nhập.*email|email.*bắt buộc|email.*required|email.*hợp lệ|valid.*email/i);
      const users=await ctx.pool.get('admin',`/admin/users?q=${encodeURIComponent(user.email)}&limit=100`);assert.ok(!users.data.some(u=>u.email===user.email));
    });
    if(missing === 'duplicate') await ctx.step('Thêm giáo viên trùng email; phải báo lỗi',()=>createPerson(ctx,ui,'teachers',true));
  }),
TCHR_004:admin(async(ctx,ui)=>{
    const user=await ctx.pool.createUser('TEACHER','Lockable');
    if(ctx.variant.action === 'unlock') await ctx.pool.request('admin','PATCH',`/admin/users/${user.id}/status`,{status:'LOCKED'});
    await ctx.step('Mở hồ sơ giáo viên fixture và thao tác trạng thái',async()=>{await ui.nav('/admin/teachers');await ui.fill('main input.adm-search-input',user.email);await openPerson(ctx,ui,'teachers',user);await ui.button(ctx.variant.action === 'lock' ? /^(Khóa tài khoản|Lock Account)$/i : /^(Mở khóa tài khoản|Mở khóa|Unlock Account)$/i);await ui.confirm();});
    await ctx.step('Đọc lại trạng thái và kiểm tra đăng nhập',async()=>{const locked=ctx.variant.action==='lock';await ctx.driver.wait(async()=>(await readUser(ctx,user)).status===(locked?'LOCKED':'ACTIVE'),10000);const auth=await ctx.pool.request(null,'POST','/auth/login',{email:user.email,password:user.password},{allowError:true});if(locked)assert.ok([400,401,403].includes(auth.status));else {assert.ok(auth.status<300);assert.equal(auth.data.user.id,user.id);}});
  })
};
