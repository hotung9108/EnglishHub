import {createRequire} from 'node:module';
import {writeFile} from 'node:fs/promises';
const require=createRequire(new URL('../selenium/package.json',import.meta.url));
const {Builder,By}=require('selenium-webdriver');const chrome=require('selenium-webdriver/chrome');
const d=await new Builder().forBrowser('chrome').setChromeOptions(new chrome.Options().addArguments('--headless=new','--window-size=1440,1100')).build();
try{
 await d.get(new URL('../reports/portal.html',import.meta.url).href);
 let metrics=await d.executeScript('return {rows:D.rows.length,files:D.artifacts.length,visible:document.querySelectorAll("tbody tr").length,width:innerWidth,content:document.documentElement.scrollWidth}');
 if(!metrics.rows||metrics.content>metrics.width)throw Error(JSON.stringify(metrics));
 await d.findElement(By.css('[data-mode="results"]')).click();await d.findElement(By.id('status')).sendKeys('FAILED');await d.executeScript('document.getElementById("status").dispatchEvent(new Event("change"))');
 if(!await d.executeScript('return filtered.length>0&&filtered.every(r=>r.status==="FAILED")'))throw Error('Failed filter');
 await d.findElement(By.css('[data-detail]')).click();if(!await d.findElement(By.id('detail')).getAttribute('open'))throw Error('Detail');await d.findElement(By.id('detailClose')).click();
 await d.findElement(By.id('reset')).click();await d.executeScript('document.getElementById("uc").value="UC001"');await d.executeScript('document.getElementById("uc").dispatchEvent(new Event("change"))');if(!await d.executeScript('return filtered.length>0&&filtered.every(r=>r.uc.includes("UC001"))'))throw Error('UC filter');
 await d.findElement(By.id('reset')).click();await writeFile(new URL('../reports/portal-preview.png',import.meta.url),await d.takeScreenshot(),'base64');
 await d.findElement(By.css('[data-mode="artifacts"]')).click();await d.findElement(By.id('search')).sendKeys('followup-20261122-1795323955987/index.html');if(!await d.executeScript('return filtered.length>0'))throw Error('Missing Lighthouse artifact');
 await d.findElement(By.css('[data-mode="cases"]')).click();await d.findElement(By.id('reset')).click();for(const query of ['LOGIN 001','UC9','issue 348','Qase 4819','??ng nh?p']){await d.executeScript('document.getElementById("search").value=arguments[0];apply()',query);if(!await d.executeScript('return filtered.length>0'))throw Error('Query failed: '+query)};await d.findElement(By.id('reset')).click();await writeFile(new URL('../reports/portal-preview.png',import.meta.url),await d.takeScreenshot(),'base64');const errors=await d.manage().logs().get('browser');if(errors.some(e=>e.level.name==='SEVERE'))throw Error(JSON.stringify(errors));
 console.log(JSON.stringify({...metrics,checks:['FAILED filter','UC filter','detail dialog','Lighthouse inventory','no browser errors'],status:'PASSED'}));
}finally{await d.quit()}
