import {startFlow} from 'lighthouse';
import {launch} from 'chrome-launcher';
import puppeteer from 'puppeteer-core';
import {mkdir,writeFile,readFile,readdir} from 'node:fs/promises';
import {resolve,join,relative} from 'node:path';
import {createHash} from 'node:crypto';
import {existsSync} from 'node:fs';
import {prepare} from './prepare.mjs';
import {limitations} from './targets.mjs';
import {execFileSync} from 'node:child_process';
import '../selenium/config/runtime.js';
import {FixturePool} from '../selenium/common/fixtures/pool.js';
import {redact} from '../selenium/common/runner/core.js';
import {targets,selectTargets,assertRoute,renderIndex,escapeHtml as h} from './config.mjs';

const args=process.argv.slice(2);
const value=name=>args.find(a=>a.startsWith(`--${name}=`))?.slice(name.length+3);
for(const arg of args)if(!/^--(list|public|headed)$|^--(pages|run-id|browser)=/.test(arg))throw new Error('Unknown argument '+arg);
if(args.includes('--list')){console.log(targets.map(t=>`${t.id}\t${t.role||'public'}\t${t.requirements.join(', ')}`).join('\n'));process.exit(0);}
const browserNames=(value('browser')||'all')==='all'?['chrome','edge']:[value('browser')];
if(browserNames.some(b=>!['chrome','edge'].includes(b)))throw new Error('Use --browser=chrome, edge or all');
const selected=selectTargets(args.includes('--public')?'login':value('pages'));
const baseUrl=(process.env.SELENIUM_BASE_URL||'https://staging.hotung9108.me').replace(/\/$/,'');
const apiBase=(process.env.SELENIUM_API_BASE_URL||'https://api-staging.hotung9108.me/api/v1').replace(/\/$/,'');
for(const url of [baseUrl,apiBase]){const u=new URL(url);if(!['https:','http:'].includes(u.protocol)||u.username||u.password||(!['staging.hotung9108.me','api-staging.hotung9108.me','localhost','127.0.0.1'].includes(u.hostname)))throw new Error('Only staging or localhost is supported');}
const root=resolve(import.meta.dirname,'../..');
const runId=value('run-id')||new Date().toISOString().replace(/[:.]/g,'-');
if(!/^[a-zA-Z0-9_-]+$/.test(runId))throw new Error('Invalid run ID');
const library=resolve(root,'test/reports/lighthouse');
const out=join(library,'runs',runId);await mkdir(out,{recursive:true});
// Refuse overwriting historical reports.
try{await readFile(join(out,'summary.json'));throw new Error('Run ID already exists');}catch(e){if(e.code!=='ENOENT')throw e;}
const fixtureOut=join(out,'fixtures');await mkdir(fixtureOut);
const secrets=Object.entries(process.env).filter(([k])=>/PASSWORD|TOKEN|SECRET/.test(k)).map(([,v])=>v).filter(Boolean);
const pool=new FixturePool({apiBase,admin:{email:process.env.SELENIUM_ADMIN_EMAIL,password:process.env.SELENIUM_ADMIN_PASSWORD},output:fixtureOut,secrets});
const summary={schemaVersion:1,runId,baseUrl,apiBase,startedAt:new Date().toISOString(),mode:'snapshot',browsers:browserNames,limitations,scope:'Accessibility supporting evidence; no automatic product PASS/FAIL',localSha:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),deployedSha:'NOT_VERIFIED',baseline:'test/requirements/sources/final-srs-2026-11-21/SRS-final.pdf',results:[],cleanup:{errors:[],remaining:[]}};
let chrome,browser,page,data={};
const plan={createdAt:new Date().toISOString(),viewport:{width:1366,height:768,dpr:1},browsers:browserNames,targets:selected.map(({id,label,role,uc,requirements,prepare})=>({id,label,role,uc,requirements,prepare})),limitations};
await writeFile(join(out,'plan.json'),JSON.stringify(plan,null,2));
summary.sourceSha256=createHash('sha256').update(await readFile(new URL('./run.mjs',import.meta.url))).update(await readFile(new URL('./targets.mjs',import.meta.url))).update(await readFile(new URL('./prepare.mjs',import.meta.url))).digest('hex');
const save=async()=>{await writeFile(join(out,'summary.json'),JSON.stringify(redact(summary,secrets),null,2));await writeFile(join(out,'index.html'),renderIndex(summary));};
try{
 if(selected.some(t=>t.role)){
  if(!pool.admin.email||!pool.admin.password)throw new Error('Set SELENIUM_ADMIN_EMAIL and SELENIUM_ADMIN_PASSWORD in test/selenium/.env');
  await pool.login('admin',pool.admin);if(pool.sessions.admin.user.role!=='ADMIN')throw new Error('Fixture creator must be ADMIN');
  for(const [role,name] of [['admin','ADMIN'],['teacher','TEACHER'],['student','STUDENT'],['emptyTeacher','TEACHER'],['emptyStudent','STUDENT']])pool.users[role]=await pool.createUser(name,role);
  await pool.login('teacher');await pool.login('student');
  pool.class=await pool.createClass('Lighthouse',pool.users.teacher.id);await pool.member(pool.class.id,pool.users.student.id);
  Object.assign(data,{studentId:pool.users.student.id,teacherId:pool.users.teacher.id,classId:pool.class.id,skills:{},running:{}});
  data.reading=await pool.assignment('READING');data.submitted=await pool.submitted(data.reading);
  data.draft=await pool.assignment('WRITING',{status:'DRAFT'});
  for(const skill of ['writing','speaking','reading','listening']){
   data.skills[skill]=await pool.assignment(skill.toUpperCase());
   data.running[skill]=await pool.request('student','POST',`/assignments/${data.skills[skill].id}/submissions`);
  }
  for(const skill of ['writing','speaking','listening']){
   const item=await pool.assignment(skill.toUpperCase());data[skill+'Submitted']={item,...await pool.submitted(item)};
  }
 }
 for(const browserName of browserNames){
 try{
 const edgePaths=[process.env.EDGE_PATH,'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Microsoft/Edge/Application/msedge.exe'].filter(Boolean);
 const chromePath=browserName==='edge'?edgePaths.find(p=>existsSync(p)):process.env.CHROME_PATH;
 if(browserName==='edge'&&!chromePath)throw new Error('Microsoft Edge not installed; set EDGE_PATH');
 chrome=await launch({chromeFlags:[...(args.includes('--headed')?[]:['--headless=new']),'--window-size=1366,768'],chromePath:chromePath||undefined});
 browser=await puppeteer.connect({browserURL:`http://127.0.0.1:${chrome.port}`});page=await browser.newPage();page.setDefaultTimeout(30000);page.setDefaultNavigationTimeout(45000);
 let currentRole;
 const login=async role=>{
  if(role&&currentRole===role){const id=await page.evaluate(()=>JSON.parse(localStorage.getItem('eh_user')||'null')?.id);if(id===pool.users[role].id)return;}
  currentRole=undefined;
  await page.goto(baseUrl+'/login',{waitUntil:'domcontentloaded'});await page.evaluate(()=>{localStorage.clear();sessionStorage.clear();});await page.reload({waitUntil:'domcontentloaded'});
  await page.waitForSelector('#login-email',{visible:true});
  if(!role)return;
  await page.type('#login-email',pool.users[role].email);await page.type('#login-password',pool.users[role].password);await page.click('button[type=submit]');
  const expectedRole=pool.users[role].role.toLowerCase();await page.waitForFunction(r=>location.pathname.startsWith('/'+r+'/'),{},expectedRole);await page.waitForSelector('aside',{visible:true});
  const identity=await page.evaluate(()=>JSON.parse(localStorage.getItem('eh_user')||'null'));
  if(identity?.id!==pool.users[role].id)throw new Error('Authenticated fixture identity mismatch');
  currentRole=role;
 };
 for(const target of selected){
  const key=browserName+'-'+target.id;
  const entry={id:target.id,label:target.label,browserName,role:target.role,uc:target.uc,requirements:target.requirements,status:'ERROR',steps:['Login as dedicated fixture role','Open exact route and wait for target control',target.prepare||'Initial rendered state','Lighthouse Accessibility snapshot','Capture report and screenshot'],expected:'Audit the intended rendered state with preserved authentication; findings need SRS review',startedAt:new Date().toISOString()};
  try{
   await page.setViewport({width:1366,height:768,deviceScaleFactor:1,isMobile:false});await login(target.role);
   const route=typeof target.route==='function'?target.route(data):target.route;const url=baseUrl+route;
   await page.goto(url,{waitUntil:'domcontentloaded'});await page.waitForSelector(target.ready,{visible:true});assertRoute(page.url(),url);
   await prepare(page,target,pool);
   await page.waitForFunction(()=>!document.querySelector('main [aria-busy=true]')&&!/^(Loading|Đang tải)/i.test(document.querySelector('main')?.innerText?.trim()||''));
   await page.evaluate(()=>document.fonts.ready);
   const flow=await startFlow(page,{name:target.id,flags:{onlyCategories:['accessibility'],formFactor:'desktop',screenEmulation:{disabled:true},disableStorageReset:true}});
   await flow.snapshot({name:target.label||target.id});const result=await flow.createFlowResult();const lhr=result.steps[0].lhr;
   if(lhr.runtimeError)throw new Error(lhr.runtimeError.message);assertRoute(page.url(),url);
   const screenshots=key+'.png';await page.screenshot({path:join(out,screenshots),fullPage:true});
   await writeFile(join(out,key+'.json'),JSON.stringify(redact(lhr,secrets),null,2));await writeFile(join(out,key+'.html'),redact(await flow.generateReport(),secrets));
   Object.assign(entry,{status:'AUDITED',url:page.url(),score:lhr.categories.accessibility.score===null?null:Math.round(lhr.categories.accessibility.score*100),lighthouseVersion:lhr.lighthouseVersion,browser:await browser.version(),viewport:await page.evaluate(()=>({width:innerWidth,height:innerHeight,dpr:devicePixelRatio})),report:key+'.html',json:key+'.json',screenshot:screenshots,failures:lhr.categories.accessibility.auditRefs.filter(ref=>lhr.audits[ref.id].score===0).map(ref=>({id:ref.id,title:lhr.audits[ref.id].title,reviewRequired:true}))});
   console.log(`${browserName}/${target.id}: AUDITED ${entry.score}/100; ${entry.failures.length} audits need review`);
  }catch(e){entry.error=redact(e.message,secrets);try{entry.screenshot=key+'-error.png';await page.screenshot({path:join(out,entry.screenshot),fullPage:true});entry.actual=redact(await page.evaluate(()=>({url:location.href,title:document.title,text:document.querySelector('main')?.innerText?.slice(0,2500)||document.body.innerText.slice(0,2500)})),secrets);}catch{}process.exitCode=1;console.log(`${browserName}/${target.id}: ERROR ${entry.error}`);}
  entry.finishedAt=new Date().toISOString();summary.results.push(entry);await save();
 }
 }catch(e){summary.results.push({id:'browser-setup',browserName,status:'ERROR',error:redact(e.message,secrets)});process.exitCode=1;}
 finally{if(browser){await browser.disconnect();browser=undefined;}if(chrome){await chrome.kill();chrome=undefined;}}
 }
}catch(e){summary.setupError=redact(e.message,secrets);process.exitCode=1;console.error(summary.setupError);}
finally{
 try{if(browser)await browser.disconnect();}catch(e){summary.browserCloseError=e.message;process.exitCode=1;}
 try{if(chrome)await chrome.kill();}catch(e){summary.browserCloseError=e.message;process.exitCode=1;}
 try{summary.cleanup.errors=await pool.cleanup();}catch(e){summary.cleanup.errors.push(redact(e.message,secrets));}
 summary.cleanup.remaining=pool.resources.filter(r=>r.state!=='DELETED').map(r=>({type:r.type,id:r.id,state:r.state}));
 if(summary.cleanup.errors.length)process.exitCode=1;
 for(const browserName of browserNames)for(const target of selected)if(!summary.results.some(r=>r.id===target.id&&r.browserName===browserName))summary.results.push({id:target.id,label:target.label,browserName,role:target.role,uc:target.uc,requirements:target.requirements,status:'NOT_RUN',error:summary.setupError||'Browser setup interrupted'});
 summary.finishedAt=new Date().toISOString();await save();
 const runs=[];for(const dir of await readdir(join(library,'runs'),{withFileTypes:true})){if(!dir.isDirectory())continue;try{const s=JSON.parse(await readFile(join(library,'runs',dir.name,'summary.json'),'utf8'));runs.push(s);}catch{}}
 await writeFile(join(library,'index.html'),`<!doctype html><html lang="vi"><meta charset="utf-8"><title>Lighthouse runs</title><body style="font:16px system-ui;margin:32px"><h1>Lịch sử Lighthouse</h1><p>Điểm hỗ trợ rà Usability, không thay nghiệm thu SRS.</p><ul>${runs.sort((a,b)=>b.startedAt.localeCompare(a.startedAt)).map(s=>`<li><a href="runs/${h(s.runId)}/index.html">${h(s.runId)}</a> — ${s.results.filter(r=>r.status==='AUDITED').length}/${s.results.length} màn đã audit</li>`).join('')}</ul><a href="../index.html">Kho báo cáo chung</a></body></html>`);
 console.log(relative(root,join(out,'index.html')));
}
