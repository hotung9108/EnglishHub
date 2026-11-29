import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { start, submit, verifySubmitted } from '../../../common/flows/support/student/attempts.js';
import { numericScore } from '../../../common/flows/uc-review-assertions.js';
import { customAssignment, submitModuleViaApi } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC027_EXT_MCQ_AUTO_GRADE_ACCURACY: scenario('student', async (ctx, ui, { item, submissionId, subModId }) => {
    await ctx.step('Bài Đọc 4 câu MCQ (mỗi câu 2.5 điểm) đúng 3/4 câu tự động chấm chính xác 7.5/10', async () => {
      let grading;
      await ctx.driver.wait(async () => {
        grading = await ctx.pool.get('student', `/submission-modules/${subModId}/grading`);
        return grading.finalScore !== null;
      }, 20000);
      assert.equal(Number(grading.finalScore), 7.5);
      ui.timeout = 25000;
      await ui.open(`/student/submissions/${submissionId}`);
      assert.equal(numericScore(await ui.text('.result-score-number')), 7.5);
      await ctx.evidence('reading-mcq-7_5-auto-grade', grading);
    });
  }, async ctx => {
    const item = await customAssignment(ctx, {
      modules: [{
        skill: 'READING',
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
        [item.questions[3].id]: 'apple' // wrong (correct is pear)
      }
    });
    await ctx.pool.request('student', 'POST', `/submissions/${sub.id}/submit`);
    return { item, submissionId: sub.id, subModId: sm.id };
  }),

  UC027_EXT_BLANK_SUBMISSION_ZERO_SCORE: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Từ chối payload rỗng hoàn toàn (400) và chấm tự động 0/10 chính xác khi trả lời sai/bỏ trống phần còn lại', async () => {
      const running = await start(ctx, ui, item);
      const sm = running.modules.find(m => m.moduleId === item.moduleId);
      const emptyAttempt = await ctx.pool.request('student', 'POST', `/submission-modules/${sm.id}/submit`, { answers: [] }, { allowError: true });
      assert.equal(emptyAttempt.status, 400, 'Completely empty quiz answers[] must be rejected with 400');

      await ui.fill('.exam-short-answer-input', 'wrong-answer');
      await submit(ctx, ui, item, { confirm: 'if-present' });
      const sub = await verifySubmitted(ctx, item, 1);

      let grading;
      await ctx.driver.wait(async () => {
        grading = await ctx.pool.get('student', `/submission-modules/${sm.id}/grading`);
        return grading.finalScore !== null;
      }, 20000);
      assert.equal(grading.status, 'COMPLETED');
      assert.equal(Number(grading.finalScore), 0);
      ui.timeout = 25000;
      await ui.open(`/student/submissions/${sub.id}`);
      assert.equal(numericScore(await ui.text('.result-score-number')), 0);
      await ctx.evidence('reading-blank-auto-zero', { emptyAttemptStatus: emptyAttempt.status, grading });
    });
  }, async ctx => ({ item: await ctx.pool.assignment('READING', { questions: 2 }) })),

  UC027_EXT_SCALE_NORMALIZATION_TO_10: scenario('student', async (ctx, ui, { submissionId, subModId }) => {
    await ctx.step('Bài Đọc tổng điểm thô 20 (2 câu × 10) đúng 1/2 câu quy đổi chuẩn hóa về 5/10 (#360)', async () => {
      let grading;
      await ctx.driver.wait(async () => {
        grading = await ctx.pool.get('student', `/submission-modules/${subModId}/grading`);
        return grading.finalScore !== null;
      }, 20000);
      await ui.open(`/student/submissions/${submissionId}`);
      const uiScore = numericScore(await ui.text('.result-score-number'));
      await ctx.evidence('reading-scale-normalization', { grading, uiScore });
      assert.equal(uiScore, 5, 'Normalized score on 10-point scale must equal 5/10 when 10/20 raw points earned');
    });
  }, async ctx => {
    const item = await customAssignment(ctx, {
      modules: [{
        skill: 'READING',
        maxScore: 20,
        questions: [
          { type: 'SHORT_ANSWER', answer: 'apple', score: 10 },
          { type: 'SHORT_ANSWER', answer: 'banana', score: 10 }
        ]
      }]
    });
    const sub = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
    const sm = sub.modules[0];
    await submitModuleViaApi(ctx, sm.id, item.modulesList[0], {
      answersMap: { [item.questions[0].id]: 'apple', [item.questions[1].id]: 'wrong' }
    });
    await ctx.pool.request('student', 'POST', `/submissions/${sub.id}/submit`);
    return { item, submissionId: sub.id, subModId: sm.id };
  }),

  UC027_EXT_MIXED_READING_WRITING_AUTO_PARTIAL: scenario('student', async (ctx, ui, { submissionId, readingSubModId, writingSubModId }) => {
    await ctx.step('Bài tập Đọc + Viết tự động chấm ngay phần Đọc (10/10) trong khi phần Viết chờ Giáo viên chấm', async () => {
      let rGrade;
      await ctx.driver.wait(async () => {
        rGrade = await ctx.pool.get('student', `/submission-modules/${readingSubModId}/grading`);
        return rGrade.finalScore !== null;
      }, 20000);
      const wGrade = await ctx.pool.get('teacher', `/submission-modules/${writingSubModId}/grading`);
      await ctx.evidence('mixed-auto-partial-grading', { submissionId, rGrade, wGrade });
      assert.equal(Number(rGrade.finalScore), 10);
      assert.equal(wGrade.finalScore, null);
      assert.notEqual(wGrade.status, 'COMPLETED');
    });
  }, async ctx => {
    const item = await customAssignment(ctx, {
      modules: [
        { skill: 'READING', maxScore: 10, questions: [{ type: 'SHORT_ANSWER', answer: 'apple', score: 10 }] },
        { skill: 'WRITING', maxScore: 10, questions: [] }
      ]
    });
    const sub = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
    const rSm = sub.modules.find(m => m.skill === 'READING');
    const wSm = sub.modules.find(m => m.skill === 'WRITING');
    await submitModuleViaApi(ctx, rSm.id, item.modulesList[0]);
    await submitModuleViaApi(ctx, wSm.id, item.modulesList[1]);
    await ctx.pool.request('student', 'POST', `/submissions/${sub.id}/submit`);
    return { item, submissionId: sub.id, readingSubModId: rSm.id, writingSubModId: wSm.id };
  })
};
