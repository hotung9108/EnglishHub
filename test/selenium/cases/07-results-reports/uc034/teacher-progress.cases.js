import assert from 'node:assert/strict';

import { By } from 'selenium-webdriver';

import { readdir, readFile } from 'node:fs/promises';

import { join } from 'node:path';

import { scenario } from "../../../common/ui/ui.js";

import { Blocked } from "../../../common/runner/core.js";

import { openAssignment } from "../../../common/flows/support/teacher/assignments.js";

import { start, answer, submit, verifySubmitted } from "../../../common/flows/support/student/attempts.js";

import {csvRows} from "../../../common/csv-evidence.js";

import { score, feedback, save, reason, escapeRegex, aiSuggestion, annotationCard, gradingFixture, editor, grade, manual, classProgress } from "../../../common/flows/grading.js";



export const cases = {
RES_007:scenario('teacher',async(ctx,ui,data)=>{await ctx.step('Theo dõi tiến độ lớp cô lập; sĩ số và % hoàn thành khớp API',async()=>{
  await ui.nav('/teacher/classes');
  await ui.fill('.teacher-search-input',data.clazz.name);
  let card;
  await ctx.driver.wait(async()=>{for(const e of await ctx.driver.findElements(By.css('.teacher-class-card')))if((await e.getText()).includes(data.clazz.name)){card=e;return true;}return false;},10000,'Exact isolated class card');
  await(await card.findElement(By.css('button.btn-primary'))).click();
  await ui.visible('.tcd-table');
  await ui.ready();
  await ui.has(new RegExp(escapeRegex(data.clazz.name)));
  const expected=await ctx.pool.get('teacher',`/reports/classes/${data.clazz.id}/progress`);
  const members=await ctx.pool.get('teacher',`/classes/${data.clazz.id}/members`);
  await ctx.evidence('class-progress',{expected,rosterCount:members.data.length});
  assert.equal(members.data.length,2);
  assert.equal(expected.totalStudentCount,members.data.length);
  let rate;
  for(const c of await ctx.driver.findElements(By.css('.tcd-kpi-card')))if(/Tỷ lệ hoàn thành|Completion Rate/i.test(await(await c.findElement(By.css('.tcd-kpi-label'))).getText()))rate=Number((await(await c.findElement(By.css('.tcd-kpi-value'))).getText()).replace('%',''));
  assert.equal(rate,Math.round(expected.completionRatePercent));
  await ui.button(/Danh sách Bài tập|^Assignments(?:\s*\d+)?$/i,'.tcd-tabs-bar');
  await ui.has(/Bài tập đã giao cho lớp|Assignments for this Class/i);
});},async ctx=>{
  const clazz=await ctx.pool.createClass(ctx.test.id,ctx.pool.users.teacher.id);
  for(const user of [ctx.pool.users.student,ctx.pool.users.other])await ctx.pool.member(clazz.id,user.id);
  const item=await ctx.pool.assignment('READING',{classId:clazz.id});
  await ctx.pool.submitted(item);
  return {clazz,item};
})
};
