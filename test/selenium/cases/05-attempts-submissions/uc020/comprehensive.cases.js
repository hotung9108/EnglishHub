import assert from 'node:assert/strict';
import { By } from 'selenium-webdriver';
import { scenario } from '../../../common/ui/ui.js';
import { start, overview, submit, verifySubmitted } from '../../../common/flows/support/student/attempts.js';
import { question, savedAnswers } from '../../../common/flows/low-uc-support.js';
import { customAssignment, submitModuleViaApi } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC020_EXT_CONFIRM_PARTIAL_SUBMIT: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Xác nhận nộp khi còn câu bỏ trống vẫn lưu đúng câu đã làm và hoàn tất lượt nộp', async () => {
      await start(ctx, ui, item);
      await question(ctx, ui, 1, 'apple');
      await submit(ctx, ui, item, { confirm: 'if-present' });
      const actual = await verifySubmitted(ctx, item, 1);
      const saved = await savedAnswers(ctx, item, actual);
      assert.equal(saved[item.questions[0].id], 'apple');
      await ctx.evidence('partial-submit-confirmed', { assignmentId: item.id, submissionId: actual.id, saved });
    });
  }, async ctx => ({ item: await ctx.pool.assignment('READING', { questions: 3 }) })),

  UC020_EXT_MULTIMODULE_STEPPER_STATUS: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Bài tập 2 kỹ năng hoàn tất phần Đọc vẫn giữ trạng thái chưa chốt toàn bài cho phần Viết', async () => {
      const attempt = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
      const readingSubMod = attempt.modules.find(m => m.skill === 'READING');
      const writingSubMod = attempt.modules.find(m => m.skill === 'WRITING');
      assert.ok(readingSubMod?.id && writingSubMod?.id);

      await submitModuleViaApi(ctx, readingSubMod.id, item.modulesList[0]);
      const midState = await ctx.pool.get('student', `/submissions/${attempt.id}`);
      assert.equal(midState.submittedAt, null, 'Completing 1 of 2 modules must not finalize entire submission');

      await ui.open(`/student/assignments/${item.id}/overview`);
      await ui.visible('.overview-cta-btn');
      const stepItems = await ctx.driver.findElements(By.css('.eh-stepper-compact-step,.exam-stepper-step,.overview-module-item,.exam-step'));
      await ctx.evidence('multimodule-stepper-midstate', {
        assignmentId: item.id,
        submissionId: attempt.id,
        stepperCount: stepItems.length,
        modules: midState.modules.map(m => ({ skill: m.skill, status: m.status }))
      });
      const rMod = midState.modules.find(m => m.id === readingSubMod.id);
      const wMod = midState.modules.find(m => m.id === writingSubMod.id);
      assert.ok(['SUBMITTED', 'GRADED'].includes(rMod.status));
      assert.ok(!['SUBMITTED', 'GRADED'].includes(wMod.status));
    });
  }, async ctx => ({
    item: await customAssignment(ctx, {
      modules: [
        { skill: 'READING', maxScore: 10, questions: [{ type: 'SHORT_ANSWER', answer: 'apple', score: 10 }] },
        { skill: 'WRITING', maxScore: 10, questions: [] }
      ]
    })
  }))
};
