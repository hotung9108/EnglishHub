import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { essay, overview, submit, verifySubmitted } from '../../../common/flows/support/student/attempts.js';
import { customAssignment, submitModuleViaApi, assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC021_EXT_MULTIMODULE_PARTIAL_NO_FINALIZE: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Nộp phần Đọc trong bài tập 2 kỹ năng không tự khóa phần Viết còn lại (#355)', async () => {
      await overview(ctx, ui, item);
      await (await ui.visible('.overview-cta-btn')).click();
      await ui.visible('.exam-short-answer-input');
      await ui.fill('.exam-short-answer-input', 'apple');
      await ui.button(/^Hoàn thành & Nộp.*$/i);
      try { await ui.confirm(true); } catch { /* single confirmation or direct module transition */ }

      await ctx.driver.wait(async () => {
        const list = (await ctx.pool.get('student', `/submissions?assignmentId=${item.id}&limit=10`)).data;
        if (!list.length) return false;
        const detail = await ctx.pool.get('student', `/submissions/${list[0].id}`);
        const rMod = detail.modules.find(m => m.skill === 'READING');
        return rMod && ['SUBMITTED', 'GRADED'].includes(rMod.status);
      }, 15000);

      const list = (await ctx.pool.get('student', `/submissions?assignmentId=${item.id}&limit=10`)).data;
      const detail = await ctx.pool.get('student', `/submissions/${list[0].id}`);
      const wMod = detail.modules.find(m => m.skill === 'WRITING');
      await ctx.evidence('multimodule-partial-check', detail);
      assert.equal(detail.submittedAt, null, 'Overall submission must remain unfinalized while Writing module is incomplete');
      assert.ok(!['SUBMITTED', 'GRADED'].includes(wMod.status), 'Writing module must stay open for completion');
    });
  }, async ctx => ({
    item: await customAssignment(ctx, {
      modules: [
        { skill: 'READING', maxScore: 10, questions: [{ type: 'SHORT_ANSWER', answer: 'apple', score: 10 }] },
        { skill: 'WRITING', maxScore: 10, questions: [] }
      ]
    })
  })),

  UC021_EXT_MULTIMODULE_COMPLETE_FINALIZE: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Hoàn tất cả hai phần Đọc và Viết rồi chốt nộp toàn bài ghi nhận submittedAt', async () => {
      const started = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
      const rSub = started.modules.find(m => m.skill === 'READING');
      await submitModuleViaApi(ctx, rSub.id, item.modulesList[0]);

      await ctx.driver.get(new URL(`/student/assignments/writing/${item.id}?submissionId=${started.id}&moduleId=${item.modulesList[1].id}`, ctx.baseUrl).href);
      await ui.ready();
      await ui.visible('.writing-textarea');
      await ui.fill('.writing-textarea', essay);
      await ui.button(/^Nộp bài(?:\s*\((?:Submit|Submit Writing)\))?$/i);
      try { await ui.confirm(true); } catch { /* modal optional depending on module state */ }

      await ctx.driver.wait(async () => {
        const st = await ctx.pool.get('student', `/submissions/${started.id}`);
        return st.submittedAt || st.modules.every(m => ['SUBMITTED', 'GRADED'].includes(m.status));
      }, 20000);

      let latest = await ctx.pool.get('student', `/submissions/${started.id}`);
      if (!latest.submittedAt) {
        await ui.open(`/student/assignments/${item.id}/overview`);
        await ui.button(/^Xác nhận Nộp toàn bộ bài tập|^Confirm.*Submit/i);
        try { await ui.confirm(true); } catch { /* direct finalize or modal confirm */ }
      }

      const completed = await verifySubmitted(ctx, item, 1);
      assert.equal(completed.id, started.id);
      assert.ok(completed.submittedAt);
      assert.equal(completed.modules.every(m => ['SUBMITTED', 'GRADED'].includes(m.status)), true);
      await ctx.evidence('multimodule-full-finalized', completed);
    });
  }, async ctx => ({
    item: await customAssignment(ctx, {
      modules: [
        { skill: 'READING', maxScore: 10, questions: [{ type: 'SHORT_ANSWER', answer: 'apple', score: 10 }] },
        { skill: 'WRITING', maxScore: 10, questions: [] }
      ]
    })
  })),

  UC021_EXT_FOREIGN_SUBMISSION_SUBMIT_DENIED: scenario('other', async (ctx, ui, { item, attempt }) => {
    await ctx.step('Học viên khác cùng lớp không thể gọi chốt nộp hộ bài đang làm của bạn', async () => {
      const subMod = attempt.modules[0];
      await assertForbiddenOrNotFound(ctx, 'other', 'POST', `/submission-modules/${subMod.id}/submit`, {
        answers: [{ questionId: item.questions[0].id, content: { text: 'apple' } }]
      }, 'other-student-submit-module');
      await assertForbiddenOrNotFound(ctx, 'other', 'POST', `/submissions/${attempt.id}/submit`, undefined, 'other-student-finalize-submission');

      const ownerCheck = await ctx.pool.get('student', `/submissions/${attempt.id}`);
      assert.equal(ownerCheck.status, 'IN_PROGRESS');
      assert.equal(ownerCheck.submittedAt, null);
    });
  }, async ctx => {
    const item = await ctx.pool.assignment('READING');
    const attempt = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
    return { item, attempt };
  })
};
