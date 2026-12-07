import '../config/runtime.js';
import assert from 'node:assert/strict';
import {Builder} from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {FixturePool} from '../common/fixtures/pool.js';
import {executeCase,report,redact} from '../common/runner/core.js';
import {observerScript} from '../common/runner/browser-observer.js';
import {reviews} from '../common/flows/ui-audit.js';

const ids=process.argv.slice(2).filter(x=>!x.startsWith('--'));
for(const id of ids)assert.ok(reviews.some(c=>c.id===id),'Unknown audit case '+id);
const selected=reviews.filter(c=>!ids.length||ids.includes(c.id));
if(process.argv.includes('--list')){console.log(JSON.stringify(selected.map(({procedure,...c})=>c),null,2));process.exit(0);}
const output=fileURLToPath(new URL('../reports/ui-audit-'+new Date().toISOString().replace(/[:.]/g,'-')+'/',import.meta.url));
await mkdir(output,{recursive:true});
const baseUrl='https://staging.hotung9108.me',apiBase='https://api-staging.hotung9108.me/api/v1';
const secrets=Object.entries(process.env).filter(([k])=>/PASSWORD|TOKEN|SECRET/.test(k)).map(([,v])=>v);
const pool=new FixturePool({apiBase,admin:{email:process.env.SELENIUM_ADMIN_EMAIL,password:process.env.SELENIUM_ADMIN_PASSWORD},output,secrets});
const hash=async p=>createHash('sha256').update(await readFile(new URL(p,import.meta.url))).digest('hex');
const run={runId:new Date().toISOString(),baseUrl,apiBase,total:selected.length,results:[],source:{commit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),dirty:true,runnerSha256:await hash('./run-ui-audit.mjs'),procedureSha256:await hash('../common/flows/ui-audit.js')},deployment:{commit:null,note:'Public asset identity is recorded; deployed commit not verified.'},browser:{name:'chrome',viewport:'1366x768'}};
try{const r=await fetch(baseUrl);const html=await r.text();run.deployment={...run.deployment,status:r.status,etag:r.headers.get('etag'),lastModified:r.headers.get('last-modified'),asset:html.match(/src="([^\"]*\/assets\/[^\"]+\.js)"/)?.[1],at:new Date().toISOString()};}catch(e){run.deployment.probeError=e.message;}
let setupError;
try{await pool.init();}catch(e){setupError=redact(e.message,secrets);run.setupError=setupError;}
console.log('AUDIT_OUTPUT '+output);
try{
 for(const c of selected){
  const {procedure,...test}=c;
  const result=await executeCase(test,setupError?{prepare(){throw new Error(setupError);}}:procedure,{output,baseUrl,pool,secrets,buildDriver:async()=>{
   const opts=new chrome.Options().addArguments('--window-size=1366,768','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream');
   if(process.env.SELENIUM_HEADLESS!=='false')opts.addArguments('--headless=new');
   const d=await new Builder().forBrowser('chrome').setChromeOptions(opts).build();await d.manage().setTimeouts({implicit:0,pageLoad:30000,script:30000});
   run.browser.capabilities={version:(await d.getCapabilities()).get('browserVersion')};
   await d.sendDevToolsCommand('Page.addScriptToEvaluateOnNewDocument',{source:observerScript+`\n(()=>{window.__uiAuditBodies=[];const send=XMLHttpRequest.prototype.send;const clean=(v)=>Array.isArray(v)?v.map(clean):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,/password|token|secret|authorization/i.test(k)?'[REDACTED]':clean(x)])):v;XMLHttpRequest.prototype.send=function(body){const req=this.__srsRequest;if(req&&String(req.url).includes('/api/v1/')&&!String(req.url).includes('/auth/')){let value;try{value=clean(JSON.parse(body));}catch{value=body?'[non-JSON body]':null;}window.__uiAuditBodies.push({method:req.method,url:req.url,body:value,at:new Date().toISOString()});}return send.call(this,body);};})();`});return d;
  }});
  run.results.push(result);await report(output,run);console.log(result.status+' '+result.id+' '+(result.reason||''));
 }
}finally{
 run.cleanupErrors=await pool.cleanup();run.retainedFixtures=pool.resources.filter(r=>r.state==='ARCHIVED');run.finishedAt=new Date().toISOString();
 run.status=run.cleanupErrors.length?'CLEANUP_FAILED':run.results.some(r=>r.status==='FAILED')?'FAILED':run.results.some(r=>r.status==='BLOCKED')?'INCOMPLETE':'PASSED';
 await report(output,run);await writeFile(join(output,'provenance.json'),JSON.stringify(redact({source:run.source,deployment:run.deployment,browser:run.browser},secrets),null,2));
 console.log('AUDIT_FINAL '+JSON.stringify({output,status:run.status,cleanupErrors:run.cleanupErrors.length}));
 process.exitCode=run.status==='PASSED'?0:1;
}
