// Execute the independent PM acceptance checklist with isolated staging data.
// This supplements Selenium; it never rewrites the manual definitions or old results.
import '../selenium/config/runtime.js';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdir,readFile,writeFile,readdir} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {FixturePool} from '../selenium/common/fixtures/pool.js';
import {executeCase,report,Blocked,redact} from '../selenium/common/runner/core.js';
import {scenario,UI} from '../selenium/common/ui/ui.js';
import {observerScript} from '../selenium/common/runner/browser-observer.js';
import {members,openClass,classForm,reserveClass,classRead} from '../selenium/common/flows/management.js';
import {classProgress,gradingFixture,editor,grade} from '../selenium/common/flows/grading.js';
import {readUser} from '../selenium/common/flows/support/admin/accounts.js';
import {businessDate} from '../selenium/common/time.js';
import {createHash} from 'node:crypto';
const require=createRequire(new URL('../selenium/package.json',import.meta.url));
const {Builder,By}=require('selenium-webdriver');
const chrome=require('selenium-webdriver/chrome.js');
const output=resolve(process.argv[2]||`test/selenium/reports/acceptance-pm-${Date.now()}`);
await mkdir(output,{recursive:true});
assert.equal((await readdir(output)).length,0,'Use a new empty output directory; historical runs are immutable');
await writeFile(join(output,'procedure.mjs'),await readFile(new URL(import.meta.url)));
assert.equal(new URL(process.env.SELENIUM_API_BASE_URL||'https://api-staging.hotung9108.me/api/v1').hostname,'api-staging.hotung9108.me');
const baseUrl='https://staging.hotung9108.me';
const secrets=Object.entries(process.env).filter(([k])=>/PASSWORD|TOKEN|SECRET/.test(k)).map(([,v])=>v);
const pool=new FixturePool({apiBase:'https://api-staging.hotung9108.me/api/v1',admin:{email:process.env.SELENIUM_ADMIN_EMAIL,password:process.env.SELENIUM_ADMIN_PASSWORD},output,secrets});
const allDefinitions=JSON.parse(await readFile(new URL('../manual/pm-decisions-2026-11-21/cases.json',import.meta.url),'utf8')).cases;
const selection=process.argv.slice(3);for(const id of selection)assert.ok(allDefinitions.some(c=>c.id===id),`Unknown checklist ID ${id}`);
const definitions=allDefinitions.filter(c=>!selection.length||selection.includes(c.id));
const run={runId:new Date().toISOString(),baseUrl,total:definitions.length,source:{checklist:'test/manual/pm-decisions-2026-11-21/cases.json'},results:[],procedureSha256:createHash('sha256').update(await readFile(new URL(import.meta.url))).digest('hex')};
const search='input[placeholder^="Tìm kiếm học viên theo tên"],input[placeholder^="Search by name, email, student ID"]';
async function field(ctx,pattern){return ctx.driver.executeScript(`const label=[...document.querySelectorAll('main label,[role=dialog] label')].find(e=>new RegExp(arguments[0],'i').test(e.textContent));return label?(label.htmlFor?document.getElementById(label.htmlFor):label.parentElement.querySelector('input')):null;`,pattern);}
async function controlSnapshot(ctx){return ctx.driver.executeScript(`return {url:location.href,text:document.querySelector('main')?.innerText,controls:[...document.querySelectorAll('main input,main button,main select')].map(e=>({tag:e.tagName,type:e.type,text:e.innerText,placeholder:e.placeholder,value:e.type==='password'?'[REDACTED]':e.value}))}`);}
async function picker(ctx,ui){await members(ctx,ui);await ui.button(/^(Chọn học viên có sẵn|Thêm học viên|Thêm học viên có sẵn|Add Student|Select Existing Students)$/i);await ui.visible(search);await ctx.driver.wait(async()=>{const events=await ctx.driver.executeScript('return window.__srsNetwork');return events.some(r=>r.path===`/api/v1/classes/${pool.class.id}/candidates`&&r.status===200);},15000,'Initial candidate page must finish before testing search or pagination');await ui.ready();}
let dataset;
async function beyond100(ctx){
 if(dataset)return dataset;
 const users=[];
 for(let i=0;i<102;i++)users.push(await pool.createUser('STUDENT',`Picker${String(i).padStart(3,'0')}`));
 const first=await pool.get('admin',`/classes/${pool.class.id}/candidates?page=1&limit=100`);
 const target=users.find(u=>!first.data.some(x=>x.id===u.id));
 if(!target)throw new Blocked('Could not establish a dedicated student outside the first 100 returned users');
 const actual=await readUser(ctx,target);
 dataset={users,target:{...target,...actual},firstPageIds:first.data.map(u=>u.id),pagination:first.pagination};
 await ctx.evidence('outside-first-100-fixture',{targetId:target.id,firstPageIds:dataset.firstPageIds,createdIds:users.map(u=>u.id),pagination:first.pagination});
 return dataset;
}
async function selectTarget(ctx,ui,target){
 const labels=await ctx.driver.findElements(By.css('input[type=checkbox]'));
 let chosen;
 for(const checkbox of labels){const card=await checkbox.findElement(By.xpath('./parent::div/parent::div'));if((await card.getText()).includes(target.email)){chosen=card;break;}}
 assert.ok(chosen,'Exact dedicated target must be selectable');await chosen.click();await ui.button(/^(Thêm 1 học viên vào lớp|Add 1 to Class)$/i,'main');
 await ctx.driver.wait(async()=>(await pool.get('admin',`/classes/${pool.class.id}/members`)).data.some(m=>m.studentId===target.id),10000);
 const roster=await pool.get('admin',`/classes/${pool.class.id}/members`);const member=roster.data.find(m=>m.studentId===target.id);await ctx.evidence('selected-target-readback',member);
 await pool.request('admin','DELETE',`/classes/${pool.class.id}/members/${member.memberId}`);
}
async function gradebook(ctx,ui){await classProgress(ctx,ui);await ui.button(/^Sổ điểm & Học viên|^Gradebook & Students|^(Bảng điểm|Sổ điểm|Gradebook|Grades)$/i);await ui.ready();}
let scoreData;
async function rawScore(ctx){
 if(scoreData)return scoreData;
 const item=await pool.assignment('READING',{status:'DRAFT',questions:0});
 await pool.request('teacher','PUT',`/modules/${item.moduleId}`,{maxScore:20});
 const qs=[];for(let i=0;i<20;i++)qs.push(await pool.request('teacher','POST',`/modules/${item.moduleId}/questions`,{content:`Acceptance ${i+1}`,questionType:'SHORT_ANSWER',correctAnswer:{correctAnswer:'apple'},score:1,orderIndex:i+1}));
 await pool.request('teacher','PATCH',`/assignments/${item.id}/status`,{status:'PUBLISHED'});
 const sub=await pool.request('student','POST',`/assignments/${item.id}/submissions`);const module=sub.modules.find(m=>m.moduleId===item.moduleId);
 await pool.request('student','POST',`/submission-modules/${module.id}/submit`,{answers:qs.map((q,i)=>({questionId:q.id,content:{text:i<17?'apple':'wrong'}}))});
 await pool.request('student','POST',`/submissions/${sub.id}/submit`);
 const grading=await pool.get('teacher',`/submission-modules/${module.id}/grading`);
 scoreData={item,submissionId:sub.id,submissionModuleId:module.id,grading,expectedRaw:17,expectedMax:20,expectedNormalized:8.5};
 await ctx.evidence('score-oracle',scoreData);return scoreData;
}
async function scoreEvidence(ctx,ui,data){
 const evidence=await controlSnapshot(ctx);await ctx.evidence('score-display',{...evidence,assignmentId:data.item.id,submissionId:data.submissionId,expected:{raw:17,max:20,normalized:8.5}});
 const rows=await ctx.driver.findElements(By.css('main tbody tr'));let exact;
 for(const row of rows){const text=await row.getText();if(text.includes(data.item.title)||text.includes(pool.users.student.fullName)){exact=row;break;}}
 const text=exact?await exact.getText():await ui.text();await ctx.evidence('exact-score-row',{text,matched:!!exact});
 assert.match(text,/8[.,]5/,'Dedicated 17/20 result row must show normalized 8.5/10; a matching dashboard average is insufficient');
 const cells=exact?await exact.findElements(By.css('td')):[];const details=[];for(const cell of cells)details.push({text:await cell.getText(),style:await ctx.driver.executeScript('const s=getComputedStyle(arguments[0]);return {fontSize:s.fontSize,fontWeight:s.fontWeight,color:s.color}',cell)});await ctx.evidence('score-visual-hierarchy',details);
}
const cases={
 PM_MAN_001:scenario('admin',async(ctx,ui)=>{await ctx.step('Create custom class code and read back after reload',async()=>{
  const resource=await reserveClass(ctx);await ui.nav('/admin/classes');await ui.button(/^(Tạo lớp học mới|Tạo lớp mới|Create New Class)$/i);await ui.visible('main form');
  const input=await field(ctx,'Mã.*lớp|Class Identifier|Class Code');await ctx.evidence('class-form',await controlSnapshot(ctx));assert.ok(input,'Class creation must expose editable class code');
  const code=pool.prefix+'-A';await input.clear();await input.sendKeys(code);const textFields=await ctx.driver.findElements(By.css('main form input[type=text]'));for(const f of textFields)if(await f.getId()!==await input.getId()){await f.sendKeys(resource.name);break;}const dates=await ctx.driver.findElements(By.css('main input[type=date]'));await ui.date(dates[0],businessDate(-1));await ui.date(dates[1],businessDate(30));await ui.button(/^(Tiếp theo|Tiếp tục|Next|Continue)/i);await ui.button(/^(Đổi giáo viên|Change|-- Tìm và chọn Giảng viên phụ trách --|-- Search & Select Instructor --)$/i);await ui.fill('input[placeholder="Tìm theo tên, email hoặc mã GV..."],input[placeholder="Search by name, email or code..."]',pool.users.teacher.email);const option=await ctx.driver.wait(async()=>{for(const e of await ctx.driver.findElements(By.css('main div[role=option],main div.cursor-pointer')))if((await e.getText()).includes(pool.users.teacher.email))return e;return false;},10000);await option.click();await ui.button(/^(Tiếp theo|Tiếp tục|Next|Continue)/i);await(await ui.visible('main button[type=submit]')).click();await ui.path('/admin/classes');const created=await classRead(ctx,resource);await ctx.evidence('created-class',created);
  assert.equal(created.classCode??created.code,code);await openClass(ctx,ui,created);await ui.button(/^(Cài đặt lớp học|Cài đặt|Class Settings|Settings)$/i);const edit=await field(ctx,'Mã.*lớp|Class Identifier|Class Code');assert.ok(edit,'Settings must expose editable class code');await edit.clear();await edit.sendKeys(code+'B');await ui.button(/^(Lưu thay đổi lớp học|Save Changes)$/i);await ctx.driver.navigate().refresh();assert.equal((await pool.get('admin',`/classes/${created.id}`)).classCode??(await pool.get('admin',`/classes/${created.id}`)).code,code+'B');
 });}),
 PM_MAN_002:scenario('teacher',async(ctx,ui)=>{await ctx.step('Inspect authorized teacher class settings and custom code',async()=>{await classProgress(ctx,ui);await ctx.evidence('teacher-class-actions',await controlSnapshot(ctx));const buttons=await ctx.driver.findElements(By.xpath('//main//button[contains(.,"Cài đặt") or contains(.,"Settings") or contains(.,"Chỉnh sửa") or contains(.,"Edit")]'));assert.ok(buttons.length,'Teacher must have an authorized class-code editing action');await buttons[0].click();const input=await field(ctx,'Mã.*lớp|Class Identifier|Class Code');assert.ok(input,'Teacher editable class-code field required');throw new Blocked('Teacher edit form found; save contract must be verified from captured runtime before mutation');});}),
 PM_MAN_003:scenario('admin',async(ctx)=>{await ctx.step('Create two dedicated classes with the same class code',async()=>{
  const code=pool.prefix+'-DUP';const a=await pool.createClass('DuplicateA',pool.users.teacher.id,{classCode:code});const before=await pool.get('admin',`/classes/${a.id}`);await ctx.evidence('first-class-code',before);if((before.classCode??before.code)!==code)throw new Blocked('Create/readback does not persist the custom classCode; uniqueness branch cannot be established with an unrecognized field');
  let b;try{b=await pool.createClass('DuplicateB',pool.users.outsider.id,{classCode:code});}catch(error){assert.ok([400,409,422].includes(error.status),'Duplicate should produce a validation/conflict response');await ctx.evidence('duplicate-rejected',{status:error.status,message:error.message});return;}await ctx.evidence('duplicate-created',b);assert.fail('Duplicate class code accepted');
 });}),
 PM_MAN_004:scenario('admin',async(ctx)=>{await ctx.step('Update dedicated class B to class A code and verify unchanged',async()=>{
  const a=await pool.createClass('CodeA',pool.users.teacher.id,{classCode:pool.prefix+'A'});const b=await pool.createClass('CodeB',pool.users.outsider.id,{classCode:pool.prefix+'B'});const before=await Promise.all([pool.get('admin',`/classes/${a.id}`),pool.get('admin',`/classes/${b.id}`)]);await ctx.evidence('before-code-update',before);
  if(!before.every(c=>c.classCode||c.code))throw new Blocked('Class API readback does not expose persisted class codes');const code=c=>c.classCode??c.code;const response=await pool.request('admin','PUT',`/classes/${b.id}`,{classCode:code(before[0])},{allowError:true});const after=await Promise.all([pool.get('admin',`/classes/${a.id}`),pool.get('admin',`/classes/${b.id}`)]);await ctx.evidence('duplicate-update',{response,after});assert.ok(response.status>=400&&response.status<500);assert.equal(code(after[0]),code(before[0]));assert.equal(code(after[1]),code(before[1]));
 });}),
 PM_MAN_005:scenario('admin',async(ctx)=>{await ctx.step('Tamper only disposable student code and read back both users',async()=>{
  const a=await readUser(ctx,pool.users.student),b=await readUser(ctx,pool.users.other);await ctx.evidence('codes-before',{a,b});const code=u=>u.userCode??u.studentCode;if(!code(a)||!code(b))throw new Blocked('Dedicated accounts have no generated student code; cannot claim verification of immutable STU code');
  const response=await pool.request('admin','PUT',`/admin/users/${a.id}`,{studentCode:code(b)},{allowError:true});const after=await readUser(ctx,pool.users.student);await ctx.evidence('code-tampering',{response,after});assert.equal(code(after),code(a));assert.notEqual(code(after),code(b));
 });}),
};
for(const [id,key] of [['PM_MAN_006','fullName'],['PM_MAN_007','email'],['PM_MAN_008','userCode']])cases[id]=scenario('admin',async(ctx,ui)=>{await ctx.step('Search server beyond first 100 and select exact student',async()=>{
 const data=await beyond100(ctx),target=data.target;const value=key==='userCode'?(target.userCode??target.studentCode):target[key];if(!value)throw new Blocked('Generated STU code unavailable in user readback');await picker(ctx,ui);await ctx.driver.executeScript('window.__srsNetwork=[]');await ui.fill(search,value);await ctx.driver.wait(async()=>{const logs=await ctx.driver.executeScript('return window.__srsNetwork');return logs.some(r=>r.status===200&&new URLSearchParams(r.query).get('q')===value);},8000,'Picker must issue server search for the exact keyword');await ctx.evidence('search-network',await ctx.driver.executeScript('return window.__srsNetwork'));await selectTarget(ctx,ui,target);
});});
cases.PM_MAN_009=scenario('admin',async(ctx,ui)=>{await ctx.step('Observe request-start timing for three input bursts',async()=>{
 await picker(ctx,ui);await ctx.driver.executeScript(`window.__qaTiming=[];const el=document.querySelector(arguments[0]);el.addEventListener('input',()=>window.__qaTiming.push({type:'input',value:el.value,at:performance.now()}));const open=XMLHttpRequest.prototype.open,send=XMLHttpRequest.prototype.send;XMLHttpRequest.prototype.open=function(m,u,...r){this.__qaUrl=String(u);return open.call(this,m,u,...r)};XMLHttpRequest.prototype.send=function(...r){if(this.__qaUrl?.includes('/api/v1/'))window.__qaTiming.push({type:'request',url:this.__qaUrl,at:performance.now()});return send.apply(this,r)};`,search);
 for(const value of ['qaacceptone','qaaccepttwo','qaacceptthree']){const input=await ui.visible(search);await input.clear();await input.sendKeys(value);await ctx.driver.wait(async()=>{const rows=await ctx.driver.executeScript('return window.__qaTiming');return rows.some(r=>r.type==='request'&&new URL(r.url).searchParams.get('q')===value);},4000,'Search burst must trigger a server request');}
 const rows=await ctx.driver.executeScript('return window.__qaTiming');await ctx.evidence('debounce-timing',rows);const requests=rows.filter(r=>r.type==='request');assert.equal(requests.length,3,'One request per burst');for(const req of requests){const input=rows.filter(r=>r.type==='input'&&r.at<=req.at).at(-1);assert.ok(req.at-input.at>=250,'Request starts after a debounce interval; allow scheduling variation');}
 assert.ok(rows.filter(r=>r.type==='input').length>requests.length,'Rapid keystrokes must be coalesced');
});});
cases.PM_MAN_010=scenario('admin',async(ctx,ui)=>{await ctx.step('Inspect paging/infinite-scroll requests beyond first 100',async()=>{
 const data=await beyond100(ctx);await picker(ctx,ui);await ctx.evidence('initial-picker',await controlSnapshot(ctx));let reached=false;
 for(let i=0;i<20&&!reached;i++){await ctx.driver.executeScript(`for(const e of document.querySelectorAll('main div'))if(e.scrollHeight>e.clientHeight+20&&getComputedStyle(e).overflowY.match(/auto|scroll/))e.scrollTop=e.scrollHeight`);const next=await ctx.driver.findElements(By.xpath('//button[contains(.,"Tải thêm học viên") or contains(.,"Load more") or contains(@aria-label,"Trang sau")]'));let clicked=false;for(const n of next)if(await n.isDisplayed()&&await n.isEnabled()){await n.click();clicked=true;break;}if(clicked)await ctx.driver.wait(async()=>{const events=await ctx.driver.executeScript('return window.__srsNetwork');return events.filter(r=>r.path.endsWith('/candidates')&&r.status===200).length>=i+2;},12000,'Next candidate page must complete');const body=await ui.text('body');reached=body.includes(data.target.email);if(!clicked&&!reached)break;}
 await ctx.evidence('paging-network',await ctx.driver.executeScript('return window.__srsNetwork'));assert.ok(reached,'Picker must reach a dedicated student outside the initial 100 via paging or infinite scroll');await selectTarget(ctx,ui,data.target);
});});
cases.PM_MAN_011=scenario('teacher',async(ctx,ui)=>{await ctx.step('Verify preserved UI grade history after soft delete',async()=>{
 const data=await gradingFixture(ctx);await editor(ctx,ui,data);await grade(ctx,ui,data,7,'Acceptance preservation 7/10');await ui.login('student');await ui.nav('/student/grades');await ui.has(new RegExp(data.item.title));await ctx.evidence('before-soft-delete',await controlSnapshot(ctx));await ctx.screenshot('before-soft-delete');await pool.request('teacher','DELETE',`/assignments/${data.item.id}`);await ui.login('student');await ui.nav('/student/grades');await ctx.evidence('after-soft-delete-student',await controlSnapshot(ctx));let row;for(const r of await ctx.driver.findElements(By.css('main tbody tr')))if(new RegExp(`${data.item.title}|#${data.item.id}\\b`).test(await r.getText())){row=r;break;}assert.ok(row,'Deleted assignment must retain a result row identified by original title or assignment ID');assert.match(await row.getText(),/7[.,]0\s*\/\s*10/);const action=await row.findElement(By.css('button,a'));await action.click();await ui.path(`/student/submissions/${data.submissionId}`);await ctx.evidence('preserved-submission-detail',await controlSnapshot(ctx));await ctx.screenshot('after-soft-delete-student');await ui.login('teacher');await gradebook(ctx,ui);await ctx.evidence('after-soft-delete-teacher',await controlSnapshot(ctx));const student=await ui.row(pool.users.student.fullName);assert.match(await student.getText(),/\b7(?:[.,]0)?\b/,'Teacher gradebook must retain the original 7/10 result');
});});
for(const [id,role] of [['PM_MAN_012','teacher'],['PM_MAN_013','student'],['PM_MAN_014','admin'],['PM_MAN_015','student']])cases[id]=scenario(role,async(ctx,ui)=>{await ctx.step('Inspect normalized 8.5/10 for dedicated raw 17/20 submission',async()=>{
 let data;try{data=await rawScore(ctx);}catch(error){throw new Blocked('Could not establish raw 17/20 fixture: '+error.message);}if(role==='teacher')await gradebook(ctx,ui);else if(role==='admin'){await ui.nav('/admin/reports');const filters=await ctx.driver.findElements(By.css(`main select:has(option[value="${pool.class.id}"])`));if(!filters.length)throw new Blocked('Cannot isolate this class in admin report; global average is not a 17/20 fixture oracle');await ui.select(`main select:has(option[value="${pool.class.id}"])`,pool.class.id);}else if(id==='PM_MAN_015')await ui.open(`/student/submissions/${data.submissionId}`);else await ui.nav('/student/grades');await scoreEvidence(ctx,ui,data);
});});
cases.PM_MAN_016=scenario('teacher',async(ctx,ui)=>{await ctx.step('Filter known inside/outside assignment dates and reset',async()=>{
 const inside=await pool.assignment('READING');const outside=await pool.assignment('READING');const pastOpen=new Date(Date.now()-40*86400000).toISOString(),pastClose=new Date(Date.now()-30*86400000).toISOString();
 const response=await pool.request('teacher','PUT',`/assignments/${outside.id}`,{openAt:pastOpen,closeAt:pastClose},{allowError:true});await ctx.evidence('date-fixtures',{inside,outside,response});if(response.status>=400)throw new Blocked('Could not establish two valid persisted assignments with separated dates');await gradebook(ctx,ui);const dates=await ctx.driver.findElements(By.css('main input[type=date]'));assert.equal(dates.length,2,'Date-range controls required');await ctx.evidence('unfiltered',await controlSnapshot(ctx));await ui.date(dates[0],businessDate(-2));await ui.date(dates[1],businessDate(2));await ctx.evidence('filtered',await controlSnapshot(ctx));const observed=await ctx.driver.executeScript('return window.__srsNetwork');await ctx.evidence('date-filter-network',observed);throw new Blocked('Date fields exercised; filtering date semantics and exact assignment IDs need confirmation from observed contract');
});});
try{
 await pool.init();
 for(const definition of definitions){const result=await executeCase({...definition,requirement:definition.requirementDecisionIds.join(',')},cases[definition.id],{output,baseUrl,pool,secrets,buildDriver:async()=>{
  const driver=await new Builder().forBrowser('chrome').setChromeOptions(new chrome.Options().addArguments('--headless=new','--window-size=1440,1000')).build();await driver.manage().setTimeouts({implicit:0,pageLoad:25000,script:30000});await driver.sendDevToolsCommand('Page.addScriptToEvaluateOnNewDocument',{source:observerScript});return driver;
 }});run.results.push(redact(result,secrets));await report(output,run);console.log(`${result.status} ${result.id} ${result.reason||''}`);}
}finally{
 run.cleanupErrors=await pool.cleanup();run.cleanupDisposition={counts:pool.resources.reduce((a,r)=>(a[r.state]=(a[r.state]||0)+1,a),{}),remaining:pool.resources.filter(r=>!['DELETED','ARCHIVED'].includes(r.state)).length};run.finishedAt=new Date().toISOString();await report(output,run);await writeFile(join(output,'procedure-sha256.txt'),run.procedureSha256);console.log(JSON.stringify({counts:run.counts,cleanup:run.cleanupDisposition}));
}
