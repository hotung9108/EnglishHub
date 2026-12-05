import '../config/runtime.js';
import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir,rm,statfs,access} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {join,resolve,relative,sep,dirname} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {Builder,Key,until} from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import {scenarios as registeredScenarios,caseFiles as registeredCaseFiles} from '../common/runner/registry.js';
import {definitions as visualDefinitions,scenarios as visualScenarios,caseFiles as visualCaseFiles} from '../common/runner/visual-additions.js';
import {reviews,snapshot as captureState} from '../common/flows/ui-audit.js';
import {createJourneyClassThroughUI} from '../common/flows/visual-admin-journey.js';
import {executeCase,Blocked,redact,report} from '../common/runner/core.js';
import {FixturePool} from '../common/fixtures/pool.js';
import {UI} from '../common/ui/ui.js';
import {observerScript} from '../common/runner/browser-observer.js';
import {procedureFingerprint} from '../common/runner/provenance.js';

// Separate campaign: does not rewrite catalog, product code or historical runs.
const args=process.argv.slice(2);
assert.ok(args.every(x=>/^--device=(pc|tablet|mobile)$/.test(x)||/^--case=[A-Z0-9_]+$/.test(x)||/^--cases-from=.+\.json$/.test(x)||['--list','--first-pass','--journeys','--ui-audit'].includes(x)||/^UC\d{3}$/.test(x)),'Unsupported option');
const journeys=args.includes('--journeys');
const uiAudit=args.includes('--ui-audit');
assert.ok(!(journeys&&uiAudit),'Choose either --journeys or --ui-audit');
assert.ok(!((journeys||uiAudit)&&args.includes('--first-pass')),'All selected review cases must remain selectable');
const device=args.find(x=>x.startsWith('--device='))?.split('=')[1]||'pc';
// Fixed CSS viewport + touch avoids Chrome mobile auto-zoom changing the layout
// viewport and invalidating WebDriver hit targets on overflowing pages.
const profile={pc:{width:1366,height:768,mobile:false},tablet:{width:820,height:1180,mobile:false},mobile:{width:390,height:844,mobile:false}}[device];
const root=fileURLToPath(new URL('../../../',import.meta.url));
const catalog=JSON.parse(await readFile(new URL('../catalog/cases.json',import.meta.url),'utf8'));
catalog.cases.push(...visualDefinitions);
const scenarios={...registeredScenarios,...visualScenarios},caseFiles={...registeredCaseFiles,...visualCaseFiles};
if(journeys){
 catalog.cases=reviews.filter(r=>/^UI_E2E_/.test(r.id)).map(({procedure,...definition})=>({...definition,
  requirementDecisionIds:[...new Set([...(definition.requirementDecisionIds||[]),'SRS-UC008','SRS-UC009','SRS-UC010','DEC-CLASS-DATE-ORDER','DEC-ENROLL-PERMISSIONS','DEC-PARENT-SUBMISSION-STATUS-OBSERVATIONAL'])],
  steps:'Admin tạo lớp, gán giáo viên và thêm hai học viên bằng UI; Teacher/Student thấy đúng lớp sau reload. Sau đó: '+definition.steps,
  expected:'Các bước giao bài/nộp/chấm phải dùng đúng classId vừa tạo bằng UI, với thành viên được thêm bằng UI và phiên riêng cho từng vai trò. '+definition.expected}));
 for(const review of reviews.filter(r=>/^UI_E2E_/.test(r.id))){scenarios[review.id]=review.procedure;caseFiles[review.id]='common/flows/ui-audit.js';}
}
if(uiAudit){
 catalog.cases=reviews.filter(r=>!/^UI_E2E_/.test(r.id)).map(({procedure,...definition})=>definition);
 for(const review of reviews.filter(r=>!/^UI_E2E_/.test(r.id))){scenarios[review.id]=review.procedure;caseFiles[review.id]='common/flows/ui-audit.js';}
}
const ucs=Array.from({length:35},(_,i)=>'UC'+String(i+1).padStart(3,'0'));
const wanted=args.filter(x=>x.startsWith('UC'));
const caseIds=args.filter(x=>x.startsWith('--case=')).map(x=>x.split('=')[1]);
const selectionFile=args.find(x=>x.startsWith('--cases-from='))?.slice('--cases-from='.length);
if(selectionFile){const ids=JSON.parse(await readFile(resolve(selectionFile),'utf8'));assert.ok(Array.isArray(ids)&&ids.every(x=>typeof x==='string'));caseIds.push(...ids);}
for(const id of caseIds)assert.ok(catalog.cases.some(c=>c.id===id),'Unknown case '+id);
const groups=ucs.filter(u=>!wanted.length||wanted.includes(u)).map(uc=>({uc,cases:catalog.cases.filter(c=>c.requirement.match(/UC\d{3}/)?.[0]===uc&&!c.scopeExclusion&&(!caseIds.length||caseIds.includes(c.id)))}));
// Round-robin reaches all UCs before spending the campaign on one large UC.
const selected=[];
for(let n=0;n<Math.max(...groups.map(g=>g.cases.length));n++)for(const g of groups)if(g.cases[n]&&(!args.includes('--first-pass')||n===0))selected.push(g.cases[n]);
if(journeys)selected.sort((a,b)=>['UI_E2E_READING','UI_E2E_LISTENING','UI_E2E_WRITING','UI_E2E_SPEAKING'].indexOf(a.id)-['UI_E2E_READING','UI_E2E_LISTENING','UI_E2E_WRITING','UI_E2E_SPEAKING'].indexOf(b.id));
if(args.includes('--list')){console.log(JSON.stringify({device,profile,total:selected.length,groups:groups.map(g=>({uc:g.uc,cases:g.cases.map(c=>({id:c.id,title:c.title,procedure:!!scenarios[c.id]}))}))},null,2));process.exit(0);}
const stamp=new Date().toISOString().replace(/[:.]/g,'-');
const output=join(root,'production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203',device+'-'+stamp);
await mkdir(output,{recursive:true});
const temporary=join(output,'browser-tmp');await mkdir(temporary);
// Keep this campaign's Chrome profiles and temporary files off the full C drive.
process.env.TEMP=temporary;process.env.TMP=temporary;process.env.TMPDIR=temporary;
const fingerprint=await procedureFingerprint();
await writeFile(join(output,'procedure-files.json'),JSON.stringify(fingerprint,null,2));
await writeFile(join(output,'runner-source-at-start.mjs'),await readFile(fileURLToPath(import.meta.url)));
// Keep the reviewed assertion source recoverable even while the worktree is
// dirty. Hashes alone cannot reconstruct an older uncommitted procedure.
const sourceSnapshots=[];
for(const [name,expectedHash] of Object.entries(fingerprint.files)){
 if(!/^(cases|common|catalog|config)\//.test(name)||!/[.](js|mjs|json)$/.test(name))continue;
 const bytes=await readFile(join(root,'test/selenium',name));
 assert.equal(createHash('sha256').update(bytes).digest('hex'),expectedHash,'Procedure source changed during snapshot: '+name);
 const destination=join(output,'procedure-source',name);await mkdir(dirname(destination),{recursive:true});await writeFile(destination,bytes);
 sourceSnapshots.push({path:name,sha256:expectedHash,bytes:bytes.length});
}
await writeFile(join(output,'procedure-source-manifest.json'),JSON.stringify({scope:'cases/common/catalog/config JS, MJS and JSON; runner saved separately; remaining fingerprint files not copied',files:sourceSnapshots},null,2));
const decisions=[];
for(const {uc} of groups){const query=JSON.parse(execFileSync(process.execPath,['test/requirements/find.mjs',uc],{cwd:root,encoding:'utf8',maxBuffer:8*1024*1024}));decisions.push({uc,...query});}
await writeFile(join(output,'requirement-decisions.json'),JSON.stringify(decisions,null,2));
const source=(await readFile(join(root,'test/requirements/sources/final-srs-2026-11-21/text.txt'),'utf8')).replaceAll('\r\n','\n');
const specs=Object.fromEntries(ucs.map(uc=>{const start=source.indexOf('Mã Use case\n'+uc);const caption=source.slice(start).match(/Bảng\s+\d+\s*:\s*Đặc tả/);return[uc,start<0||!caption?'SOURCE_NOT_LOCATED':source.slice(start,start+caption.index)];}));
await writeFile(join(output,'srs-uc-extracts.json'),JSON.stringify(specs,null,2));
const secrets=Object.entries(process.env).filter(([k])=>/PASSWORD|SECRET|TOKEN/.test(k)).map(([,v])=>v);
const baseUrl='https://staging.hotung9108.me',apiBase='https://api-staging.hotung9108.me/api/v1';
const pool=new FixturePool({apiBase,admin:{email:process.env.SELENIUM_ADMIN_EMAIL,password:process.env.SELENIUM_ADMIN_PASSWORD},output,secrets});
const run={runId:stamp,device,profile,scope:'35 UC; catalog procedures are supporting evidence, not proof of every SRS branch',deviceQualification:device==='pc'?'Desktop Chrome':'Chrome viewport/touch emulation; not a physical device or Safari',baseUrl,apiBase,total:selected.length,results:[],source:{commit:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),procedureSha256:fingerprint.sha256,dirty:true},deployment:{commit:'NOT_VERIFIED'}};
await writeFile(join(output,'selection.json'),JSON.stringify(selected,null,2));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function publish(){
 await report(output,run);
 const rows=ucs.map(uc=>{const completed=run.results.filter(r=>r.requirement===uc);const planned=groups.find(g=>g.uc===uc)?.cases||[];return{uc,planned:planned.length,executed:completed.length,images:completed.reduce((n,r)=>n+r.screenshots.length,0),status:completed.length?'PARTIAL_EVIDENCE':'NOT_EXECUTED'};});
 await writeFile(join(output,'coverage.json'),JSON.stringify({note:'Image coverage is not functional acceptance. SRS branch reconciliation remains required.',rows},null,2));
 await writeFile(join(output,'gallery.html'),`<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>35 UC — ${device}</title><style>body{font:16px system-ui;margin:24px;background:#eef2f6;color:#16202e}section,details{background:white;padding:16px;margin:12px 0;border-radius:8px}img{width:100%;max-width:640px;border:1px solid #aaa}pre{white-space:pre-wrap}a{color:#124f9b}table{border-collapse:collapse}td,th{border:1px solid #bbb;padding:8px}select{padding:8px}</style><h1>35 UC — ${device} ${profile.width}×${profile.height}</h1><p>${esc(run.deviceQualification)}. SHA triển khai: NOT_VERIFIED. ${run.finishedAt?'Đã kết thúc lượt chạy':'Đang chạy'}.</p><p>Đây là bằng chứng theo bước; PARTIAL_EVIDENCE chưa chứng minh đủ mọi luồng. FAIL của procedure cần phân loại trước khi gọi lỗi sản phẩm.</p><label>Lọc UC <select id="uc"><option value="">Tất cả</option>${ucs.map(u=>`<option>${u}</option>`).join('')}</select></label><table><tr><th>UC</th><th>Case catalog</th><th>Đã chạy</th><th>Ảnh</th><th>Phạm vi</th></tr>${rows.map(r=>`<tr><td>${r.uc}</td><td>${r.planned}</td><td>${r.executed}</td><td>${r.images}</td><td>${r.status}</td></tr>`).join('')}</table>${run.results.map(r=>`<section data-uc="${r.requirement}"><h2>${r.requirement} · ${esc(r.id)} · ${r.status}</h2><p>${esc(r.title)}</p><p>${esc(r.reason||'Các assertion đã triển khai hoàn tất; cần review độ phủ SRS.')}</p><details><summary>Expected và dữ liệu thực thi</summary><pre>${esc(r.expected)}</pre><a href="${r.id}/execution.json">Execution JSON</a></details>${r.screenshots.map((s,i)=>`<figure><a href="${esc(s)}"><img loading="lazy" src="${esc(s)}"></a><figcaption>${esc(s)} · ${esc('Xem checkpoint JSON / execution.json')}</figcaption></figure>`).join('')}</section>`).join('')}<script>document.querySelector('#uc').onchange=e=>document.querySelectorAll('section[data-uc]').forEach(s=>s.hidden=!!e.target.value&&s.dataset.uc!==e.target.value)</script></html>`);
}
// Use native text entry; retain the inherited date helper limitation explicitly.
UI.prototype.fill=async function(css,value){const el=await this.visible(css);await this.driver.wait(until.elementIsEnabled(el),this.timeout);await this.driver.executeScript('arguments[0].scrollIntoView({block:"center"})',el);await this.click(el);const keys=String(value)===''?[Key.chord(Key.CONTROL,'a'),Key.BACK_SPACE,Key.TAB]:[Key.chord(Key.CONTROL,'a'),String(value),Key.TAB];await el.sendKeys(...keys);if(await el.getAttribute('value')!==String(value))throw new Blocked('Native input did not retain requested value: '+css);return el;};
console.log(JSON.stringify({event:'START',output,total:selected.length,device}));
await publish();
try{
 const response=await fetch(baseUrl,{signal:AbortSignal.timeout(20000)});const html=await response.text();run.deployment={commit:'NOT_VERIFIED',status:response.status,asset:html.match(/src="([^\"]*\/assets\/[^\"]+\.js)"/)?.[1],etag:response.headers.get('etag'),at:new Date().toISOString()};
 await pool.init();
 for(const test of selected){
  if(await access(join(output,'STOP_AFTER_CASE')).then(()=>true,()=>false)){run.interruption='Stopped at case boundary; owned fixtures will be cleaned';break;}
  const disk=await statfs(output);if(disk.bavail*disk.bsize<512*1024*1024){run.interruption='ENVIRONMENT_STORAGE_LOW: less than 512 MiB available for artifacts/profiles';break;}
  let browserCount=0;
  const scenario=scenarios[test.id];
  const wrapped=scenario&&{...scenario,run:async(ctx,fixture)=>{
   const originalStep=ctx.step;let checkpoint=0,fullStateCount=0;
   ctx.captureFullPage=async label=>{
    const safe=String(label).replace(/[^a-z0-9_-]/gi,'_');
    const name='fullpage-state-'+String(++fullStateCount).padStart(3,'0')+'-'+safe+'.png';
    await writeFile(join(output,test.id,name),await ctx.driver.takeScreenshot(true),'base64');
    const path=test.id+'/'+name;ctx.result.screenshots.push(path);return path;
   };
   ctx.captureState=label=>captureState(ctx,label);
   ctx.step=async(description,action)=>{
    try{return await originalStep(description,action);}finally{
     const n=String(++checkpoint).padStart(3,'0');
     try{
      const state=await ctx.driver.executeScript('return {url:location.href,title:document.title,viewport:{width:innerWidth,height:innerHeight,dpr:devicePixelRatio},text:(document.querySelector("main")||document.body).innerText}');
      await ctx.evidence('checkpoint-'+n,{description,at:new Date().toISOString(),device,...state});
      let previous='',stable=0;
      try{
       await ctx.driver.wait(async()=>{
        const page=await ctx.driver.executeScript(`const m=document.querySelector('main')||document.body;return {text:m.innerText,busy:[...m.querySelectorAll('[aria-busy=true],.animate-spin,.eh-skeleton')].some(e=>e.getClientRects().length>0)||/Đang (tải|nạp|xử lý)|Loading\\.{2,}/i.test(m.innerText)}`);
        stable=!page.busy&&page.text===previous?stable+1:0;previous=page.text;return stable>=3;
       },10000,'Capture stable state after observed loading',200);
       await ctx.screenshot('settled-'+n);
       const fullName='fullpage-'+n+'.png';
       await writeFile(join(output,test.id,fullName),await ctx.driver.takeScreenshot(true),'base64');
       ctx.result.screenshots.push(test.id+'/'+fullName);
       await ctx.evidence('settled-'+n,{description,at:new Date().toISOString(),state:'OBSERVED_STABLE_NOT_A_FUNCTIONAL_ASSERTION',viewport:await ctx.driver.executeScript('return {width:innerWidth,height:innerHeight}'),url:await ctx.driver.getCurrentUrl()});
      }catch(e){await ctx.evidence('settled-'+n,{description,state:'NOT_VERIFIED',reason:e.message});}
     }catch{}
    }
   };
   const login=UI.prototype.login;
   if(journeys)UI.prototype.login=async function(role='admin'){
    await ctx.driver.__switchRole(role);
    const user=ctx.pool.users[role];assert.ok(user,'Missing owned role fixture');
    // Returning to a role means switching back to its authenticated browser,
    // as a reviewer would do. Do not clear storage/reload /login twice: that
    // raced with the application's authenticated redirect and left blank pages.
    let current;
    try{current=await ctx.driver.executeScript('return {user:JSON.parse(localStorage.getItem("eh_user")||"null"),authenticated:!!localStorage.getItem("eh_access_token")}');}catch{}
    if(!current?.authenticated||current.user?.id!==user.id){
     await ctx.driver.get(new URL('/login',baseUrl).href);
     await this.fill('#login-email',user.email);await this.fill('#login-password',user.password);
     await this.click(await this.visible('form.login-form button[type=submit]'));
     await this.path('/'+user.role.toLowerCase()+'/dashboard');
     await this.ready();
    }
    const identity=await ctx.driver.executeAsyncScript(`const done=arguments[arguments.length-1];fetch(arguments[0]+'/users/me',{headers:{Authorization:'Bearer '+localStorage.getItem('eh_access_token')},signal:AbortSignal.timeout(15000)}).then(async r=>done({status:r.status,body:await r.json()})).catch(e=>done({error:String(e)}));`,ctx.pool.base);
    await ctx.evidence('server-identity-'+role,identity);
    assert.equal(identity.status,200);assert.equal(identity.body.id,ctx.pool.users[role].id,'Each independent browser must authenticate the exact role fixture');assert.equal(identity.body.role,ctx.pool.users[role].role);
   };
   try{if(journeys)await createJourneyClassThroughUI(ctx);await scenario.run(ctx,fixture);}finally{
    if(journeys){UI.prototype.login=login;await ctx.evidence('independent-role-sessions',await ctx.driver.__roleEvidence());}
    try{await ctx.evidence('passive-interaction-history',await ctx.driver.executeScript('return {messages:window.__srsMessages||[],pointerEvents:window.__srsPointerEvents||[],errors:window.__srsErrors||[]}'));}catch{}
   }
  }};
  const result=await executeCase(test,wrapped,{output,baseUrl,pool,secrets,buildDriver:async()=>{
   const makeDriver=async()=>{
   const profilePath=join(output,test.id,'browser-profiles','session-'+(++browserCount));await mkdir(profilePath,{recursive:true});
   const opts=new chrome.Options().addArguments('--window-size=1440,1000','--use-fake-device-for-media-stream','--user-data-dir='+profilePath);
   if(!['DO_008','UC017_AUTO_PERMISSION_RECOVERY'].includes(test.id))opts.addArguments('--use-fake-ui-for-media-stream');
   const driver=await new Builder().forBrowser('chrome').setChromeOptions(opts).build();
   await driver.manage().setTimeouts({implicit:0,pageLoad:25000,script:30000});
   const observedTargets=new Set();
   const configureTarget=async()=>{
    await driver.sendDevToolsCommand('Emulation.setDeviceMetricsOverride',{...profile,screenWidth:profile.width,screenHeight:profile.height,deviceScaleFactor:1});
    await driver.sendDevToolsCommand('Emulation.setTouchEmulationEnabled',{enabled:device!=='pc',maxTouchPoints:device!=='pc'?5:1});
    const handle=await driver.getWindowHandle();
    if(!observedTargets.has(handle)){await driver.sendDevToolsCommand('Page.addScriptToEvaluateOnNewDocument',{source:observerScript});observedTargets.add(handle);}
   };
   await configureTarget();
   // CDP emulation belongs to a tab, not the whole WebDriver session.
   const switchTo=driver.switchTo.bind(driver);
   driver.switchTo=()=>{const target=switchTo();for(const name of ['window','newWindow']){const original=target[name].bind(target);target[name]=async(...a)=>{const value=await original(...a);await configureTarget();return value;};}return target;};
   run.browser={name:'Chrome',version:(await driver.getCapabilities()).get('browserVersion'),headless:false};
   // Mask known credentials in text nodes for screenshots, then restore the DOM.
   const take=driver.takeScreenshot.bind(driver);
   driver.takeScreenshot=async(fullPage=false)=>{
    await driver.executeScript(`window.__captureRedactions=[];const secrets=arguments[0].filter(s=>s&&s.length>=6);const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode;if(['SCRIPT','STYLE'].includes(n.parentElement?.tagName))continue;let t=n.nodeValue;for(const s of secrets)t=t.split(s).join('[ĐÃ CHE]');if(t!==n.nodeValue){window.__captureRedactions.push([n,n.nodeValue]);n.nodeValue=t;}}`,secrets);
    try{
     if(fullPage)return(await driver.sendAndGetDevToolsCommand('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,fromSurface:true})).data;
     return await take();
    }finally{await driver.executeScript('for(const [n,t] of window.__captureRedactions||[])if(n.isConnected)n.nodeValue=t;delete window.__captureRedactions;');}
   };
   return driver;
   };
   const initial=await makeDriver();
   if(!journeys)return initial;
   let active=initial,unassigned=initial;
   const roles=new Map();
   return new Proxy(initial,{get(_target,key){
    if(key==='__switchRole')return async role=>{if(!roles.has(role)){roles.set(role,unassigned||await makeDriver());unassigned=null;}active=roles.get(role);};
    if(key==='__roleEvidence')return async()=>{const evidence=[];for(const [role,driver]of roles){try{evidence.push({role,sessionId:(await driver.getSession()).getId(),state:await driver.executeScript('return {url:location.href,identity:JSON.parse(localStorage.getItem("eh_user")||"null"),messages:window.__srsMessages||[],pointerEvents:window.__srsPointerEvents||[]}')});}catch(e){evidence.push({role,error:e.message});}}return evidence;};
    if(key==='quit')return async()=>{const errors=[];for(const driver of new Set([initial,...roles.values()]))try{await driver.quit();}catch(e){errors.push(e.message);}if(errors.length)throw new Error(errors.join('; '));};
    const value=active[key];return typeof value==='function'?value.bind(active):value;
   }});
  }});
  if(!result.cleanupFailed&&result.log.some(e=>e.description==='Close WebDriver session'&&e.status==='PASSED')){
   const profiles=resolve(output,test.id,'browser-profiles');
   assert.equal(relative(resolve(output),profiles),join(test.id,'browser-profiles'));
   assert.ok(profiles.startsWith(resolve(output)+sep),'Only remove profiles owned by this case');
   try{await rm(profiles,{recursive:true,force:true});result.browserProfileCleanup='DELETED_OWNED_TEMPORARY_PROFILES';}catch(e){result.browserProfileCleanup='RETAINED: '+e.message;}
  }
  result.sourceFile=caseFiles[test.id];run.results.push(result);await publish();console.log(JSON.stringify({event:'CASE',uc:test.requirement,id:test.id,status:result.status,images:result.screenshots.length,reason:result.reason}));
 }
}catch(e){run.setupError=redact(e.message,secrets);console.log(JSON.stringify({event:'ERROR',error:run.setupError}));}
finally{
 run.cleanupErrors=await pool.cleanup();run.retainedFixtures=pool.resources.filter(x=>x.state==='ARCHIVED');run.finishedAt=new Date().toISOString();run.status=run.setupError?'BLOCKED':run.interruption?'INTERRUPTED':run.results.length!==run.total||run.results.some(r=>r.status!=='PASSED')?'INCOMPLETE':'PROCEDURES_COMPLETED_PENDING_REVIEW';await publish();
 const manifest=[];for(const r of run.results)for(const p of r.screenshots){const bytes=await readFile(join(output,p));manifest.push({uc:r.requirement,caseId:r.id,device,path:p,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')});}await writeFile(join(output,'image-manifest.json'),JSON.stringify(manifest,null,2));
 console.log(JSON.stringify({event:'FINISHED',output,status:run.status,results:run.results.length,images:manifest.length,cleanupErrors:run.cleanupErrors.length}));
}
