// Runs reviewed UCs sequentially. It does not perform AI specification review
// or create new agent sessions. A failed case never stops subsequent UCs.
import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir, open, rm, access } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join, relative } from 'node:path';
import '../config/runtime.js';
import { procedureFingerprint } from '../common/runner/provenance.js';
import { readCheckpoint, writeCheckpoint } from '../common/runner/checkpoint.js';
const root = fileURLToPath(new URL('../', import.meta.url));
const args = process.argv.slice(2);
assert.ok(args.every(a => /^UC\d{3}$/.test(a) || ['--list','--retry'].includes(a)), 'Use UC001 UC002 ... [--list] [--retry]');
const read = async p => JSON.parse(await readFile(join(root, p), 'utf8'));
const progressPath = 'catalog/reviews/progress.json';
const progress = await readCheckpoint(join(root,progressPath)), catalog = await read('catalog/cases.json');
const selected = args.filter(a => a.startsWith('UC'));
for (const uc of selected) assert.ok(progress.items.some(i => i.uc === uc), `Unknown UC ${uc}`);
const queue = progress.items.filter(i => (!selected.length || selected.includes(i.uc)) && i.designStatus === 'CHECKED');
assert.ok(queue.length, 'No reviewed and checked UC selected');
const selection = queue.map(i => ({ uc:i.uc, cases:catalog.cases.filter(c => c.requirement.match(/UC\d{3}/)?.[0] === i.uc && !c.scopeExclusion).map(c => c.id) }));
if (args.includes('--list')) { console.log(JSON.stringify(selection, null, 2)); process.exit(0); }
const folder = join(root, 'reports/uc-review/2026-11-18'); await mkdir(folder, { recursive:true });
const lockPath = join(folder, 'runner.lock');
const lock = await open(lockPath, 'wx');
const save = () => writeCheckpoint(join(root,progressPath),progress);
try {
  await lock.writeFile(JSON.stringify({pid:process.pid,startedAt:new Date().toISOString()}));
  const api = (process.env.SELENIUM_API_BASE_URL || 'https://api-staging.hotung9108.me/api/v1').replace(/\/$/,'');
  assert.equal(new URL(api).hostname, 'api-staging.hotung9108.me');
  const preflight = { checkedAt:new Date().toISOString(), url:api+'/users/me' };
  try { const response = await fetch(preflight.url, {signal:AbortSignal.timeout(15000)}); preflight.status=response.status; preflight.reachable=[401,403].includes(response.status);await response.body?.cancel(); }
  catch (error) { preflight.reachable=false; preflight.error=error.message; }
  const stamp = new Date().toISOString().replace(/[:.]/g,'-');
  await writeFile(join(folder, `preflight-${stamp}.json`), JSON.stringify(preflight,null,2));
  if (!preflight.reachable) {
    progress.campaignStatus='WAITING_FOR_STAGING';
    progress.lastPreflight=preflight;
    for (const item of queue) { item.pendingExecution=true; item.executionBlocker='API preflight unavailable; no new Selenium result was manufactured'; }
    await save(); console.log(JSON.stringify({status:'ENVIRONMENT_BLOCKED',preflight,notExecuted:selection}));
    process.exitCode=2;
  } else {
    const fingerprint=await procedureFingerprint();let unresolved=false,fatalSetup=false,stopped=false;
    if(process.env.UC_REVIEW_EXPECTED_SHA256)assert.equal(fingerprint.sha256,process.env.UC_REVIEW_EXPECTED_SHA256,'Source changed since watcher was started; do not run a different baseline');
    for (const entry of selection) {
      const stopFile=join(folder,'STOP');
      if(await access(stopFile).then(()=>true,()=>false)){stopped=true;progress.campaignStatus='STOPPED_AT_UC_BOUNDARY';break;}
      assert.equal((await procedureFingerprint()).sha256,fingerprint.sha256,'Source changed between UCs; stop before new fixtures');
      const item=progress.items.find(i=>i.uc===entry.uc);
      if (item.latestRun && !args.includes('--retry')) {
        let previous;try{previous=await read(item.latestRun+'/summary.json');}catch{}
        if(previous?.finishedAt&&previous.complete&&previous.procedureSha256===fingerprint.sha256){
          unresolved||=previous.results.some(r=>r.status!=='PASSED');
          console.log(`Preserved ${entry.uc} completed run on the same fingerprint; use --retry for a new run`);continue;
        }
      }
      const runFolder=join(folder, entry.uc, stamp); await mkdir(runFolder,{recursive:true});
      const consoleLog=await open(join(runFolder,'console.log'),'wx');
      item.executionStatus='RUNNING'; progress.currentUC=entry.uc; await save();
      let child;
      try { child=spawnSync(process.execPath,[join(root,'run.js'),...entry.cases],{cwd:root,env:{...process.env,SELENIUM_OUTPUT_DIR:runFolder},stdio:['ignore',consoleLog.fd,consoleLog.fd]}); }
      finally { await consoleLog.close(); }
      try {
        const summary=JSON.parse(await readFile(join(runFolder,'summary.json'),'utf8'));
        assert.ok(summary.finishedAt && summary.complete && summary.results.length===entry.cases.length, 'Incomplete run');
        item.latestRun=relative(root,runFolder).replaceAll('\\','/');item.latestCounts=summary.counts;
        unresolved||=summary.results.some(r=>r.status!=='PASSED')||!!summary.cleanupErrors?.length;
        item.executionStatus=(summary.results.some(r=>r.status==='BLOCKED')||summary.cleanupErrors?.length||item.gaps?.length)?'COMPLETE_WITH_GAPS':'COMPLETE';
        item.pendingExecution=false;
        const mapping=await read('integrations/qase/mapping.json');
        await writeFile(join(runFolder,'qase-results-pending.json'),JSON.stringify({code:'EAM',uc:entry.uc,sourceRunId:summary.runId,procedureSha256:summary.procedureSha256,uploaded:false,results:summary.results.map(r=>({case_id:mapping.cases[r.id],status:r.status.toLowerCase(),time_ms:r.durationMs,defect:false,comment:`${r.id}: ${r.reason||'All implemented assertions completed'}\nSource run ${summary.runId}; procedure ${summary.procedureSha256}. Evidence remains in the local report; no automatic product defect claim.`}))},null,2));
        if(summary.fixtureSetupError){fatalSetup=true;item.executionBlocker=summary.fixtureSetupError;progress.stopReason='Shared fixture setup failed; remaining UCs not attempted to avoid repeated authentication/data writes';}
      } catch (error) { unresolved=true;item.executionStatus='INTERRUPTED';item.executionBlocker=child?.error?.message||error.message; }
      await save();console.log(JSON.stringify({uc:entry.uc,status:item.executionStatus,counts:item.latestCounts}));
      spawnSync(process.execPath,[join(root,'tools/build-uc-review-report.js')],{cwd:root,stdio:'ignore',windowsHide:true});
      if(fatalSetup)break;
    }
    progress.campaignStatus=stopped?'STOPPED_AT_UC_BOUNDARY':fatalSetup?'SHARED_SETUP_BLOCKED':unresolved?'AWAITING_TRIAGE':'FUNCTIONAL_RUN_FINISHED_PENDING_COVERAGE_GAPS_AND_NFR';await save();
    if(unresolved)process.exitCode=1;
  }
} finally { await lock.close(); await rm(lockPath); }
