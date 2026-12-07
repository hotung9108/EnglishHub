import assert from 'node:assert/strict';
import { By } from 'selenium-webdriver';
import { scenario } from '../../../common/ui/ui.js';
import { gradingFixture } from '../../../common/flows/grading.js';
import { official } from '../../../common/flows/low-uc-support.js';
import { numericScore } from '../../../common/flows/uc-review-assertions.js';

async function withIsolatedStudent(ctx, setupFn) {
  const originalUser = ctx.pool.users.student;
  const originalSession = ctx.pool.sessions.student;
  ctx.registerCleanup('Restore primary student identity after UC031 comprehensive test', async () => {
    ctx.pool.users.student = originalUser;
    ctx.pool.sessions.student = originalSession;
  });
  ctx.pool.users.student = await ctx.pool.createUser('STUDENT', 'UC031Ext');
  await ctx.pool.login('student');
  const clazz = await ctx.pool.createClass('UC031ExtClass');
  await ctx.pool.member(clazz.id, ctx.pool.users.student.id);
  return setupFn(clazz);
}

async function readSkillCardScore(ctx, skill) {
  const matches = [];
  for (const card of await ctx.driver.findElements(By.css('.analytics-skill-block'))) {
    const name = await card.findElement(By.css('.analytics-skill-name')).getText();
    if (new RegExp(skill, 'i').test(name)) {
      matches.push(await card.findElement(By.css('.analytics-score-val')).getText());
    }
  }
  assert.equal(matches.length, 1, `Expected 1 analytics skill card for ${skill}`);
  return numericScore(matches[0]);
}

export const cases = {
  UC031_EXT_PENDING_EXCLUDED_FROM_AVERAGE: scenario('student', async (ctx, ui, { graded, pending }) => {
    await ctx.step('Bài mới nộp đang Chờ chấm không bị tính thành 0 làm tụt điểm trung bình kỹ năng', async () => {
      assert.equal((await ctx.pool.get('teacher', `/gradings/${pending.grading.id}`)).finalScore, null);
      const progress = await ctx.pool.get('student', `/reports/students/${ctx.pool.users.student.id}/progress`);
      const writingAvg = progress.skillAverages.find(e => e.skill === 'WRITING');
      assert.ok(writingAvg);
      assert.equal(Number(writingAvg.averageScorePercent), 80, 'Pending submission must be excluded from average denominator');

      await ui.open('/student/analytics');
      assert.equal(await readSkillCardScore(ctx, 'WRITING'), 8);
      await ctx.evidence('pending-excluded-from-average', { gradedId: graded.submissionId, pendingId: pending.submissionId, progress });
    });
  }, ctx => withIsolatedStudent(ctx, async clazz => {
    const graded = await gradingFixture(ctx, 'WRITING', { classId: clazz.id });
    await official(ctx, graded, 8);
    const pending = await gradingFixture(ctx, 'WRITING', { classId: clazz.id });
    return { clazz, graded, pending };
  })),

  UC031_EXT_UPDATED_GRADE_REFLECTS_IN_KPI: scenario('student', async (ctx, ui, { first, second }) => {
    await ctx.step('Khi Giáo viên chấm hoàn tất bài thứ hai, thẻ KPI trung bình kỹ năng cập nhật từ 6 lên 8', async () => {
      await ui.open('/student/analytics');
      assert.equal(await readSkillCardScore(ctx, 'WRITING'), 6);

      await official(ctx, second, 10, 'Second Writing graded 10');
      await ctx.driver.navigate().refresh();
      await ui.ready();
      assert.equal(await readSkillCardScore(ctx, 'WRITING'), 8);
      const progress = await ctx.pool.get('student', `/reports/students/${ctx.pool.users.student.id}/progress`);
      const writingAvg = progress.skillAverages.find(e => e.skill === 'WRITING');
      assert.equal(Number(writingAvg.averageScorePercent), 80);
      await ctx.evidence('updated-grade-kpi-reflected', progress);
    });
  }, ctx => withIsolatedStudent(ctx, async clazz => {
    const first = await gradingFixture(ctx, 'WRITING', { classId: clazz.id });
    await official(ctx, first, 6);
    const second = await gradingFixture(ctx, 'WRITING', { classId: clazz.id });
    return { clazz, first, second };
  })),

  UC031_EXT_MULTI_ATTEMPT_RESULT_CONSISTENCY: scenario('student', async (ctx, ui, { first, second }) => {
    await ctx.step('Bài tập có 2 lượt nộp đã chấm hiển thị nhất quán trên báo cáo tiến độ cá nhân mà không lỗi NaN', async () => {
      const progress = await ctx.pool.get('student', `/reports/students/${ctx.pool.users.student.id}/progress`);
      await ui.open('/student/analytics');
      const pageText = await ui.text();
      assert.doesNotMatch(pageText, /NaN|Infinity|undefined/);
      const displayed = await readSkillCardScore(ctx, 'READING');
      const apiReading = progress.skillAverages.find(e => e.skill === 'READING');
      assert.ok(apiReading);
      assert.equal(displayed * 10, Number(apiReading.averageScorePercent));
      await ctx.evidence('multi-attempt-analytics-consistency', { firstId: first.submissionId, secondId: second.submissionId, displayed, apiReading });
    });
  }, ctx => withIsolatedStudent(ctx, async clazz => {
    const first = await gradingFixture(ctx, 'READING', { classId: clazz.id, maxSubmissions: 2 });
    await official(ctx, first, 4);
    const sub2 = await ctx.pool.submitted(first.item);
    const grading2 = await ctx.pool.get('teacher', `/submission-modules/${sub2.submissionModuleId}/grading`);
    const second = { item: first.item, ...sub2, grading: grading2 };
    await official(ctx, second, 8);
    return { clazz, first, second };
  }))
};
