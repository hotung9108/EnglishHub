import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { customAssignment, submitModuleViaApi } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC028_EXT_CASE_INSENSITIVE_LISTENING: scenario('student', async (ctx, ui, { subModId }) => {
    await ctx.step('Chấm tự động Listening câu ngắn chuẩn hóa hoa/thường và khoảng trắng', async () => {
      let grading;
      await ctx.driver.wait(async () => {
        grading = await ctx.pool.get('teacher', `/submission-modules/${subModId}/grading`);
        return grading.finalScore !== null;
      }, 20000);
      assert.equal(Number(grading.finalScore), 10);
      await ctx.evidence('listening-case-insensitive', grading);
    });
  }, async ctx => {
    const item = await customAssignment(ctx, { modules: [{ skill: 'LISTENING', maxScore: 10, questions: [{ type: 'SHORT_ANSWER', answer: 'Station', score: 10 }] }] });
    const sub = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
    const sm = sub.modules[0];
    await submitModuleViaApi(ctx, sm.id, item.modulesList[0], { answersMap: { [item.questions[0].id]: '  STATION ' } });
    await ctx.pool.request('student', 'POST', `/submissions/${sub.id}/submit`);
    return { item, subModId: sm.id };
  }),

  UC028_EXT_ZERO_SCORE_LISTENING_ALL_WRONG: scenario('student', async (ctx, ui, { subModId }) => {
    await ctx.step('Chấm tự động Listening sai toàn bộ câu hỏi trả về điểm 0', async () => {
      let grading;
      await ctx.driver.wait(async () => {
        grading = await ctx.pool.get('teacher', `/submission-modules/${subModId}/grading`);
        return grading.finalScore !== null;
      }, 20000);
      assert.equal(Number(grading.finalScore), 0);
      await ctx.evidence('listening-zero-all-wrong', grading);
    });
  }, async ctx => {
    const item = await customAssignment(ctx, { modules: [{ skill: 'LISTENING', maxScore: 10, questions: [{ type: 'SHORT_ANSWER', answer: 'Station', score: 10 }] }] });
    const sub = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
    const sm = sub.modules[0];
    await submitModuleViaApi(ctx, sm.id, item.modulesList[0], { answersMap: { [item.questions[0].id]: 'wrong-answer' } });
    await ctx.pool.request('student', 'POST', `/submissions/${sub.id}/submit`);
    return { item, subModId: sm.id };
  })
};
