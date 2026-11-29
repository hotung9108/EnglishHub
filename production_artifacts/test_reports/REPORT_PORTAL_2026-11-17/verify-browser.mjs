import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const root=resolve(import.meta.dirname,'../../..'),require=createRequire(resolve(root,'test/selenium/package.json'));
const {Builder,By,logging}=require('selenium-webdriver'),chrome=require('selenium-webdriver/chrome');
const preferences=new logging.Preferences();preferences.setLevel(logging.Type.BROWSER,logging.Level.ALL);
const driver=await new Builder().forBrowser('chrome').setLoggingPrefs(preferences).setChromeOptions(new chrome.Options().addArguments('--headless=new','--window-size=1440,1100')).build();
const checks=[];
try{
 await driver.get(pathToFileURL(resolve(root,'test/selenium/reports/index.html')).href);
 await driver.wait(async()=>Number(await driver.executeScript('return document.querySelectorAll("#run option").length'))>0,10000);
 await driver.executeScript('const e=document.getElementById("run");e.value="full-rerun-20261116-r6";e.dispatchEvent(new Event("change"));');
 assert.match(await driver.findElement(By.id('run-title')).getText(),/full-rerun/);
 const metrics=await driver.findElement(By.id('metrics')).getText();assert.match(metrics,/116/);assert.match(metrics,/33/);assert.match(metrics,/19/);checks.push('original R6 counts shown');
 await driver.findElement(By.id('query')).sendKeys('ASG_009');assert.equal((await driver.findElements(By.css('.case'))).length,1);checks.push('case search');
 await driver.findElement(By.css('.case summary')).click();await driver.findElement(By.css('.image-button')).click();assert.equal(await driver.executeScript('return document.getElementById("viewer").open'),true);await driver.findElement(By.id('dismiss')).click();checks.push('evidence viewer');
 await driver.findElement(By.id('present')).click();assert.equal(await driver.executeScript('return document.body.classList.contains("presentation")'),true);checks.push('presentation mode');
 await driver.executeScript('scrollTo(0,0)');await writeFile(resolve(import.meta.dirname,'portal-desktop.png'),await driver.takeScreenshot(),'base64');
 await driver.findElement(By.id('reset')).click();await driver.executeScript('const u=document.getElementById("uc");u.value="UC012";u.dispatchEvent(new Event("change"));const s=document.getElementById("status");s.value="FAILED";s.dispatchEvent(new Event("change"));');
 const rows=await driver.executeScript('return [...document.querySelectorAll(".case")].map(e=>e.innerText)');assert.ok(rows.length>0);assert.ok(rows.every(t=>t.includes('FAILED')&&t.includes('UC012')));checks.push('UC and status filtering');
 await driver.findElement(By.id('reset')).click();await driver.executeScript('window.print=()=>{}');await driver.findElement(By.id('print')).click();assert.equal((await driver.findElements(By.css('.case'))).length,170);checks.push('print includes all 170 matching results, not only first page');
 await driver.get(pathToFileURL(resolve(root,'test/selenium/reports/exports/full-rerun-20261116-r6-d09393.html')).href);
 await driver.wait(async()=>Number(await driver.executeScript('return document.querySelectorAll(".case").length'))>0,10000);await driver.findElement(By.id('query')).sendKeys('ASG_009');await driver.findElement(By.css('.case summary')).click();
 assert.equal(await driver.executeScript('const i=document.querySelector(".image-button img");return i.complete&&i.naturalWidth>0&&i.src.startsWith("data:image/")'),true);checks.push('standalone export embedded image loads');
 const logs=await driver.manage().logs().get(logging.Type.BROWSER);const errors=logs.filter(e=>e.level.name==='SEVERE');assert.deepEqual(errors.map(e=>e.message),[]);checks.push('no browser console errors');
 await writeFile(resolve(import.meta.dirname,'browser-check.json'),JSON.stringify({checks,stagingExecuted:false},null,2));console.log(JSON.stringify({checks}));
}finally{await driver.quit();}
