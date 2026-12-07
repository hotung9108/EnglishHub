import assert from 'node:assert/strict';

import { randomUUID } from 'node:crypto';

import { By, Key, until } from 'selenium-webdriver';

import { Blocked } from "../../../runner/core.js";

const emailField = By.id('login-email');

const passwordField = By.id('login-password');

const submitButton = By.css('form.login-form button[type=submit]');

const errorAlert = By.css('.login-error-box[role="alert"]');

const invalidCredentials = /^(Tài khoản hoặc mật khẩu không chính xác\.|Invalid email or password credentials\.)$/u;

const token = driver => driver.executeScript("return Boolean(localStorage.getItem('eh_access_token'))");

function credentials(role) {
  const prefix = `SELENIUM_${role.toUpperCase()}`;
  const email = process.env[`${prefix}_EMAIL`];
  const password = process.env[`${prefix}_PASSWORD`];
  if (!email || !password) throw new Error(`Thiếu email hoặc mật khẩu fixture ${prefix}`);
  return { email, password };
}

async function open({ driver, baseUrl, step }) {
  await step('Mở /login trong phiên trình duyệt mới', async () => {
    await driver.get(new URL('/login', baseUrl).href);
    await driver.wait(until.elementLocated(emailField), 10000);
    assert.equal(await token(driver), false);
  });
}

async function submit(ctx, email, password, enter = false) {
  const { driver, step } = ctx;
  await step('Nhập dữ liệu vào hai trường đăng nhập', async () => {
    if (email) await driver.findElement(emailField).sendKeys(email);
    if (password) await driver.findElement(passwordField).sendKeys(password);
  });
  await step(enter ? 'Nhấn Enter' : 'Nhấn Đăng nhập', async () => {
    if (enter) await driver.findElement(passwordField).sendKeys(Key.ENTER);
    else await driver.findElement(submitButton).click();
  });
}

async function dashboard({ driver, baseUrl, step }, role) {
  await step(`Xác nhận dashboard và phiên ${role}`, async () => {
    await driver.wait(until.urlIs(new URL(`/${role}/dashboard`, baseUrl).href), 10000);
    assert.equal(await token(driver), true, 'Dashboard phải có phiên xác thực');
    const link = await driver.wait(until.elementLocated(By.css(`a[href="/${role}/dashboard"]`)), 10000);
    // A collapsed mobile drawer is expected, not a failed login. Exercise its
    // visible menu button before checking the dashboard navigation control.
    if(!await link.isDisplayed()){
      const menu=await driver.wait(until.elementLocated(By.css('.mobile-header-menu-btn')),10000);
      await driver.wait(until.elementIsVisible(menu),10000);await menu.click();
      await driver.wait(until.elementIsVisible(link),10000);await link.click();
    }
    const main=await driver.wait(until.elementLocated(By.css('main')),10000);
    await driver.wait(until.elementIsVisible(main),10000);
  });
}

async function identity(ctx, user, role) {
  await ctx.step('Đọc danh tính từ API bằng chính phiên trình duyệt; không dùng token admin của pool', async () => {
    const response = await ctx.driver.executeAsyncScript(`const done=arguments[arguments.length-1];fetch(arguments[0]+'/users/me',{headers:{Authorization:'Bearer '+localStorage.getItem('eh_access_token')}}).then(async r=>done({status:r.status,body:await r.json()})).catch(e=>done({error:String(e)}));`, ctx.pool.base);
    await ctx.evidence('authenticated-identity', response);
    assert.equal(response.status, 200, 'Browser session must be accepted by API');
    assert.equal(response.body.email, user.email);
    assert.equal(response.body.role.toLowerCase(), role);
    if (user.id !== undefined) assert.equal(response.body.id, user.id);
  });
}

function successful(role, { enter = false, reload = false } = {}) {
  return {
    data: { role, precondition: 'Tài khoản fixture đang hoạt động' },
    prepare: () => credentials(role),
    async run(ctx, { email, password }) {
      await open(ctx);
      await submit(ctx, email, password, enter);
      await dashboard(ctx, role);
      await identity(ctx, { email, id: ctx.pool?.users[role]?.id }, role);
      if (reload) {
        await ctx.step('Tải lại trang bằng trình duyệt', () => ctx.driver.navigate().refresh());
        await dashboard(ctx, role);
        await identity(ctx, { email, id: ctx.pool?.users[role]?.id }, role);
      }
    }
  };
}

async function rejection({ driver, step }, expected = invalidCredentials) {
  return step('Kiểm tra thông báo chung, URL và phiên', async () => {
    const alert = await driver.wait(until.elementLocated(errorAlert), 10000);
    await driver.wait(until.elementIsVisible(alert), 10000);
    const text = (await alert.getText()).trim();
    assert.equal(new URL(await driver.getCurrentUrl()).pathname, '/login');
    assert.equal(await token(driver), false);
    assert.match(text, expected);
    return text;
  });
}

function required(email, password, fields) {
  return {
    data: fields.map(([id, flag]) => `${id} → ${flag}`).join(', '),
    async run(ctx) {
      await open(ctx);
      await ctx.step('Theo dõi sự kiện submit của form', () => ctx.driver.executeScript(
        "window.seleniumSubmitCount = 0; document.querySelector('form.login-form').addEventListener('submit', () => window.seleniumSubmitCount++);"
      ));
      await submit(ctx, email, password);
      await ctx.step('Kiểm tra ràng buộc và thông báo trên từng trường', async () => {
        assert.equal(await ctx.driver.executeScript('return window.seleniumSubmitCount'), 0,
          'Form có dữ liệu không hợp lệ không được submit');
        for (const [id, flag] of fields) {
          const validity = await ctx.driver.executeScript(
            'const field = document.getElementById(arguments[0]); return { invalid: field.validity[arguments[1]], message: field.validationMessage };',
            id, flag
          );
          assert.equal(validity.invalid, true, `${id} phải báo ${flag}`);
          assert.ok(validity.message, `${id} phải có thông báo`);
        }
        assert.equal(await token(ctx.driver), false);
      });
    }
  };
}

async function loginScreen({ driver, baseUrl }) {
  await driver.wait(until.urlIs(new URL('/login', baseUrl).href), 10000);
  const field = await driver.wait(until.elementLocated(emailField), 10000);
  await driver.wait(until.elementIsVisible(field), 10000);
}

async function logout(ctx) {
  await ctx.step('Mở menu cá nhân và chọn Đăng xuất', async () => {
    const card=await ctx.driver.findElement(By.css('button.sidebar-user-card'));
    if(!await card.isDisplayed()){
      const menu=await ctx.driver.wait(until.elementLocated(By.css('.mobile-header-menu-btn')),10000);
      await ctx.driver.wait(until.elementIsVisible(menu),10000);await menu.click();
      await ctx.driver.wait(until.elementIsVisible(card),10000);
    }
    await card.click();
    await ctx.driver.findElement(By.css('.sidebar-popover-footer button.danger')).click();
    await loginScreen(ctx);
  });
}

function afterLogin(run, role = 'admin') {
  const setup = successful(role);
  return {
    data: setup.data,
    prepare: setup.prepare,
    async run(ctx, fixture) {
      await setup.run(ctx, fixture);
      await run(ctx, fixture);
    }
  };
}

export { emailField, passwordField, submitButton, errorAlert, invalidCredentials, token, credentials, open, submit, dashboard, identity, successful, rejection, required, loginScreen, logout, afterLogin };
