import {startFlow} from 'lighthouse';
import {launch} from 'chrome-launcher';
import puppeteer from 'puppeteer-core';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {resolve,join,relative} from 'node:path';
import {existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import '../selenium/config/runtime.js';
import {FixturePool} from '../selenium/common/fixtures/pool.js';
import {redact} from '../selenium/common/runner/core.js';
import {businessDateTime} from '../selenium/common/time.js';
import {escapeHtml as h} from './config.mjs';

const args=process.argv.slice(2);
const value=name=>args.find(a=>a.startsWith(`--${name}=`))?.slice(name.length+3);
const browserNames=(value('browser')||'all')==='all'?['chrome','edge']:[value('browser')];
if(browserNames.some(b=>!['chrome','edge'].includes(b)))throw new Error('Use --browser=chrome, edge or all');
const baseUrl=(process.env.SELENIUM_BASE_URL||'https://staging.hotung9108.me').replace(/\/$/,'');
const apiBase=(process.env.SELENIUM_API_BASE_URL||'https://api-staging.hotung9108.me/api/v1').replace(/\/$/,'');
const root=resolve(import.meta.dirname,'../..');
const runId=value('run-id')||'timespan-usa02-'+new Date().toISOString().replace(/[:.]/g,'-');
const library=resolve(root,'test/reports/lighthouse');
const out=join(library,'runs',runId);
await mkdir(out,{recursive:true});
const fixtureOut=join(out,'fixtures');
await mkdir(fixtureOut,{recursive:true});
const secrets=Object.entries(process.env).filter(([k])=>/PASSWORD|TOKEN|SECRET/.test(k)).map(([,v])=>v).filter(Boolean);
const pool=new FixturePool({apiBase,admin:{email:process.env.SELENIUM_ADMIN_EMAIL,password:process.env.SELENIUM_ADMIN_PASSWORD},output:fixtureOut,secrets});

const summary={
  schemaVersion:1,
  runId,
  mode:'user-flow-timespan',
  requirement:'SRS-USA-02',
  baseUrl,
  apiBase,
  startedAt:new Date().toISOString(),
  browsers:browserNames,
  localSha:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),
  scope:'Google Lighthouse User Flow (startTimespan/endTimespan + snapshot) supporting USA-02 interactive state transitions across Chrome & Edge desktop (1366x768, zoom 100%)',
  results:[],
  cleanup:{errors:[],remaining:[]}
};

async function clickByText(page,pattern,scope='body'){
  await page.waitForFunction((src,sel)=>Array.from(document.querySelectorAll(`${sel} button, ${sel} a`)).some(b=>{
    const r=b.getBoundingClientRect();
    const label=(b.innerText||b.getAttribute('title')||b.getAttribute('aria-label')||'').trim();
    return r.width>0&&r.height>0&&new RegExp(src,'i').test(label);
  }),{timeout:15000},pattern.source,scope);
  const handles=await page.$$(`${scope} button, ${scope} a`);
  for(const handle of handles){
    if(!await handle.isVisible())continue;
    const label=await handle.evaluate(e=>(e.innerText||e.getAttribute('title')||e.getAttribute('aria-label')||'').trim());
    if(pattern.test(label)){await handle.click();return;}
  }
  throw new Error('Missing button matching '+pattern);
}

async function setInput(page,selector,val){
  await page.waitForSelector(selector,{visible:true});
  await page.$eval(selector,(el,v)=>{
    el.scrollIntoView({block:'center'});
    el.focus();
    const proto=el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto,'value').set.call(el,String(v));
    el.dispatchEvent(new Event('input',{bubbles:true}));
    el.dispatchEvent(new Event('change',{bubbles:true}));
    el.blur();
  },val);
}

