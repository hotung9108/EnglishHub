import {deep} from './testing-deep-cases-20261124.mjs';
import {extra} from './testing-new-extra-20261124.mjs';
import assert from 'node:assert/strict';
import {mkdir,writeFile,readFile,readdir} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {Builder,By,Key} from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import '../config/runtime.js';
import {FixturePool} from '../common/fixtures/pool.js';
import {UI} from '../common/ui/ui.js';
import {redact} from '../common/runner/core.js';
import {observerScript} from '../common/runner/browser-observer.js';
import {start,submit,essay} from '../common/flows/support/student/attempts.js';
const selected=new Set(process.argv.slice(2));
const output=resolve(process.env.NEW_RETEST_OUTPUT||'reports/testing-new-focused-20261124');await mkdir(output,{recursive:true});const downloads=join(output,'downloads');await mkdir(downloads,{recursive:true});
const secrets=Object.entries(process.env).filter(([k])=>/PASSWORD|TOKEN|SECRET/.test(k)).map(([,v])=>v);
const pool=new FixturePool({apiBase:'https://api-staging.hotung9108.me/api/v1',admin:{email:process.env.SELENIUM_ADMIN_EMAIL,password:process.env.SELENIUM_ADMIN_PASSWORD},output,secrets});
const run={startedAt:new Date().toISOString(),baseUrl:'https://staging.hotung9108.me',results:[]};let driver,ui,current;
const ctx={pool,baseUrl:run.baseUrl,output,test:{id:'FOCUSED24'},step:async(n,f)=>f(),evidence:async(n,d)=>writeFile(join(output,current.id+'-'+n+'.json'),JSON.stringify(redact(d,secrets),null,2))};
async function shot(suffix=''){await writeFile(join(output,current.id+suffix+'.png'),await driver.takeScreenshot(),'base64');}
async function check(task,id,fn){if(selected.size&&!selected.has(task)&&!selected.has(id))return;current={task,id,requirementDecisionIds:({"FE-101":["SRS-UC011"],"FE-107":["SRS-UC001","SRS-UC010"],"FE-99":["SRS-UC006"],"BE-90":["SRS-UC019"],"FE-106":["SRS-UC035"]})[task]||[],startedAt:new Date().toISOString()};const from=pool.events.length;try{current.observed=await fn();current.status='PASSED';}catch(e){current.status=e.name==='TimeoutError'?'UNRESOLVED':'FAILED';current.reason=e.message;}try{current.page=redact(await ui.text('body'),secrets);current.url=await driver.getCurrentUrl();await shot();current.network=await driver.executeScript('return window.__srsNetwork||[]');}catch(e){current.captureError=e.message;}current.events=pool.events.slice(from);current.finishedAt=new Date().toISOString();run.results.push(redact(current,secrets));await writeFile(join(output,'summary.json'),JSON.stringify(redact(run,secrets),null,2));console.log(task,id,current.status,current.reason||'');}
async function selectText(css,startIndex=0,endIndex=10){await driver.executeScript(`const e=document.querySelector(arguments[0]);e.scrollIntoView({block:'center'});const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n,offset=0,a,b,ai,bi;while(n=w.nextNode()){if(!a&&offset+n.length>arguments[1]){a=n;ai=arguments[1]-offset;}if(offset+n.length>=arguments[2]){b=n;bi=arguments[2]-offset;break;}offset+=n.length;}const r=document.createRange();r.setStart(a,ai);r.setEnd(b,bi);const s=getSelection();s.removeAllRanges();s.addRange(r);e.dispatchEvent(new MouseEvent('mouseup',{bubbles:true,clientX:400,clientY:350}));`,css,startIndex,endIndex);}
async function download(pattern,fn){const before=new Set(await readdir(downloads));const begin=Date.now();await fn();let file;await driver.wait(async()=>{file=(await readdir(downloads)).find(n=>!before.has(n)&&pattern.test(n));return !!file;},35000,'Download must complete');const bytes=await readFile(join(downloads,file));return {file,ms:Date.now()-begin,bytes:bytes.length,bom:bytes.subarray(0,3).toString('hex'),text:bytes.toString('utf8')};}
try{
 await pool.init();const options=new chrome.Options().addArguments('--headless=new','--window-size=1440,1000','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream').setUserPreferences({'download.default_directory':downloads,'download.prompt_for_download':false});driver=await new Builder().forBrowser('chrome').setChromeOptions(options).build();ctx.driver=driver;ui=new UI(ctx);await driver.manage().setTimeouts({implicit:0,pageLoad:25000,script:30000});await driver.sendDevToolsCommand('Page.addScriptToEvaluateOnNewDocument',{source:observerScript});
 await deep({check,pool,driver,ui,ctx,shot});
}catch(e){run.setupError=redact(e.message,secrets);console.log('SETUP',run.setupError);}finally{if(driver)await driver.quit();run.cleanupErrors=await pool.cleanup();run.retained=pool.resources.filter(r=>r.state==='ARCHIVED');run.finishedAt=new Date().toISOString();await writeFile(join(output,'summary.json'),JSON.stringify(redact(run,secrets),null,2));console.log(output);}
