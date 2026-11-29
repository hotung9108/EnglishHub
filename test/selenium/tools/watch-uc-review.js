// Bounded one-shot Selenium worker. No AI sessions, Qase writes or issue posts.
import { open, mkdir, rm, access } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import '../config/runtime.js';
import { procedureFingerprint } from '../common/runner/provenance.js';
import { readCheckpoint, writeCheckpoint } from '../common/runner/checkpoint.js';
const root=fileURLToPath(new URL('../',import.meta.url));
const args=process.argv.slice(2);
assert.ok(args.length<=1&&args.every(a=>/^--hours=[1-8]$/.test(a)),'Use --hours=1..8');
const hours=Number(args[0]?.split('=')[1]||8);
const folder=join(root,'reports/uc-review/2026-11-18');await mkdir(folder,{recursive:true});
const lockPath=join(folder,'watcher.lock'),lock=await open(lockPath,'wx');
const started=Date.now(),expires=started+hours*3600000;
const status={pid:process.pid,startedAt:new Date(started).toISOString(),expiresAt:new Date(expires).toISOString(),state:'STARTING',pollIntervalSeconds:60,attempts:0};
const statusPath=join(folder,'watcher-status.json');
const save=async()=>writeCheckpoint(statusPath,status);
const exists=p=>access(p).then(()=>true,()=>false);
const buildIndex=()=>new Promise(resolve=>{const child=spawn(process.execPath,[join(root,'tools/build-uc-review-report.js')],{cwd:root,stdio:'ignore',windowsHide:true});child.once('error',()=>resolve());child.once('exit',()=>resolve());});
try{
 await lock.writeFile(JSON.stringify({pid:process.pid,startedAt:status.startedAt}));
 status.procedureSha256=(await procedureFingerprint()).sha256;await save();
 const api=(process.env.SELENIUM_API_BASE_URL||'https://api-staging.hotung9108.me/api/v1').replace(/\/$/,'');
 assert.equal(new URL(api).hostname,'api-staging.hotung9108.me');
 while(Date.now()<expires){
  if(await exists(join(folder,'STOP'))){status.state='STOPPED';break;}
  if((await procedureFingerprint()).sha256!==status.procedureSha256){status.state='SOURCE_CHANGED_REQUIRES_REVIEW';break;}
  status.attempts++;status.checkedAt=new Date().toISOString();
  let ready=false;
  try{const response=await fetch(api+'/users/me',{signal:AbortSignal.timeout(15000)});status.apiStatus=response.status;ready=[401,403].includes(response.status);await response.body?.cancel();delete status.error;}
  catch(error){status.apiStatus=null;status.error=error.message;}
  if(ready){
   status.state='RUNNING_UCS';await save();
   const log=await open(join(folder,'background-run-console.log'),'a');
   const code=await new Promise(resolve=>{
    const child=spawn(process.execPath,[join(root,'tools/run-uc-review.js')],{cwd:root,env:{...process.env,UC_REVIEW_EXPECTED_SHA256:status.procedureSha256},stdio:['ignore',log.fd,log.fd],windowsHide:true});
    child.once('error',error=>{status.error=error.message;resolve(1);});child.once('exit',code=>resolve(code??1));
   });
   await log.close();status.exitCode=code;status.state=code===0?'COLLECTED_REQUIRES_TRIAGE':'RUN_FINISHED_WITH_FAILURES_OR_BLOCKERS';
   await buildIndex();break;
  }
  status.state='WAITING_FOR_STAGING';await save();
  const progressPath=join(root,'catalog/reviews/progress.json');
  const progress=await readCheckpoint(progressPath);progress.campaignStatus='WAITING_FOR_STAGING';progress.lastPreflight={checkedAt:status.checkedAt,url:api+'/users/me',status:status.apiStatus,error:status.error};
  await writeCheckpoint(progressPath,progress);
  await buildIndex();
  await new Promise(resolve=>setTimeout(resolve,Math.min(60000,Math.max(0,expires-Date.now()))));
 }
 if(status.state==='WAITING_FOR_STAGING')status.state='EXPIRED_WITHOUT_STAGING';
}catch(error){status.state='WORKER_ERROR';status.error=error.message;process.exitCode=1;}
finally{status.finishedAt=new Date().toISOString();await save();await buildIndex();await lock.close();await rm(lockPath);}
