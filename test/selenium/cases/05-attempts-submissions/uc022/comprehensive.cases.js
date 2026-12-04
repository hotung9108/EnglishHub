import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { overview, start, submit, verifySubmitted, attempts } from '../../../common/flows/support/student/attempts.js';
import { question, savedAnswers } from '../../../common/flows/low-uc-support.js';
import { customAssignment, submitModuleViaApi } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC022_EXT_PRESERVE_PREVIOUS_ATTEMPT_DATA: scenario('student', async (ctx, ui, { item, first }) => {
    await ctx.step('Làm lại lượt 2 với đáp án mới vẫn bảo toàn nguyên vẹn đáp án và điểm lượt 1', async () => {
      await overview(ctx, ui, item);
      await (await ui.visible('.overview-cta-btn')).click();
      await ui.visible('.exam-short-answer-input');
      await question(ctx, ui, 1, 'apple');
      await question(ctx, ui, 2, 'apple');
      await submit(ctx, ui, item);
      await verifySubmitted(ctx, item, 2);
      const secondItem = (await attempts(ctx, item)).find(s => s.id !== first.submissionId && (s.submittedAt || s.status !== 'IN_PROGRESS'));
      assert.ok(secondItem?.id, 'Second Reading attempt must be persisted independently');
      const second = await ctx.pool.get('student', `/submissions/${secondItem.id}`);
      assert.notEqual(second.id, first.submissionId);

      const firstDetail = await ctx.pool.get('student', `/submissions/${first.submissionId}`);
      const firstAnswers = await savedAnswers(ctx, item, firstDetail);
      const secondAnswers = await savedAnswers(ctx, item, second);
      assert.equal(firstAnswers[item.questions[1].id], 'wrong');
      assert.equal(secondAnswers[item.questions[1].id], 'apple');

      await overview(ctx, ui, item);
      await ctx.evidence('two-attempts-preserved', { firstId: first.submissionId, secondId: second.id, firstAnswers, secondAnswers });
    });
  }, async ctx => {
    const item = await ctx.pool.assignment('READING', { maxSubmissions: 2, questions: 2 });
    const s1 = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
    const m1 = s1.modules.find(m => m.moduleId === item.moduleId);
    await ctx.pool.request('student', 'POST', `/submission-modules/${m1.id}/submit`, {
      answers: [
        { questionId: item.questions[0].id, content: { text: 'apple' } },
        { questionId: item.questions[1].id, content: { text: 'wrong' } }
      ]
    });
    await ctx.pool.request('student', 'POST', `/submissions/${s1.id}/submit`);
    return { item, first: { submissionId: s1.id, submissionModuleId: m1.id } };
  }),

  UC022_EXT_SINGLE_ACTIVE_IN_PROGRESS: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Mở lại bài tập khi đang có lượt IN_PROGRESS tiếp tục đúng lượt cũ, không nhân đôi lượt dở', async () => {
      const firstRun = await start(ctx, ui, item);
      await question(ctx, ui, 1, 'apple');
      await ui.open(`/student/assignments/${item.id}/overview`);
      const resumeBtn = await ctx.driver.wait(async () => {
        for (const b of await ctx.driver.findElements({ css: 'main button' })) {
          if (await b.isDisplayed() && /^Tiếp tục làm bài/i.test((await b.getText()).trim())) return b;
        }
        return false;
      }, 10000, 'Resume button on assignment overview');
      await resumeBtn.click();
      await ui.visible('.exam-short-answer-input');
      const all = await attempts(ctx, item);
      const active = all.filter(s => s.status === 'IN_PROGRESS');
      assert.equal(all.length, 1);
      assert.equal(active.length, 1);
      assert.equal(active[0].id, firstRun.id);
      await ctx.evidence('single-active-attempt', { assignmentId: item.id, activeAttemptId: active[0].id });
    });
  }, async ctx => ({ item: await ctx.pool.assignment('READING', { maxSubmissions: 3 }) })),

  UC022_EXT_RETRY_MULTIMODULE_FRESH_STATE: scenario('student', async (ctx, ui, { item, firstId }) => {
    await ctx.step('Bắt đầu lượt làm lại trên bài tập 2 kỹ năng khởi tạo mới toàn bộ các module sạch sẽ', async () => {
      await overview(ctx, ui, item);
      const cta = await ui.visible('.overview-cta-btn');
      assert.equal(await cta.isEnabled(), true);
      await cta.click();
      await ctx.driver.wait(async () => (await attempts(ctx, item)).length === 2, 10000);
      const all = await attempts(ctx, item);
      const second = all.find(s => s.id !== firstId);
      assert.ok(second?.id);
      const detail = await ctx.pool.get('student', `/submissions/${second.id}`);
      assert.equal(detail.status, 'IN_PROGRESS');
      assert.equal(detail.modules.every(m => !['SUBMITTED', 'GRADED'].includes(m.status)), true, 'Retry attempt modules must start fresh');
      await ctx.evidence('multimodule-fresh-retry', { firstId, secondId: second.id, modules: detail.modules });
    });
  }, async ctx => {
    const item = await customAssignment(ctx, {
      maxSubmissions: 2,
      modules: [
        { skill: 'READING', maxScore: 10, questions: [{ type: 'SHORT_ANSWER', answer: 'apple', score: 10 }] },
        { skill: 'WRITING', maxScore: 10, questions: [] }
      ]
    });
    const s1 = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
    for (const modSpec of item.modulesList) {
      const sm = s1.modules.find(m => m.moduleId === modSpec.id);
      await submitModuleViaApi(ctx, sm.id, modSpec);
    }
    await ctx.pool.request('student', 'POST', `/submissions/${s1.id}/submit`);
    return { item, firstId: s1.id };
  })
};
