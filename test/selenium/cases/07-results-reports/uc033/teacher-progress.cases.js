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
RES_005:scenario('teacher',async(ctx,ui)=>{
 const content=`SRS evaluation ${ctx.test.id} ${Date.now()}: improve vocabulary with daily reading.`;
 let saved;
 await ctx.step('Nhập đánh giá đúng học viên; đối chiếu nội dung chính xác được lưu',async()=>{
  await classProgress(ctx,ui);
  await ui.rowAction(ctx.pool.users.student.fullName,/báo cáo|report|chi tiết|details/i);
  await ui.fill('.tcd-drawer-box textarea',content);
  await ui.button(/^(Lưu nhận xét|Lưu đánh giá|Save Evaluation|Save)$/i,'.tcd-drawer-box');
  let response;
  await ctx.driver.wait(async()=>{
   response=await ctx.pool.get('teacher',`/students/${ctx.pool.users.student.id}/evaluations?classId=${ctx.pool.class.id}&limit=100`);
   saved=(response.data??[]).find(e=>e.content===content);return !!saved;
  },10000,'Exact evaluation must persist for the selected student and class');
  ctx.pool.resources.push({type:'evaluation',id:saved.id,studentId:ctx.pool.users.student.id,state:'CREATED'});await ctx.pool.journal();
  assert.equal(Number(saved.classId),Number(ctx.pool.class.id),'Evaluation must belong to the selected class');
  await ctx.evidence('saved-evaluation',{studentId:ctx.pool.users.student.id,classId:ctx.pool.class.id,response});
  await ui.has(new RegExp(escapeRegex(content)),'.tcd-drawer-box');
 });
 await ctx.step('Reload và mở lại đúng hồ sơ; nhận xét vẫn giữ nguyên',async()=>{
  await ctx.driver.navigate().refresh();await ui.ready();
  await ui.rowAction(ctx.pool.users.student.fullName,/báo cáo|report|chi tiết|details/i);
  await ui.has(new RegExp(escapeRegex(content)),'.tcd-drawer-box');
  const response=await ctx.pool.get('teacher',`/students/${ctx.pool.users.student.id}/evaluations?classId=${ctx.pool.class.id}&limit=100`);
  assert.equal(response.data.filter(e=>e.id===saved.id&&e.content===content).length,1,'Reload must preserve one exact evaluation');
  await ctx.evidence('evaluation-after-reload',response);
 });
}),
RES_006:scenario('teacher',async(ctx,ui)=>{await ctx.step('Học viên chưa nộp bài phải có cảnh báo dữ liệu hạn chế',async()=>{const user=await ctx.pool.createUser('STUDENT','NoData');await ctx.pool.member(ctx.pool.class.id,user.id);await classProgress(ctx,ui);await ui.rowAction(user.fullName,/báo cáo|report|chi tiết|details/i);await ui.has(/chưa.*dữ liệu|dữ liệu.*hạn chế|limited data|insufficient|not enough/i,'.tcd-drawer-box');});})
};
