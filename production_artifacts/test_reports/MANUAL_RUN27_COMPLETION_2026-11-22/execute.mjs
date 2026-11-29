import assert from 'node:assert/strict';
import {mkdir,writeFile,readFile,readdir} from 'node:fs/promises';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import webdriver from '../../../test/selenium/node_modules/selenium-webdriver/index.js';
import chrome from '../../../test/selenium/node_modules/selenium-webdriver/chrome.js';
import '../../../test/selenium/config/runtime.js';
import {FixturePool} from '../../../test/selenium/common/fixtures/pool.js';
import {UI} from '../../../test/selenium/common/ui/ui.js';
import {redact} from '../../../test/selenium/common/runner/core.js';
import {observerScript} from '../../../test/selenium/common/runner/browser-observer.js';
import {gradingFixture,classProgress} from '../../../test/selenium/common/flows/grading.js';
const {Builder,By}=webdriver;
const out=join(dirname(fileURLToPath(import.meta.url)),process.env.MANUAL27_SUBDIR||'.');await mkdir(out,{recursive:true});
const selected=new Set(process.argv.slice(2).map(Number));
const secrets=Object.entries(process.env).filter(([k])=>/PASSWORD|TOKEN|SECRET/.test(k)).map(([,v])=>v);
const pool=new FixturePool({apiBase:'https://api-staging.hotung9108.me/api/v1',admin:{email:process.env.SELENIUM_ADMIN_EMAIL,password:process.env.SELENIUM_ADMIN_PASSWORD},output:out,secrets});
const report={startedAt:new Date().toISOString(),runId:27,liveExecution:true,baseUrl:'https://staging.hotung9108.me',results:[],scope:'Complete only eight previously Untested cases; preserve earlier outcomes',fixtureReplacement:'Fresh isolated QA users/class/grading instead of historical personal accounts and class 171'};
let driver,ui,current;
const ctx={pool,baseUrl:report.baseUrl,test:{id:'MANUAL27'},step:async(name,fn)=>{current.steps.push(name);return fn();},evidence:async(name,value)=>writeFile(join(current.dir,name+'.json'),JSON.stringify(redact(value,secrets),null,2))};
async function flush(){await writeFile(join(out,'summary.json'),JSON.stringify(redact(report,secrets),null,2));}
async function browser(){const options=new chrome.Options();options.addArguments('--headless=new','--window-size=1440,1000','--disable-notifications');if(process.env.SELENIUM_BROWSER_BINARY)options.setChromeBinaryPath(process.env.SELENIUM_BROWSER_BINARY);await mkdir(join(out,'downloads'),{recursive:true});options.setUserPreferences({'download.default_directory':join(out,'downloads'),'download.prompt_for_download':false});driver=await new Builder().forBrowser('chrome').setChromeOptions(options).build();ctx.driver=driver;await driver.sendDevToolsCommand('Page.addScriptToEvaluateOnNewDocument',{source:observerScript});ui=new UI(ctx);}
async function capture(){if(!driver)return;try{await writeFile(join(current.dir,'final.png'),await driver.takeScreenshot(),'base64');const data=await driver.executeScript('return {url:location.href,text:document.body.innerText,actions:Array.from(document.querySelectorAll("button,a")).filter(x=>x.getClientRects().length).map(x=>({text:x.innerText,title:x.title,href:x.getAttribute("href")})),network:window.__srsNetwork||[]}');await ctx.evidence('observed-ui',data);current.url=data.url;}catch(e){current.captureError=e.name;}}
async function run(id,title,fn){if(selected.size&&!selected.has(id))return;current={id,title,startedAt:new Date().toISOString(),dir:join(out,String(id)),steps:[]};ctx.test.id=String(id);await mkdir(current.dir,{recursive:true});const start=Date.now();try{await browser();await fn();current.status='PASSED';}catch(e){current.status=e.name==='Blocked'?'BLOCKED':'FAILED';current.reason=redact(e.name+': '+e.message,secrets);}finally{await capture();if(driver)await driver.quit().catch(()=>{});driver=null;current.durationMs=Date.now()-start;current.finishedAt=new Date().toISOString();report.results.push(current);await flush();console.log(JSON.stringify({id,status:current.status,reason:current.reason}));}}
try{
 await pool.init();ctx.test.id='MANUAL27-FIXTURE';
 const graded=await gradingFixture(ctx,'READING');
 await pool.request('teacher','PUT','/gradings/'+graded.grading.id,{finalScore:7.5,finalFeedback:'Manual Run27 verified fixture feedback',note:'Isolated QA fixture'});
 const saved=await pool.get('teacher','/gradings/'+graded.grading.id);assert.equal(saved.status,'COMPLETED');assert.equal(Number(saved.finalScore),7.5);
 report.fixture={classId:pool.class.id,className:pool.class.name,studentId:pool.users.student.id,studentName:pool.users.student.fullName,assignmentId:graded.item.id,assignmentTitle:graded.item.title,gradingId:graded.grading.id,score:7.5,feedback:saved.finalFeedback};
 await run(4652,'Strict boundary-whitespace login rejection',async()=>{
  await driver.get(report.baseUrl+'/login');await ui.fill('#login-email','   '+pool.users.teacher.email+'   ');await ui.fill('#login-password',pool.users.teacher.password);
  const entered=await(await ui.visible('#login-email')).getAttribute('value');await ctx.evidence('email-boundary',{requestedBoundarySpaces:3,actualInput:entered,positiveApiIdentity:pool.sessions.teacher.user.id});
  const negativeApi=await pool.request(null,'POST','/auth/login',{email:'   '+pool.users.teacher.email+'   ',password:pool.users.teacher.password},{allowError:true});await ctx.evidence('api-whitespace-rejection',negativeApi);assert.equal(negativeApi.status,400);assert.ok(!negativeApi.data.accessToken);
  await(await ui.visible('form.login-form button[type=submit]')).click();
  await driver.wait(async()=>{const path=new URL(await driver.getCurrentUrl()).pathname;const text=await driver.findElement(By.css('body')).getText();return path!='/login'||/khoảng trắng|whitespace|không chính xác|invalid|không hợp lệ/i.test(text);},12000);
  assert.equal(new URL(await driver.getCurrentUrl()).pathname,'/login','Boundary whitespace must not create a browser login session');
  const session=await driver.executeScript('return {hasAccess:!!localStorage.getItem("eh_access_token"),hasUser:!!localStorage.getItem("eh_user")}');await ctx.evidence('session-after-rejection',session);assert.equal(session.hasAccess,false);await ui.has(/khoảng trắng|whitespace|không chính xác|invalid|không hợp lệ/i);
  const api=await pool.request(null,'POST','/auth/login',{email:'   '+pool.users.teacher.email+'   ',password:pool.users.teacher.password},{allowError:true});await ctx.evidence('api-whitespace-rejection',api);assert.equal(api.status,400);assert.ok(!api.data.accessToken);
 });
 await run(4690,'Teacher gradebook export and file content',async()=>{
  await ui.login('teacher');await classProgress(ctx,ui);await ui.button(/^Sổ điểm & Học viên|^Gradebook & Students|^(Bảng điểm|Sổ điểm|Gradebook|Grades)$/i);await ui.ready();
  const before=new Set(await readdir(join(out,'downloads')));const started=Date.now();await ui.button(/xuất.*(báo cáo|excel|csv)|export/i);
  let file;await driver.wait(async()=>{file=(await readdir(join(out,'downloads'))).find(n=>!before.has(n)&&/\.(csv|xlsx)$/i.test(n));return !!file;},10000,'Export must download CSV/XLSX within 10 seconds');
  const bytes=await readFile(join(out,'downloads',file));assert.ok(bytes.length>0);await ctx.evidence('export-file',{file,bytes:bytes.length,downloadMs:Date.now()-started,expectedStudent:pool.users.student.fullName,expectedScore:7.5});
  if(/\.csv$/i.test(file)){const text=bytes.toString('utf8');await ctx.evidence('export-content',{text});assert.ok(text.includes(pool.users.student.fullName));assert.match(text,/7[.,]5/);}
  else{current.requiresXlsxContentVerification=true;current.downloadedFile=file;throw Object.assign(new Error('XLSX downloaded; inspect worksheet contents before accepting full case'),{name:'Blocked'});}
 });
 await run(4691,'Student gradebook with official score and teacher feedback',async()=>{
  await ui.login('student');await driver.get(report.baseUrl+'/student/grades');await ui.visible('main');await ui.ready();
  const text=await ui.text();await ctx.evidence('gradebook-and-saved-grade',{text,expected:{title:graded.item.title,score:7.5,feedback:saved.finalFeedback,skill:'READING'},saved});
  assert.ok(text.includes(graded.item.title),'Exact graded assignment must be visible in student gradebook');
  assert.match(text,/7[.,]5/);assert.match(text,/Reading|Đọc/i);
  if(!text.includes(saved.finalFeedback)){let opened=false;for(const e of await driver.findElements(By.css('main a,main button'))){if(/chi tiết|details|xem kết quả|view result|xem lời giải/i.test(await e.getText())){await e.click();opened=true;break;}}if(opened){await ui.visible('main');await ui.ready();}assert.ok((await ui.text()).includes(saved.finalFeedback),'Official teacher feedback must be visible from the gradebook workflow');}
 });
 await run(4663,'Admin grading audit displays correction details',async()=>{
  const note='Manual27 audit correction '+pool.prefix;await pool.request('teacher','PUT','/gradings/'+graded.grading.id,{finalScore:8,finalFeedback:'Corrected isolated QA feedback',note});
  const logs=await pool.get('teacher','/gradings/'+graded.grading.id+'/change-logs');await ctx.evidence('expected-grading-log',{logs,note,teacherName:pool.users.teacher.fullName});
  const log=logs.data.find(x=>Number(x.oldScore)===7.5&&Number(x.newScore)===8&&x.note===note);assert.ok(log,'Fixture correction must produce a specific change log');
  await ui.login('admin');await driver.get(report.baseUrl+'/admin/audit/gradings');await ui.visible('main');await ui.ready();
  await ui.rowAction('GR-'+graded.grading.id,/Xem lịch sử sửa điểm|View.*history/i);await driver.wait(async()=>(await driver.findElement(By.css('body')).getText()).includes(note),10000,'Specific grading history must load');
  const text=await driver.findElement(By.css('body')).getText();await ctx.evidence('audit-table',{text,note,log});assert.ok(text.includes(note),'Admin history must display the exact correction reason');assert.ok(text.includes(pool.users.teacher.fullName),'Admin history must display the modifying teacher');assert.match(text,/7[.,]5/);assert.match(text,/\b8(?:[.,]0)?\b/);assert.match(text,/22\/11\/2026|2026-11-22/);
 });
 await run(4692,'Student cannot modify teacher grading API',async()=>{
  await ui.login('student');const before=await pool.get('teacher','/gradings/'+graded.grading.id);
  const response=await pool.request('student','PUT','/gradings/'+graded.grading.id,{finalScore:9,finalFeedback:'Unauthorized QA attempt',note:'Authorization negative test'},{allowError:true});
  const after=await pool.get('teacher','/gradings/'+graded.grading.id);await ctx.evidence('student-grading-denied',{response,before,after});assert.equal(response.status,403);assert.equal(after.finalScore,before.finalScore);assert.equal(after.finalFeedback,before.finalFeedback);
 });
 for(const [id,target] of [[4693,'/admin/dashboard'],[4694,'/teacher/classes']])await run(id,'Student route guard '+target,async()=>{
  await ui.login('student');await driver.get(report.baseUrl+target);await driver.wait(async()=>new URL(await driver.getCurrentUrl()).pathname!==target,10000,'Student must leave forbidden route');
  const path=new URL(await driver.getCurrentUrl()).pathname;await ctx.evidence('guard-outcome',{requested:target,actual:path,role:'STUDENT'});assert.ok(['/403','/student/dashboard','/forbidden'].includes(path),'Expected forbidden page or student dashboard; got '+path);assert.doesNotMatch(await driver.findElement(By.css('body')).getText(),/Quản trị hệ thống|System Administration/i);
 });
 await run(4695,'Unauthenticated teacher route requires login',async()=>{await driver.get(report.baseUrl+'/teacher/dashboard');await ui.path('/login');await ui.visible('#login-email');const session=await driver.executeScript('return {hasAccess:!!localStorage.getItem("eh_access_token")}');await ctx.evidence('guest-redirect',session);assert.equal(session.hasAccess,false);});
 await run(4696,'Unknown URL renders usable 404',async()=>{await driver.get(report.baseUrl+'/trang-khong-ton-tai-404-test');await driver.wait(async()=>/404|không tìm thấy|not found/i.test(await driver.findElement(By.css('body')).getText()),10000);let returnAction=false;for(const e of await driver.findElements(By.css('a,button')))if(await e.isDisplayed()&&/trang chủ|đăng nhập|home|login|quay lại|go back/i.test(await e.getText()))returnAction=true;assert.ok(returnAction,'404 page must provide a return/home/login action');});
}catch(e){report.setupError=redact(e.name+': '+e.message,secrets);console.log('SETUP '+report.setupError);}
finally{report.cleanupErrors=await pool.cleanup();report.retainedFixtures=pool.resources.filter(x=>x.state==='ARCHIVED');report.remainingFixtures=pool.resources.filter(x=>!['DELETED','ARCHIVED'].includes(x.state));report.finishedAt=new Date().toISOString();report.counts=report.results.reduce((a,x)=>(a[x.status]=(a[x.status]||0)+1,a),{});await flush();console.log(JSON.stringify({results:report.results.length,counts:report.counts,cleanupErrors:report.cleanupErrors,remaining:report.remainingFixtures.length,retained:report.retainedFixtures.length}));}
