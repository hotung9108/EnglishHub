import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';

import { By, Key } from 'selenium-webdriver';

import { scenario } from "../../../common/ui/ui.js";

import { Blocked } from "../../../common/runner/core.js";

import { reserve, readUser } from "../../../common/flows/support/admin/accounts.js";

import { businessDate } from "../../../common/time.js";

import { openPerson, createPerson, classForm, reserveClass, classRead, openClass, members, admin, dateCase } from "../../../common/flows/management.js";

const invalidStudent = field => admin(async(ctx,ui)=>{
  await ctx.step(`Tạo học viên với dữ liệu không hợp lệ: ${field}`,async()=>{
    const user=await reserve(ctx,'STUDENT');
    user.fullName=`Selenium Student ${randomBytes(5).toString('hex').replace(/\d/g,n=>String.fromCharCode(97+Number(n)))}`;user.resource.fullName=user.fullName;await ctx.pool.journal();
    if(field==='invalidEmail'){
      user.email=`${ctx.pool.prefix}-invalid-email`.toLowerCase();user.resource.email=user.email;await ctx.pool.journal();
    }
    if(field==='email'){
      const lookup=()=>ctx.pool.get('admin',`/admin/users?q=${encodeURIComponent(user.fullName)}&limit=100`);
      assert.ok(!(await lookup()).data.some(u=>u.fullName===user.fullName),'Recovery marker must be new');
      ctx.registerCleanup('Recover only a test student incorrectly created with an empty email',async()=>{
        const matches=(await lookup()).data.filter(u=>u.fullName===user.fullName);assert.ok(matches.length<=1);
        if(!matches.length)return;
        const actual=matches[0];assert.equal(actual.role,'STUDENT');assert.ok(!actual.email);
        assert.notEqual(actual.id,ctx.pool.sessions.admin.user.id);
        const resource={type:'user',id:actual.id,email:actual.email||'',fullName:user.fullName,role:'STUDENT',state:'CREATED',recovery:'Unique name absent before this case; empty-email negative fixture'};
        ctx.pool.resources.push(resource);await ctx.pool.journal();
        await ctx.pool.request('admin','DELETE',`/admin/users/${actual.id}`);
        assert.ok(!(await lookup()).data.some(u=>u.id===actual.id));resource.state='DELETED';await ctx.pool.journal();
      });
    }
    await ui.nav('/admin/students');await ui.button(/^(Thêm học viên|Add Student)$/i);
    const selectors={name:'main input[placeholder="Nguyễn Văn A..."]',email:'main input[type=email]'};
    await ui.fill(selectors.name,field==='name'?'':user.fullName);
    await ui.fill(selectors.email,field==='email'?'':user.email);
    await ui.fill('main input[type=password]',user.password);
    const next=await ui.button(/^(Tiếp theo|Tiếp tục|Next|Continue)/i,'main',false);
    const target=await ui.visible(selectors[field==='name'?'name':'email']);
    const invalid=await ctx.driver.executeScript('return {missing:arguments[0].validity.valueMissing,mismatch:arguments[0].validity.typeMismatch}',target);
    assert.equal(field==='invalidEmail'?invalid.mismatch:invalid.missing,true);
    if(await next.isEnabled()){
      await next.click();
      await ui.ready();
      const submits=await ctx.driver.findElements(By.css('main button[type=submit]'));
      if(submits.length&&await submits[0].isDisplayed()){
        // A wizard may validate email only on final submission. Reach that
        // submission rather than accepting an unchecked first step as PASS.
        await submits[0].click();
        await ctx.driver.wait(async()=>ctx.driver.executeScript('return !!document.querySelector("main input:invalid")'),10000);
      }
      else assert.equal(await target.isDisplayed(),true,'Invalid required data must not silently advance without a final validation check');
    }
    const users=await ctx.pool.get('admin',`/admin/users?q=${encodeURIComponent(field==='email'?user.fullName:user.email)}&limit=100`);
    assert.ok(!users.data.some(u=>u.email===user.email||u.fullName===user.fullName));
  });
});



export const cases = {
STDT_005_NAME:invalidStudent('name'),
STDT_005_EMAIL:invalidStudent('email'),
STDT_005_INVALID_EMAIL:invalidStudent('invalidEmail'),
STDT_001:admin(async(ctx,ui)=>{await ctx.step('Thêm học viên từ wizard; đối chiếu vai trò và email',()=>createPerson(ctx,ui,'students'));}),
STDT_002:admin(async(ctx,ui)=>{await ctx.step('Nhập email học viên đã tồn tại; không được lưu',()=>createPerson(ctx,ui,'students',true));}),
STDT_003:admin(async(ctx,ui)=>{await ctx.step('Mở hồ sơ học viên và sửa tên qua UI',async()=>{const user=await ctx.pool.createUser('STUDENT','Editable');await ui.nav('/admin/students');await ui.fill('main input.adm-search-input',user.email);await openPerson(ctx,ui,'students',user);await ui.button(/^(Chỉnh sửa|Sửa thông tin|Sửa|Edit Profile|Edit)$/i);await ui.fill('main form input[type=text]','Selenium Student Edited');await ui.button(/^(Lưu|Lưu thay đổi|Save Changes|Save)$/i);await ctx.driver.wait(async()=>(await readUser(ctx,user)).fullName==='Selenium Student Edited',10000);await ctx.driver.navigate().refresh();await ui.has(/Selenium Student Edited/);});}),
STDT_004:admin(async(ctx,ui)=>{await ctx.step('Tìm học viên không tồn tại; phải có thông báo rỗng',async()=>{await ui.nav('/admin/students');await ui.fill('main input.adm-search-input','zzzzz');await ui.has(/Không tìm thấy|No students found|No results/i);assert.equal((await ctx.driver.findElements(By.css('main tbody tr'))).length,0);});})
};
