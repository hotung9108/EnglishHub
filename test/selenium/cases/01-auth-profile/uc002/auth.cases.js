import assert from 'node:assert/strict';

import { randomUUID } from 'node:crypto';

import { By, Key, until } from 'selenium-webdriver';

import { Blocked } from "../../../common/runner/core.js";

import { emailField, passwordField, submitButton, errorAlert, invalidCredentials, token, credentials, open, submit, dashboard, successful, rejection, required, loginScreen, logout, afterLogin } from "../../../common/flows/support/common/auth.js";

const logoutAs = role => afterLogin(async ctx => {
  await logout(ctx);
  await ctx.step(`Đăng xuất ${role}; xóa phiên và không vào lại dashboard`, async () => {
    assert.equal(await token(ctx.driver), false);
    await ctx.driver.get(new URL(`/${role}/dashboard`, ctx.baseUrl).href);
    await loginScreen(ctx);
  });
}, role);

const revokedAccess = role => afterLogin(async ctx => {
  const previousRefresh = await ctx.driver.executeScript("return localStorage.getItem('eh_refresh_token') || sessionStorage.getItem('eh_refresh_token')");
  assert.ok(previousRefresh, 'Active browser session must hold a refresh token');
  ctx.secrets.push(previousRefresh);
  await logout(ctx);
  await ctx.step('Phiên đã đăng xuất xóa token trình duyệt và thu hồi refresh token trên server', async () => {
    assert.equal(await token(ctx.driver), false);
    const response = await ctx.driver.executeAsyncScript(
      `const done=arguments[arguments.length-1];fetch(arguments[0]+'/auth/refresh',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({refreshToken:arguments[1]})}).then(async r=>done({status:r.status,body:await r.text()})).catch(e=>done({error:String(e)}));`,
      ctx.pool.base,
      previousRefresh
    );
    await ctx.evidence('logged-out-refresh-revoked', { status: response.status });
    assert.ok([400, 401, 403, 404].includes(response.status), 'Revoked refresh token must not mint a new session');
    assert.ok(!String(response.body || '').includes('"accessToken"'), 'Revoked refresh response must not issue an accessToken');
  });
}, role);

