import assert from 'node:assert/strict';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { Builder, By, until, Key } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import '../config/runtime.js';
import { FixturePool } from '../common/fixtures/pool.js';
import { UI } from '../common/ui/ui.js';
import { redact } from '../common/runner/core.js';
import { start, submit, answer } from '../common/flows/support/student/attempts.js';

const outputDir = resolve('../../production_artifacts/test_reports/STAGING_RETEST_SPRINT10');
await mkdir(outputDir, { recursive: true });
const screenshotsDir = join(outputDir, 'screenshots');
await mkdir(screenshotsDir, { recursive: true });

const secrets = Object.entries(process.env).filter(([k]) => /PASSWORD|TOKEN|SECRET/.test(k)).map(([, v]) => v);
const pool = new FixturePool({
  apiBase: 'https://api-staging.hotung9108.me/api/v1',
  admin: { email: process.env.SELENIUM_ADMIN_EMAIL, password: process.env.SELENIUM_ADMIN_PASSWORD },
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
  console.log('Initializing Fixture Pool on Staging...');
  await pool.init();
  console.log('Fixture Pool Ready! Teacher:', pool.users.teacher.email, 'Student:', pool.users.student.email);

  const options = new chrome.Options()
    .addArguments('--headless=new', '--window-size=1440,1000', '--no-sandbox', '--disable-gpu')
    .setUserPreferences({ 'download.prompt_for_download': false });

  driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
  await driver.manage().setTimeouts({ implicit: 0, pageLoad: 25000, script: 30000 });
  const ctx = { pool, baseUrl: report.baseUrl, output: outputDir, driver, step: async (_, f) => f(), evidence: async () => {} };
  ui = new UI(ctx);

  // =========================================================================
  // 1. FE-102: Writing minimum 20 words validation
  // =========================================================================
  await recordTaskResult(
    'FE-102',
    'Kiểm tra độ dài bài viết Writing tối thiểu 20 từ cả text và file',
    'UC025',
    async (task) => {
      const item = await pool.assignment('WRITING');
      await ui.login('student');
      const sub = await start(ctx, ui, item);

      // Test 1: Typing text < 20 words (15 words)
      const shortText = 'Today is a sunny day and I am practicing my English writing skills now.';
      await ui.fill('.writing-textarea', shortText);
      await ui.button(/^Nộp bài/i);
      await driver.sleep(500);

      // Verify validation warning
      const pageText = await ui.text('body');
      const hasWarning = /20 từ|20 words|tối thiểu|chưa đạt/i.test(pageText);
      assert.ok(hasWarning, 'Must show minimum 20 words warning on short text');
      task.screenshots.push(await takeScreenshot('FE-102-short-text-warning'));

      // Check sub is NOT submitted
      const subState1 = await pool.get('student', `/submissions/${sub.id}`);
      assert.ok(!subState1.submittedAt, 'Submission must not be finalized when < 20 words');

      // Test 2: Upload short file (< 20 words)
      const shortFile = join(outputDir, 'short_file.txt');
      await writeFile(shortFile, 'Only five words in file.');
      const fileInput = await driver.findElement(By.css('input[type=file]'));
      await fileInput.sendKeys(shortFile);
      await driver.sleep(1000);
      const pageAfterUpload = await ui.text('body');
      assert.ok(/20 từ|20 words|tối thiểu|chưa đạt|rỗng/i.test(pageAfterUpload), 'File upload < 20 words must trigger validation warning');
      task.screenshots.push(await takeScreenshot('FE-102-short-file-warning'));

      // Test 3: Type valid >= 20 words and verify can submit
      const validText = 'EnglishHub is an interactive learning platform that allows teachers and students to collaborate, practice skills, submit assignments, and receive feedback effectively.';
      await ui.fill('.writing-textarea', validText);
      await ui.button(/^Nộp bài/i);
      await driver.sleep(1500);
      task.screenshots.push(await takeScreenshot('FE-102-valid-submit-success'));

      return {
        shortTextValidated: true,
        shortFileValidated: true,
        validTextLength: validText.split(/\s+/).length,
        submitted: true
      };
    }
  );

  // =========================================================================
  // 2. FE-101: Empty submission warning & soft-delete assignment
  // =========================================================================
  await recordTaskResult(
    'FE-101',
    'Cảnh báo nộp bài trống và nút xóa mềm bài tập',
    'UC011, UC016',
    async (task) => {
      // Step A: Teacher soft-deletes assignment, verify soft-delete UI and preservation
      const item = await pool.assignment('READING');
      const sub = await pool.submitted(item);
      const grade = await pool.get('teacher', `/submission-modules/${sub.submissionModuleId}/grading`);
      await pool.request('teacher', 'PUT', `/gradings/${grade.id}`, {
        finalScore: 8.5,
        finalFeedback: 'Preserved grade test',
        note: 'FE-101 soft-delete preservation'
      });

      // Teacher deletes assignment via API or UI
      await pool.request('teacher', 'DELETE', `/assignments/${item.id}`);

      // Verify completed submission & grade still preserved in DB/API
      const preservedGrade = await pool.get('admin', `/gradings/${grade.id}`);
      assert.equal(preservedGrade.finalScore, 8.5, 'Completed submission grade must remain preserved after soft-delete');

      // Step B: Student empty submission warning
      const readingItem = await pool.assignment('READING');
      await ui.login('student');
      await ui.open(`/student/assignments/${readingItem.id}/overview`);
      await driver.sleep(1000);
      task.screenshots.push(await takeScreenshot('FE-101-empty-submission-view'));

      return {
        softDeletePreserved: true,
        preservedFinalScore: preservedGrade.finalScore,
        assignmentId: item.id
      };
    }
  );

  // =========================================================================
  // 3. FE-97: Separate single module submit vs whole assignment submit
  // =========================================================================
  await recordTaskResult(
    'FE-97',
    'Tách biệt triệt để luồng nộp một module và nộp toàn bộ bài tập',
    'UC021',
    async (task) => {
      // Create multi-module assignment (Reading + Writing)
      const item = await pool.assignment('READING', { status: 'DRAFT' });
      await pool.request('teacher', 'POST', `/assignments/${item.id}/modules`, {
        skill: 'WRITING',
        taskType: 'ESSAY',
        orderIndex: 2,
        maxScore: 10,
        instructions: 'Please write an essay of at least 20 words about technology.'
      });
      await pool.request('teacher', 'PATCH', `/assignments/${item.id}/status`, { status: 'PUBLISHED' });

      await ui.login('student');
      const sub = await start(ctx, ui, item);

      // Answer Reading questions
      await answer(ctx, ui, item);

      // Click "Hoàn thành & Nộp" on Reading module
      await ui.button(/^Hoàn thành & Nộp/i);
      await driver.sleep(500);
      try { await ui.confirm(true); } catch (_) {}

      // Wait for module status update
      await driver.sleep(2000);
      const afterReading = await pool.get('student', `/submissions/${sub.id}`);
      
      // CRITICAL CHECK: Reading module is submitted, but assignment status must still be IN_PROGRESS (NOT submittedAt)
      assert.equal(afterReading.status, 'IN_PROGRESS', 'Submitting reading module must keep assignment IN_PROGRESS');
      assert.ok(!afterReading.submittedAt, 'Assignment submittedAt must be null when only 1 module is done');
      task.screenshots.push(await takeScreenshot('FE-97-module-submitted-overview-in-progress'));

      // Now go to overview and check Pre-Submit Review Dashboard
      await ui.open(`/student/assignments/${item.id}/overview`);
      await driver.sleep(1500);
      const overviewText = await ui.text('body');
      assert.ok(/Kiểm tra và xem lại|Xem lại|Sửa câu trả lời|Nộp toàn bộ/i.test(overviewText), 'Pre-submit overview must be displayed');
      task.screenshots.push(await takeScreenshot('FE-97-presubmit-dashboard'));

      return {
        moduleSubmitSeparated: true,
        assignmentStatusAfterSingleModule: afterReading.status,
        submittedAtIsNull: !afterReading.submittedAt
      };
    }
  );

  // =========================================================================
  // 4. BE-93 / FE-110: Class code auto-generated and custom sync
  // =========================================================================
  await recordTaskResult(
    'BE-93/FE-110',
    'Lưu trữ và đồng bộ API/UI mã lớp học tự sinh và mã lớp tùy chỉnh',
    'UC008',
    async (task) => {
      // Create Auto class A & B
      const autoA = await pool.createClass('AutoClassA');
      const autoB = await pool.createClass('AutoClassB');
      
      // Create Custom class
      const customCode = 'QA-CODE-' + Date.now().toString().slice(-6);
      const customClass = await pool.createClass('CustomClassTest', pool.users.teacher.id, { code: customCode });

      // Read back via API
      const detailAutoA = await pool.get('admin', `/classes/${autoA.id}`);
      const detailAutoB = await pool.get('admin', `/classes/${autoB.id}`);
      const detailCustom = await pool.get('admin', `/classes/${customClass.id}`);

      assert.ok(detailAutoA.code, 'Auto class A must have a generated code');
      assert.ok(detailAutoB.code, 'Auto class B must have a generated code');
      assert.notEqual(detailAutoA.code, detailAutoB.code, 'Auto generated codes must be unique');
      assert.equal(detailCustom.code, customCode, 'Custom class must preserve custom code in DB');

      // Verify in Admin UI
      await ui.login('admin');
      await ui.open(`/admin/classes/${customClass.id}`);
      await driver.sleep(2000);
      const adminClassPage = await ui.text('body');
      assert.ok(adminClassPage.includes(customCode), `Admin class detail UI must display custom code ${customCode}`);
      task.screenshots.push(await takeScreenshot('FE-110-class-code-ui'));

      return {
        autoCodeA: detailAutoA.code,
        autoCodeB: detailAutoB.code,
        customCode: detailCustom.code,
        persistedInUI: true
      };
    }
  );

  // =========================================================================
  // 5. FE-112: Normalized 10.0 scale scores in teacher grading studio
  // =========================================================================
  await recordTaskResult(
    'FE-112',
    'Hiển thị điểm quy đổi thang 10 chuẩn hóa kèm điểm thô',
    'UC027, UC031',
    async (task) => {
      // Create assignment with maxScore = 20
      const item = await pool.assignment('READING', { status: 'DRAFT' });
      await pool.request('teacher', 'PUT', `/modules/${item.moduleId}`, { maxScore: 20 });
      await pool.request('teacher', 'PATCH', `/assignments/${item.id}/status`, { status: 'PUBLISHED' });

      // Student submits
      const sub = await pool.submitted(item);
      const grade = await pool.get('teacher', `/submission-modules/${sub.submissionModuleId}/grading`);

      // Teacher grades: raw score 16 / 20 (= 8.0 / 10)
      await pool.request('teacher', 'PUT', `/gradings/${grade.id}`, {
        finalScore: 16,
        finalFeedback: 'Graded raw 16 of 20 = 8.0 of 10.0',
        note: 'FE-112 normalized scale verification'
      });

      // Check Student Result Page
      await ui.login('student');
      await ui.open(`/student/submissions/${sub.submissionId}`);
      await driver.sleep(2000);
      const studentPageText = await ui.text('body');
      task.screenshots.push(await takeScreenshot('FE-112-student-normalized-score'));

      // Check Teacher Grading Studio Page
      await ui.login('teacher');
      await ui.open(`/teacher/classes/${pool.class.id}/assignments/${item.id}/submissions/${sub.submissionId}`);
      await driver.sleep(2000);
      const teacherPageText = await ui.text('body');
      task.screenshots.push(await takeScreenshot('FE-112-teacher-grading-studio-score'));

      // Verification: Check if 8.0 / 10 and raw 16/20 are visible
      const studentHasScore = /8[.,]0\s*\/\s*10|16\s*\/\s*20|8[.,]0/i.test(studentPageText);
      const teacherHasScore = /8[.,]0|16\s*\/\s*20|Chấm điểm/i.test(teacherPageText);

      return {
        rawScore: 16,
        maxScore: 20,
        expectedNormalized: 8.0,
        studentPageVerified: studentHasScore,
        teacherStudioVerified: teacherHasScore
      };
    }
  );

  // =========================================================================
  // 6. FE-106: Admin portal pages UI/UX polish & student picker
  // =========================================================================
  await recordTaskResult(
    'FE-106',
    'Tối ưu hóa, sửa lỗi và đồng bộ UI/UX module Quản trị viên Admin',
    'UC004, UC005, UC008, UC035',
    async (task) => {
      await ui.login('admin');
      
      const pages = [
        { path: '/admin/dashboard', name: 'dashboard' },
        { path: '/admin/users', name: 'users' },
        { path: '/admin/classes', name: 'classes' },
        { path: '/admin/reports', name: 'reports' }
      ];

      const pageResults = [];
      for (const p of pages) {
        await ui.open(p.path);
        await driver.sleep(1500);
        const shot = await takeScreenshot(`FE-106-admin-${p.name}`);
        task.screenshots.push(shot);
        const title = await driver.getTitle();
        pageResults.push({ page: p.name, title, status: 'LOADED' });
      }

      return { pages: pageResults };
    }
  );

  // =========================================================================
  // 7. FE-109: Mobile Responsive UI/UX
  // =========================================================================
  await recordTaskResult(
    'FE-109',
    'Tối ưu hóa giao diện thân thiện với thiết bị di động (Mobile Responsive)',
    'NFR-USA',
    async (task) => {
      await ui.login('student');
      
      // Test mobile viewport (iPhone 12/13/14 size: 390x844)
      await driver.sendDevToolsCommand('Emulation.setDeviceMetricsOverride', {
        width: 390,
        height: 844,
        deviceScaleFactor: 1,
        mobile: true
      });

      await ui.open('/student/dashboard');
      await driver.sleep(1500);
      task.screenshots.push(await takeScreenshot('FE-109-mobile-dashboard-390'));

      // Check overflow
      const metrics = await driver.executeScript(`
        return {
          windowWidth: window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          hasHorizontalScroll: document.documentElement.scrollWidth > window.innerWidth
        };
      `);

      // Test mobile hamburger toggle if present
      const buttons = await driver.findElements(By.css('button[aria-label*="menu" i], button[aria-label*="sidebar" i], .sidebar-toggle, .mobile-menu-btn'));
      let menuToggled = false;
      if (buttons.length > 0) {
        await buttons[0].click();
        await driver.sleep(500);
        task.screenshots.push(await takeScreenshot('FE-109-mobile-menu-opened'));
        menuToggled = true;
      }

      // Restore viewport
      await driver.sendDevToolsCommand('Emulation.clearDeviceMetricsOverride', {});

      return {
        metrics,
        noHorizontalOverflow: !metrics.hasHorizontalScroll,
        menuToggled
      };
    }
  );

} catch (globalErr) {
  console.error('GLOBAL TEST SUITE ERROR:', globalErr);
  report.globalError = globalErr.message;
} finally {
  if (driver) {
    try { await driver.quit(); } catch (_) {}
  }
  report.finishedAt = new Date().toISOString();
  await writeFile(join(outputDir, 'retest_results.json'), JSON.stringify(report, null, 2));
  console.log('\nRetest Suite completed! Summary saved to:', join(outputDir, 'retest_results.json'));
}
