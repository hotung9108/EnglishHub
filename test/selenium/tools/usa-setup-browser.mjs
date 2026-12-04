import {Builder,By} from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import {writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const output=resolve(import.meta.dirname,'../../../production_artifacts/test_reports/USA_MAI_HANDOVER_2026-11-20');
const driver=await new Builder().forBrowser('chrome').setChromeOptions(new chrome.Options().addArguments('--headless=new')).build();
try{
 await driver.get('http://127.0.0.1:14176/login');
 await driver.wait(async()=>(await driver.findElements(By.id('login-email'))).length>0,15000);
 await driver.findElement(By.id('login-email')).sendKeys('admin@eh.com');
 await driver.findElement(By.id('login-password')).sendKeys('AnyPassword123!');
 await driver.findElement(By.css('button[type=submit]')).click();
 await driver.wait(async()=>(await driver.findElements(By.css('.login-error-box[role=alert]'))).length>0,15000);
 const proof=await driver.executeScript(`return {url:location.href,text:document.querySelector('main').innerText,apiRequests:performance.getEntriesByType('resource').filter(e=>e.name.includes('/api/')).map(e=>e.name)}`);
 await writeFile(resolve(output,'setup-browser.json'),JSON.stringify(proof,null,2));
 await writeFile(resolve(output,'setup-browser.png'),await driver.takeScreenshot(),'base64');
 console.log(JSON.stringify({url:proof.url,apiRequests:proof.apiRequests}));
}finally{await driver.quit();}
