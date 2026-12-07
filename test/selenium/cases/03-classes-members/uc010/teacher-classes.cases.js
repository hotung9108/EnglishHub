import assert from 'node:assert/strict';

import { By, Key } from 'selenium-webdriver';

import { scenario, UI } from "../../../common/ui/ui.js";

import { Blocked } from "../../../common/runner/core.js";

import { reserve, readUser } from "../../../common/flows/support/admin/accounts.js";

import { businessDate } from "../../../common/time.js";

import { openPerson, createPerson, classForm, reserveClass, classRead, openClass, members, admin, dateCase } from "../../../common/flows/management.js";



export const cases = {
CLV_004_EMPTY_TEACHER:{
  data:{role:'teacher',objective:'no-assigned-classes'},
  async prepare(cleanup,ctx){const user=await ctx.pool.createUser('TEACHER','NoClasses');ctx.pool.users.noClassesTeacher=user;await ctx.pool.login('noClassesTeacher');return {publicData:{id:user.id,email:user.email}};},
  async run(ctx){const ui=new UI(ctx);await ctx.step('Giáo viên chưa phụ trách lớp: thông báo và gợi ý liên hệ',async()=>{
    await ui.login('noClassesTeacher');await ui.nav('/teacher/classes');
    const classes=await ctx.pool.get('noClassesTeacher','/classes?limit=100');
    assert.equal(classes.data.length,0);await ui.has(/chưa.*lớp|không.*lớp|No classes|not assigned/i);await ui.has(/liên hệ|contact/i);
  });}
},
CLV_005_TEACHER:scenario('teacher',async(ctx,ui)=>{
  await ctx.step('Chọn đúng lớp phụ trách từ danh sách để quản lý',async()=>{
    await ui.nav('/teacher/classes');
    const cards=await ctx.driver.findElements(By.css('.teacher-class-card'));
    const matches=[];for(const card of cards)if((await card.getText()).includes(ctx.pool.class.name))matches.push(card);
    assert.equal(matches.length,1);await matches[0].findElement(By.css('button')).click();
    await ui.path(`/teacher/classes/${ctx.pool.class.id}/progress`);await ui.ready();await ui.has(new RegExp(ctx.pool.class.name));
  });
}),
CLV_002:scenario('teacher',async(ctx,ui)=>{await ctx.step('Chỉ thấy lớp phụ trách, không thấy lớp của outsider',async()=>{await ui.nav('/teacher/classes');await ui.has(new RegExp(ctx.pool.class.name));assert.doesNotMatch(await ui.text(),new RegExp(ctx.pool.foreignClass.name));const response=await ctx.pool.get('teacher','/classes?limit=100');await ctx.evidence('teacher-classes',response);assert.ok(response.data.some(c=>c.id===ctx.pool.class.id));assert.ok(!response.data.some(c=>c.id===ctx.pool.foreignClass.id));});})
};
