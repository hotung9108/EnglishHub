import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { attempts } from '../../../common/flows/support/student/attempts.js';
import { editor,grade } from '../../../common/flows/grading.js';
import { exactStudentResult } from '../../../common/flows/deep-evidence.js';
export const cases={
 ST_SUB_001:scenario('teacher',async(ctx,ui)=>{
  await ctx.step('Observe no attempt, IN_PROGRESS, SUBMITTED, published grading and a forbidden module edit',async()=>{
   const item=await ctx.pool.assignment('WRITING');assert.deepEqual(await attempts(ctx,item),[]);
   const sub=await ctx.pool.request('student','POST','/assignments/'+item.id+'/submissions');
   assert.equal(sub.status,'IN_PROGRESS');const module=sub.modules.find(m=>m.moduleId===item.moduleId);assert.ok(module?.id);
   const bytes=Buffer.from(Array(25).fill('practice').join(' '));
   const up=await ctx.pool.request('student','POST','/submission-modules/'+module.id+'/document-upload-url',{mimeType:'text/plain',fileSizeBytes:bytes.length});
   const put=await fetch(up.uploadUrl,{method:'PUT',headers:{'Content-Type':'text/plain'},body:bytes,signal:AbortSignal.timeout(25000)});assert.ok(put.ok);
   const payload={storageKey:up.storageKey,answers:[]};
   await ctx.pool.request('student','POST','/submission-modules/'+module.id+'/submit',payload);
   await ctx.pool.request('student','POST','/submissions/'+sub.id+'/submit',{});
   assert.equal((await ctx.pool.get('student','/submissions/'+sub.id)).status,'SUBMITTED');
   const invalid=await ctx.pool.request('student','POST','/submission-modules/'+module.id+'/submit',payload,{allowError:true});
   assert.ok([400,409].includes(invalid.status),'Submitted module must reject editing/resubmitting');
   assert.equal((await ctx.pool.get('student','/submissions/'+sub.id)).status,'SUBMITTED');
   const grading=await ctx.pool.get('teacher','/submission-modules/'+module.id+'/grading');
   const data={item,submissionId:sub.id,submissionModuleId:module.id,grading};
   await editor(ctx,ui,data);await grade(ctx,ui,data,8,'Lifecycle verified');
   const saved=await exactStudentResult(ctx,ui,data,8,'Lifecycle verified');
   await ctx.evidence('observed-lifecycle',{submissionId:sub.id,invalidStatus:invalid.status,observed:['NO_ATTEMPT','IN_PROGRESS','SUBMITTED','PUBLISHED_GRADING'],parentStatus:saved.status,gradingStatus:saved.modules.find(m=>m.id===module.id).grading.status,parentEnumReviewIssue:480});
  });
 }),
  BVA_UPL_001: scenario('student', async (ctx, ui) => {
    await ctx.step('Phân tích giá trị biên BVA: Tệp đúng 10MB được chấp nhận, tệp > 10MB bị từ chối', async () => {
      const item = await ctx.pool.assignment('WRITING');
      const sub = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
      const writingModule = sub.modules.find(m => m.skill === 'WRITING') || sub.modules[0];

      const okReq = await ctx.pool.request('student', 'POST', `/submission-modules/${writingModule.id}/document-upload-url`, {
        mimeType: 'application/pdf',
        fileSizeBytes: 10485760,
      }, { allowError: true });

      const badReq = await ctx.pool.request('student', 'POST', `/submission-modules/${writingModule.id}/document-upload-url`, {
        mimeType: 'application/pdf',
        fileSizeBytes: 10485761,
      }, { allowError: true });

      await ctx.evidence('bva-upl-001-size-boundaries', { okStatus: okReq.status, badStatus: badReq.status });
      assert.ok([200, 201].includes(okReq.status) || okReq.data?.uploadUrl, 'Exact 10MB must be accepted');
      assert.ok([400, 413, 422].includes(badReq.status), 'Over 10MB must be rejected');
    });
  }),
};
