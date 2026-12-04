import assert from 'node:assert/strict';
import {scenario} from '../../../common/ui/ui.js';
import {start, submit, verifySubmitted} from '../../../common/flows/support/student/attempts.js';
import {question} from '../../../common/flows/low-uc-support.js';
import {numericScore} from '../../../common/flows/uc-review-assertions.js';
export const cases = {
  UC027_AUTO_UNEQUAL_QUESTION_WEIGHTS: scenario('student', async (ctx, ui, {item}) => {
    await ctx.step('Hai câu trọng số 3 và 7: chỉ đúng câu đầu phải được 3/10', async () => {
      for (let i = 0; i < 2; i++) {
        const actual = await ctx.pool.get('teacher', `/questions/${item.questions[i].id}`);
        assert.equal(Number(actual.score), [3, 7][i]);
      }
      await start(ctx, ui, item); await question(ctx, ui, 1, 'apple'); await question(ctx, ui, 2, 'incorrect'); await submit(ctx, ui, item);
      const sub = await verifySubmitted(ctx, item); const module = sub.modules.find(m => m.moduleId === item.moduleId);
      let actual;
      await ctx.driver.wait(async () => {actual = await ctx.pool.get('student', `/submission-modules/${module.id}/grading`); return actual.finalScore !== null;}, 30000);
      assert.equal(Number(actual.finalScore), 3); await ui.open(`/student/submissions/${sub.id}`);
      assert.equal(numericScore(await ui.text('.result-score-number')), 3); await ctx.evidence('weighted-auto-grade', {weights: [3, 7], correct: [true, false], actual});
    });
  }, async ctx => {
    const item = await ctx.pool.assignment('READING', {status: 'DRAFT', questions: 2});
    for (let i = 0; i < 2; i++) {
      const question = await ctx.pool.get('teacher', `/questions/${item.questions[i].id}`);
      await ctx.pool.request('teacher', 'PUT', `/questions/${question.id}`, {
        content: question.content, questionType: 'SHORT_ANSWER', score: [3, 7][i], orderIndex: i + 1, correctAnswer: {correctAnswer: 'apple'}
      });
    }
    await ctx.pool.request('teacher', 'PATCH', `/assignments/${item.id}/status`, {status: 'PUBLISHED'}); return {item};
  })
};
