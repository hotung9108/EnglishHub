import assert from 'node:assert/strict';
import {AI_WAIT_MS, AI_UI_WAIT_MS} from '../../../common/flows/ai-wait.js';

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
GRD_008:manual(async(ctx,ui,data)=>{ui.timeout=AI_UI_WAIT_MS;await ctx.step('Yêu cầu AI phân tích bài Viết thật; kiểm tra gợi ý và quyền quyết định của giáo viên',async()=>{
    await ui.button(/^(Yêu cầu AI phân tích|Chấm bài bằng AI|Grade with AI|AI hỗ trợ chấm)$/i);
    await ctx.driver.wait(async()=>{const actual=await ctx.pool.get('teacher',`/gradings/${data.grading.id}`);return !!actual.aiFeedback;},AI_WAIT_MS,'Real AI response must be persisted');
    const actual=await ctx.pool.get('teacher',`/gradings/${data.grading.id}`);await ctx.evidence('ai-writing',actual);assert.ok(actual.aiFeedback);assert.notEqual(actual.status,'COMPLETED','AI suggestion must not finalize teacher grade');
    const suggestion=await aiSuggestion(ctx,data);await ctx.evidence('ai-suggestion',suggestion);
    assert.ok(Number.isFinite(suggestion.suggestedScore));
    // Equivalent numeric formatting (3 vs 3.0) must not block the review flow.
    // This fixture uses maxScore=10; retain the value and scale assertions.
    await ui.has(new RegExp(`(?:Điểm AI đề xuất|AI Suggested(?: Score)?)\\s*:?\\s*${escapeRegex(suggestion.suggestedScore)}(?:[.,]0+)?\\s*\\/\\s*10(?:[.,]0+)?(?:\\s|$)`,'i'));
    const annotation=suggestion.annotations?.find(a=>a.source==='AI'&&a.reviewStatus==='PENDING');
    if(!annotation)throw new Blocked('AI không tạo annotation cần duyệt trong bài mẫu này; chưa kiểm được nhánh Duyệt/Từ chối, không coi thiếu dữ liệu AI là nút UI hỏng.');
    const review=async(pattern,state)=>{
      const card=await ctx.driver.wait(()=>annotationCard(ctx,annotation),AI_UI_WAIT_MS,'The persisted AI annotation must be visible without reloading');
      const actions=await card.findElements(By.css('button'));let target;
      for(const button of actions)if(pattern.test((await button.getText()).trim()))target=button;
      assert.ok(target,`Missing review action ${pattern} on the exact annotation`);assert.equal(await target.isEnabled(),true);
      await ctx.driver.executeScript('arguments[0].scrollIntoView({block:"center"})',target);await target.click();
      await ctx.driver.wait(async()=>(await aiSuggestion(ctx,data)).annotations?.some(a=>a.id===annotation.id&&a.reviewStatus===state),10000);
      const updated=await annotationCard(ctx,annotation);assert.match(await updated.getText(),state==='ACCEPTED'?/Đã duyệt|Accepted/i:/Đã từ chối|Rejected/i);
      await ctx.evidence(`annotation-${state}`,await aiSuggestion(ctx,data));
    };
    if(ctx.variant.review==='ACCEPTED')await review(/^Duyệt$|^Accept$/i,'ACCEPTED');else await review(/^Từ chối$|^Reject$/i,'REJECTED');
    await grade(ctx,ui,data,6.5,'Teacher reviewed the AI suggestion.');
  });}),
GRD_009:manual(async(ctx,ui,data)=>{await ctx.step('Chặn request AI; UI phải báo lỗi và vẫn cho chấm thủ công',async()=>{await ctx.driver.sendDevToolsCommand('Network.enable',{});await ctx.driver.sendDevToolsCommand('Network.setBlockedURLs',{urls:['*api/v1/*/ai*','*api/v1/*/grade-ai*']});ctx.registerCleanup('Restore AI network requests',()=>ctx.driver.sendDevToolsCommand('Network.setBlockedURLs',{urls:[]}));await ui.button(/^(Yêu cầu AI phân tích|Chấm bài bằng AI|Grade with AI)$/i);await ui.error(/lỗi|không thể|tạm thời|error|failed|unavailable/i);await grade(ctx,ui,data,7,'Manual grading available while AI unavailable.');});}),
GRD_010:scenario('teacher',async(ctx,ui,data)=>{
 await ctx.step('Đối chứng AI hoạt động với bài đủ từ; sau đó yêu cầu AI xử lý bài rỗng/quá ngắn',async()=>{
   await editor(ctx,ui,data);
   await ui.button(/^(Yêu cầu AI phân tích|Chấm bài bằng AI|Grade with AI|AI hỗ trợ chấm)$/i);
   let actual;await ctx.driver.wait(async()=>{actual=await ctx.pool.get('teacher',`/gradings/${data.grading.id}`);return actual.status==='FAILED'||!!actual.aiFeedback;},AI_WAIT_MS,'AI must complete the short-text request');
   await ctx.evidence('ai-short-input-with-positive-control',{input:data.input,positiveControl:data.control,actual});
   assert.equal(actual.status,'FAILED','AI must reject blank/one-word input, rather than invent a score');assert.equal(actual.finalScore,null);
   await ui.has(/thất bại|không thể|không.*chấm|chấm thủ công|failed|unavailable/i);
 });
},async ctx=>{
 const validItem=await ctx.pool.assignment('WRITING');const valid=await ctx.pool.submitted(validItem);
 await ctx.pool.request('teacher','POST',`/submission-modules/${valid.submissionModuleId}/grading/ai-analyze`);
 const controlRef=await ctx.pool.get('teacher',`/submission-modules/${valid.submissionModuleId}/grading`);
 let control;await ctx.driver.wait(async()=>{control=await ctx.pool.get('teacher',`/gradings/${controlRef.id}`);return control.status==='FAILED'||!!control.aiFeedback;},AI_WAIT_MS,'Positive AI control must work before testing short text');
 await ctx.evidence('positive-ai-control',control);
 if(control.status==='FAILED')throw new Blocked('AI failed on the valid positive control; the short-text guard cannot be accepted from a generic AI failure.');
 const item=await ctx.pool.assignment('WRITING');const input=ctx.variant.input||' ';const submission=await ctx.pool.submitted(item,{text:input});const grading=await ctx.pool.get('teacher',`/submission-modules/${submission.submissionModuleId}/grading`);
 return{item,...submission,grading,input,control};
})
};
