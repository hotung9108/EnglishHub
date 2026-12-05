import assert from 'node:assert/strict';
import {By} from 'selenium-webdriver';
import {scenario} from '../ui/ui.js';
import {Blocked} from '../runner/core.js';
import {classForm,reserveClass,classRead,openClass} from './management.js';
import {creation,openAssignment,publishDraft} from './support/teacher/assignments.js';
import {start,answer,submit,verifySubmitted,essay,record,attempts,overview} from './support/student/attempts.js';
import {editor,grade} from './grading.js';
import {playableAudio} from './deep-evidence.js';
import {businessDate} from '../time.js';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {numericScore} from './uc-review-assertions.js';

export async function snapshot(ctx,label){
 const state=await ctx.driver.executeScript(`let user;try{user=JSON.parse(localStorage.getItem('eh_user')||'null')}catch{}return {url:location.href,viewport:{width:innerWidth,height:innerHeight,dpr:devicePixelRatio},identity:user?{id:user.id,role:user.role}:null,text:document.querySelector('main')?.innerText,requests:window.__srsNetwork||[],requestBodies:window.__uiAuditBodies||[],controls:[...document.querySelectorAll('main input,main select,main textarea,main button')].map(e=>({tag:e.tagName,type:e.type,text:e.innerText,placeholder:e.placeholder,value:e.type==='password'?'[REDACTED]':e.value,disabled:e.disabled,readOnly:e.readOnly}))}`);
 await ctx.evidence(label,state);
 await ctx.screenshot(label);
 const screenshot=ctx.result.screenshots.at(-1);
 const fullpage=ctx.captureFullPage?await ctx.captureFullPage(label):null;
 ctx.result.namedStateCount=(ctx.result.namedStateCount||0)+1;
 const sequence=String(ctx.result.namedStateCount).padStart(3,'0');
 const immutableLabel='state-'+sequence+'-'+String(label).replace(/[^a-z0-9_-]/gi,'_');
 await ctx.evidence(immutableLabel,state);
 await ctx.evidence('named-state-'+sequence,{description:'UI state: '+label,label,at:new Date().toISOString(),url:state.url,viewport:state.viewport,identity:state.identity,screenshot,fullpage,stateEvidence:ctx.test.id+'/'+immutableLabel+'.json',latestStateEvidence:ctx.test.id+'/'+label+'.json'});
 return state;
}
const spec=(id,title,uc,decisions,steps,expected,procedure)=>({id,title,requirement:uc,requirementDecisionIds:decisions,precondition:'Staging; dedicated synthetic users and owned fixtures; Chrome 1366×768.',testData:'Unique run prefix; credentials supplied by environment and redacted.',steps,expected,procedure});
const admin=fn=>scenario('admin',fn);
async function countPills(ctx){return ctx.driver.executeScript(`return [...document.querySelectorAll('.adm-pills:first-child .adm-pill')].map(e=>({label:e.querySelector('span')?.innerText,count:Number(e.querySelector('.adm-pill-badge')?.innerText)}))`);}
async function readCreatedPerson(ctx,user){
 let row;await ctx.driver.wait(async()=>{const list=await ctx.pool.get('admin','/admin/users?q='+encodeURIComponent(user.email)+'&limit=100');row=list.data.find(x=>x.email===user.email);return !!row;},15000,'UI-created account must persist');
 Object.assign(user.resource,{id:row.id,state:'CREATED'});await ctx.pool.journal();return row;
}
async function person(ctx,ui,type,{blank=false}={}){
 const role=type==='teachers'?'TEACHER':'STUDENT';const password=blank?'Teacher123!':'AuditPass2026!';
 const email=ctx.pool.prefix.toLowerCase()+'-ui-'+type+'-'+Date.now()+'@example.invalid';
 const resource={type:'user',email,state:'RESERVED'};ctx.pool.resources.push(resource);await ctx.pool.journal();
 const u={email,password,role,fullName:role==='TEACHER'?'Audit Teacher':'Audit Student',resource};ctx.pool.secrets.push(password);
 await ui.nav('/admin/'+type);await ui.button(type==='teachers'?/^(Thêm giáo viên|Thêm giảng viên|Add Teacher)$/i:/^(Thêm học viên|Add Student)$/i);
 await ui.fill('main input[placeholder="Nguyễn Văn A..."]',u.fullName);await ui.fill('main input[type=email]',email);
 if(type==='teachers'&&!blank){const field=await ui.visible('main input[placeholder="Tự sinh hoặc nhập"],main input[placeholder="Auto-assigned"]');await ui.fill('main input[placeholder="Tự sinh hoặc nhập"],main input[placeholder="Auto-assigned"]','AUDIT-GV-CODE');}
 await snapshot(ctx,'person-form-before');
 if(!blank)await ui.fill('main input[type=password]',password);
 await ui.button(/^(Tiếp theo|Tiếp tục|Next|Continue)/i);
 if(type==='teachers')await ui.button(/^(Tiếp theo|Tiếp tục|Next|Continue)/i);
 await snapshot(ctx,'person-confirmation');await(await ui.visible('main button[type=submit]')).click();
 await ui.path('/admin/'+type);await ui.ready();await snapshot(ctx,'person-after-create-network');const actual=await readCreatedPerson(ctx,u);await ctx.evidence('created-person-readback',actual);
 ctx.pool.users.probe=u;await ui.login('probe');await ctx.driver.navigate().refresh();await ui.path('/'+role.toLowerCase()+'/dashboard');await ui.ready();const identity=await ctx.driver.executeScript('return JSON.parse(localStorage.getItem("eh_user"))');assert.equal(identity.email,email);await snapshot(ctx,'new-account-login-after-reload');
 const detail=await ctx.pool.get('admin','/admin/users/'+actual.id);await ctx.evidence('created-person-detail',detail);assert.equal(detail.email,email);return {actual:detail,u};
}

