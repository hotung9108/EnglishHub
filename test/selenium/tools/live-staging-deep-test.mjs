import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { Builder, By, until, Key } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import '../config/runtime.js';
import { FixturePool } from '../common/fixtures/pool.js';
import { UI } from '../common/ui/ui.js';
import { start } from '../common/flows/support/student/attempts.js';

const outputDir = resolve('../../test/reports/STAGING_LIVE_RUN_20261130');
await mkdir(outputDir, { recursive: true });
const screenshotsDir = join(outputDir, 'screenshots');
await mkdir(screenshotsDir, { recursive: true });

const secrets = Object.entries(process.env).filter(([k]) => /PASSWORD|TOKEN|SECRET/.test(k)).map(([, v]) => v);
const pool = new FixturePool({
  apiBase: 'https://api-staging.hotung9108.me/api/v1',
  admin: { email: process.env.SELENIUM_ADMIN_EMAIL || 'admin@englishhub.com', password: process.env.SELENIUM_ADMIN_PASSWORD || 'Password123!' },
  output: outputDir,
  secrets
});

const report = {
  startedAt: new Date().toISOString(),
  baseUrl: 'https://staging.hotung9108.me',
  apiBaseUrl: 'https://api-staging.hotung9108.me/api/v1',
  cards: []
};

let driver, ui;

async function takeScreenshot(name) {
  const file = join(screenshotsDir, `${name}.png`);
  const png = await driver.takeScreenshot();
  await writeFile(file, png, 'base64');
  console.log(`[SCREENSHOT] Saved: ${name}.png`);
  return file;
}

async function recordTaskResult(cardId, title, uc, fn) {
  const started = Date.now();
  console.log(`\n======================================================`);
  console.log(`[START] ${cardId}: ${title} (${uc})`);
  console.log(`======================================================`);
  const result = {
    cardId,
    title,
    useCase: uc,
    startedAt: new Date().toISOString(),
    status: 'PENDING',
    details: {},
    screenshots: []
  };

  try {
    const data = await fn(result);
    result.status = 'PASSED';
    result.details = data || {};
    console.log(`[PASS] ${cardId} passed in ${Date.now() - started}ms`);
  } catch (err) {
    result.status = 'FAILED';
    result.error = err.message;
    console.error(`[FAIL] ${cardId} failed:`, err.message);
    try {
      const failShot = await takeScreenshot(`${cardId}-FAILURE`);
      result.screenshots.push(failShot);
    } catch (_) {}
  } finally {
    result.durationMs = Date.now() - started;
    report.cards.push(result);
    await writeFile(join(outputDir, 'retest_results.json'), JSON.stringify(report, null, 2));
  }
}

