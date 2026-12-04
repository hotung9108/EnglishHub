import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { numericScore } from '../../../common/flows/uc-review-assertions.js';
import { customAssignment, submitModuleViaApi } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC028_EXT_LISTENING_MCQ_AUTO_GRADE: scenario('student', async (ctx, ui, { submissionId, subModId }) => {
    await ctx.step('Bài Nghe 4 câu MCQ đúng 3/4 câu tự động chấm chính xác 7.5/10 trên API và UI', async () => {
      let grading;
      await ctx.driver.wait(async () => {
        grading = await ctx.pool.get('student', `/submission-modules/${subModId}/grading`);
        return grading.finalScore !== null;
      }, 20000);
      assert.equal(Number(grading.finalScore), 7.5);
      await ui.open(`/student/submissions/${submissionId}`);
      assert.equal(numericScore(await ui.text('.result-score-number')), 7.5);
      await ctx.evidence('listening-mcq-7_5', grading);
    });
  }, async ctx => {
    const item = await customAssignment(ctx, {
      modules: [{
        skill: 'LISTENING',
        maxScore: 10,
        questions: [
          { type: 'MULTIPLE_CHOICE', answer: 'apple', score: 2.5 },
          { type: 'MULTIPLE_CHOICE', answer: 'banana', score: 2.5 },
          { type: 'MULTIPLE_CHOICE', answer: 'orange', score: 2.5 },
          { type: 'MULTIPLE_CHOICE', answer: 'pear', score: 2.5 }
        ]
      }]
    });
    const sub = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
    const sm = sub.modules[0];
    await submitModuleViaApi(ctx, sm.id, item.modulesList[0], {
      answersMap: {
        [item.questions[0].id]: 'apple',
        [item.questions[1].id]: 'banana',
        [item.questions[2].id]: 'orange',
        [item.questions[3].id]: 'banana' // wrong
      }
    });
    await ctx.pool.request('student', 'POST', `/submissions/${sub.id}/submit`);
    return { item, submissionId: sub.id, subModId: sm.id };
  }),

  UC028_EXT_LISTENING_UNEQUAL_WEIGHTS: scenario('student', async (ctx, ui, { submissionId, subModId }) => {
    await ctx.step('Bài Nghe có trọng số câu 2 điểm và 8 điểm: chỉ đúng câu 8 điểm đạt chính xác 8/10', async () => {
      let grading;
      await ctx.driver.wait(async () => {
        grading = await ctx.pool.get('student', `/submission-modules/${subModId}/grading`);
        return grading.finalScore !== null;
      }, 20000);
      assert.equal(Number(grading.finalScore), 8);
      await ui.open(`/student/submissions/${submissionId}`);
      assert.equal(numericScore(await ui.text('.result-score-number')), 8);
      await ctx.evidence('listening-weighted-8', grading);
    });
  }, async ctx => {
    const item = await customAssignment(ctx, {
      modules: [{
        skill: 'LISTENING',
        maxScore: 10,
        questions: [
          { type: 'SHORT_ANSWER', answer: 'morning', score: 2 },
          { type: 'SHORT_ANSWER', answer: 'airport', score: 8 }
        ]
      }]
    });
    const sub = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
    const sm = sub.modules[0];
    await submitModuleViaApi(ctx, sm.id, item.modulesList[0], {
      answersMap: {
        [item.questions[0].id]: 'wrong',
        [item.questions[1].id]: 'airport'
      }
    });
    await ctx.pool.request('student', 'POST', `/submissions/${sub.id}/submit`);
    return { item, submissionId: sub.id, subModId: sm.id };
  })
};