export const reviews=[
spec('UI_NAV_001','Dashboard account shortcut reaches account management','UC004',['SRS-UC004'],
 'Admin dashboard → click Quản lý tài khoản → inspect URL and rendered content → reload.',
 'Account management renders at a valid account route; no NotFound.',admin(async(ctx,ui)=>{
 await ctx.step('Check other Dashboard shortcuts and KPI cards through real clicks',async()=>{
  const destinations=[];
  for(const [pattern,path] of [[/^Tạo lớp học mới$|^New Cohort$/i,'/admin/classes'],[/^Báo cáo thống kê$|^Analytics$/i,'/admin/reports'],[/^Kiểm toán bài thi$|^Audit logs$/i,'/admin/audit/gradings'],[/^Xem tất cả lớp$|^View all$/i,'/admin/classes']]){await ui.open('/admin/dashboard');await ui.button(pattern);await ui.path(path);await ui.ready();const state=await snapshot(ctx,'dashboard-shortcut-'+destinations.length);destinations.push({control:String(pattern),url:state.url});assert.doesNotMatch(state.text,/\b404\b|không tìm thấy trang|page not found/i);}
  for(const [index,path] of [[0,'/admin/students'],[1,'/admin/teachers'],[2,'/admin/classes'],[3,'/admin/reports']]){await ui.open('/admin/dashboard');const cards=await ctx.driver.findElements(By.css('main .adm-kpi-card'));assert.equal(cards.length,4);await cards[index].click();await ui.path(path);await ui.ready();destinations.push({kpi:index,url:await ctx.driver.getCurrentUrl()});await snapshot(ctx,'dashboard-kpi-'+index);}
  await ctx.evidence('other-dashboard-shortcuts',destinations);await ui.open('/admin/dashboard');
 });
 await ctx.step('Click dashboard account shortcut and inspect destination',async()=>{await ui.button(/^Quản lý tài khoản$|^Manage Accounts$/i);await ui.ready();const s=await snapshot(ctx,'shortcut-destination');assert.equal(new URL(s.url).pathname,'/admin/accounts');assert.doesNotMatch(s.text,/\b404\b|không tìm thấy trang|page not found/i);await ctx.driver.navigate().refresh();await ui.has(/Quản lý tài khoản|Account Management/i);});
})),
spec('UI_ACC_001','Role filter counts agree with global paginated totals','UC004',['SRS-UC004'],
 'Open Accounts with >10 records → read all role badges → compare role-scoped server totals → change role and reset.',
 'Displayed role totals equal the complete matching dataset, independently of current page.',admin(async(ctx,ui)=>{
 await ctx.step('Compare visible role counts to independent server totals',async()=>{await ui.nav('/admin/accounts');const before=await countPills(ctx),totals={};for(const r of ['STUDENT','TEACHER','ADMIN']){const list=await ctx.pool.get('admin','/admin/users?role='+r+'&limit=1');totals[r]=list.pagination?.total??list.meta?.total??list.total;}
 const s=await snapshot(ctx,'role-counts');await ctx.evidence('role-count-oracle',{before,totals});assert.ok(Object.values(totals).every(Number.isFinite),'Pagination total contract must be identified');for(const [label,r] of [['Student','STUDENT'],['Teacher','TEACHER'],['Admin','ADMIN']])assert.equal(before.find(x=>x.label===label)?.count,totals[r],label+' total must cover all pages');});
})),
spec('UI_ACC_002','Status filter finds matching records beyond first page','UC004',['SRS-UC004'],
 'Create >page-size dedicated users, with an older locked user → search unique run prefix → select Locked → inspect rows, totals and network → reload.',
 'Locked filter includes every matching user in its result pages and reports matching totals.',admin(async(ctx,ui)=>{
 await ctx.step('Prepare multi-page dataset with a locked user outside first page',async()=>{for(let i=0;i<12;i++)await ctx.pool.createUser('STUDENT','Filter'+i);const target=await ctx.pool.createUser('STUDENT','FilterTarget');await ctx.pool.request('admin','PATCH','/admin/users/'+target.id+'/status',{status:'LOCKED'});ctx.result.filterTarget=target.email;const first=await ctx.pool.get('admin','/admin/users?q='+encodeURIComponent(ctx.pool.prefix.toLowerCase())+'&limit=10&page=1');assert.ok(!first.data.some(u=>u.id===target.id),'Fixture must actually be beyond first page before testing');});
 await ctx.step('Filter dedicated dataset and verify locked user is reachable',async()=>{await ui.nav('/admin/accounts');await ui.fill('main input.adm-search-input',ctx.pool.prefix.toLowerCase());await ui.ready();await ctx.driver.wait(async()=>{const requests=await ctx.driver.executeScript('return window.__srsNetwork||[]');return requests.some(r=>r.path.endsWith('/admin/users')&&decodeURIComponent(r.query).includes(ctx.pool.prefix.toLowerCase()));},10000);
 const before=await snapshot(ctx,'before-status-filter');assert.ok(!before.text.includes(ctx.result.filterTarget),'Target must not already be on page1');await ui.button(/^Khóa$|^Blocked$/i,'.adm-filter-bar .adm-pills:nth-child(2)');await ui.ready();const after=await snapshot(ctx,'after-status-filter');await ctx.evidence('filter-network-delta',{before:before.requests,after:after.requests,lockedEmail:ctx.result.filterTarget});assert.ok(after.text.includes(ctx.result.filterTarget),'Known matching locked account beyond page1 must be reachable in filtered result');await ctx.driver.navigate().refresh();await snapshot(ctx,'status-reload');});
})),
spec('UI_CLASS_001','Create class through UI and verify teacher and student visibility','UC008',['SRS-UC008','DEC-CLASS-DATE-ORDER','DEC-CLASS-CODE-POLICY'],
 'Admin creates unique class using wizard, assigns teacher, adds owned student → teacher and student open own class lists → reload.',
 'Dates, assigned teacher and membership persist; exact class visible to both roles.',admin(async(ctx,ui)=>{
 await ctx.step('Create class through wizard and verify persisted dates and teacher',async()=>{const r=await reserveClass(ctx);await classForm(ctx,ui,r.name,businessDate(0),businessDate(30));await snapshot(ctx,'class-confirmation');await(await ui.visible('main button[type=submit]')).click();await ui.path('/admin/classes');const c=await classRead(ctx,r);ctx.result.createdClassId=c.id;await ctx.evidence('class-created',c);assert.equal(c.startDate,businessDate(0));assert.equal(c.endDate,businessDate(30));assert.equal(c.teacherId??c.teacher?.id,ctx.pool.users.teacher.id);
 // Membership UI is checked independently below; no API membership is substituted here.
 await ui.open('/admin/classes/'+c.id);await snapshot(ctx,'new-class-details');await ui.button(/^Chọn học viên có sẵn$|^Select Existing Students$/i);await snapshot(ctx,'member-picker');await ui.fill('input[placeholder*="Tìm kiếm học viên theo tên, email"],input[placeholder*="Search by name, email"]',ctx.pool.users.empty.email);const checkbox=await ctx.driver.wait(()=>ctx.driver.executeScript(`return [...document.querySelectorAll('input[type=checkbox]')].find(e=>e.parentElement.parentElement.textContent.includes(arguments[0]))||null`,ctx.pool.users.empty.email),10000,'Exact student checkbox');await checkbox.click();await ui.button(/^Thêm 1 học viên vào lớp$|^Add 1 student.*$/i,'body');
 await ctx.driver.wait(async()=>(await ctx.pool.get('admin','/classes/'+c.id+'/members')).data.some(m=>m.studentId===ctx.pool.users.empty.id),15000,'UI enrollment must finish persisting');
 for(const [role,route] of [['teacher','/teacher/classes'],['empty','/student/classes']]){await ui.login(role);await ui.nav(route);await ui.has(new RegExp(c.name));await ctx.driver.navigate().refresh();await ui.has(new RegExp(c.name));await snapshot(ctx,role+'-class-visible');}
 });
})),
spec('UI_CLASS_002','Class settings expose editable training dates','UC008',['SRS-UC008','DEC-CLASS-DATE-ORDER'],
 'Open owned class → settings → inspect date controls → change and save → reload and compare API.',
 'Training dates can be edited where required and persist; invalid order is rejected.',admin(async(ctx,ui)=>{
 await ctx.step('Inspect settings for training date controls',async()=>{await openClass(ctx,ui);await ui.button(/^Cài đặt lớp học$|^Cài đặt$|^Class Settings$|^Settings$/i);await snapshot(ctx,'class-settings');const dates=await ctx.driver.findElements(By.css('main input[type=date]'));assert.equal(dates.length,2,'Class settings must expose start and end dates for training-period editing');await ui.date(dates[0],businessDate(1));await ui.date(dates[1],businessDate(40));await ui.button(/^(Lưu thay đổi( lớp học)?|Save Changes)$/i);await ui.ready();await ctx.driver.navigate().refresh();const c=await ctx.pool.get('admin','/classes/'+ctx.pool.class.id);assert.equal(c.startDate,businessDate(1));assert.equal(c.endDate,businessDate(40));await ctx.evidence('updated-dates',c);});
})),
spec('UI_CLASS_003','Class archive and lifecycle are assessed against requirements','UC008',['SRS-UC008','DEC-CLASS-LIFECYCLE'],
 'Inspect class list filters and archive → close owned class → reload → reopen → inspect student visibility.',
 'Close/reopen persists; archive/cancel removal remains a proposed scope change.',admin(async(ctx,ui)=>{
 await ctx.step('Inspect list and archive, then close and reopen owned class',async()=>{await ui.nav('/admin/classes');await snapshot(ctx,'class-filters');await ui.open('/admin/classes/archive');await snapshot(ctx,'class-archive');await openClass(ctx,ui);await ui.button(/^Đóng lớp$|^Close Class$/i);await ui.confirm();await ctx.driver.wait(async()=>(await ctx.pool.get('admin','/classes/'+ctx.pool.class.id)).status==='COMPLETED',10000);await ctx.driver.navigate().refresh();await ui.ready();await snapshot(ctx,'class-completed');await ui.button(/^Mở lại lớp$|^Reopen Class$/i);await ui.confirm();await ctx.driver.wait(async()=>(await ctx.pool.get('admin','/classes/'+ctx.pool.class.id)).status==='ACTIVE',10000);await ctx.driver.navigate().refresh();await ui.ready();await snapshot(ctx,'class-reopened');});
})),
spec('UI_TCHR_001','Teacher creation with explicit password supports login','UC006',['SRS-UC006','DEC-PASSWORD-COMPLEXITY'],
 'Create teacher via wizard with explicit password → verify saved account → login in clean session → reload.',
 'Exact created teacher can log in; persisted role and email match.',admin(async(ctx,ui)=>{await ctx.step('Create teacher via UI and log in as exact account',()=>person(ctx,ui,'teachers'));})),
spec('UI_TCHR_002','Blank teacher password: observe actual provisioning and communication','UC006',['SRS-UC006'],
 'Leave password blank → inspect hint and confirmation → save → inspect response securely → test documented fallback login.',
 'Record whether random/default password is used and whether operator is informed; do not invent provisioning policy.',admin(async(ctx,ui)=>{await ctx.step('Observe blank-password creation and login with UI documented default',async()=>{await person(ctx,ui,'teachers',{blank:true});throw new Blocked('Provisioning behavior captured; approval source for blank-password communication/security policy must be resolved before acceptance.');});})),
spec('UI_STDT_001','Student code control and UI creation persistence','UC007',['SRS-UC007','DEC-STUDENT-CODE-AUTO'],
 'Inspect student-code field → create student through UI → verify studentCode/userCode → login and reload.',
 'Code follows approved read-only/generated policy; recorded API values distinguished from display IDs.',admin(async(ctx,ui)=>{await ctx.step('Create student and inspect persisted code',async()=>{const {actual}=await person(ctx,ui,'students');await ctx.evidence('student-code-storage',{id:actual.id,studentCode:actual.studentCode,userCode:actual.userCode});if(!actual.studentCode&&!actual.userCode)throw new Blocked('User list response omits studentCode/userCode; deployed database cannot be inferred from omitted DTO fields.');assert.match(actual.studentCode??actual.userCode,/^STD\d{6}$/);});})),
spec('UI_MEMBER_001','Teacher sees exact member email','UC009',['SRS-UC009'],
 'Teacher opens owned class → member list → locate dedicated student → compare email with source → reload.',
 'Dedicated student row displays exact email, not blank or another account.',scenario('teacher',async(ctx,ui)=>{await ctx.step('Inspect member row and compare exact email',async()=>{await ui.open('/teacher/classes/'+ctx.pool.class.id);await ui.button(/^Quản lý thành viên[\s\S]*$|^Members[\s\S]*$/i);await snapshot(ctx,'teacher-member-list');const row=await ui.row(ctx.pool.users.student.fullName);assert.ok((await row.getText()).includes(ctx.pool.users.student.email),'Exact member email must be visible');await ctx.driver.navigate().refresh();await ui.ready();await snapshot(ctx,'member-reload');});})),
spec('UI_DRAFT_001','Draft is distinguished from closed in teacher list','UC011',['SRS-UC011','DEC-ASSIGN-DRAFT-HIDDEN'],
 'Prepare a DRAFT and CLOSED assignment → open exact cards → compare labels to persisted statuses.',
 'Draft and closed statuses are distinguishable and accurately labelled.',scenario('teacher',async(ctx,ui,data)=>{await ctx.step('Compare exact draft card in class view against persisted status',async()=>{await ui.open('/teacher/classes/'+ctx.pool.class.id);await ui.button(/^Danh sách Bài tập[\s\S]*$|^Class Assignments[\s\S]*$/i);const row=await ctx.driver.wait(async()=>{for(const el of await ctx.driver.findElements(By.css('.tcd-assignment-card')))if((await el.getText()).includes(data.item.title))return el;return false;},10000,'Exact assignment card');const actual=await row.getText();await ctx.evidence('draft-row',{assignmentId:data.item.id,expectedStatus:'DRAFT',actual});await snapshot(ctx,'draft-class-row');assert.match(actual,/Bản nháp|Nháp|Draft/i,'Exact draft card must have a draft label; filter option labels are not evidence');assert.doesNotMatch(actual,/Đang đóng/);});},async ctx=>({item:await ctx.pool.assignment('WRITING',{status:'DRAFT'})}))),
];

