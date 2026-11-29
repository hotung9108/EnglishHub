import assert from 'node:assert/strict';

import { By } from 'selenium-webdriver';

import { scenario, UI } from "../../../common/ui/ui.js";

import { Blocked } from "../../../common/runner/core.js";

import { businessDateTime } from "../../../common/time.js";

import {writeFile} from 'node:fs/promises';

import {join} from 'node:path';

import {fileURLToPath} from 'node:url';

import { prompt, reserve, form, created, openAssignment, publishDraft, teacher, fixture, creation, withCoverage, requiredTitle, attemptLimit } from "../../../common/flows/support/teacher/assignments.js";

export const cases = {
ASG_026_BLOCK_EXISTING_ATTEMPT:teacher(async(ctx,ui,{item,submission})=>{
  await ctx.step('Khóa bài đang có lượt làm dở bằng UI',async()=>{
    await openAssignment(ctx,ui,item);await ui.button(/^(Đóng bài tập|Close Assignment)$/i);await ui.confirm();
    await ctx.driver.wait(async()=>(await ctx.pool.get('teacher',`/assignments/${item.id}`)).status==='CLOSED',10000);
  });
  await ctx.step('Lượt bắt đầu trước khi khóa cũng không được nộp cuối sau khi khóa',async()=>{
    const response=await ctx.pool.request('student','POST',`/submissions/${submission.id}/submit`,undefined,{allowError:true});
    await ctx.evidence('closed-existing-attempt-submit',response);
    assert.ok([400,403,409,422].includes(response.status));
    const actual=await ctx.pool.get('student',`/submissions/${submission.id}`);assert.ok(!actual.submittedAt);
  });
},async ctx=>{
  const item=await ctx.pool.assignment('READING');
  const submission=await ctx.pool.request('student','POST',`/assignments/${item.id}/submissions`);
  const module=submission.modules.find(m=>m.moduleId===item.moduleId);assert.ok(module?.id);
  await ctx.pool.request('student','POST',`/submission-modules/${module.id}/submit`,{answers:item.questions.map(q=>({questionId:q.id,content:{text:'apple'}}))});
  const before=await ctx.pool.get('student',`/submissions/${submission.id}`);assert.ok(!before.submittedAt);
  return{item,submission};
}),
ASG_019:teacher(async(ctx,ui,{item})=>{await ctx.step('Khóa bài qua UI và kiểm tra trạng thái CLOSED',async()=>{await openAssignment(ctx,ui,item);await ui.button(/^(Đóng bài tập|Close Assignment)$/i);await ui.confirm();await ctx.driver.wait(async()=>(await ctx.pool.get('teacher',`/assignments/${item.id}`)).status==='CLOSED',10000);});await ctx.step('Học viên không được bắt đầu/nộp mới',async()=>{await ctx.driver.executeScript('localStorage.clear();sessionStorage.clear()');await ui.login('student');await ui.open(`/student/assignments/${item.id}/overview`);const cta=await ui.visible('.overview-cta-btn');assert.equal(await cta.isEnabled(),false);const api=await ctx.pool.request('student','POST',`/assignments/${item.id}/submissions`,undefined,{allowError:true});assert.ok([400,403,409,422].includes(api.status));});},fixture()),
ASG_020:teacher(async(ctx,ui,{item})=>{await ctx.step('Hủy xác nhận khóa; bài phải giữ trạng thái mở',async()=>{await openAssignment(ctx,ui,item);await ui.button(/^(Đóng bài tập|Close Assignment)$/i);await ui.confirm(false);assert.equal((await ctx.pool.get('teacher',`/assignments/${item.id}`)).status,'PUBLISHED');});},fixture())
};
