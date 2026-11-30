import assert from 'node:assert/strict';
import {mkdir,writeFile,readFile,readdir} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {createHash} from 'node:crypto';
import {Builder,By,Key} from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import '../config/runtime.js';
import {FixturePool} from '../common/fixtures/pool.js';
import {UI} from '../common/ui/ui.js';
import {redact} from '../common/runner/core.js';
import {observerScript} from '../common/runner/browser-observer.js';
import {start,submit,essay,answer,overview,record} from '../common/flows/support/student/attempts.js';
import {openAssignment,reserve,form,creation} from '../common/flows/support/teacher/assignments.js';
import {extra} from './testing-new-extra-20261124.mjs';
import {deep} from './testing-deep-cases-20261124.mjs';
import {editor} from '../common/flows/grading.js';
const selected=new Set(process.argv.slice(2));
const output=resolve(process.env.RETEST_1128_OUTPUT||'../../production_artifacts/test_reports/STAGING_RETEST_2026-11-28/runtime-extra');
await mkdir(output,{recursive:true});const downloads=join(output,'downloads');await mkdir(downloads,{recursive:true});
const secrets=Object.entries(process.env).filter(([k])=>/PASSWORD|TOKEN|SECRET/.test(k)).map(([,v])=>v);
const pool=new FixturePool({apiBase:'https://api-staging.hotung9108.me/api/v1',admin:{email:process.env.SELENIUM_ADMIN_EMAIL,password:process.env.SELENIUM_ADMIN_PASSWORD},output,secrets});
const run={startedAt:new Date().toISOString(),baseUrl:'https://staging.hotung9108.me',results:[]};let driver,ui,current;
const ctx={pool,baseUrl:run.baseUrl,output,test:{id:'RETEST1128'},step:async(n,f)=>f(),evidence:async(n,d)=>writeFile(join(output,current.id+'-'+n+'.json'),JSON.stringify(redact(d,secrets),null,2))};
const inherited=new Set(['writing-teacher-render-and-wordcount','create-module-failure-blocks-publish']);
async function shot(s=''){await writeFile(join(output,current.id+s+'.png'),await driver.takeScreenshot(),'base64');}
async function submitModuleOnly(item,submissionId){
 await ui.button(item.skill==='WRITING'?/^Nộp bài(?:\s*\((?:Submit|Submit Writing)\))?$/i:item.skill==='SPEAKING'?/^Nộp bài(?: Nói)?(?:\s*\(Submit Speaking\))?$/i:/^Hoàn thành & Nộp.*$/i);
 await ctx.evidence('module-click-'+item.skill,{page:await ui.text('body'),errors:await driver.executeScript('return window.__srsErrors||[]'),network:await driver.executeScript('return window.__srsNetwork||[]')});
 await shot('-module-click-'+item.skill);
 let state;try{await ui.confirm(true);}catch(e){state=await pool.get('student',`/submissions/${submissionId}`);if(state.modules.find(m=>m.moduleId===item.moduleId)?.status!=='IN_PROGRESS')return state;throw e;}
 await driver.wait(async()=>{state=await pool.get('student',`/submissions/${submissionId}`);return state.modules.find(m=>m.moduleId===item.moduleId)?.status!=='IN_PROGRESS';},30000,'Module submit must persist');return state;
}
async function check(task,id,fn){
 if(selected.size&&!selected.has(task)&&!selected.has(id))return;
 current={task,id,startedAt:new Date().toISOString(),requirementDecisionIds:task==='BE-91'?['DEC-AUTH-PASSWORD-REUSE','SRS-UC003']:task==='FE-102'?['DEC-AI-WRITING20']:task==='FE-97'?['DEC-SUBMIT-MODULE-ONLY']:task==='FE-108'?['DEC-AI-PERSISTED-RESULT']:['SRS-'+({ 'FE-83':'UC033','FE-94':'UC016','FE-106':'UC035','FE-107':'UC010','FE-109':'USA-05','FE-103':'UC012'}[task]||'UC011')]};
 if(task==='BE-91')current.requirementDecisionIds=['DEC-PASSWORD-NO-REUSE','SRS-UC003'];
 if(task==='FE-102')current.requirementDecisionIds=['DEC-WRITING-SUBMIT20','DEC-WRITING-DOCUMENT-WORDS'];
 const eventStart=pool.events.length;
 try{current.observed=await fn();current.status='PASSED';}catch(e){current.status=e.name==='TimeoutError'?'BLOCKED':'FAILED';current.reason=redact(e.message,secrets);}
 try{current.url=await driver.getCurrentUrl();current.page=redact(await ui.text('body'),secrets);await shot();current.network=await driver.executeScript('return window.__srsNetwork||[]');}catch(e){current.captureError=e.message;}
 current.events=pool.events.slice(eventStart);current.finishedAt=new Date().toISOString();run.results.push(redact(current,secrets));
 await writeFile(join(output,'summary.json'),JSON.stringify(redact(run,secrets),null,2));console.log(task,id,current.status,current.reason||'');
}
try{
 await pool.init();
 const options=new chrome.Options().addArguments('--headless=new','--window-size=1440,1000','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream').setUserPreferences({'download.default_directory':downloads,'download.prompt_for_download':false});
 driver=await new Builder().forBrowser('chrome').setChromeOptions(options).build();ctx.driver=driver;ui=new UI(ctx);await driver.manage().setTimeouts({implicit:0,pageLoad:25000,script:30000});await driver.sendDevToolsCommand('Page.addScriptToEvaluateOnNewDocument',{source:observerScript});
 await check('ENV','deployed-bundle',async()=>{const r=await fetch(run.baseUrl);const html=await r.text();const scripts=[...html.matchAll(/src="([^\"]+\.js)"/g)].map(x=>new URL(x[1],run.baseUrl).href);const bundles=[];for(const url of scripts){const r=await fetch(url);const b=Buffer.from(await r.arrayBuffer());bundles.push({url,status:r.status,bytes:b.length,sha256:createHash('sha256').update(b).digest('hex')});}return {htmlStatus:r.status,htmlSha256:createHash('sha256').update(html).digest('hex'),bundles};});
 for(const role of ['profile','teacher','student'])await check('BE-91','same-password-'+role,async()=>{
  const user=pool.users[role];const same=await pool.request(role,'PATCH','/users/me/password',{currentPassword:user.password,newPassword:user.password},{allowError:true});assert.equal(same.status,400);
  const wrong=await pool.request(role,'PATCH','/users/me/password',{currentPassword:'WrongQa!Password77',newPassword:'NewQa!PassChange789'},{allowError:true});assert.ok([400,401,403].includes(wrong.status));
  const next='ChangedQa!Password987';secrets.push(next);const good=await pool.request(role,'PATCH','/users/me/password',{currentPassword:user.password,newPassword:next},{allowError:true});assert.equal(good.status,200);
  const old=await pool.request(null,'POST','/auth/login',{email:user.email,password:user.password},{allowError:true});assert.equal(old.status,401);user.password=next;await pool.login(role,user);return {role:user.role,same:same.status,wrongCurrent:wrong.status,changed:good.status,oldLogin:old.status,newLogin:200};
 });
 await check('BE-91','module-question-score-boundaries',async()=>{
  const item=await pool.assignment('READING',{status:'DRAFT'}),rows=[];
  for(const value of [0,0.01,100,100.01,1000]){
   const create=await pool.request('teacher','POST',`/assignments/${item.id}/modules`,{skill:'WRITING',taskType:'ESSAY',instructions:'QA score boundary',maxScore:value,orderIndex:10+rows.length},{allowError:true});
   const update=await pool.request('teacher','PUT',`/modules/${item.moduleId}`,{maxScore:value},{allowError:true});
   const question=await pool.request('teacher','PUT',`/questions/${item.questions[0].id}`,{score:value},{allowError:true});
   rows.push({value,create:create.status,update:update.status,question:question.status});
   assert.ok(value>=0.01&&value<=100?[200,201].includes(create.status):create.status===400);
   assert.equal(update.status,value>=0.01&&value<=100?200:400);assert.ok(value<=100?[200,201].includes(question.status):question.status===400);
  }return rows;
 });
 await extra({check:(task,id,fn)=>inherited.has(id)?check(task,id,fn):undefined,pool,driver,ui,ctx,shot});
 await check('FE-94','toolbar-bold-italic-wordcount',async()=>{
  const item=await pool.assignment('WRITING');await ui.login('student');await start(ctx,ui,item);await ui.fill('.writing-textarea','Daily English practice');
  await driver.executeScript('const e=document.querySelector(".writing-textarea");e.focus();e.setSelectionRange(0,5)');await ui.button(/^In đậm/);
  let value=await(await ui.visible('.writing-textarea')).getAttribute('value');assert.match(value,/\*\*Daily\*\*/);
  await driver.executeScript('const e=document.querySelector(".writing-textarea");const i=e.value.indexOf("English");e.focus();e.setSelectionRange(i,i+7)');await(await ui.visible('.writing-textarea')).sendKeys(Key.chord(Key.CONTROL,'i'));
  value=await(await ui.visible('.writing-textarea')).getAttribute('value');assert.match(value,/\*English\*/);const count=await(await ui.visible('.writing-word-count-badge')).getText();assert.match(count,/\b3\b/);await ui.button(/Chế độ xem trước định dạng/);const strong=await driver.executeScript('return [...document.querySelectorAll("main strong")].map(e=>e.textContent)');assert.ok(strong.includes('Daily'));return {value,count,strong};
 });
 await check('FE-83','xlsx-download-and-data',async()=>{
  const item=await pool.assignment('READING');await pool.submitted(item);await ui.login('teacher');await openAssignment(ctx,ui,item);const before=new Set(await readdir(downloads));const t=Date.now();await ui.button(/Xuất danh sách|Export List/i);let file;
  await driver.wait(async()=>{file=(await readdir(downloads)).find(f=>!before.has(f)&&/\.xlsx$/.test(f));return !!file;},10000,'XLSX download');const bytes=await readFile(join(downloads,file));assert.equal(bytes.subarray(0,2).toString(),'PK');assert.ok(bytes.length>1000);return {file,ms:Date.now()-t,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex'),studentName:pool.users.student.fullName,otherName:pool.users.other.fullName,assignmentTitle:item.title};
 });
 for(const words of [19,20,21])await check('FE-102','text-'+words+'-words',async()=>{
  const item=await pool.assignment('WRITING');await ui.login('student');const sub=await start(ctx,ui,item);const text=Array(words).fill('practice').join(' ');await ui.fill('.writing-textarea',text);
  if(words<20){await ui.button(/^Nộp bài/i);await ui.has(/20 từ|20 words|19\/20|tối thiểu/i,'body');assert.ok(!(await pool.get('student',`/submissions/${sub.id}`)).submittedAt);return {words,blocked:true};}
  await submit(ctx,ui,item);const after=await pool.get('student',`/submissions/${sub.id}`);assert.ok(after.submittedAt);return {words,status:after.status,submittedAt:after.submittedAt};
 });
 for(const words of [0,19,20,21])await check('FE-102','txt-'+words+'-words',async()=>{
  const item=await pool.assignment('WRITING');await ui.login('student');const sub=await start(ctx,ui,item);const text=Array(words).fill('practice').join(' '),file=join(output,`fixture-${words}.txt`);await writeFile(file,text);
  const before=pool.events.length;await(await driver.findElement(By.css('input[type=file]'))).sendKeys(file);
  if(words<20){await ui.has(/rỗng|tối thiểu|20 từ|20 words|minimum|0 byte/i,'body');assert.ok(!(await pool.get('student',`/submissions/${sub.id}`)).submittedAt);assert.equal((await driver.findElements(By.css('.writing-file-name'))).length,0);return {words,blocked:true};}
  await ui.has(new RegExp(`fixture-${words}\\.txt`));await submit(ctx,ui,item);const module=await pool.get('student',`/submission-modules/${sub.modules[0].id}`);const actual=await(await fetch(module.answers[0].docDownloadUrl)).text();assert.equal(actual,text);return {words,storedExact:true,submittedAt:(await pool.get('student',`/submissions/${sub.id}`)).submittedAt};
 });
 await check('FE-107','empty-classes-both-roles',async()=>{
  pool.users.emptyteacher=await pool.createUser('TEACHER','EmptyTeacher');await pool.login('emptyteacher');
  const rows=[];for(const role of ['empty','emptyteacher']){await ui.login(role);await ui.open('/'+pool.users[role].role.toLowerCase()+'/classes');const text=await ui.text();rows.push({role:pool.users[role].role,text,contact:/liên hệ|contact/i.test(text)});await shot('-'+role);}await ctx.evidence('both-roles',rows);assert.ok(rows.every(r=>r.contact),'Both roles must have contact guidance when truly no classes');return rows;
 });
 await check('FE-108','assignment-status-filters',async()=>{
  const items=[];for(const status of ['DRAFT','PUBLISHED','CLOSED']){const item=await pool.assignment('READING',{status:status==='CLOSED'?'PUBLISHED':status});if(status==='CLOSED')await pool.request('teacher','PATCH',`/assignments/${item.id}/status`,{status:'CLOSED'});items.push({...item,status});}await ui.login('teacher');await ui.open('/teacher/assignments');await ui.select('.teacher-hero-actions select',pool.class.id);const options=await driver.executeScript('return [...document.querySelectorAll("select")].map(s=>({cls:s.className,options:[...s.options].map(o=>({value:o.value,text:o.text}))}))');await ctx.evidence('filter-options',options);
  let filter;for(const s of await driver.findElements(By.css('select'))){const values=await driver.executeScript('return [...arguments[0].options].map(o=>o.value)',s);if(values.includes('PUBLISHED')&&values.includes('CLOSED')){filter=s;break;}}assert.ok(filter,'Status filter must exist');
  const rows=[];for(const value of ['PUBLISHED','CLOSED','DRAFT']){await driver.executeScript('const e=arguments[0];e.value=arguments[1];e.dispatchEvent(new Event("change",{bubbles:true}))',filter,value);await ui.ready();const page=await ui.text();const matches=items.filter(i=>page.includes(i.title));assert.ok(matches.some(i=>i.status===value));assert.ok(matches.every(i=>i.status===value));rows.push({value,visible:matches.map(i=>i.status)});}return rows;
 });
 await check('FE-109','mobile-pages-and-menu',async()=>{
  const rows=[];for(const role of ['student','teacher']){await ui.login(role);for(const width of [375,390,412,768]){await driver.sendDevToolsCommand('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});for(const route of ['/dashboard','/classes','/assignments']){await ui.open('/'+role+route);const data=await driver.executeScript('return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,buttons:[...document.querySelectorAll("button")].filter(e=>e.getClientRects().length).map(e=>({text:e.innerText,label:e.getAttribute("aria-label"),w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height})),errors:window.__srsErrors}');assert.equal(data.width,width);rows.push({role,route,...data});await shot('-'+role+'-'+width+'-'+route.slice(1));}}}await driver.sendDevToolsCommand('Emulation.clearDeviceMetricsOverride',{});await ctx.evidence('layouts',rows);assert.ok(rows.every(r=>r.scrollWidth<=r.width),'No outer page overflow');return rows;
 });
 await check('FE-106','empty-date-range-and-distribution',async()=>{
  await ui.login('admin');await ui.open('/admin/reports');const dateInputs=await driver.findElements(By.css('input[type=date]'));assert.ok(dateInputs.length>=2);await ui.date(dateInputs[0],'1990-01-01');await ui.date(dateInputs[1],'1990-01-02');await ui.ready();await driver.wait(async()=>/không có.*dữ liệu|chưa có.*dữ liệu|no data/i.test(await ui.text()),10000,'Empty period explanation');const text=await ui.text();await ctx.evidence('empty-period',{text,network:await driver.executeScript('return window.__srsNetwork')});assert.match(text,/mở rộng|điều chỉnh|thay đổi|xóa bộ lọc|expand|adjust|reset/i);return {text};
 });
 await check('FE-103','reading-option-a-real-editor',async()=>{await creation('READING',false,{mcq:true}).run(ctx);return {optionA:'apple',savedAndReadBack:true};});
 await check('FE-97','multimodule-ui-submit-and-finalize',async()=>{
  const item=await pool.assignment('READING',{status:'DRAFT'});const writing=await pool.request('teacher','POST',`/assignments/${item.id}/modules`,{skill:'WRITING',taskType:'ESSAY',orderIndex:2,maxScore:10,instructions:'SRS WRITING: describe daily practice in English.'});await pool.request('teacher','PATCH',`/assignments/${item.id}/status`,{status:'PUBLISHED'});
  await ui.login('student');const sub=await start(ctx,ui,item);await answer(ctx,ui,item);await ui.button(/^Hoàn thành & Nộp/i);await ui.confirm(true);
  let after;await driver.wait(async()=>{after=await pool.get('student',`/submissions/${sub.id}`);return after.modules.find(m=>m.moduleId===item.moduleId).status!=='IN_PROGRESS';},12000);assert.equal(after.status,'IN_PROGRESS');assert.ok(!after.submittedAt);const firstRoute=await driver.getCurrentUrl();await ctx.evidence('after-reading',{firstRoute,after});await shot('-after-reading');
  await ui.path(`/student/assignments/${item.id}/overview`);await ui.ready();
  await ui.button(/^Tiếp tục làm$/i);await ui.visible('.writing-textarea');await ui.fill('.writing-textarea',essay);
  await submitModuleOnly({...item,skill:'WRITING',moduleId:writing.id},sub.id);let dialog;
  await driver.wait(async()=>{after=await pool.get('student',`/submissions/${sub.id}`);return after.modules.every(m=>['SUBMITTED','GRADED'].includes(m.status));},15000);assert.ok(!after.submittedAt,'Modules completed must not finalize assignment by themselves');await overview(ctx,ui,item);await ui.button(/^Xác nhận Nộp toàn bộ bài tập/i);dialog=await driver.findElements(By.css('[role=dialog],.modal-overlay'));if(dialog.length)await ui.confirm(true);
  await driver.wait(async()=>{after=await pool.get('student',`/submissions/${sub.id}`);return !!after.submittedAt;},15000);assert.equal(after.status,'SUBMITTED');return {firstRoute,final:after};
 });
 for(const ext of ['pdf','docx'])for(const words of [0,19,20,21])await check('FE-102',`${ext}-${words}-word-content`,async()=>{
  const file=resolve('../../production_artifacts/test_reports/STAGING_RETEST_2026-11-28/fixtures',`${words}-words.${ext}`);const bytes=await readFile(file);assert.ok(bytes.length>1024,'Binary content fixture must exceed 1KB to isolate word validation');
  const item=await pool.assignment('WRITING');await ui.login('student');const sub=await start(ctx,ui,item);await(await driver.findElement(By.css('input[type=file]'))).sendKeys(file);await ui.ready();
  const selected=await driver.findElements(By.css('.writing-file-name'));if(!selected.length){await ctx.evidence('binary-content',{words,ext,bytes:bytes.length,accepted:false,page:await ui.text('body')});assert.ok(words<=20,'21-word document must be accepted');return {words,ext,bytes:bytes.length,rejected:true};}
  await submit(ctx,ui,item);const after=await pool.get('student',`/submissions/${sub.id}`);await ctx.evidence('binary-content',{words,ext,bytes:bytes.length,accepted:true,after});assert.ok(words>20,`${ext.toUpperCase()} with ${words} words was accepted and submitted despite explicit >20-word document rule`);return {words,ext,bytes:bytes.length,status:after.status};
 });
 for(const skill of ['READING','LISTENING','WRITING','SPEAKING'])await check('FE-109','mobile-exam-'+skill,async()=>{
  const item=await pool.assignment(skill);await ui.login('student');await driver.sendDevToolsCommand('Emulation.setDeviceMetricsOverride',{width:375,height:812,deviceScaleFactor:1,mobile:false});let sub;
  if(skill==='READING'){await overview(ctx,ui,item);await(await ui.visible('.overview-cta-btn')).click();await ui.button(/^Câu hỏi|^Questions/i);await ui.visible('.exam-short-answer-input');sub=(await pool.get('student',`/submissions?assignmentId=${item.id}&limit=100`)).data.find(s=>s.status==='IN_PROGRESS');}else sub=await start(ctx,ui,item);const layouts=[];
  for(const width of [375,390,412,768]){await driver.sendDevToolsCommand('Emulation.setDeviceMetricsOverride',{width,height:812,deviceScaleFactor:1,mobile:false});const m=await driver.executeScript('return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,targets:[...document.querySelectorAll("main button,main input")].filter(e=>e.getClientRects().length).map(e=>({tag:e.tagName,text:e.innerText,label:e.getAttribute("aria-label"),width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height}))}');assert.equal(m.width,width);layouts.push(m);await shot('-'+width);}
  await ctx.evidence('exam-layouts',layouts);
  if(skill==='WRITING')await ui.fill('.writing-textarea',essay);else if(skill==='SPEAKING')await record(ctx,ui);else await answer(ctx,ui,item);
  let result=await submitModuleOnly(item,sub.id);if(!result.submittedAt){await ui.open(`/student/assignments/${item.id}/overview`);result=await pool.get('student',`/submissions/${sub.id}`);if(!result.submittedAt){await ui.button(/^Xác nhận Nộp toàn bộ bài tập/i);await ui.confirm(true);await driver.wait(async()=>{result=await pool.get('student',`/submissions/${sub.id}`);return !!result.submittedAt;},20000);}}
  assert.ok(result.submittedAt);await driver.sendDevToolsCommand('Emulation.clearDeviceMetricsOverride',{});assert.ok(layouts.every(x=>x.scrollWidth<=x.width),'Exam must not overflow outer viewport');return {skill,layouts,status:result.status,submittedAt:result.submittedAt};
 });
 await check('FE-109','mobile-menu-and-touch-targets',async()=>{
  await ui.login('student');await driver.sendDevToolsCommand('Emulation.setDeviceMetricsOverride',{width:375,height:812,deviceScaleFactor:1,mobile:false});await ui.open('/student/dashboard');const toggle=await ui.visible('button[aria-label="Toggle navigation menu"]');await toggle.click();
  const close=await ui.visible('button[aria-label="Close sidebar"]');await close.click();await toggle.click();const link=await ui.visible('aside a[href="/student/classes"],nav a[href="/student/classes"]');await link.click();await ui.path('/student/classes');
  const snapshot=await driver.executeScript('const toggle=document.querySelector("button[aria-label=\\"Toggle navigation menu\\"]");return {expanded:toggle?.getAttribute("aria-expanded"),buttons:[...document.querySelectorAll("main button")].filter(e=>e.getClientRects().length).map(e=>({text:e.innerText,label:e.getAttribute("aria-label"),width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height}))}');await ctx.evidence('menu-and-targets',snapshot);await driver.sendDevToolsCommand('Emulation.clearDeviceMetricsOverride',{});return snapshot;
 });
 await check('FE-106','pm-identity-and-classcode-readback',async()=>{
  const student=await pool.get('admin',`/admin/users/${pool.users.student.id}`);const cls=await pool.get('admin',`/classes/${pool.class.id}`);const candidates=await pool.get('teacher',`/classes/${pool.class.id}/candidates?page=1&limit=1&q=${encodeURIComponent(pool.users.empty.email)}`);const value={student,cls,candidates};await ctx.evidence('pm-readback',value);return value;
 });
 await check('BE-93/FE-110','class-code-auto-custom-readback',async()=>{
  const autoA=await pool.createClass('CodeAutoA'),autoB=await pool.createClass('CodeAutoB'),customCode='QA-'+Date.now().toString().slice(-9),custom=await pool.createClass('CodeCustom',pool.users.teacher.id,{code:customCode});
  const values=[];for(const c of [autoA,autoB,custom])values.push(await pool.get('admin',`/classes/${c.id}`));await ctx.evidence('codes',values);assert.ok(values[0].code);assert.ok(values[1].code);assert.notEqual(values[0].code,values[1].code);assert.equal(values[2].code,customCode);
  await ui.login('admin');await ui.open(`/admin/classes/${custom.id}`);await ui.has(new RegExp(customCode));await driver.navigate().refresh();await ui.ready();await ui.has(new RegExp(customCode));return {values,persistedAfterReload:true};
 });
 await check('FE-111','locked-badge-across-accounts-and-profiles',async()=>{
  const teacher=await pool.createUser('TEACHER','LockedBadgeTeacher');await pool.request('admin','PATCH',`/admin/users/${teacher.id}/status`,{status:'LOCKED'});await ui.login('admin');const rows=[];
  for(const [user,detail,list] of [[pool.users.locked,'students','students'],[teacher,'teachers','teachers']]){
   await ui.open('/admin/accounts');await ui.fill('main input[type=text]',user.email);await ui.ready();let text=await ui.text();await shot('-accounts-'+detail);rows.push({role:user.role,route:'/admin/accounts',text});assert.match(text,/Bị khóa/);assert.doesNotMatch(text,/Đã khóa/);
   await ui.open(`/admin/${detail}/${user.id}`);text=await ui.text();await shot('-detail-'+detail);rows.push({role:user.role,route:`/admin/${detail}/${user.id}`,text});assert.match(text,/Bị khóa/);assert.doesNotMatch(text,/Đã khóa/);
   await ui.open('/admin/'+list);await ui.fill('main input[type=text]',user.email);await ui.ready();await ui.has(new RegExp(user.fullName));text=await ui.text();await shot('-list-'+detail);rows.push({role:user.role,route:'/admin/'+list,text});assert.match(text,/Bị khóa/);assert.doesNotMatch(text,/Đã khóa/);
  }await ctx.evidence('badge-pages',rows);return rows;
 });
 for(const skill of ['READING','LISTENING','WRITING','SPEAKING'])await check('FE-112','normalized-score-'+skill,async()=>{
  const item=await pool.assignment(skill,{status:'DRAFT'});await pool.request('teacher','PUT',`/modules/${item.moduleId}`,{maxScore:20});await pool.request('teacher','PATCH',`/assignments/${item.id}/status`,{status:'PUBLISHED'});const sub=await pool.submitted(item);const grade=await pool.get('teacher',`/submission-modules/${sub.submissionModuleId}/grading`);await pool.request('teacher','PUT',`/gradings/${grade.id}`,{finalScore:10,finalFeedback:'QA normalized 10 of 20 = 5 of 10',note:'QA normalization fixture'});
  await ui.login('student');await ui.open(`/student/submissions/${sub.submissionId}`);const text=await ui.text();await shot('-student');const saved=await pool.get('teacher',`/gradings/${grade.id}`);await ui.login('teacher');await editor(ctx,ui,{item,...sub,grading:saved});const teacherText=await ui.text();await shot('-teacher');const value={skill,grade:saved,text,teacherText};await ctx.evidence('normalized',value);assert.match(text,/5[.,]0\s*\/\s*10(?:[.,]0)?/);assert.match(text,/10\s*\/\s*20/);assert.match(teacherText,/5[.,]0\s*\/\s*10(?:[.,]0)?/,'Teacher grading studio must also show normalized 5.0/10 for raw 10/20');return value;
 });
 await check('BE-92','seed-cleanup-runtime-inventory',async()=>{
  const users=await pool.get('admin','/admin/users?page=1&limit=100'),classes=await pool.get('admin','/classes?page=1&limit=100');const inventory={users:users.pagination,classes:classes.pagination,oldQaUsers:users.data.filter(u=>/^sel/.test(u.email)).map(u=>({id:u.id,email:u.email})),fixturePrefix:pool.prefix};await ctx.evidence('seed-inventory',inventory);return inventory;
 });
}catch(e){run.setupError=redact(e.stack||e.message,secrets);console.log('SETUP',run.setupError);}finally{
 if(driver)await driver.quit();run.cleanupErrors=await pool.cleanup();run.retained=pool.resources.filter(r=>r.state==='ARCHIVED');run.finishedAt=new Date().toISOString();await writeFile(join(output,'summary.json'),JSON.stringify(redact(run,secrets),null,2));console.log(output);
}
