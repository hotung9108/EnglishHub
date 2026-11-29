import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import '../../../test/selenium/config/runtime.js';
import {FixturePool} from '../../../test/selenium/common/fixtures/pool.js';
import {UI} from '../../../test/selenium/common/ui/ui.js';
import {Blocked,redact} from '../../../test/selenium/common/runner/core.js';
import {observerScript} from '../../../test/selenium/common/runner/browser-observer.js';
const require=createRequire(new URL('../../../test/selenium/package.json',import.meta.url));
const {Builder}=require('selenium-webdriver');const chrome=require('selenium-webdriver/chrome');
const output=fileURLToPath(new URL('real-expiry/',import.meta.url));await mkdir(output,{recursive:true});
const secrets=Object.entries(process.env).filter(([k])=>/PASSWORD|TOKEN|SECRET/.test(k)).map(([,v])=>v);
const pool=new FixturePool({apiBase:'https://api-staging.hotung9108.me/api/v1',admin:{email:process.env.SELENIUM_ADMIN_EMAIL,password:process.env.SELENIUM_ADMIN_PASSWORD},output,secrets});
const run={id:'LOGOUT_004',requirement:'UC002',requirementDecisionIds:['DEC-LOGOUT-REFRESH'],startedAt:new Date().toISOString(),status:'RUNNING',procedureSha256:createHash('sha256').update(await readFile(new URL(import.meta.url))).digest('hex'),scope:'Actual server-issued access token expires during an inactive browser interval. Refresh is revoked only after natural expiry. No token is forged, replaced, or manually cleared.'};
const save=()=>writeFile(join(output,'summary.json'),JSON.stringify(redact(run,secrets),null,2));
let driver;
try{
 await pool.login('admin',pool.admin);const user=await pool.createUser('ADMIN','RealExpiry');pool.users.admin=user;
 driver=await new Builder().forBrowser('chrome').setChromeOptions(new chrome.Options().addArguments('--headless=new','--window-size=1440,1000')).build();await driver.manage().setTimeouts({implicit:0,pageLoad:25000,script:30000});await driver.sendDevToolsCommand('Page.addScriptToEvaluateOnNewDocument',{source:observerScript});
 const ui=new UI({driver,pool,baseUrl:'https://staging.hotung9108.me',test:{id:run.id}});
 await driver.get('https://staging.hotung9108.me/login');await ui.fill('#login-email',user.email);await ui.fill('#login-password',user.password);await(await ui.visible('form.login-form button[type=submit]')).click();await ui.path('/admin/dashboard');
 const stored=await driver.executeScript('return {access:localStorage.getItem("eh_access_token"),refresh:localStorage.getItem("eh_refresh_token")}');assert.ok(stored.access&&stored.refresh);secrets.push(stored.access,stored.refresh);
 const claims=JSON.parse(Buffer.from(stored.access.split('.')[1],'base64url').toString());const expiry=claims.exp*1000;run.initialTtlSeconds=Math.round((expiry-Date.now())/1000);run.expiresAt=new Date(expiry).toISOString();run.accountId=user.id;
 if(run.initialTtlSeconds<=0||run.initialTtlSeconds>1800)throw new Blocked(`The actual server TTL is ${run.initialTtlSeconds}s; this prepared fixture cannot complete within its 30-minute expiry observation window.`);
 const initial=await fetch(pool.base+'/users/me',{headers:{Authorization:'Bearer '+stored.access},signal:AbortSignal.timeout(15000)});run.initialProtectedStatus=initial.status;assert.equal(initial.status,200,'The exact access token must authorize the fixture before waiting');
 const icon=await driver.executeScript('return document.querySelector("link[rel=icon]")?.href');assert.equal(new URL(icon).origin,'https://staging.hotung9108.me');await driver.get(icon);assert.ok((await driver.executeScript('return document.contentType')).startsWith('image/'),'Wait on a static same-origin resource to prevent automatic session renewal');
 run.waitingUntil=new Date(expiry+2000).toISOString();await save();console.log('WAITING_FOR_REAL_EXPIRY',run.waitingUntil,run.initialTtlSeconds+'s');
 while(Date.now()<expiry+2000){await new Promise(resolve=>setTimeout(resolve,Math.min(30000,expiry+2000-Date.now())));run.lastObservedAt=new Date().toISOString();await save();}
 const unchanged=await driver.executeScript('return {access:localStorage.getItem("eh_access_token"),refresh:localStorage.getItem("eh_refresh_token")}');assert.equal(unchanged.access,stored.access);assert.equal(unchanged.refresh,stored.refresh);run.storageUnchangedBeforeReturn=true;
 const expired=await fetch(pool.base+'/users/me',{headers:{Authorization:'Bearer '+stored.access},signal:AbortSignal.timeout(15000)});run.expiredProtectedStatus=expired.status;run.expiryObservedAt=new Date().toISOString();assert.equal(expired.status,401,'The naturally expired access token must be rejected before refresh revocation');
 const logout=await fetch(pool.base+'/auth/logout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({refreshToken:stored.refresh}),signal:AbortSignal.timeout(15000)});run.refreshRevocationStatus=logout.status;assert.equal(logout.status,200,'Logout must revoke the real refresh token after access expiry');
 const refresh=await fetch(pool.base+'/auth/refresh',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({refreshToken:stored.refresh}),signal:AbortSignal.timeout(15000)});run.revokedRefreshStatus=refresh.status;assert.equal(refresh.status,401,'The stored refresh token must now be unusable');
 await driver.get('https://staging.hotung9108.me/admin/classes');await driver.wait(async()=>new URL(await driver.getCurrentUrl()).pathname==='/login',20000,'Expired access plus revoked refresh must redirect to login');await ui.visible('form.login-form');run.finalUrl=await driver.getCurrentUrl();run.finalStorage=await driver.executeScript('return {hasAccess:!!localStorage.getItem("eh_access_token"),hasRefresh:!!localStorage.getItem("eh_refresh_token")}');assert.equal(run.finalStorage.hasAccess,false);assert.equal(run.finalStorage.hasRefresh,false);run.status='PASSED';
}catch(e){run.status=e instanceof Blocked?'BLOCKED':'FAILED';run.reason=redact(e.message,secrets);}finally{if(driver){try{await writeFile(join(output,'final.png'),await driver.takeScreenshot(),'base64');}catch{}await driver.quit();}run.cleanupErrors=await pool.cleanup();run.finishedAt=new Date().toISOString();await save();console.log(run.status,redact(run.reason||'',secrets));process.exitCode=run.status==='PASSED'&&!run.cleanupErrors.length?0:1;}