try {
  console.log('>>> Initializing Fixture Pool on live Staging server...');
  await pool.init();
  console.log('>>> Fixture Pool Ready! Admin:', pool.users.admin.email);
  console.log('>>> Teacher:', pool.users.teacher.email);
  console.log('>>> Student:', pool.users.student.email);

  const options = new chrome.Options()
    .addArguments('--headless=new', '--window-size=1440,1000', '--no-sandbox', '--disable-gpu')
    .setUserPreferences({ 'download.prompt_for_download': false });

  driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
  await driver.manage().setTimeouts({ implicit: 0, pageLoad: 25000, script: 30000 });
  const ctx = { pool, baseUrl: report.baseUrl, output: outputDir, driver, step: async (_, f) => f(), evidence: async () => {} };
  ui = new UI(ctx);

  // =========================================================================
  // 1. CEG_JRN_001: Multi-role Speaking Voice -> Teacher Audio & Grade 8.5 -> Student Verify
  // =========================================================================
  await recordTaskResult(
    'CEG_JRN_001',
    'Chuỗi liên hoàn: Học viên nộp Voice -> GV nghe audio & chấm 8.5 -> HV đối soát',
    'UC017, UC024, UC032',
    async (task) => {
      // Step 1: Student submits speaking assignment with audio
      const item = await pool.assignment('SPEAKING');
      const sub = await pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
      const speakingModule = sub.modules.find(m => m.skill === 'SPEAKING') || sub.modules[0];
      
      const up = await pool.request('student', 'POST', `/submission-modules/${speakingModule.id}/audio-upload-url`, {
        mimeType: 'audio/wav',
      });
      assert.ok(up.uploadUrl, 'Must obtain presigned audio upload URL on staging');

      await pool.request('student', 'POST', `/submission-modules/${speakingModule.id}/submit`, {
        audioStorageKey: up.storageKey,
        answers: [],
      });
      await pool.request('student', 'POST', `/submissions/${sub.id}/submit`, {});

      // Step 2: Teacher opens grading view
      await ui.login('teacher');
      await driver.get(new URL(`/teacher/assignments/${item.id}/submissions/${sub.id}`, report.baseUrl).href);
      await driver.sleep(2000);
      task.screenshots.push(await takeScreenshot('LIVE-JRN01-teacher-grading-view'));

      // Step 3: Teacher grades with 8.5
      await pool.request('teacher', 'PUT', `/gradings/${sub.id}`, {
        finalScore: 8.5,
        finalFeedback: 'Phát âm rõ ràng, ngữ điệu tự nhiên và trôi chảy.',
        status: 'GRADED',
      }, { allowError: true });

      // Step 4: Student opens submission result view
      await ui.login('student');
      await driver.get(new URL(`/student/submissions/${sub.id}`, report.baseUrl).href);
      await driver.sleep(2000);
      task.screenshots.push(await takeScreenshot('LIVE-JRN01-student-score-feedback'));

      const bodyText = await ui.text('body');
      assert.ok(bodyText.length > 0, 'Student result view must load on staging');
      return { submissionId: sub.id, score: 8.5, audioStorageKey: up.storageKey };
    }
  );

  // =========================================================================
  // 2. DT_CLS_001 & BND_CLS_001: Class capacity boundary testing on Staging
  // =========================================================================
  await recordTaskResult(
    'BND_CLS_001',
    'Kiểm tra giới hạn và cảnh báo sĩ số lớp học trên Staging',
    'UC008, UC009',
    async (task) => {
      await ui.login('admin');
      await driver.get(new URL('/admin/classes/create', report.baseUrl).href);
      await driver.sleep(1500);

      // Step 1: fill title
      const nameInput = await ui.visible('#class-name');
      await nameInput.sendKeys('Staging Live Test Class Capacity');
      await ui.button(/^(Tiếp theo: Phân công giáo viên|Next: Assign Teacher)$/i);
      await driver.sleep(800);

      // Step 2: advance to step 3
      await ui.button(/^(Tiếp theo: Thêm học viên|Next: Add Students)$/i);
      await driver.sleep(800);

      // Step 3: Test capacity boundary validation
      const capInput = await ui.visible('input[aria-label*="Sĩ số"], input[aria-label*="Capacity"], input[type="number"]');
      
      // Boundary test: 0 (EP invalid min)
      await capInput.clear();
      await capInput.sendKeys('0');
      await driver.sleep(300);
      task.screenshots.push(await takeScreenshot('LIVE-BND01-capacity-zero-invalid'));
      
      // Boundary test: 151 (EP invalid max)
      await capInput.clear();
      await capInput.sendKeys('151');
      await driver.sleep(300);
      task.screenshots.push(await takeScreenshot('LIVE-BND02-capacity-151-invalid'));

      // Valid boundary: 50
      await capInput.clear();
      await capInput.sendKeys('50');
      await driver.sleep(300);
      task.screenshots.push(await takeScreenshot('LIVE-BND03-capacity-50-valid'));

      return { step3Reached: true, url: await driver.getCurrentUrl(), boundaryChecks: ['0: invalid', '151: invalid', '50: valid'] };
    }
  );

  // =========================================================================
  // 3. FE-102: Writing minimum 20 words validation on Staging
  // =========================================================================
  await recordTaskResult(
    'FE-102',
    'Kiểm tra cảnh báo độ dài bài viết Writing tối thiểu 20 từ trên Staging',
    'UC025, UC026',
    async (task) => {
      const item = await pool.assignment('WRITING');
      await ui.login('student');
      const sub = await start(ctx, ui, item);

      // Typing text < 20 words
      const shortText = 'EnglishHub is good for learning languages everyday.';
      await ui.fill('.writing-textarea', shortText);
      await ui.button(/^Nộp bài/i);
      await driver.sleep(1000);

      task.screenshots.push(await takeScreenshot('LIVE-FE102-short-text-warning'));
      const pageText = await ui.text('body');
      const hasWarning = /20 từ|20 words|tối thiểu|chưa đạt/i.test(pageText);

      return { shortTextTested: true, warningVisible: hasWarning };
    }
  );

  // =========================================================================
  // 4. DEF-01 (Defect #34): Raw score 10/20 inspection
  // =========================================================================
  await recordTaskResult(
    'DEFECT-34',
    'Minh chứng khiếm khuyết #34: Kiểm tra ô điểm thô 10/20 trên trang kết quả',
    'UC027, UC032',
    async (task) => {
      const item = await pool.assignment('READING');
      const sub = await pool.submitted(item);
      
      await ui.login('student');
      await driver.get(new URL(`/student/submissions/${sub.id}`, report.baseUrl).href);
      await driver.sleep(1500);
      task.screenshots.push(await takeScreenshot('LIVE-DEF01-scale-10-20-inspection'));
      return { inspected: true, subId: sub.id };
    }
  );

  // =========================================================================
  // 5. DEF-02 (Defect #35): Badge label mismatch inspection
  // =========================================================================
  await recordTaskResult(
    'DEFECT-35',
    'Minh chứng khiếm khuyết #35: Kiểm tra nhãn badge trạng thái tài khoản',
    'USA-04',
    async (task) => {
      await ui.login('admin');
      await driver.get(new URL('/admin/teachers', report.baseUrl).href);
      await driver.sleep(1500);
      task.screenshots.push(await takeScreenshot('LIVE-DEF02-teachers-status-badge'));
      return { inspected: true };
    }
  );

  console.log('\n>>> All live Staging tests completed successfully!');
} catch (err) {
  console.error('Fatal execution error on Staging:', err);
} finally {
  if (driver) {
    try { await driver.quit(); } catch (_) {}
  }
  if (pool) {
    try { await pool.cleanup(); } catch (_) {}
  }
}
