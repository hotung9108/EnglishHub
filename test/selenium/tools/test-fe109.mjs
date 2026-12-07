import assert from 'node:assert/strict';
import { Builder, By } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import '../config/runtime.js';
import { FixturePool } from '../common/fixtures/pool.js';
import { UI } from '../common/ui/ui.js';
import { start } from '../common/flows/support/student/attempts.js';

const pool = new FixturePool({
  apiBase: 'https://api-staging.hotung9108.me/api/v1',
  admin: { email: process.env.SELENIUM_ADMIN_EMAIL, password: process.env.SELENIUM_ADMIN_PASSWORD },
  output: '.',
  secrets: []
});
await pool.init();

const options = new chrome.Options()
  .addArguments('--headless=new', '--window-size=375,812', '--no-sandbox', '--disable-gpu');

const driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
const ctx = { pool, baseUrl: 'https://staging.hotung9108.me', output: '.', driver, step: async (_, f) => f(), evidence: async () => {} };
const ui = new UI(ctx);

try {
  await driver.sendDevToolsCommand('Emulation.setDeviceMetricsOverride', {
    width: 375,
    height: 812,
    deviceScaleFactor: 1,
    mobile: true
  });

  const item = await pool.assignment('WRITING');
  await ui.login('student');
  await start(ctx, ui, item);

  const buttons = await driver.findElements(By.css('.writing-tool-btn'));
  console.log('Found writing tool buttons:', buttons.length);
  assert.ok(buttons.length > 0, 'Must find writing tool buttons');

  const targets = [];
  for (const btn of buttons) {
    const size = await btn.getRect();
    const text = await btn.getText();
    targets.push({ text, w: size.width, h: size.height });
    assert.ok(size.width >= 44 && size.height >= 44, `Button ${text} must be at least 44x44px, got ${size.width}x${size.height}`);
  }
  console.log('PASS: ALL TOUCH TARGETS >= 44px:', targets);
} finally {
  await driver.quit();
}
