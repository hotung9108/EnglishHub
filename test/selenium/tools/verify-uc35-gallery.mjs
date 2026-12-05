import assert from 'node:assert/strict';
import {readFile,writeFile,access,mkdir,rm} from 'node:fs/promises';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {join,resolve,relative} from 'node:path';
import {Builder} from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
const folder=fileURLToPath(new URL('../../../production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203/',import.meta.url));
const index=JSON.parse(await readFile(join(folder,'evidence-index.json'),'utf8'));
const check={at:new Date().toISOString(),images:0,ucCount:0,dimensions:[],viewportMismatches:[],deadLinks:[]};
for(const c of index.cases){
 await access(join(folder,c.execution));
 for(const image of c.images){
  const b=await readFile(join(folder,image.path));
  assert.equal(b.subarray(1,4).toString(),'PNG');
  const width=b.readUInt32BE(16),height=b.readUInt32BE(20);
  check.dimensions.push({path:image.path,width,height,kind:image.kind});
  if(image.kind!=='fullpage'&&(width!==c.profile.width||height!==c.profile.height))check.viewportMismatches.push({path:image.path,actual:{width,height},requested:c.profile});
  check.images++;
 }
}
check.ucCount=new Set(index.cases.filter(c=>c.images.length).map(c=>c.uc)).size;
const temporary=join(folder,'viewer-temp-'+Date.now());await mkdir(temporary);
process.env.TEMP=temporary;process.env.TMP=temporary;process.env.TMPDIR=temporary;
const driver=await new Builder().forBrowser('chrome').setChromeOptions(new chrome.Options().addArguments('--headless=new','--window-size=1440,1000','--user-data-dir='+join(temporary,'profile'))).build();
try{
 await driver.get(pathToFileURL(join(folder,'index.html')).href);
 await driver.executeScript(`document.querySelector('#uc').value='UC001';document.querySelector('#uc').dispatchEvent(new Event('change'));`);
 const filtered=await driver.executeScript(`return [...document.querySelectorAll('section')].filter(s=>!s.hidden).map(s=>s.dataset.uc)`);
 assert.ok(filtered.length);assert.ok(filtered.every(u=>u==='UC001'));
 check.filterVerified=true;
 const history=await driver.executeScript(`const h=document.querySelector('#historyToggle');const count=()=>[...document.querySelectorAll('section')].filter(s=>!s.hidden).length;const before=count();h.checked=true;h.dispatchEvent(new Event('change'));return {before,after:count()}`);
 assert.ok(history.after>history.before,'History toggle must expose earlier UC001 executions');
 check.historyFilter=history;
 await driver.executeScript(`document.querySelector('#historyToggle').checked=false;document.querySelector('#uc').value='UC019';document.querySelector('#device').value='mobile';document.querySelector('#role').value='student';document.querySelector('#query').value='VIS_UC019';document.querySelector('#query').dispatchEvent(new Event('input'));`);
 const scoped=await driver.executeScript(`return [...document.querySelectorAll('section')].filter(s=>!s.hidden).map(s=>({uc:s.dataset.uc,device:s.dataset.device,roles:s.dataset.roles,current:s.dataset.current,text:s.textContent}))`);
 assert.ok(scoped.length>=2&&scoped.length<=3);assert.ok(scoped.every(s=>s.uc==='UC019'&&s.device==='mobile'&&s.roles.includes('student')&&s.current==='1'));
 check.combinedFilterVerified=true;
 await writeFile(join(folder,'gallery-visual-check.png'),await driver.takeScreenshot(),'base64');
}finally{await driver.quit();assert.ok(relative(resolve(folder),resolve(temporary)).startsWith('viewer-temp-'));await rm(temporary,{recursive:true,force:true});}
await writeFile(join(folder,'gallery-verification.json'),JSON.stringify(check,null,2));
console.log(JSON.stringify({images:check.images,ucCount:check.ucCount,filterVerified:check.filterVerified,viewportMismatches:check.viewportMismatches.length}));
if(check.viewportMismatches.length)process.exitCode=2;
