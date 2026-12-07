import assert from 'node:assert/strict';
import {By} from 'selenium-webdriver';
import {scenario} from '../../../common/ui/ui.js';
import {Blocked} from '../../../common/runner/core.js';
import {openPerson} from '../../../common/flows/management.js';

async function codeField(ctx){
  const field=await ctx.driver.executeScript(`const labels=[...document.querySelectorAll('main label,.adm-drawer label')].filter(e=>/Mã.*(học viên|định danh)|HV Code|Student (ID|Code)/i.test(e.textContent));const input=labels.map(e=>e.htmlFor?document.getElementById(e.htmlFor):e.parentElement.querySelector('input')).find(Boolean);if(input)return input;return [...document.querySelectorAll('.adm-drawer dt')].find(e=>/Mã học viên|Student code/i.test(e.textContent))?.nextElementSibling||null;`);
  assert.ok(field,'Form phải có trường mã học viên chỉ đọc/disabled theo PM #340');return field;
}
async function verifyLocked(ctx,field){
  const state=await ctx.driver.executeScript('const e=arguments[0];return e.tagName==="DD"?{disabled:false,readOnly:!e.parentElement.querySelector("input,textarea,select,[contenteditable=true]"),value:e.textContent.trim(),representation:"READ_ONLY_TEXT"}:{disabled:e.disabled,readOnly:e.readOnly,value:e.value,representation:"CONTROL"}',field);
  await ctx.evidence('student-code-control',state);assert.ok(state.disabled||state.readOnly,'Không được nhập/sửa tay mã học viên');
}
export const cases={
STDT_006_CODE_CREATE:scenario('admin',async(ctx,ui)=>{await ctx.step('Mở tạo học viên; trường mã phải chỉ đọc/disabled',async()=>{await ui.nav('/admin/students');await ui.button(/^(Thêm học viên|Add Student)$/i);await ui.path('/admin/students/create');await ui.visible('main form');await verifyLocked(ctx,await codeField(ctx));});}),
STDT_007_CODE_EDIT:scenario('admin',async(ctx,ui)=>{await ctx.step('Mở đúng hồ sơ học viên rồi drawer Sửa; mã phải chỉ đọc hoặc văn bản không chỉnh sửa được',async()=>{const user=await ctx.pool.createUser('STUDENT','CodeEdit');await ui.nav('/admin/students');await ui.fill('main input.adm-search-input',user.email);await openPerson(ctx,ui,'students',user);await ui.button(/^Sửa$|^Edit$/i);await ui.visible('.adm-drawer');await verifyLocked(ctx,await codeField(ctx));await ctx.evidence('student-code-readonly-scope',{studentId:user.id,scope:'Read-only representation only; code format and generation are verified separately'});});}),
STDT_008_CODE_GENERATED:scenario('admin',async(ctx)=>{await ctx.step('Tạo hai học viên không truyền mã; hệ thống tự sinh mã STD + 6 chữ số duy nhất, không trùng',async()=>{const rows=[];for(const tag of ['CodeOne','CodeTwo']){const u=await ctx.pool.createUser('STUDENT',tag);await ctx.pool.member(ctx.pool.class.id,u.id);const roster=await ctx.pool.get('admin',`/classes/${ctx.pool.class.id}/members`);const member=roster.data.find(r=>r.studentId===u.id);assert.ok(member,'New dedicated student must appear in roster');rows.push(member);}await ctx.evidence('generated-student-codes',rows);if(rows.some(r=>!Object.hasOwn(r,'userCode')&&!Object.hasOwn(r,'studentCode')))throw new Blocked('Class-member readback does not expose userCode/studentCode; cannot infer generation failure from an API DTO omitting the field.');const codes=rows.map(r=>r.userCode??r.studentCode);for(const code of codes)assert.match(code??'',/^STD\d{6}$/,'Hệ thống phải sinh mã STD + 6 chữ số (ví dụ STD000001) theo chốt PM #340');assert.notEqual(codes[0],codes[1]);});})
};
