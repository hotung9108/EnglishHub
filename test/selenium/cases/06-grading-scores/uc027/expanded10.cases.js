import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { customAssignment, submitModuleViaApi } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC027_EXT_CASE_INSENSITIVE_SHORT_ANSWER: scenario('student', async (ctx, ui, { subModId }) => {
    await ctx.step('Chấm tự động Reading câu trả lời ngắn không phân biệt hoa/thường cho điểm tối đa', async () => {
      let grading;
      await ctx.driver.wait(async () => {
        grading = await ctx.pool.get('teacher', `/submission-modules/${subModId}/grading`);
        return grading.finalScore !== null;
      }, 20000);
      assert.equal(Number(grading.finalScore), 10);
      await ctx.evidence('reading-case-insensitive', grading);
    });
  }, async ctx => {
    const item = await customAssignment(ctx, { modules: [{ skill: 'READING', maxScore: 10, questions: [{ type: 'SHORT_ANSWER', answer: 'London', score: 10 }] }] });
    const sub = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
    const sm = sub.modules[0];
    await submitModuleViaApi(ctx, sm.id, item.modulesList[0], { answersMap: { [item.questions[0].id]: '  london  ' } });
    await ctx.pool.request('student', 'POST', `/submissions/${sub.id}/submit`);
    return { item, subModId: sm.id };
  }),

  UC027_EXT_ZERO_SCORE_ALL_WRONG: scenario('student', async (ctx, ui, { subModId }) => {
    await ctx.step('Chấm tự động Reading trả lời sai toàn bộ câu nhận chính xác 0 điểm', async () => {
      let grading;
      await ctx.driver.wait(async () => {
        grading = await ctx.pool.get('teacher', `/submission-modules/${subModId}/grading`);
        return grading.finalScore !== null;
      }, 20000);
      assert.equal(Number(grading.finalScore), 0);
      await ctx.evidence('reading-zero-all-wrong', grading);
    });
  }, async ctx => {
    const item = await customAssignment(ctx, { modules: [{ skill: 'READING', maxScore: 10, questions: [{ type: 'SHORT_ANSWER', answer: 'London', score: 10 }] }] });
    const sub = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
    const sm = sub.modules[0];
    await submitModuleViaApi(ctx, sm.id, item.modulesList[0], { answersMap: { [item.questions[0].id]: 'completely-wrong' } });
    await ctx.pool.request('student', 'POST', `/submissions/${sub.id}/submit`);
    return { item, subModId: sm.id };
  })
};
