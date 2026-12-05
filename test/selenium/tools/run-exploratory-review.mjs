import '../config/runtime.js';
import {Builder,By,Key,until} from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {createInterface} from 'node:readline';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {FixturePool} from '../common/fixtures/pool.js';
import {Blocked,executeCase,redact,report} from '../common/runner/core.js';
import {observerScript} from '../common/runner/browser-observer.js';
import {UI} from '../common/ui/ui.js';
import {reviews} from '../common/flows/ui-audit.js';

// Exploratory execution: a reviewer reads each screenshot/state before advancing.
// The canonical catalog and past results are never rewritten.
const baseUrl='https://staging.hotung9108.me';
const apiBase='https://api-staging.hotung9108.me/api/v1';
const selected=process.argv.slice(2);
if(!selected.length||selected.some(id=>!reviews.some(r=>r.id===id)))throw new Error('Supply reviewed case IDs explicitly');
const output=fileURLToPath(new URL('../../../production_artifacts/test_reports/UI_EXPLORATORY_20261203/'+new Date().toISOString().replace(/[:.]/g,'-')+'/',import.meta.url));
await mkdir(output,{recursive:true});
const secrets=Object.entries(process.env).filter(([k])=>/PASSWORD|TOKEN|SECRET/.test(k)).map(([,v])=>v);
const pool=new FixturePool({apiBase,admin:{email:process.env.SELENIUM_ADMIN_EMAIL,password:process.env.SELENIUM_ADMIN_PASSWORD},output,secrets});
const hash=async p=>createHash('sha256').update(await readFile(new URL(p,import.meta.url))).digest('hex');
const run={runId:new Date().toISOString(),clientDate:'2026-12-03',mode:'STEPWISE_EXPLORATORY_SELENIUM_WITH_REVIEWER',baseUrl,apiBase,total:selected.length,results:[],source:{commit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),runnerSha256:await hash('./run-exploratory-review.mjs'),procedureSha256:await hash('../common/flows/ui-audit.js'),dirty:true},deployment:{commit:'NOT_VERIFIED'},interaction:'Native WebDriver click/sendKeys for text inputs; file input sendKeys; date helper from existing procedure',browser:{name:'chrome',headless:false,requestedWindow:'1366x768'}};
let driver,waiting=null,stop=false,checkpoint=0;
const emit=x=>console.log(JSON.stringify(redact(x,secrets)));
async function snapshot(label){
  if(!driver)return;
  const safe=String(label).replace(/[^a-z0-9_-]/gi,'_').slice(0,95);
  const state=await driver.executeScript(`return {url:location.href,title:document.title,viewport:{width:innerWidth,height:innerHeight},text:(document.querySelector('main')||document.body).innerText,controls:[...document.querySelectorAll('main input,main textarea,main select,main button,main a,form input,form button,[role=dialog] button')].filter(e=>e.getClientRects().length).map(e=>({tag:e.tagName,type:e.type,id:e.id,placeholder:e.placeholder,label:e.innerText?.trim(),ariaLabel:e.getAttribute('aria-label'),href:e.getAttribute('href'),value:e.type==='password'?'[REDACTED]':e.value,disabled:e.disabled,readOnly:e.readOnly})),requests:(window.__srsNetwork||[]).map(x=>({method:x.method,path:x.path,status:x.status}))}`);
  await writeFile(join(output,safe+'.json'),JSON.stringify(redact(state,secrets),null,2));
  await driver.executeScript(`document.querySelectorAll('input[type=password]').forEach(e=>e.style.webkitTextSecurity='disc')`);
  await writeFile(join(output,safe+'.png'),await driver.takeScreenshot(),'base64');
  emit({event:'SNAPSHOT',label:safe,path:join(output,safe+'.png'),state});
}
const rl=createInterface({input:process.stdin});
rl.on('line',async line=>{
 try{
  if(line.trim()==='continue'){if(waiting){const resolve=waiting;waiting=null;resolve();}else emit({event:'NOT_PAUSED'});return;}
  if(line.trim()==='stop'){stop=true;if(waiting){const resolve=waiting;waiting=null;resolve();}return;}
  const cmd=JSON.parse(line);
  if(!waiting)throw new Error('Extra commands allowed only at a paused checkpoint');
  if(cmd.op==='inspect')emit({event:'READ_ONLY_INSPECTION',value:await driver.executeScript(cmd.script)});
  else if(cmd.op==='snapshot')await snapshot('review-extra-'+(++checkpoint));
  else if(cmd.op==='fill'){const ui=new UI({driver,pool,baseUrl});await ui.fill(cmd.css,cmd.value);await snapshot('review-fill-'+(++checkpoint));}
  else if(cmd.op==='click'){const ui=new UI({driver,pool,baseUrl});await ui.button(new RegExp(cmd.text),cmd.scope||'main');await snapshot('review-click-'+(++checkpoint));}
  else throw new Error('Supported commands: continue, stop, inspect, snapshot, fill, click');
 }catch(e){emit({event:'COMMAND_ERROR',error:e.message});}
});
async function pause(ctx,description){
 const label=ctx.test.id+'-review-'+String(++checkpoint).padStart(3,'0');
 await snapshot(label);
 emit({event:'REVIEW_REQUIRED',caseId:ctx.test.id,description,checkpoint,label});
 await new Promise(resolve=>{waiting=resolve;});
 if(stop)throw new Blocked('Reviewer stopped at a checkpoint; preserve evidence and cleanup owned fixtures.');
}
// Native typing exercises the real keyboard/input handling rather than setting React state.
UI.prototype.fill=async function(css,value){
 const el=await this.visible(css);await this.driver.wait(until.elementIsEnabled(el),this.timeout);
 await this.driver.executeScript('arguments[0].scrollIntoView({block:"center"})',el);
 await el.click();await el.sendKeys(Key.chord(Key.CONTROL,'a'),String(value),Key.TAB);
 const actual=await el.getAttribute('value');
 if(actual!==String(value))throw new Blocked('INPUT_PROCEDURE_REVIEW: native typing did not retain requested value for '+css+'; inspect UI before proceeding.');
 return el;
};
try{
 const response=await fetch(baseUrl,{signal:AbortSignal.timeout(20000)});const html=await response.text();
 run.deployment={commit:'NOT_VERIFIED',status:response.status,asset:html.match(/src="([^\"]*\/assets\/[^\"]+\.js)"/)?.[1],etag:response.headers.get('etag'),at:new Date().toISOString()};
 emit({event:'OUTPUT',path:output,deployment:run.deployment});
 await pool.init();
 emit({event:'FIXTURES_READY',prefix:pool.prefix,classId:pool.class.id,users:Object.fromEntries(['teacher','student','empty','other'].map(k=>[k,{id:pool.users[k].id,role:pool.users[k].role}]))});
 for(const id of selected){
  if(stop)break;
  const original=reviews.find(r=>r.id===id),{procedure,...test}=original;
  const gated={...procedure,run:async(ctx,fixture)=>{
   const step=ctx.step;
   ctx.step=async(description,action)=>{
    if(description==='Final consistency: published grading and submission status agree'){
     await ctx.evidence('oracle-review-480',{issue:'https://github.com/hotung9108/EnglishHub/issues/480',observedParent:ctx.result.journey?.parentStatus,verdict:'NOT_VERIFIED',reason:'Do not impose parent=GRADED without a contract. Existing history is unchanged.'});
     throw new Blocked('ORACLE_REVIEW_480: behavioural checkpoints completed; parent enum requires contract review, not an automatic product failure.');
    }
    const result=await step(description,action);await pause(ctx,description);return result;
   };
   await procedure.run(ctx,fixture);
  }};
  const result=await executeCase(test,gated,{output,baseUrl,pool,secrets,buildDriver:async()=>{
   const opts=new chrome.Options().addArguments('--window-size=1366,768','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream');
   driver=await new Builder().forBrowser('chrome').setChromeOptions(opts).build();
   await driver.manage().setTimeouts({implicit:0,pageLoad:30000,script:30000});
   run.browser.version=(await driver.getCapabilities()).get('browserVersion');
   await driver.sendDevToolsCommand('Page.addScriptToEvaluateOnNewDocument',{source:observerScript});
   return driver;
  }});
  driver=null;run.results.push(result);await report(output,run);emit({event:'CASE_COMPLETE',caseId:id,status:result.status,reason:result.reason});
 }
}catch(e){run.setupError=redact(e.message,secrets);emit({event:'RUN_ERROR',error:run.setupError});}
finally{
 waiting=null;run.cleanupErrors=await pool.cleanup();run.retainedFixtures=pool.resources.filter(r=>r.state==='ARCHIVED');run.finishedAt=new Date().toISOString();
 run.status=run.setupError?'BLOCKED':run.cleanupErrors.length?'CLEANUP_FAILED':run.results.some(r=>r.status==='FAILED')?'FAILED':run.results.some(r=>r.status==='BLOCKED')?'INCOMPLETE':run.results.length===run.total?'PASSED':'INCOMPLETE';
 await report(output,run);await writeFile(join(output,'provenance.json'),JSON.stringify(redact({source:run.source,deployment:run.deployment,browser:run.browser,clientDate:run.clientDate},secrets),null,2));
 emit({event:'FINISHED',output,status:run.status,cleanupErrors:run.cleanupErrors.length,retainedFixtures:run.retainedFixtures});rl.close();
 process.exitCode=run.status==='PASSED'?0:1;
}
