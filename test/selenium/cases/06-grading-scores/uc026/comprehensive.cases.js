import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { manual, grade, gradingFixture } from '../../../common/flows/grading.js';
import { numericScore } from '../../../common/flows/uc-review-assertions.js';
import { assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC026_EXT_MANUAL_SPEAKING_WITHOUT_AI: manual(async (ctx, ui, data) => {
    await ctx.step('Giáo viên chấm điểm và nhận xét bài Nói trực tiếp không cần gọi AI (Fallback an toàn)', async () => {
      const before = await ctx.pool.get('teacher', `/gradings/${data.grading.id}`);
      assert.equal(before.aiTranscript ?? null, null);
      const note = `Manual Speaking evaluation ${data.submissionId}`;
      const saved = await grade(ctx, ui, data, 7.5, note);
      assert.equal(saved.status, 'COMPLETED');
      assert.equal(Number(saved.finalScore), 7.5);

      await ui.login('student');
      await ui.open(`/student/submissions/${data.submissionId}`);
      assert.equal(numericScore(await ui.text('.result-score-number')), 7.5);
    });
  }, 'SPEAKING'),

  UC026_EXT_FOREIGN_TEACHER_AI_GRADING_DENIED: scenario('outsider', async (ctx, ui, data) => {
    await ctx.step('Giáo viên ngoài lớp không thể kích hoạt AI hoặc lưu điểm bài Nói thuộc lớp khác', async () => {
      await assertForbiddenOrNotFound(ctx, 'outsider', 'POST', `/submission-modules/${data.submissionModuleId}/grading/ai-analyze`, undefined, 'foreign-teacher-speaking-ai');
      await assertForbiddenOrNotFound(ctx, 'outsider', 'PUT', `/gradings/${data.grading.id}`, {
        finalScore: 9,
        finalFeedback: 'Unauthorized grade',
        note: 'Unauthorized'
      }, 'foreign-teacher-speaking-put');

      const intact = await ctx.pool.get('teacher', `/gradings/${data.grading.id}`);
      assert.equal(intact.finalScore, null);
      assert.notEqual(intact.status, 'COMPLETED');
    });
  }, ctx => gradingFixture(ctx, 'SPEAKING')),

  UC026_EXT_SPEAKING_BOUNDARY_SCORE_VALIDATION: manual(async (ctx, ui, data) => {
    await ctx.step('Hệ thống từ chối lưu điểm bài Nói nằm ngoài thang 0..10 (-1 và 11)', async () => {
      for (const invalidScore of [-1, 11]) {
        const res = await ctx.pool.request('teacher', 'PUT', `/gradings/${data.grading.id}`, {
          finalScore: invalidScore,
          finalFeedback: 'Invalid score boundary check',
          note: 'Boundary check'
        }, { allowError: true });
        await ctx.evidence(`speaking-invalid-score-${invalidScore}`, { status: res.status });
        assert.ok([400, 422].includes(res.status), `Out-of-range score ${invalidScore} must return 400/422, got ${res.status}`);
      }
      const after = await ctx.pool.get('teacher', `/gradings/${data.grading.id}`);
      assert.equal(after.finalScore, null);
      assert.notEqual(after.status, 'COMPLETED');
    });
  }, 'SPEAKING')
};
