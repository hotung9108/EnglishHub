import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { scenario } from '../../../common/ui/ui.js';
import { gradingFixture,editor,grade,score,feedback,save } from '../../../common/flows/grading.js';
import { exactStudentResult,playableAudio,adjustment } from '../../../common/flows/deep-evidence.js';
export const cases={
 CEG_JRN_001:scenario('teacher',async(ctx,ui,data)=>{
  await ctx.step('Real uploaded speech, teacher playback, exact published score and student replay',async()=>{
   await editor(ctx,ui,data); await playableAudio(ctx,ui);
   const text='Clear speech and natural intonation.';
   await grade(ctx,ui,data,8.5,text); await exactStudentResult(ctx,ui,data,8.5,text); await playableAudio(ctx,ui);
  });
 },ctx=>gradingFixture(ctx,'SPEAKING')),
 CEG_JRN_002:scenario('teacher',async(ctx,ui,data)=>{
  await ctx.step('Teacher downloads real uploaded PDF and verifies bytes before publishing',async()=>{
   await editor(ctx,ui,data);
   await ui.button(/^Tải xuống$|^Download$|Tải.*(tệp|file|bài làm)|Download.*(file|document)/i,'body');
   const file=await ctx.pool.get('teacher','/submission-modules/'+data.submissionModuleId+'/document-download-url');
   assert.ok(file.downloadUrl);
   const response=await fetch(file.downloadUrl,{signal:AbortSignal.timeout(25000)}); assert.equal(response.status,200);
   const actual=Buffer.from(await response.arrayBuffer());
   const digest=b=>createHash('sha256').update(b).digest('hex');
   assert.equal(actual.length,data.documentBytes.length);assert.equal(digest(actual),digest(data.documentBytes));
   await ctx.evidence('pdf-integrity',{bytes:actual.length,sha256:digest(actual)});
   const text='Document reviewed and verified.';await grade(ctx,ui,data,9,text);await exactStudentResult(ctx,ui,data,9,text);
  });
 },async ctx=>{
  const item=await ctx.pool.assignment('WRITING');
  const sub=await ctx.pool.request('student','POST','/assignments/'+item.id+'/submissions');
  const module=sub.modules.find(m=>m.moduleId===item.moduleId);assert.ok(module?.id);
  const parts=['%PDF-1.4\n'], offsets=[];
  const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 100 100] >>'];
  objects.forEach((obj,i)=>{offsets.push(Buffer.byteLength(parts.join('')));parts.push((i+1)+' 0 obj\n'+obj+'\nendobj\n');});
  const xref=Buffer.byteLength(parts.join(''));
  parts.push('xref\n0 4\n0000000000 65535 f \n'+offsets.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size 4 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
  const documentBytes=Buffer.from(parts.join(''));
  const up=await ctx.pool.request('student','POST','/submission-modules/'+module.id+'/document-upload-url',{mimeType:'application/pdf',fileSizeBytes:documentBytes.length});
  const put=await fetch(up.uploadUrl,{method:'PUT',headers:{'Content-Type':'application/pdf'},body:documentBytes,signal:AbortSignal.timeout(25000)});assert.ok(put.ok,'PDF upload must succeed');
  await ctx.pool.request('student','POST','/submission-modules/'+module.id+'/submit',{storageKey:up.storageKey,answers:[]});
  await ctx.pool.request('student','POST','/submissions/'+sub.id+'/submit',{});
  const grading=await ctx.pool.get('teacher','/submission-modules/'+module.id+'/grading');
  return {item,submissionId:sub.id,submissionModuleId:module.id,grading,documentBytes};
 }),
 BVA_GRD_001:scenario('teacher',async(ctx,ui,data)=>{
  await ctx.step('Persist floor 0 and ceiling 10 with exact readback',async()=>{
   await editor(ctx,ui,data);await grade(ctx,ui,data,0,'Boundary feedback');
   await adjustment(ctx,ui,data,10,'Upper boundary verification');
   await exactStudentResult(ctx,ui,data,10,'Boundary feedback');
  });
 },ctx=>gradingFixture(ctx)),
 BVA_GRD_002:scenario('teacher',async(ctx,ui,data)=>{
  await ctx.step('Reject each invalid score separately and preserve saved grade',async()=>{
   await editor(ctx,ui,data);const before=await ctx.pool.get('teacher','/gradings/'+data.grading.id);
   for(const value of [-0.1,10.1]){
    await ui.fill(score,value);await ui.fill(feedback,'Invalid score');await ui.button(save);
    const input=await ui.visible(score);const nativeInvalid=await ctx.driver.executeScript('return !arguments[0].validity.valid',input);
    if(!nativeInvalid)await ui.error(/điểm|score|range|0.*10/i);
    const after=await ctx.pool.get('teacher','/gradings/'+data.grading.id);
    assert.equal(after.finalScore,before.finalScore);assert.equal(after.status,before.status);
    await ctx.evidence('invalid-score-'+value,{value,before,after,nativeInvalid});
   }
  });
 },ctx=>gradingFixture(ctx))
};
