import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import '../config/runtime.js';
import {FixturePool} from '../common/fixtures/pool.js';
import {redact} from '../common/runner/core.js';
const output=resolve(process.env.TESTING_API_OUTPUT||'reports/testing-api-retest-20261120-r2');await mkdir(output,{recursive:true});
const secrets=Object.entries(process.env).filter(([k])=>/PASSWORD|TOKEN|SECRET/.test(k)).map(([,v])=>v);
const pool=new FixturePool({apiBase:'https://api-staging.hotung9108.me/api/v1',admin:{email:process.env.SELENIUM_ADMIN_EMAIL,password:process.env.SELENIUM_ADMIN_PASSWORD},output,secrets});
const run={startedAt:new Date().toISOString(),results:[]};
async function check(task,id,requirementDecisionIds,fn){const from=pool.events.length;const result={task,id,requirementDecisionIds,startedAt:new Date().toISOString()};try{result.observed=await fn();result.status='PASSED';}catch(e){result.status='FAILED';result.reason=e.message;}result.events=pool.events.slice(from);run.results.push(redact(result,secrets));console.log(task,id,result.status,redact(result.reason||'',secrets));await writeFile(join(output,'summary.json'),JSON.stringify(redact(run,secrets),null,2));}
try{
 await pool.init();
 await check('BE-78','reset-password',['DEC-ADMIN-RESET'],async()=>{
  const user=await pool.createUser('STUDENT','Reset');const session=await pool.request(null,'POST','/auth/login',{email:user.email,password:user.password});secrets.push(session.accessToken,session.refreshToken);
  for(const role of ['teacher','student'])assert.equal((await pool.request(role,'POST',`/admin/users/${user.id}/reset-password`,undefined,{allowError:true})).status,403);
  const response=await pool.request('admin','POST',`/admin/users/${user.id}/reset-password`);assert.equal(typeof response.newPassword,'string');secrets.push(response.newPassword);assert.equal(response.newPassword.length,16);
  assert.equal((await pool.request(null,'POST','/auth/login',{email:user.email,password:response.newPassword},{allowError:true})).status,200);
  assert.equal((await pool.request(null,'POST','/auth/login',{email:user.email,password:user.password},{allowError:true})).status,401);
  assert.equal((await pool.request(null,'POST','/auth/refresh',{refreshToken:session.refreshToken},{allowError:true})).status,401);
  return {newLogin:200,oldLogin:401,oldRefresh:401,teacher:403,student:403};
 });
 await check('BE-83','locked-teacher-create-update',['DEC-CLASS-LOCKED-TEACHER'],async()=>{
  const teacher=await pool.createUser('TEACHER','LockedTeacher');await pool.request('admin','PATCH',`/admin/users/${teacher.id}/status`,{status:'LOCKED'});
  const payload={name:pool.prefix+'-Locked',level:'B1',teacherId:teacher.id,startDate:'2026-11-20',endDate:'2027-11-20'};
  assert.equal((await pool.request('admin','POST','/classes',payload,{allowError:true})).status,400);
  assert.equal((await pool.request('admin','PUT',`/classes/${pool.class.id}`,{teacherId:teacher.id},{allowError:true})).status,400);
  assert.equal((await pool.get('admin',`/classes/${pool.class.id}`)).teacher.id,pool.users.teacher.id);
  await pool.request('admin','PUT',`/classes/${pool.class.id}`,{teacherId:pool.users.outsider.id});assert.equal((await pool.get('admin',`/classes/${pool.class.id}`)).teacher.id,pool.users.outsider.id);
  await pool.request('admin','PUT',`/classes/${pool.class.id}`,{teacherId:pool.users.teacher.id});return {lockedCreate:400,lockedUpdate:400,activeUpdate:200};
 });
 await check('BE-84','reopen-and-attempt-cap',['DEC-ATTEMPT-UPDATE-CAP'],async()=>{
  const item=await pool.assignment('READING',{maxSubmissions:2});await pool.submitted(item);await pool.request('student','POST',`/assignments/${item.id}/submissions`);
  assert.equal((await pool.request('teacher','PUT',`/assignments/${item.id}`,{maxSubmissions:1},{allowError:true})).status,400);
  await pool.request('teacher','PUT',`/assignments/${item.id}`,{maxSubmissions:3});assert.equal((await pool.get('teacher',`/assignments/${item.id}`)).maxSubmissions,3);
  assert.equal((await pool.request('teacher','PUT',`/assignments/${item.id}`,{maxSubmissions:1.5},{allowError:true})).status,400);
  await pool.request('teacher','PATCH',`/assignments/${item.id}/status`,{status:'CLOSED'});await pool.request('teacher','PATCH',`/assignments/${item.id}/status`,{status:'PUBLISHED',closeAt:new Date(Date.now()+86400000).toISOString()});assert.equal((await pool.get('teacher',`/assignments/${item.id}`)).status,'PUBLISHED');return {reopen:'PUBLISHED',cap:3,lowerCap:400,decimalCap:400};
 });
 await check('BE-86','teacher-candidates-pagination',['SRS-UC009'],async()=>{
  const path=`/classes/${pool.class.id}/candidates`;const a=await pool.get('teacher',path+'?page=1&limit=1');const b=await pool.get('teacher',path+'?page=2&limit=1');assert.equal(a.data.length,1);assert.equal(b.data.length,1);assert.notEqual(a.data[0].id,b.data[0].id);const search=await pool.get('teacher',path+'?q='+encodeURIComponent(pool.users.empty.email));assert.ok(search.data.some(x=>x.id===pool.users.empty.id));return {page1:a,page2:b,search};
 });
 await check('BE-85','overall-endpoint',['SRS-UC030'],async()=>{const data=await pool.get('teacher',`/evaluations/students/${pool.users.student.id}/overall?classId=${pool.class.id}`);assert.ok('overallScore' in data);assert.equal(data.limitedData,true);return data;});
 await check('BE-88','own-progress-rbac',['SRS-UC031'],async()=>{const own=await pool.request('student','GET',`/reports/students/${pool.users.student.id}/progress`,undefined,{allowError:true});assert.equal(own.status,200);const other=await pool.request('student','GET',`/reports/students/${pool.users.other.id}/progress`,undefined,{allowError:true});assert.equal(other.status,403);return {own:own.status,other:other.status};});
}catch(e){run.setupError=redact(e.message,secrets);console.log('SETUP',run.setupError);}finally{run.cleanupErrors=await pool.cleanup();run.retained=pool.resources.filter(r=>r.state==='ARCHIVED');run.finishedAt=new Date().toISOString();await writeFile(join(output,'summary.json'),JSON.stringify(redact(run,secrets),null,2));console.log(output);}
