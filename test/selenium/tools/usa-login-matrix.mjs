import {Builder,By} from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import edge from 'selenium-webdriver/edge.js';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve,join} from 'node:path';

const output=resolve(import.meta.dirname,'../../../production_artifacts/test_reports/USA_MAI_HANDOVER_2026-11-20/login-matrix');
await mkdir(output,{recursive:true});
const manifest={requirements:['USA-01','USA-05'],requirementDecisionIds:['SRS-USA-01','SRS-USA-05'],scope:'Login only, native validation and layout smoke; not complete USA acceptance',results:[]};
for(const browser of ['chrome','edge'])for(const [width,height] of [[1366,768],[1920,1080],[360,800],[390,844]]){
 const id=`${browser}-${width}x${height}`;
 let driver;const result={id,browser,width,height,startedAt:new Date().toISOString()};
 try{
  const options=browser==='edge'?new edge.Options():new chrome.Options();options.addArguments('--headless=new');
  const builder=new Builder().forBrowser(browser==='edge'?'MicrosoftEdge':'chrome');
  if(browser==='edge')builder.setEdgeOptions(options);else builder.setChromeOptions(options);
  driver=await builder.build();
  await driver.sendDevToolsCommand('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
  await driver.get('https://staging.hotung9108.me/login');
  await driver.wait(async()=> (await driver.findElements(By.id('login-email'))).length>0,20000);
  result.viewport=await driver.executeScript('return {width:innerWidth,height:innerHeight,dpr:devicePixelRatio}');
  assert.equal(result.viewport.width,width);assert.equal(result.viewport.height,height);
  result.browserVersion=(await driver.getCapabilities()).get('browserVersion');
  result.labels=await driver.executeScript(`return ['login-email','login-password'].map(id=>{const e=document.getElementById(id);return {id,label:[...e.labels].map(l=>l.innerText).join(' '),required:e.required};});`);
  assert.ok(result.labels.every(e=>e.label&&e.required));
  await writeFile(join(output,id+'-initial.png'),await driver.takeScreenshot(),'base64');
  await driver.findElement(By.css('button[type=submit]')).click();
  result.emptyEmail=await driver.executeScript(`const e=document.getElementById('login-email');return {missing:e.validity.valueMissing,message:e.validationMessage,active:document.activeElement.id};`);
  assert.ok(result.emptyEmail.missing&&result.emptyEmail.message);assert.equal(result.emptyEmail.active,'login-email');
  await driver.findElement(By.id('login-email')).sendKeys('qa@example.com');
  await driver.findElement(By.css('button[type=submit]')).click();
  result.emptyPassword=await driver.executeScript(`const e=document.getElementById('login-password');return {missing:e.validity.valueMissing,message:e.validationMessage,active:document.activeElement.id};`);
  assert.ok(result.emptyPassword.missing&&result.emptyPassword.message);assert.equal(result.emptyPassword.active,'login-password');
  await driver.findElement(By.id('login-email')).clear();await driver.findElement(By.id('login-email')).sendKeys('invalid-email');
  result.invalidEmail=await driver.executeScript(`const e=document.getElementById('login-email');return {typeMismatch:e.validity.typeMismatch,message:e.validationMessage};`);
  assert.ok(result.invalidEmail.typeMismatch&&result.invalidEmail.message);
  result.layout=await driver.executeScript(`return [...document.querySelectorAll('#login-email,#login-password,button[type=submit]')].map(e=>{e.scrollIntoView({block:'center',inline:'center'});const r=e.getBoundingClientRect();const hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {id:e.id||e.type,left:r.left,right:r.right,clipped:r.left<0||r.right>innerWidth,covered:!hit||!(e===hit||e.contains(hit))};});`);
  assert.ok(result.layout.every(e=>!e.clipped&&!e.covered),'Login control clipped/covered');
  result.status='PASSED';
 }catch(error){result.status='FAILED';result.reason=error.message;}
 finally{if(driver)await driver.quit();}
 result.finishedAt=new Date().toISOString();manifest.results.push(result);
 await writeFile(join(output,'manifest.json'),JSON.stringify(manifest,null,2));console.log(`${result.status} ${id} ${result.reason||''}`);
}
if(manifest.results.some(r=>r.status!=='PASSED'))process.exitCode=1;
