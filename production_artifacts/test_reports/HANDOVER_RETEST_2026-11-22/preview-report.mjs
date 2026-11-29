import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';
const require=createRequire(new URL('../../../test/selenium/package.json',import.meta.url));
const {Builder}=require('selenium-webdriver');
const chrome=require('selenium-webdriver/chrome');
const driver=await new Builder().forBrowser('chrome').setChromeOptions(new chrome.Options().addArguments('--headless=new','--window-size=1440,1100')).build();
try {
  await driver.get(new URL('index.html',import.meta.url).href);
  const metrics=await driver.executeScript('return {title:document.title,width:innerWidth,contentWidth:document.documentElement.scrollWidth,brokenLinks:[...document.links].filter(a=>!a.getAttribute("href")).length}');
  if(metrics.contentWidth>metrics.width)throw new Error('Report has horizontal overflow');
  await writeFile(new URL('preview.png',import.meta.url),await driver.takeScreenshot(),'base64');
  console.log(JSON.stringify(metrics));
} finally {await driver.quit();}
