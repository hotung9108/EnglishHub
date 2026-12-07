import '../config/runtime.js';
import assert from 'node:assert/strict';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {FixturePool} from '../common/fixtures/pool.js';
const base=resolve('../../production_artifacts/test_reports/STAGING_RETEST_2026-11-28');
for(const name of ['runtime-followup','runtime-ai-final','runtime-mobile-multi','runtime-pm-menu']){
 const original=join(base,name),output=join(original,'cleanup-recovery');await mkdir(output,{recursive:true});
 const resources=JSON.parse(await readFile(join(original,'fixture-journal.json'),'utf8'));
 const secrets=Object.entries(process.env).filter(([k])=>/PASSWORD|TOKEN|SECRET/.test(k)).map(([,v])=>v);
 const pool=new FixturePool({apiBase:'https://api-staging.hotung9108.me/api/v1',admin:{email:process.env.SELENIUM_ADMIN_EMAIL,password:process.env.SELENIUM_ADMIN_PASSWORD},output,secrets});
 pool.resources=resources;pool.prefix=(resources.find(r=>r.type==='class')?.name||resources.find(r=>r.type==='assignment')?.title).split('-')[0];await pool.login('admin',pool.admin);
 let teacher;
 for(const role of ['teacher','outsider']){
  const resource=resources.find(r=>r.type==='user'&&r.state!=='DELETED'&&r.email.includes('-'+role+'-'));if(!resource)continue;
  const found=await pool.request('admin','GET',`/admin/users/${resource.id}`,undefined,{allowError:true});if(found.status===404)continue;assert.equal(found.status,200);assert.equal(found.data.email,resource.email);
  const reset=await pool.request('admin','POST',`/admin/users/${resource.id}/reset-password`);secrets.push(reset.newPassword);pool.users[role]={...resource,password:reset.newPassword};await pool.login(role,pool.users[role]);if(role==='teacher')teacher=pool.users[role];
 }
 if(!teacher&&resources.some(r=>r.type==='assignment'&&!['DELETED','ARCHIVED'].includes(r.state))){
  teacher=await pool.createUser('TEACHER','RecoveryTeacher');pool.users.teacher=teacher;await pool.login('teacher');
  for(const resource of resources.filter(r=>r.type==='class'&&r.state!=='DELETED')){
   const found=await pool.request('admin','GET',`/classes/${resource.id}`,undefined,{allowError:true});if(found.status===404)continue;assert.equal(found.status,200);assert.equal(found.data.name,resource.name);assert.ok(resource.name.startsWith(pool.prefix));
   const move=await pool.request('admin','PUT',`/classes/${resource.id}`,{teacherId:teacher.id},{allowError:true});console.log(name,'owned class reassignment',resource.id,move.status);
  }
 }
 for(const r of resources)if(r.type==='assignment'&&r.owner==='admin'&&teacher)r.owner='teacher';
 const errors=await pool.cleanup();await writeFile(join(original,'fixture-journal.json'),JSON.stringify(pool.resources,null,2));await writeFile(join(original,'cleanup-recovered.json'),JSON.stringify({finishedAt:new Date().toISOString(),errors,resources:pool.resources,scope:'Only exact QA identities from the original fixture journal; no database operations.'},null,2));console.log(name,'remaining cleanup errors',errors.length);
}
