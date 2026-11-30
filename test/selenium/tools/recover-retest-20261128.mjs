import '../config/runtime.js';
import {readFile,writeFile} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {FixturePool} from '../common/fixtures/pool.js';
const base=resolve('../../production_artifacts/test_reports/STAGING_RETEST_2026-11-28');
for(const name of ['runtime-followup','runtime-ai']){
 const output=join(base,name),resources=JSON.parse(await readFile(join(output,'fixture-journal.json'),'utf8'));
 const secrets=Object.entries(process.env).filter(([k])=>/PASSWORD|TOKEN|SECRET/.test(k)).map(([,v])=>v);
 const pool=new FixturePool({apiBase:'https://api-staging.hotung9108.me/api/v1',admin:{email:process.env.SELENIUM_ADMIN_EMAIL,password:process.env.SELENIUM_ADMIN_PASSWORD},output,secrets});
 pool.resources=resources;pool.prefix=(resources.find(r=>r.type==='class')?.name||resources.find(r=>r.type==='assignment')?.title).split('-')[0];await pool.login('admin',pool.admin);
 for(const role of ['teacher','outsider']){
  const resource=resources.find(r=>r.type==='user'&&r.state!=='DELETED'&&r.email.includes('-'+role+'-'));if(!resource)continue;
  const reset=await pool.request('admin','POST',`/admin/users/${resource.id}/reset-password`);secrets.push(reset.newPassword);pool.users[role]={...resource,password:reset.newPassword};await pool.login(role,pool.users[role]);
 }
 for(const resource of resources)if(resource.type==='assignment'&&!pool.sessions[resource.owner])resource.owner='admin';
 const errors=await pool.cleanup();await writeFile(join(output,'recovery.json'),JSON.stringify({finishedAt:new Date().toISOString(),errors,reason:'Original worker interrupted; resumed cleanup only on journaled QA fixture identities.'},null,2));console.log(name,'cleanup errors',errors.length);
}