reviews.push(spec('UI_IDENT_001','Inspect class, teacher and student code controls against approved policy','UC007',
 ['DEC-STUDENT-CODE-AUTO','DEC-CLASS-CODE-POLICY','DEC-IDENTITY-EMAIL-USERCODE'],
 'Open each create wizard without saving → record labels, readonly/disabled/default values → compare DTO, entity and migration → distinguish input from generated display ID.',
 'Student code is generated and readonly/disabled. Class code remains permitted by PM. Teacher-code removal remains a proposal unless a persistence contract is approved.',admin(async(ctx,ui)=>{
 await ctx.step('Inspect all three identity forms and record controls',async()=>{
  for(const route of ['/admin/classes/create','/admin/teachers/create','/admin/students/create']){await ui.open(route);await snapshot(ctx,'identity-'+route.split('/')[2]);}
  const code=await ctx.driver.executeScript(`const labels=[...document.querySelectorAll('main label')].filter(e=>/Mã.*(học viên|định danh)|HV Code|Student (ID|Code)/i.test(e.textContent));return labels.map(e=>e.htmlFor?document.getElementById(e.htmlFor):e.parentElement.querySelector('input')).find(Boolean)||document.querySelector('input[placeholder="STU2026xxxx"]');`);assert.ok(code,'Student code control must be identifiable');const state=await ctx.driver.executeScript('return {disabled:arguments[0].disabled,readOnly:arguments[0].readOnly,value:arguments[0].value}',code);await ctx.evidence('student-code-policy',state);assert.ok(state.disabled||state.readOnly,'Approved student code policy forbids manual entry/editing');
 });
})));

