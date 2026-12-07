import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root=new URL('../../../production_artifacts/test_reports/QASE_COVERAGE_AUDIT_20261130/',import.meta.url);
const receipt=JSON.parse(await readFile(new URL('ui-qase-verification.json',root),'utf8'));
const results=[];
for(let offset=0;offset<receipt.results.length;offset+=4){
 const settled=await Promise.allSettled(receipt.results.slice(offset,offset+4).map(async record=>{
  const a=record.attachment;const url=new URL(a.url);assert.equal(url.protocol,'https:');assert.equal(url.hostname,'attachments.qase.io');
  const response=await fetch(url,{signal:AbortSignal.timeout(30000)});assert.equal(response.status,200,record.id);
  const bytes=Buffer.from(await response.arrayBuffer());const sha256=createHash('sha256').update(bytes).digest('hex');
  assert.equal(bytes.length,a.bytes,record.id+' bytes');assert.equal(sha256,a.localSha256,record.id+' SHA256');
  return {id:record.id,caseId:record.caseId,filename:a.filename,bytes:bytes.length,sha256,status:'VERIFIED'};
 }));
 for(const [i,r] of settled.entries())results.push(r.status==='fulfilled'?r.value:{id:receipt.results[offset+i].id,status:'ERROR',reason:String(r.reason)});
}
const summary={verifiedAt:new Date().toISOString(),runId:receipt.runId,files:results,verified:results.filter(r=>r.status==='VERIFIED').length,total:receipt.results.length};
await writeFile(new URL('ui-qase-download-verification.json',root),JSON.stringify(summary,null,2));
console.log(JSON.stringify({verified:summary.verified,total:summary.total,bytes:results.reduce((n,r)=>n+(r.bytes||0),0)}));
assert.equal(summary.verified,summary.total,'Every cloud attachment must download with the original SHA256');
