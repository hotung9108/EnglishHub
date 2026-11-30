import '../config/runtime.js';
import {cases} from '../cases/08-nfr/nfr.cases.js';
import {FixturePool} from '../common/fixtures/pool.js';
import {executeCase,report,redact} from '../common/runner/core.js';
import {procedureFingerprint} from '../common/runner/provenance.js';
import {observerScript} from '../common/runner/browser-observer.js';
import {Builder} from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import edge from 'selenium-webdriver/edge.js';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';

const desktopRecheck=process.argv.includes('--desktop-recheck');
const only=process.argv.find(arg=>arg.startsWith('--only='))?.slice(7);
const output=resolve(import.meta.dirname,'../../../production_artifacts/test_reports/USA_MAI_HANDOVER_2026-11-20',only?'layout-desktop-single':desktopRecheck?'layout-desktop-recheck':'layout-supplement-v3');
await mkdir(output,{recursive:true});
const secrets=Object.entries(process.env).filter(([k])=>/PASSWORD|TOKEN|SECRET/.test(k)).map(([,v])=>v);
const pool=new FixturePool({apiBase:'https://api-staging.hotung9108.me/api/v1',admin:{email:process.env.SELENIUM_ADMIN_EMAIL,password:process.env.SELENIUM_ADMIN_PASSWORD},output,secrets});
const selected=[];
if(!desktopRecheck){
for(const browser of ['chrome','edge'])for(const [width,height] of [[360,800],[390,844]])for(const form of ['login','class-step1','class-step2','class','assignment','grading']){
 selected.push({id:`USA05_${browser}_${width}_${form}`,parentId:'NFR_008',title:`Layout ${form}`,requirement:'USA05',requirementDecisionIds:['SRS-USA-05'],variant:{browser,width,height,form,skipInitialLogin:form==='login'},expected:'Actual CSS viewport matches; form controls are not clipped or covered; other screens/tasks remain outside this probe.'});
}
// Recheck desktop login using stable CSS emulation after native window sizing failed.
for(const browser of ['chrome','edge'])for(const [width,height] of [[1366,768],[1920,1080]])selected.push({id:`USA05_${browser}_${width}_login`,parentId:'NFR_008',title:'Login desktop viewport recheck',requirement:'USA05',variant:{browser,width,height,form:'login',skipInitialLogin:true}});
}else{
 for(const [width,height] of [[1366,768],[1920,1080]])for(const form of ['class-step1','class-step2','class','assignment','grading'])selected.push({id:`USA05_edge_${width}_${form}`,parentId:'NFR_008',title:`Edge desktop layout recheck ${form}`,requirement:'USA05',requirementDecisionIds:['SRS-USA-05'],variant:{browser:'edge',width,height,form}});
}
if(only){const filtered=selected.filter(test=>test.id===only);if(!filtered.length)throw new Error('Unknown case '+only);selected.splice(0,selected.length,...filtered);}
const fingerprint=await procedureFingerprint();
const run={runId:'usa-layout-supplement-'+new Date().toISOString(),baseUrl:'https://staging.hotung9108.me',total:selected.length,results:[],procedureSha256:fingerprint.sha256,scope:'Supplementary layout probes; not complete task acceptance'};
const buildDriver=async test=>{
 const b=test.variant.browser;const opts=b==='edge'?new edge.Options():new chrome.Options();opts.addArguments('--headless=new','--window-size=1440,1000');
 const builder=new Builder().forBrowser(b==='edge'?'MicrosoftEdge':'chrome');if(b==='edge')builder.setEdgeOptions(opts);else builder.setChromeOptions(opts);
 const driver=await builder.build();await driver.manage().setTimeouts({pageLoad:25000,script:30000,implicit:0});await driver.sendDevToolsCommand('Page.addScriptToEvaluateOnNewDocument',{source:observerScript});return driver;
};
try{
 await pool.init();
 for(const test of selected){const result=await executeCase(test,cases.NFR_008,{output,baseUrl:run.baseUrl,pool,secrets,buildDriver,variant:test.variant});run.results.push(redact(result,secrets));await report(output,run);console.log(result.status+' '+result.id+' '+(result.reason||''));}
}catch(error){run.setupError=redact(error.message,secrets);process.exitCode=1;}
finally{
 run.cleanupErrors=await pool.cleanup();run.remainingResources=pool.resources.filter(r=>r.state!=='DELETED').map(r=>({type:r.type,id:r.id,state:r.state}));run.finishedAt=new Date().toISOString();await report(output,run);
 if(run.cleanupErrors.length||run.results.some(r=>r.status!=='PASSED'))process.exitCode=1;
 await writeFile(resolve(output,'scope.json'),JSON.stringify({requirement:'USA-05',reference:'RV-USA05-01',limitations:['No completed task validation on all required screens.','No writing/speaking/reading/listening workspaces in this form probe.']},null,2));
}
