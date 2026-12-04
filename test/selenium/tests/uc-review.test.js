import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, writeFile, rm, mkdir, mkdtemp } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { procedureFingerprint } from '../common/runner/provenance.js';
import { readCheckpoint, writeCheckpoint } from '../common/runner/checkpoint.js';
const root=new URL('../',import.meta.url);

test('checkpoint keeps a valid previous version and recovers from truncated JSON',async()=>{
 const cache=fileURLToPath(new URL('.cache/uc-review-tests/',root));await mkdir(cache,{recursive:true});
 const dir=await mkdtemp(join(cache,'checkpoint-')),file=join(dir,'progress.json');
 try{
  await writeCheckpoint(file,{currentUC:'UC001'});await writeCheckpoint(file,{currentUC:'UC002'});
  await writeFile(file,'{"currentUC":');
  const restored=await readCheckpoint(file);assert.equal(restored.currentUC,'UC001');assert.equal(restored.checkpointRecoveredFromPrevious,true);
  await writeCheckpoint(file,{currentUC:'UC003'});assert.equal((await readCheckpoint(file)).currentUC,'UC003');
  assert.equal(JSON.parse(await readFile(file+'.previous','utf8')).currentUC,'UC001');
 }finally{assert.equal(dirname(dir),cache.replace(/[\\/]$/,''));await rm(dir,{recursive:true,force:true});}
});

test('UC queue lists each functional case once, excludes NFR/scope and has no staging writes',async()=>{
 const catalog=JSON.parse(await readFile(new URL('catalog/cases.json',root),'utf8'));
 const queue=JSON.parse(execFileSync(process.execPath,[fileURLToPath(new URL('tools/run-uc-review.js',root)),'--list'],{encoding:'utf8'}));
 const expected=catalog.cases.filter(c=>/^UC\d{3}/.test(c.requirement)&&!c.scopeExclusion).map(c=>c.id);
 const actual=queue.flatMap(q=>q.cases);
 assert.equal(queue.length,35);assert.equal(new Set(actual).size,actual.length);assert.deepEqual(new Set(actual),new Set(expected));
 const bad=spawnSync(process.execPath,[fileURLToPath(new URL('tools/run-uc-review.js',root)),'--unknown'],{encoding:'utf8'});
 assert.notEqual(bad.status,0);assert.match(bad.stderr,/Use UC001/);
});

test('execution provenance ignores review progress but detects a runtime source change',async()=>{
 const cache=fileURLToPath(new URL('.cache/uc-review-tests/',root));await mkdir(cache,{recursive:true});
 const dir=await mkdtemp(join(cache,'provenance-'));
 const progress=join(dir,'catalog/reviews/progress.json'),runtime=join(dir,'cases/example.js');
 for(const folder of ['cases','common','catalog/reviews','config','fixtures','integrations','tools','tests'])await mkdir(join(dir,folder),{recursive:true});
 for(const file of ['run.js','package.json','package-lock.json'])await writeFile(join(dir,file),'{}');
 const before=await procedureFingerprint(dir);
 try{
  await writeFile(progress,JSON.stringify({status:'WAITING_FOR_STAGING'}));
  assert.equal((await procedureFingerprint(dir)).sha256,before.sha256);
  await writeFile(runtime,'// Controlled probe: not imported into registry.\n');
  assert.notEqual((await procedureFingerprint(dir)).sha256,before.sha256);
 }finally{assert.equal(dirname(dir),cache.replace(/[\\/]$/,''));await rm(dir,{recursive:true,force:true});}
});
