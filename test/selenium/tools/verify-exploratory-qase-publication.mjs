import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root=new URL('../../../production_artifacts/test_reports/UI_EXPLORATORY_20261203/qase-publication/',import.meta.url);
const files=JSON.parse(await readFile(new URL('attachments-uploaded.json',root),'utf8'));
const cloud=JSON.parse(await readFile(new URL('verification-readback.json',root),'utf8'));
const expectedOld=JSON.parse(await readFile(new URL('existing-case-updates.json',root),'utf8'));
const expectedNew=JSON.parse(await readFile(new URL('new-cases.json',root),'utf8'));
assert.equal(cloud.cases.length,32);
assert.equal(new Set(cloud.cases.map(x=>x.id)).size,32);
assert.equal(cloud.plan.cases_count,32);
assert.equal(cloud.run.status,3,'Qase run must be complete after readback');
assert.equal(cloud.run.stats.total,19);assert.equal(cloud.run.stats.passed,6);assert.equal(cloud.run.stats.failed,7);assert.equal(cloud.run.stats.blocked,6);assert.equal(cloud.run.stats.untested,0);
assert.equal(new Set(cloud.results.items.map(r=>r.case_id)).size,19);
assert.equal(cloud.results.items.length,20,'19 unique cases plus explicitly documented technical duplicate');
const duplicate=cloud.results.items.find(r=>r.hash==='c42260d538edf229b83926c77442c3ccc0c9c87e');
assert.ok(duplicate.comment.includes('KHÔNG PHẢI MỘT LƯỢT KIỂM THỬ MỚI'));
for(const expected of expectedOld){
 const c=cloud.cases.find(x=>x.id===expected.id).data;
 assert.equal(c.title,expected.title);assert.equal(c.steps.length,expected.steps.length);
 for(let i=0;i<c.steps.length;i++){assert.equal(c.steps[i].action,expected.steps[i].action);assert.equal(c.steps[i].expected_result,expected.steps[i].expected_result);}
 assert.equal(c.description,expected.description);assert.ok(c.attachments.length>=2);
}
for(const expected of expectedNew){
 const c=cloud.cases.find(x=>x.data.title===expected.payload.title)?.data;
 assert.ok(c,expected.internalId);assert.equal(c.steps.length,expected.payload.steps.length);assert.equal(c.suite_id,322);
 for(let i=0;i<c.steps.length;i++){assert.equal(c.steps[i].action,expected.payload.steps[i].action);assert.equal(c.steps[i].expected_result,expected.payload.steps[i].expected_result);}
 assert.ok(c.attachments.length>=1);assert.equal(c.description,expected.payload.description);
}
assert.equal(cloud.previousRun.stats.passed,4);assert.equal(cloud.previousRun.stats.failed,11);assert.equal(cloud.previousRun.stats.blocked,2);
const verified=[];
for(let offset=0;offset<files.length;offset+=4){
 const outcomes=await Promise.allSettled(files.slice(offset,offset+4).map(async f=>{
  const url=new URL(f.url);assert.equal(url.hostname,'attachments.qase.io');assert.equal(url.protocol,'https:');
  const response=await fetch(url,{signal:AbortSignal.timeout(30000)});assert.equal(response.status,200,f.filename);
  const bytes=Buffer.from(await response.arrayBuffer());const sha=createHash('sha256').update(bytes).digest('hex');
  assert.equal(bytes.length,f.bytes,f.filename);assert.equal(sha,f.sha256,f.filename);
  return {internalId:f.internalId,filename:f.filename,bytes:bytes.length,sha256:sha,status:'VERIFIED'};
 }));
 for(const r of outcomes){if(r.status==='rejected')throw r.reason;verified.push(r.value);}
}
const summary={verifiedAt:new Date().toISOString(),casesVerified:32,planCases:32,previousRun38Unchanged:true,attachmentsVerified:verified.length,files:verified};
await writeFile(new URL('verification.json',root),JSON.stringify(summary,null,2));
console.log(JSON.stringify({casesVerified:32,attachmentsVerified:verified.length,previousRun38Unchanged:true}));
