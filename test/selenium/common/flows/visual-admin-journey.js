import assert from 'node:assert/strict';
import {By} from 'selenium-webdriver';
import {UI} from '../ui/ui.js';
import {classForm,reserveClass,classRead} from './management.js';
import {businessDate} from '../time.js';

// The assignment journey must use the class and memberships just created on UI.
// API calls below only read back the results; they do not enroll either student.
export async function createJourneyClassThroughUI(ctx){
 const ui=new UI(ctx);
 let created;
 await ctx.step('Admin: tạo lớp qua wizard, gán đúng giáo viên và đọc lại sau reload',async()=>{
  await ui.login('admin');
  const resource=await reserveClass(ctx);
  const start=businessDate(0),end=businessDate(30);
  await classForm(ctx,ui,resource.name,start,end);
  await ui.click(await ui.visible('main button[type=submit]'));
  await ui.path('/admin/classes');
  created=await classRead(ctx,resource);
  assert.equal(created.name,resource.name);
  assert.equal(created.teacherId??created.teacher?.id,ctx.pool.users.teacher.id);
  assert.equal(created.startDate,start);assert.equal(created.endDate,end);
  await ctx.driver.navigate().refresh();
  await ui.fill('main input.adm-search-input',resource.name);await ui.row(resource.name);
  ctx.pool.class=created;
  ctx.result.journeyAdmin={classId:created.id,teacherId:ctx.pool.users.teacher.id,studentIds:[ctx.pool.users.student.id,ctx.pool.users.other.id]};
  await ctx.evidence('journey-class-created-by-ui',created);
 });
 for(const role of ['student','other'])await ctx.step(`Admin: thêm đúng ${role} vào lớp mới qua picker giao diện`,async()=>{
  const user=ctx.pool.users[role];
  await ui.open('/admin/classes/'+created.id);
  await ui.button(/^Chọn học viên có sẵn$|^Select Existing Students$/i);
  await ui.fill('input[placeholder*="Tìm kiếm học viên theo tên, email"],input[placeholder*="Search by name, email"]',user.email);
  const checkbox=await ctx.driver.wait(()=>ctx.driver.executeScript(`return [...document.querySelectorAll('input[type=checkbox]')].find(e=>e.parentElement?.parentElement?.textContent.includes(arguments[0]))||null`,user.email),10000,'Picker must expose the exact owned student');
  await ui.click(checkbox);
  await ui.button(/^Thêm 1 học viên vào lớp$|^Add 1 student.*$/i,'body');
  let roster;
  await ctx.driver.wait(async()=>{roster=await ctx.pool.get('admin',`/classes/${created.id}/members`);return roster.data.some(m=>m.studentId===user.id);},15000,'UI enrollment must persist for the selected student');
  await ctx.evidence('journey-ui-enrollment-'+role,{classId:created.id,studentId:user.id,roster});
 });
 for(const [role,route] of [['teacher','/teacher/classes'],['student','/student/classes']])await ctx.step(`${role}: thấy đúng lớp Admin vừa tạo sau đăng nhập độc lập và reload`,async()=>{
  await ui.login(role);await ui.nav(route);
  await ui.has(new RegExp(created.name));
  await ctx.driver.navigate().refresh();await ui.has(new RegExp(created.name));
  await ctx.evidence('journey-class-visible-'+role,{classId:created.id,name:created.name,url:await ctx.driver.getCurrentUrl()});
 });
 // scenario('teacher') performs its own UI login before assignment creation.
}
