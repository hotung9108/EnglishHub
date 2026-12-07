import {launch} from 'chrome-launcher';
import puppeteer from 'puppeteer-core';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import '../selenium/config/runtime.js';
import {FixturePool} from '../selenium/common/fixtures/pool.js';
import {redact} from '../selenium/common/runner/core.js';
import {escapeHtml as h} from './config.mjs';
const out=resolve(import.meta.dirname,'../reports/lighthouse/followup-20261122-'+Date.now());await mkdir(out,{recursive:true});
const secrets=Object.entries(process.env).filter(([k])=>/PASSWORD|TOKEN|SECRET/.test(k)).map(([,v])=>v).filter(Boolean);
const pool=new FixturePool({apiBase:process.env.SELENIUM_API_BASE_URL||'https://api-staging.hotung9108.me/api/v1',admin:{email:process.env.SELENIUM_ADMIN_EMAIL,password:process.env.SELENIUM_ADMIN_PASSWORD},output:out,secrets});
const base=process.env.SELENIUM_BASE_URL||'https://staging.hotung9108.me';
const run={startedAt:new Date().toISOString(),base,deployedSha:'NOT_VERIFIED',results:[],network:[],interceptions:[],cleanup:{errors:[],remaining:[]},note:'Live staging UI and real API baseline. Fault cases explicitly inject HTTP503 in this browser only, not natural server errors.'};
let chrome,browser,page,failPath;
const save=()=>writeFile(join(out,'summary.json'),JSON.stringify(redact(run,secrets),null,2));
try{
 await pool.login('admin',pool.admin);pool.users.admin=pool.admin;
 pool.users.teacher=await pool.createUser('TEACHER','FollowupTeacher');pool.users.student=await pool.createUser('STUDENT','FollowupStudent');await pool.login('teacher');await pool.login('student');
 const room='PhongQA7429',schedule='T3 - T5 (07:00 - 08:30)',code='ENG-2026-7429';
 const current=await pool.createClass('Current',undefined,{description:`Sĩ số: 25 • ${schedule} • ${room}`,startDate:'2026-11-01',endDate:'2027-01-31',code});
 const past=await pool.createClass('Past',undefined,{description:'Sĩ số: 25 • T7 (09:00 - 10:00) • PhongQA7530',startDate:'2025-01-01',endDate:'2025-06-30'});
 await pool.request('admin','PUT',`/classes/${past.id}`,{status:'COMPLETED'});
 pool.class=current;await pool.member(current.id,pool.users.student.id);const item=await pool.assignment('READING');await pool.submitted(item);
 const readback=await pool.get('admin',`/classes/${current.id}`);await writeFile(join(out,'class-readback.json'),JSON.stringify(readback,null,2));
 chrome=await launch({chromeFlags:['--headless=new']});browser=await puppeteer.connect({browserURL:`http://127.0.0.1:${chrome.port}`});page=await browser.newPage();await page.setViewport({width:1366,height:768});page.setDefaultTimeout(25000);
 await page.setRequestInterception(true);page.on('request',request=>{const path=new URL(request.url()).pathname;if(failPath&&path===failPath&&request.method()==='GET'){run.interceptions.push({path,at:new Date().toISOString(),syntheticStatus:503});request.respond({status:503,contentType:'application/json',headers:{'access-control-allow-origin':base},body:JSON.stringify({error:'Controlled QA fault in this browser'})}).catch(()=>{});}else request.continue().catch(()=>{});});
 page.on('response',response=>{const path=new URL(response.url()).pathname;if(/\/api\/v1\/(classes|submissions)/.test(path))run.network.push({path,query:new URL(response.url()).search,status:response.status(),at:new Date().toISOString(),synthetic:!!failPath&&path===failPath});});
 await page.goto(base+'/login');await page.waitForSelector('#login-email');await page.type('#login-email',pool.users.teacher.email);await page.type('#login-password',pool.users.teacher.password);await page.click('button[type=submit]');await page.waitForFunction(()=>location.pathname.startsWith('/teacher/'));
 const load=async()=>{await page.goto(base+'/teacher/classes',{waitUntil:'domcontentloaded'});await page.waitForSelector('.teacher-class-card',{visible:true});await page.waitForFunction(name=>Array.from(document.querySelectorAll('.teacher-class-card')).some(c=>c.innerText.includes(name)),{},current.name);await page.waitForNetworkIdle({idleTime:400,timeout:7000}).catch(()=>{});};
 const capture=async(id)=>{await page.screenshot({path:join(out,id+'.png'),fullPage:true});return page.evaluate(name=>({url:location.href,text:document.querySelector('main')?.innerText,card:Array.from(document.querySelectorAll('.teacher-class-card')).find(c=>c.innerText.includes(name))?.innerText,classes:Array.from(document.querySelectorAll('.teacher-class-card h3')).map(e=>e.innerText)}),current.name);};
 await load();const baseline=await capture('baseline');
 const termSelect=await page.$('select.select-input');const options=await termSelect.$$eval('option',items=>items.map(e=>({value:e.value,text:e.innerText})));
 const terms=[];for(const option of options){const before=run.network.length;await termSelect.select(option.value);await page.waitForFunction(value=>document.querySelector('select.select-input')?.value===value,{},option.value);terms.push({option,ui:await capture('term-'+option.value),requests:run.network.slice(before)});}
 run.results.push({id:'term-filter',status:'OBSERVED',expected:'Changing academic term should affect displayed term scope if this filter is implemented; exact academic-term boundaries not defined in selected SRS',actual:{options:terms.map(t=>({option:t.option,classes:t.ui.classes,requests:t.requests})),sameClassLists:terms.every(t=>JSON.stringify(t.ui.classes)===JSON.stringify(terms[0].ui.classes))},conclusion:'Report observed behavior separately from requirement acceptance; current/past fixtures use explicit dates, not an invented semester formula.',evidence:options.map(o=>'term-'+o.value+'.png')});
 run.results.push({id:'room-schedule',status:baseline.card.includes(room)&&baseline.card.includes(schedule)?'NOT_REPRODUCED':'REPRODUCED',requirementDecisionIds:['DEC-CLASS-SCHEDULE'],expected:{room,schedule},actual:{savedDescription:readback.description,teacherCard:baseline.card},evidence:['baseline.png','class-readback.json']});
 run.results.push({id:'class-code',status:'OBSERVED',requirementDecisionIds:['DEC-CLASS-CODE-POLICY'],actual:{requestedCode:code,returnedCode:readback.code??null,teacherCard:baseline.card},conclusion:'Inspect whether requested business code is persisted before claiming display-only bug; absence in readback means broader implementation gap.',evidence:['baseline.png','class-readback.json']});
 for(const [id,path] of [['members-error',`/api/v1/classes/${current.id}/members`],['assignments-error',`/api/v1/classes/${current.id}/assignments`],['submissions-error','/api/v1/submissions']]){
  failPath=path;const before=run.interceptions.length;await load();const actual=await capture(id);run.results.push({id,mode:'CONTROLLED_BROWSER_HTTP503',status:run.interceptions.length>before?'OBSERVED':'NOT_EXERCISED',expected:'UI should distinguish failed loading from legitimate zero/empty data',actual:{card:actual.card,visibleError:/không thể|lỗi|thử lại|failed|error|retry/i.test(actual.text),interceptions:run.interceptions.slice(before)},evidence:[id+'.png']});failPath=undefined;
 }
 await load();run.recovery=await capture('recovered');
}catch(e){run.setupError=redact(e.message,secrets);process.exitCode=1;console.error(run.setupError);}
finally{
 if(browser)await browser.disconnect();if(chrome)await chrome.kill();
 try{run.cleanup.errors=await pool.cleanup();}catch(e){run.cleanup.errors.push(redact(e.message,secrets));}
 run.cleanup.remaining=pool.resources.filter(r=>r.state!=='DELETED').map(r=>({type:r.type,id:r.id,state:r.state}));run.finishedAt=new Date().toISOString();await save();
 await writeFile(join(out,'index.html'),`<!doctype html><html lang="vi"><meta charset="utf-8"><title>Kiểm chứng staging 22/11</title><style>body{font:16px system-ui;margin:24px}pre{white-space:pre-wrap;overflow-wrap:anywhere}details{border:1px solid #ccc;padding:12px;margin:12px 0}a{color:#1559a6}</style><h1>Kiểm chứng màn Lớp giáo viên trên staging</h1><p>${h(run.startedAt)} → ${h(run.finishedAt)}. Commit deploy chưa xác định.</p><p>Baseline dùng API thật và UI staging. Các ca HTTP503 là fault injection trong trình duyệt riêng, không phải server staging tự lỗi.</p>${run.setupError?`<p>Lỗi setup: ${h(run.setupError)}</p>`:''}${run.results.map(r=>`<details open><summary>${h(r.id)} — ${h(r.status)}</summary><pre>${h(JSON.stringify(r,null,2))}</pre>${r.evidence.map(f=>`<a href="${h(f)}">${h(f)}</a>`).join(' · ')}</details>`).join('')}<h2>Cleanup</h2><pre>${h(JSON.stringify(run.cleanup,null,2))}</pre><a href="summary.json">Summary JSON</a>`);
 console.log(out);console.log(JSON.stringify({results:run.results.map(r=>({id:r.id,status:r.status})),cleanup:run.cleanup}));
}