let chromeInst,browser;
try{
  if(!pool.admin.email||!pool.admin.password)throw new Error('Set SELENIUM_ADMIN_EMAIL and SELENIUM_ADMIN_PASSWORD in test/selenium/.env');
  await pool.login('admin',pool.admin);
  pool.users.admin=await pool.createUser('ADMIN','admin');
  pool.users.teacher=await pool.createUser('TEACHER','teacher');
  pool.users.student=await pool.createUser('STUDENT','student');
  await pool.login('teacher');
  await pool.login('student');
  pool.class=await pool.createClass('LHFlow',pool.users.teacher.id);
  await pool.member(pool.class.id,pool.users.student.id);

  for(const browserName of browserNames){
    const quizForSubmit=await pool.assignment('READING');
    const quizForGrading=await pool.assignment('READING');
    const submittedForGrading=await pool.submitted(quizForGrading);
    const createdTitle=`${pool.prefix}-LHFlow-${browserName}-${Date.now()}`;
    pool.resources.push({type:'assignment',title:createdTitle,classId:pool.class.id,owner:'teacher',state:'RESERVED'});
    await pool.journal();

    const entry={
      id:`usa02-user-flow-${browserName}`,
      label:`USA-02 User Flow (${browserName.toUpperCase()}): Đăng nhập, Tạo bài, Nộp bài, Lưu điểm`,
      browserName,
      role:'multi-role',
      uc:['UC001','UC012','UC021','UC024'],
      requirements:['SRS-USA-02'],
      status:'ERROR',
      steps:[],
      startedAt:new Date().toISOString()
    };

    try{
      const edgePaths=[process.env.EDGE_PATH,'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Microsoft/Edge/Application/msedge.exe'].filter(Boolean);
      const chromePath=browserName==='edge'?edgePaths.find(p=>existsSync(p)):process.env.CHROME_PATH;
      if(browserName==='edge'&&!chromePath)throw new Error('Microsoft Edge not installed; set EDGE_PATH');
      chromeInst=await launch({chromeFlags:[...(args.includes('--headed')?[]:['--headless=new']),'--window-size=1366,768'],chromePath:chromePath||undefined});
      browser=await puppeteer.connect({browserURL:`http://127.0.0.1:${chromeInst.port}`});
      const page=await browser.newPage();
      page.setDefaultTimeout(30000);
      page.setDefaultNavigationTimeout(45000);
      await page.setViewport({width:1366,height:768,deviceScaleFactor:1,isMobile:false});

      const flow=await startFlow(page,{
        name:`EnglishHub USA-02 User Flow (${browserName.toUpperCase()})`,
        flags:{formFactor:'desktop',screenEmulation:{disabled:true},disableStorageReset:true}
      });

      // Step 1: Login failure & Login success timespan
      await page.goto(baseUrl+'/login',{waitUntil:'domcontentloaded'});
      await page.evaluate(()=>{localStorage.clear();sessionStorage.clear();});
      await page.reload({waitUntil:'domcontentloaded'});
      await page.waitForSelector('#login-email',{visible:true});

      await flow.startTimespan({name:'1. USA-02 Đăng nhập (Báo lỗi sai mật khẩu -> Đăng nhập Giáo viên thành công)'});
      await setInput(page,'#login-email',pool.users.teacher.email);
      await setInput(page,'#login-password','WrongPass999!');
      await page.click('button[type=submit]');
      await page.waitForFunction(()=>/sai|không đúng|không chính xác|không hợp lệ|invalid|incorrect/i.test(document.body.innerText));
      await setInput(page,'#login-email',pool.users.teacher.email);
      await setInput(page,'#login-password',pool.users.teacher.password);
      await page.click('button[type=submit]');
      await page.waitForFunction(()=>location.pathname.startsWith('/teacher/'));
      await page.waitForSelector('aside',{visible:true});
      await flow.endTimespan();
      entry.steps.push('1. Login invalid error + valid Teacher login');

      // Step 2: Teacher creates assignment timespan
      await page.goto(baseUrl+'/teacher/assignments/create',{waitUntil:'domcontentloaded'});
      await page.waitForSelector('.assignment-edit-title-input',{visible:true});
      await flow.startTimespan({name:'2. USA-02 Tạo bài tập mới (Lưu nháp & chuyển trạng thái)'});
      await page.$eval('.assignment-edit-header select',(el,cid)=>{el.value=String(cid);el.dispatchEvent(new Event('change',{bubbles:true}));},pool.class.id);
      await setInput(page,'.assignment-edit-title-input',createdTitle);
      await setInput(page,'textarea[placeholder^="Nhập chủ đề"],textarea[placeholder^="Enter prompt"]','Write an academic paragraph about renewable energy.');
      const dtHandles=await page.$$('main input[type=datetime-local]');
      if(dtHandles.length>=2){
        for(const [idx,off] of [[0,-1],[1,7]]){
          await dtHandles[idx].evaluate((el,v)=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));},businessDateTime(off));
        }
      }
      await clickByText(page,/^(Lưu bản nháp|Save Draft)$/i,'main');
      await page.waitForFunction(()=>location.pathname==='/teacher/assignments');
      await flow.endTimespan();
      const createdList=await pool.get('teacher',`/classes/${pool.class.id}/assignments?limit=100`);
      const matched=createdList.data.find(a=>a.title===createdTitle);
      if(matched){
        const res=pool.resources.find(r=>r.title===createdTitle);
        if(res)Object.assign(res,{id:matched.id,state:'CREATED'});
        await pool.journal();
      }
      entry.steps.push('2. Teacher create assignment draft');

      // Step 3: Teacher saves grade timespan
      await page.goto(`${baseUrl}/teacher/assignments/${quizForGrading.id}/submissions/${pool.users.student.id}`,{waitUntil:'domcontentloaded'});
      await page.waitForSelector('main input[type=number]',{visible:true});
      await flow.startTimespan({name:'3. USA-02 Giáo viên lưu điểm & phản hồi trạng thái chấm'});
      await setInput(page,'main input[type=number][placeholder="0.0"],main input[type=number]','8.5');
      await setInput(page,'textarea.tsd-feedback-textarea,main textarea','Lighthouse User Flow grading verification.');
      await clickByText(page,/^(Lưu & Gửi điểm cho học sinh|Save & Send score|Hoàn thành chấm bài)$/i,'main');
      await new Promise(r=>setTimeout(r,1500));
      await flow.endTimespan();
      await flow.snapshot({name:'3b. Snapshot sau khi lưu điểm (Accessibility)'});
      entry.steps.push('3. Teacher save score + post-grade snapshot');

      // Step 4: Student starts & submits assignment timespan
      await page.goto(baseUrl+'/login',{waitUntil:'domcontentloaded'});
      await page.evaluate(()=>{localStorage.clear();sessionStorage.clear();});
      await page.reload({waitUntil:'domcontentloaded'});
      await page.waitForSelector('#login-email',{visible:true});
      await setInput(page,'#login-email',pool.users.student.email);
      await setInput(page,'#login-password',pool.users.student.password);
      await page.click('button[type=submit]');
      await page.waitForFunction(()=>location.pathname.startsWith('/student/'));

      await page.goto(`${baseUrl}/student/assignments/${quizForSubmit.id}/overview`,{waitUntil:'domcontentloaded'});
      await page.waitForSelector('.overview-cta-btn',{visible:true});
      await flow.startTimespan({name:'4. USA-02 Học viên làm bài & nộp bài'});
      await page.click('.overview-cta-btn');
      await page.waitForSelector('.exam-short-answer-input',{visible:true});
      await setInput(page,'.exam-short-answer-input','apple');
      await clickByText(page,/^Hoàn thành & Nộp.*|^Submit.*/i,'main');
      await new Promise(r=>setTimeout(r,800));
      const modalBtns=await page.$$('[role=dialog] button,.tad-modal-overlay button,.modal-overlay button,.confirm-dialog button');
      for(const b of modalBtns){
        if(!await b.isVisible())continue;
        const txt=await b.evaluate(e=>e.innerText.trim());
        if(/^(Xác nhận|Xác nhận nộp bài|Confirm.*)$/i.test(txt)){await b.click();break;}
      }
      await new Promise(r=>setTimeout(r,1500));
      await flow.endTimespan();
      await flow.snapshot({name:'4b. Snapshot sau khi Học viên nộp bài (Accessibility)'});
      entry.steps.push('4. Student submit assignment + post-submit snapshot');

      const flowResult=await flow.createFlowResult();
      const htmlReport=redact(await flow.generateReport(),secrets);
      const reportFile=`${browserName}-usa02-user-flow.html`;
      const jsonFile=`${browserName}-usa02-user-flow.json`;
      const shotFile=`${browserName}-usa02-final.png`;
      await page.screenshot({path:join(out,shotFile),fullPage:true});
      await writeFile(join(out,reportFile),htmlReport);
      await writeFile(join(out,jsonFile),JSON.stringify(redact(flowResult,secrets),null,2));

      const envInfo=await page.evaluate(()=>({
        innerWidth,innerHeight,dpr:devicePixelRatio,
        screenWidth:screen.width,screenHeight:screen.height,
        userAgent:navigator.userAgent
      }));
      Object.assign(entry,{
        status:'AUDITED',
        browser:await browser.version(),
        lighthouseVersion:flowResult.steps?.[0]?.lhr?.lighthouseVersion||'13.6.0',
        viewport:{width:envInfo.innerWidth,height:envInfo.innerHeight,dpr:envInfo.dpr},
        screen:{width:envInfo.screenWidth,height:envInfo.screenHeight},
        userAgent:envInfo.userAgent,
        flowStepCount:flowResult.steps.length,
        flowSteps:flowResult.steps.map(s=>({
          name:s.name,
          gatherMode:s.lhr.gatherMode,
          accessibilityScore:s.lhr.categories?.accessibility?.score!=null?Math.round(s.lhr.categories.accessibility.score*100):null
        })),
        report:reportFile,
        json:jsonFile,
        screenshot:shotFile
      });
      console.log(`${browserName}: AUDITED User Flow (${entry.flowStepCount} steps) -> ${reportFile}`);
    }catch(e){
      entry.error=redact(e.message,secrets);
      process.exitCode=1;
      console.error(`${browserName}: ERROR ${entry.error}`);
    }finally{
      entry.finishedAt=new Date().toISOString();
      summary.results.push(entry);
      if(browser){await browser.disconnect();browser=undefined;}
      if(chromeInst){await chromeInst.kill();chromeInst=undefined;}
    }
  }
}catch(e){
  summary.setupError=redact(e.message,secrets);
  process.exitCode=1;
  console.error('Setup error:',summary.setupError);
}finally{
  try{summary.cleanup.errors=await pool.cleanup();}catch(e){summary.cleanup.errors.push(redact(e.message,secrets));}
  summary.cleanup.remaining=pool.resources.filter(r=>r.state!=='DELETED').map(r=>({type:r.type,id:r.id,state:r.state}));
  if(summary.cleanup.errors.length)process.exitCode=1;
  summary.finishedAt=new Date().toISOString();
  await writeFile(join(out,'summary.json'),JSON.stringify(redact(summary,secrets),null,2));
  const indexHtml=`<!doctype html><html lang="vi"><meta charset="utf-8"><title>Lighthouse User Flow — USA-02</title><style>body{font:16px system-ui;margin:24px;color:#17243a}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccc;padding:10px;text-align:left}</style><h1>Google Lighthouse User Flow (Timespan + Snapshot) — USA-02</h1><p>${h(summary.startedAt)} → ${h(summary.finishedAt)} · ${h(summary.baseUrl)}</p><table><tr><th>Trình duyệt</th><th>Trạng thái</th><th>Phiên bản &amp; Viewport</th><th>Số bước Flow</th><th>Báo cáo Lighthouse gốc</th></tr>${summary.results.map(r=>`<tr><td><strong>${h(r.browserName.toUpperCase())}</strong></td><td>${h(r.status)} ${h(r.error||'')}</td><td>${h(r.browser||'—')}<br>Viewport: ${h(r.viewport?.width)}×${h(r.viewport?.height)} (Screen: ${h(r.screen?.width)}×${h(r.screen?.height)})</td><td>${h(r.flowStepCount??0)}</td><td>${r.report?`<a href="${h(r.report)}">Mở User Flow HTML</a> · <a href="${h(r.json)}">JSON</a> · <a href="${h(r.screenshot)}">Ảnh</a>`:'—'}</td></tr>`).join('')}</table><h2>Cleanup</h2><pre>${h(JSON.stringify(summary.cleanup,null,2))}</pre></html>`;
  await writeFile(join(out,'index.html'),indexHtml);
  console.log(relative(root,join(out,'index.html')));
}
