import assert from 'node:assert/strict';
import {By} from 'selenium-webdriver';
import {scenario} from '../../../common/ui/ui.js';
import {businessDate} from '../../../common/time.js';
import {reserveClass, classRead} from '../../../common/flows/management.js';

async function openCode(ctx,ui){await ui.nav('/admin/classes');await ui.button(/^(Tạo lớp học mới|Tạo lớp mới|Create New Class)$/i);await ui.path('/admin/classes/create');await ui.visible('main form');const field=await ctx.driver.executeScript(`const label=[...document.querySelectorAll('main label')].find(e=>/Mã.*lớp|Class Identifier|Class Code/i.test(e.textContent));return label?(label.htmlFor?document.getElementById(label.htmlFor):label.parentElement.querySelector('input')):null;`);assert.ok(field,'Form tạo lớp phải có trường mã lớp');return field;}

async function createClassLeavingCodeBlank(ctx,ui){
  const resource=await reserveClass(ctx);
  const codeField=await openCode(ctx,ui);
  await ui.fill('main form input[type=text]',resource.name);
  await codeField.clear();
  const blankVal=await codeField.getAttribute('value');
  assert.equal(blankVal,'','Trường mã lớp cho phép để trống theo chốt PM #343');
  const dates=await ctx.driver.findElements(By.css('main input[type=date]'));
  assert.equal(dates.length,2);
  await ui.date(dates[0],businessDate(0));
  await ui.date(dates[1],businessDate(30));
  await ui.button(/^(Tiếp theo|Tiếp tục|Next|Continue)/i);
  await ui.button(/^(Đổi giáo viên|Change|-- Tìm và chọn Giảng viên phụ trách --|-- Search & Select Instructor --)$/i);
  await ui.fill('input[placeholder="Tìm theo tên, email hoặc mã GV..."],input[placeholder="Search by name, email or code..."]',ctx.pool.users.teacher.email);
  const teacher=await ctx.driver.wait(async()=>{for(const e of await ctx.driver.findElements(By.css('main .tp-option,main button.tp-item,main div[role=option],main div.cursor-pointer,main .tp-dropdown div,main .tp-dropdown button')))if((await e.getText()).includes(ctx.pool.users.teacher.email))return e;return false;},10000,'Exact teacher option in picker');
  await teacher.click();
  await ui.button(/^(Tiếp theo|Tiếp tục|Next|Continue)/i);
  await (await ui.visible('main button[type=submit]')).click();
  await ui.path('/admin/classes');
  return classRead(ctx,resource);
}

export const cases={
CLS_013_CODE_SUGGESTION:scenario('admin',async(ctx,ui)=>{await ctx.step('Để trống mã lớp khi tạo hai lớp liên tiếp; hệ thống cho phép tạo và tự sinh mã duy nhất (#343)',async()=>{
  const first=await createClassLeavingCodeBlank(ctx,ui);
  const second=await createClassLeavingCodeBlank(ctx,ui);
  const firstCode=String(first.code??first.classCode??'').trim();
  const secondCode=String(second.code??second.classCode??'').trim();
  await ctx.evidence('class-code-auto-generated',{firstId:first.id,firstCode,secondId:second.id,secondCode});
  assert.ok(firstCode.length>0&&secondCode.length>0,'Khi để trống trường mã lớp, hệ thống phải tự sinh và trả về mã lớp theo chốt PM #343');
  assert.notEqual(firstCode,secondCode,'Mã lớp tự sinh cho hai lớp khác nhau không được trùng lặp');
});}),
CLS_014_CODE_CUSTOM:scenario('admin',async(ctx,ui)=>{await ctx.step('Admin được nhập mã lớp tùy chỉnh trên form',async()=>{const f=await openCode(ctx,ui);assert.equal(await f.isEnabled(),true);assert.equal(await f.getAttribute('readonly'),null);const value=ctx.pool.prefix+'-CUSTOM';await f.clear();await f.sendKeys(value);assert.equal(await f.getAttribute('value'),value);await ctx.evidence('class-code-custom-input',{value});});})
};
