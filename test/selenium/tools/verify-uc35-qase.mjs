import assert from 'node:assert/strict';
import {readFile,writeFile,readdir} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {createHash} from 'node:crypto';
const folder=resolve(process.argv[2]);
const read=async p=>JSON.parse(await readFile(join(folder,p),'utf8'));
const cloud=await read('readback.json'),payload=await read('results-uploaded-payload.json');
assert.equal(cloud.items.length,payload.results.length);
assert.equal(new Set(cloud.items.map(r=>r.case_id)).size,cloud.items.length);
const uploads=[];for(const f of await readdir(folder))if(/^upload-\d+\.json$/.test(f))uploads.push(...await read(f));
for(const expected of payload.results){
 const actual=cloud.items.find(r=>r.case_id===expected.case_id);
 assert.equal(actual.status,expected.status);assert.equal(actual.comment,expected.comment);
 assert.equal(actual.attachments.length,expected.attachments.length);
 for(const hash of expected.attachments){const attachment=uploads.find(u=>u.uploaded.hash===hash);assert.ok(attachment);assert.ok(actual.attachments.some(a=>a.url===attachment.uploaded.url));}
}
const results=[];let cursor=0;
await Promise.all(Array.from({length:6},async()=>{
 while(cursor<uploads.length){const entry=uploads[cursor++];const response=await fetch(entry.uploaded.url,{signal:AbortSignal.timeout(60000)});assert.ok(response.ok);const data=Buffer.from(await response.arrayBuffer());assert.equal(data.length,entry.bytes);assert.equal(createHash('sha256').update(data).digest('hex'),entry.sha256);results.push({filename:entry.filename,bytes:data.length,sha256:entry.sha256,verified:true});}
}));
const verification={at:new Date().toISOString(),run:cloud.run.id,cases:cloud.items.length,uniqueCases:cloud.items.length,attachments:results.length,results,runStats:cloud.run.stats};
await writeFile(join(folder,'verification.json'),JSON.stringify(verification,null,2));
console.log(JSON.stringify({cases:verification.cases,downloadedAndHashVerified:verification.attachments,stats:verification.runStats}));