export const cases = {
LOGOUT_006_TEACHER: logoutAs('teacher'),
LOGOUT_006_STUDENT: logoutAs('student'),
LOGOUT_007_ADMIN: revokedAccess('admin'),
LOGOUT_001: afterLogin(async ctx => {
    await logout(ctx);
    await ctx.step('Về màn đăng nhập và kết thúc quyền truy cập; thông báo không bắt buộc theo đặc tả đã chốt', async () => {
      await loginScreen(ctx);assert.equal(await token(ctx.driver),false);
      await ctx.driver.get(new URL('/admin/dashboard',ctx.baseUrl).href);
      await loginScreen(ctx);assert.equal(await token(ctx.driver),false);
    });
  }),
LOGOUT_002: afterLogin(async ctx => {
    await logout(ctx);
    await ctx.step('Kiểm tra dữ liệu xác thực đã bị xóa', async () => {
      const keys = ['eh_access_token', 'eh_refresh_token', 'eh_user'];
      const remaining = await ctx.driver.executeScript(
        'return arguments[0].filter(key => localStorage.getItem(key) !== null || sessionStorage.getItem(key) !== null);',
        keys
      );
      assert.deepEqual(remaining, []);
      const cookies = await ctx.driver.manage().getCookies();
      assert.deepEqual(cookies.filter(cookie => keys.includes(cookie.name)).map(cookie => cookie.name), []);
    });
  }),
LOGOUT_003: afterLogin(async ctx => {
    await ctx.step('Tạo mục dashboard đã xác thực trong lịch sử trình duyệt', async () => {
      await ctx.driver.findElement(By.css('a[href="/admin/classes"]')).click();
      await ctx.driver.wait(until.urlIs(new URL('/admin/classes', ctx.baseUrl).href), 10000);
    });
    await logout(ctx);
    await ctx.step('Nhấn Back và kiểm tra màn hình đăng nhập', async () => {
      await ctx.driver.navigate().back();
      await loginScreen(ctx);
      assert.equal(await token(ctx.driver), false);
    });
  }),
LOGOUT_004: afterLogin(async ctx => {
    let access, expiresAt;
    await ctx.step('Chuẩn bị phiên browser có access token thật và refresh đã bị thu hồi; giữ nguyên storage', async () => {
      const stored = await ctx.driver.executeScript("return {access:localStorage.getItem('eh_access_token'),refresh:localStorage.getItem('eh_refresh_token')||sessionStorage.getItem('eh_refresh_token')}");
      assert.ok(stored.access && stored.refresh, 'Need real UI-issued tokens');
      access = stored.access;
      ctx.secrets.push(access, stored.refresh);
      const claims = JSON.parse(Buffer.from(access.split('.')[1], 'base64url').toString('utf8'));
      assert.ok(Number.isFinite(claims.exp));
      expiresAt = claims.exp * 1000;
      const remaining = expiresAt - Date.now();
      if (remaining > 65 * 60 * 1000) throw new Blocked('Real token TTL exceeds 65-minute fixture window; need an approved shorter-lived test session, not a forged or edited token.');
      assert.ok(remaining > 0, 'Fixture must begin with a genuinely unexpired access token');
      // API prepares an unusable refresh token; UI remains logged in until real
      // access expiry. This does not claim natural expiry of the 7-day refresh TTL.
      await ctx.pool.request('admin', 'POST', '/auth/logout', {refreshToken: stored.refresh});
      const rejected = await fetch(ctx.pool.base + '/auth/refresh', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({refreshToken:stored.refresh}),signal:AbortSignal.timeout(20000)});
      assert.ok([400,401,403,404].includes(rejected.status));
      assert.equal(await ctx.driver.executeScript("return localStorage.getItem('eh_access_token')"), access);
      await ctx.evidence('natural-expiry-fixture', {expiresAt:new Date(expiresAt).toISOString(),remainingMs:remaining,refreshPreparation:'REVOKED_BY_API',refreshStatus:rejected.status,storageUnchanged:true,clockOrTokenModified:false});
      // Leave the application as a user closing its page would, so background
      // requests cannot refresh the token during the natural-expiry wait.
      await ctx.driver.get('about:blank');
    });
    await ctx.step('Chờ mốc exp thật; xác minh server từ chối chính access token đã cấp', async () => {
      await ctx.driver.wait(() => Date.now() >= expiresAt, Math.max(1000, expiresAt-Date.now()+30000), 'Wait for the real issued token expiry', 1000);
      let status;
      await ctx.driver.wait(async () => {
        const response = await fetch(ctx.pool.base+'/users/me',{headers:{Authorization:'Bearer '+access},signal:AbortSignal.timeout(20000)});
        status = response.status;
        return [401,403].includes(status);
      },120000,'Server must reject naturally expired access token (including server clock allowance)',1000);
      await ctx.evidence('naturally-expired-token-denied',{observedAt:new Date().toISOString(),expiresAt:new Date(expiresAt).toISOString(),status});
    });
    await ctx.step('Mở trang bảo vệ bằng phiên đã hết hạn; UI tự đưa về login và xóa xác thực', async () => {
      await ctx.driver.get(new URL('/admin/dashboard',ctx.baseUrl).href);
      await loginScreen(ctx);
      assert.equal(await token(ctx.driver),false);
      await ctx.evidence('expired-session-ui-redirect',{url:await ctx.driver.getCurrentUrl(),accessTokenPresent:false,refreshFixture:'revoked; not naturally expired',scope:'Real access expiry + unavailable refresh; not a claim of 7-day refresh expiry'});
    });
  }),
LOGOUT_005: afterLogin(async ctx => {
    const original = await ctx.driver.getWindowHandle();
    const second = await ctx.step('Mở tab thứ hai với phiên hiện tại', async () => {
      await ctx.driver.switchTo().newWindow('tab');
      await ctx.driver.get(new URL('/admin/dashboard', ctx.baseUrl).href);
      return ctx.driver.getWindowHandle();
    });
    await dashboard(ctx, 'admin');
    await ctx.driver.switchTo().window(original);
    await logout(ctx);
    await ctx.step('Thao tác trên tab thứ hai sau khi đăng xuất', async () => {
      await ctx.driver.switchTo().window(second);
      const response = await ctx.driver.executeAsyncScript(`const done=arguments[arguments.length-1];const t=localStorage.getItem('eh_access_token');fetch(arguments[0]+'/users/me',{headers:t?{Authorization:'Bearer '+t}:{}}).then(async r=>done({status:r.status,body:await r.text()})).catch(e=>done({error:String(e)}));`, ctx.pool.base);
      await ctx.evidence('second-tab-api', response);
      assert.ok([401,403].includes(response.status), 'Second tab must lose authenticated API access');
      await ctx.driver.navigate().refresh();
      await loginScreen(ctx);
      assert.equal(await token(ctx.driver), false);
    });
  })
};