reviews.push(spec('UI_WINDOW_001','Assignment opening/submission dates are traced to business rules','UC012',
 ['SRS-UC012','SRS-UC022','DEC-ASSIGN-REOPEN'],
 'Teacher opens create form → inspect open/close controls → compare retake window rule and closed-assignment behavior in E2E.',
 'Record fields and requirement sources. Removing the window is a proposal, not an approved product defect.',scenario('teacher',async(ctx,ui)=>{
 await ctx.step('Inspect actual submission window controls',async()=>{await ui.open('/teacher/assignments/create');await ui.select('.assignment-edit-header select',ctx.pool.class.id);await snapshot(ctx,'submission-window');assert.equal((await ctx.driver.findElements(By.css('main input[type=datetime-local]'))).length,2);throw new Blocked('Submission window is present and supported by UC022/open-close contract. Removal is a scope proposal, not a confirmed bug.');});
})));

for(const skill of ['READING','LISTENING','WRITING','SPEAKING'])reviews.push(spec('UI_E2E_'+skill,
 'UI journey '+skill+': teacher draft/publish → student submit → teacher grade → student result/retake',
 skill==='READING'?'UC027':skill==='LISTENING'?'UC028':'UC024',
 ['DEC-ASSIGN-DRAFT-HIDDEN','DEC-ATTEMPT-CONFIG','DEC-ANSWER-CAMELCASE','DEC-GRADING-FEEDBACK','DEC-PARENT-SUBMISSION-STATUS-OBSERVATIONAL'],
 'Create draft via teacher UI → student list and direct URL denied → publish via UI → correct student sees exact assignment → outsider denied → student completes skill and submits → teacher verifies content and grades where manual → student exact result after reload → next attempt independent → cap prevents additional attempt.',
 'Each lifecycle transition and exact cross-role data are verified. Answer exposure while retries remain is recorded separately against approved disclosure policy.',
 scenario('teacher',async(ctx,ui)=>{
  let item,sub;const quiz=['READING','LISTENING'].includes(skill);
  await ctx.step('Teacher creates '+skill+' DRAFT entirely through UI',async()=>{
   const originalResources=ctx.pool.resources.length;
   const proc=creation(skill,false,{maxSubmissions:2});await proc.run({...ctx,variant:{skipInitialLogin:true}},undefined);
   const resource=ctx.pool.resources.slice(originalResources).find(r=>r.type==='assignment');assert.ok(resource?.id);
   const modules=await ctx.pool.get('teacher','/assignments/'+resource.id+'/modules');
   const questions=await ctx.pool.get('teacher','/modules/'+modules.data[0].id+'/questions');
   item={...resource,id:resource.id,classId:ctx.pool.class.id,skill,moduleId:modules.data[0].id,instructions:modules.data[0].instructions,questions:questions.data,maxSubmissions:(await ctx.pool.get('teacher','/assignments/'+resource.id)).maxSubmissions};
   ctx.result.journey={assignmentId:item.id,moduleId:item.moduleId,skill,maxSubmissions:item.maxSubmissions};await snapshot(ctx,'teacher-draft-created');
  });
  await ctx.step('Student cannot list or read draft; check actual denial UI',async()=>{
   await ui.login('student');await ui.nav('/student/assignments');await ui.fill('main input[type=text]',item.title);await ui.ready();assert.ok(!(await ui.text()).includes(item.title));
   await ui.open('/student/assignments/'+item.id+'/overview');await snapshot(ctx,'draft-direct-denied');assert.ok(!(await ui.text()).includes(item.instructions));
   const denied=await ctx.pool.request('student','GET','/assignments/'+item.id,undefined,{allowError:true});await ctx.evidence('draft-readback',denied);assert.ok([403,404].includes(denied.status));
  });
  await ctx.step('Teacher publishes draft through UI, student sees it and outsider cannot access',async()=>{
   await ui.login('teacher');await publishDraft(ctx,ui,item);await ctx.driver.wait(async()=>{if((await ctx.pool.get('teacher','/assignments/'+item.id)).status==='PUBLISHED')return true;for(const e of await ctx.driver.findElements(By.css('[role=dialog],.tad-modal-overlay,.confirm-dialog,.modal-overlay')))if(await e.isDisplayed()){await ui.confirm();return false;}return false;},15000);await snapshot(ctx,'published');
   await ui.login('empty');await ui.open('/student/assignments/'+item.id+'/overview');await snapshot(ctx,'outsider-denied');assert.ok(!(await ui.text()).includes(item.instructions));const denied=await ctx.pool.request('empty','GET','/assignments/'+item.id,undefined,{allowError:true});assert.ok([403,404].includes(denied.status));
   await ui.login('student');await overview(ctx,ui,item);await snapshot(ctx,'student-published-overview');
  });
  await ctx.step('Student completes actual '+skill+' controls and submits via UI',async()=>{
   const active=await start(ctx,ui,item);ctx.result.journey.firstSubmissionId=active.id;
   const beforeAnswer=await snapshot(ctx,'before-student-answer');const quizRequests=beforeAnswer.requests.filter(r=>r.status===200&&/\/questions$/.test(r.path));await ctx.evidence('answers-before-marking',quizRequests);if(quiz){assert.ok(quizRequests.length,'Actual question-fetch response must be observed');assert.ok(quizRequests.every(r=>(r.response.data??r.response.questions??[]).every(q=>!q.correctAnswer)),'Correct answers must be hidden before marking');}
   if(skill==='SPEAKING'){await ui.button(/^Tải tệp âm thanh$|^Upload File$/i);await ctx.driver.findElement(By.css('main input[type=file]')).sendKeys(await ctx.pool.wav());await snapshot(ctx,'student-audio-file-attached');}
   else if(skill==='WRITING'){const file=join(ctx.output,'ui-essay.txt');await writeFile(file,essay);await ctx.driver.findElement(By.css('main input[type=file]')).sendKeys(file);await snapshot(ctx,'writing-file-attached');}
   else{if(skill==='LISTENING'){await ui.button(/^Phát âm thanh$|^Play audio$/i);await ctx.driver.wait(()=>ctx.driver.executeScript('const a=document.querySelector("audio");return a&&!a.paused&&a.currentTime>0&&a.duration>0&&!a.error'),15000,'Listening playback must advance after clicking actual Play button');await snapshot(ctx,'listening-playback');}await answer(ctx,ui,item,'banana');}
   await submit(ctx,ui,item);sub=await verifySubmitted(ctx,item,1);ctx.result.journey.firstSubmissionId=sub.id;await snapshot(ctx,'student-submitted');
  });
  await ctx.step('Teacher verifies exact submission, publishes manual grade; student reads exact result',async()=>{
   const sm=sub.modules.find(m=>m.moduleId===item.moduleId);assert.ok(sm?.id);
   const grading=await ctx.pool.get('teacher','/submission-modules/'+sm.id+'/grading');await ui.login('teacher');await editor(ctx,ui,{item,submissionId:sub.id,submissionModuleId:sm.id,grading});await snapshot(ctx,'teacher-submission');
   const detail=await ctx.pool.get('teacher','/submission-modules/'+sm.id);await ctx.evidence('teacher-submitted-content',detail);
   if(skill==='SPEAKING')await playableAudio(ctx,ui);
   if(skill==='WRITING'){await ui.button(/^Tải xuống$|^Download$|Tải.*(tệp|file|bài làm)|Download.*(file|document)/i,'body');const file=await ctx.pool.get('teacher','/submission-modules/'+sm.id+'/document-download-url');const response=await fetch(file.downloadUrl,{signal:AbortSignal.timeout(25000)});assert.equal(response.status,200);const bytes=Buffer.from(await response.arrayBuffer());assert.equal(bytes.toString('utf8'),essay);await ctx.evidence('ui-upload-download-integrity',{bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')});}
   if(['READING','LISTENING'].includes(skill))assert.ok(detail.answers.some(a=>a.content?.text==='banana'),'Teacher must read exact first-attempt answer');
   const feedback='UI audit '+skill+' reviewed.';const expectedScore=quiz?0:7.25;
   if(quiz){assert.equal(grading.status,'COMPLETED');assert.equal(Number(grading.finalScore),0,'Known wrong answer must auto-score zero');}
   else await grade(ctx,ui,{item,grading},expectedScore,feedback);
   if(quiz){await ui.has(/banana/);assert.equal(Number(await(await ui.visible('main input[type=number][placeholder="0.0"]')).getAttribute('value')),0,'Teacher UI must show the exact auto score');}
   await snapshot(ctx,quiz?'teacher-auto-grade-reviewed':'teacher-grade-published');
   await ui.login('student');await ui.open('/student/submissions/'+sub.id);const resultScore=async()=>numericScore(await ui.text('.result-score-number'));assert.equal(await resultScore(),Number(expectedScore.toFixed(1)));if(!quiz){await ui.has(/7[.,]25\/10/);await ui.has(new RegExp(feedback));}await ctx.driver.navigate().refresh();await ui.ready();assert.equal(await resultScore(),Number(expectedScore.toFixed(1)));await snapshot(ctx,'student-result-after-reload');
   const saved=await ctx.pool.get('student','/submissions/'+sub.id);await ctx.evidence('parent-status-after-grade',saved);
   // Keep testing retake even if the known parent-status defect is present.
   ctx.result.journey.parentStatus=saved.status;
  });
  await ctx.step('Inspect answer exposure and new-attempt isolation while retries remain',async()=>{
   const history=await attempts(ctx,item);const first=await ctx.pool.get('student','/submissions/'+sub.id);const sm=first.modules.find(m=>m.moduleId===item.moduleId);
   const response=await ctx.pool.get('student','/submission-modules/'+sm.id);await ctx.evidence('answer-disclosure-before-retake',{maxSubmissions:item.maxSubmissions,attempts:history.length,module:response});
   if(item.maxSubmissions!==null&&history.length>=item.maxSubmissions)throw new Blocked('UI-created assignment has no retry remaining; separate cap>1 fixture required.');
   const next=await start(ctx,ui,item);assert.notEqual(next.id,sub.id);await snapshot(ctx,'retake-initial-state');
   if(skill!=='SPEAKING')assert.equal(await(await ui.visible(skill==='WRITING'?'.writing-textarea':'.exam-short-answer-input')).getAttribute('value'),'','Retake must not silently copy previous answers');
   const old=await ctx.pool.get('student','/submissions/'+sub.id);assert.equal(old.id,first.id);assert.equal(old.submittedAt,first.submittedAt);
   if(quiz){await answer(ctx,ui,item,'apple');}else if(skill==='WRITING'){await answer(ctx,ui,item,'A different attempt. '+essay);}else await record(ctx,ui);
   await submit(ctx,ui,item);let second;await ctx.driver.wait(async()=>{const all=await attempts(ctx,item);if(all.length!==2)return false;second=await ctx.pool.get('student','/submissions/'+next.id);return !!second.submittedAt;},15000,'Exact second attempt must have submittedAt');assert.equal(second.id,next.id);const originalModule=await ctx.pool.get('student','/submission-modules/'+sm.id);if(quiz)assert.ok(originalModule.answers.some(a=>a.content?.text==='banana'),'Original wrong answer must survive successful retake');
   await ctx.evidence('two-independent-attempts',{first:await ctx.pool.get('student','/submissions/'+sub.id),second});
  });
  await ctx.step('Cap reached: UI and server reject third attempt without creating data',async()=>{
   const before=await attempts(ctx,item);assert.equal(before.length,2);await overview(ctx,ui,item);await snapshot(ctx,'attempt-cap-ui');for(const b of await ctx.driver.findElements(By.css('main button')))if(await b.isDisplayed()&&/Bắt đầu làm bài|Làm lại bài|Start.*attempt|Retake/i.test(await b.getText()))assert.equal(await b.isEnabled(),false,'No enabled start/retake after cap2; View Results may remain enabled');
   const denied=await ctx.pool.request('student','POST','/assignments/'+item.id+'/submissions',undefined,{allowError:true});await ctx.evidence('attempt-cap-server',denied);assert.ok([400,403,409].includes(denied.status));assert.deepEqual((await attempts(ctx,item)).map(s=>s.id).sort(),before.map(s=>s.id).sort());
  });
  await ctx.step('Closed assignment prevents another in-class student starting via UI and server',async()=>{
   await ui.login('teacher');await openAssignment(ctx,ui,item);await ui.button(/^Đóng bài tập$|^Close Assignment$/i);await ui.confirm();await ctx.driver.wait(async()=>(await ctx.pool.get('teacher','/assignments/'+item.id)).status==='CLOSED',10000);await snapshot(ctx,'teacher-closed-assignment');
   await ui.login('other');await overview(ctx,ui,item);await snapshot(ctx,'closed-student-ui');for(const b of await ctx.driver.findElements(By.css('main button')))if(await b.isDisplayed()&&/Bắt đầu làm bài|Làm lại bài|Start.*attempt|Retake/i.test(await b.getText()))assert.equal(await b.isEnabled(),false);const before=await ctx.pool.get('other','/submissions?assignmentId='+item.id+'&limit=100');const denied=await ctx.pool.request('other','POST','/assignments/'+item.id+'/submissions',undefined,{allowError:true});assert.ok([400,403,409].includes(denied.status));const after=await ctx.pool.get('other','/submissions?assignmentId='+item.id+'&limit=100');assert.deepEqual(after.data,before.data);await ctx.evidence('closed-server-denial',denied);
  });
  await ctx.step('Final consistency: published grading and submission status agree',async()=>{
   assert.ok(['SUBMITTED','GRADED'].includes(ctx.result.journey.parentStatus),'Parent status must be SUBMITTED or GRADED after published grading (Q9)');
   await ctx.evidence('parent-status-observation-480',{issue:480,decisionId:'DEC-PARENT-SUBMISSION-STATUS-OBSERVATIONAL',observedParent:ctx.result.journey.parentStatus});
  });
 })));
