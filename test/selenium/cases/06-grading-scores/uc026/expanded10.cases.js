import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { gradingFixture, grade, editor } from '../../../common/flows/grading.js';
import { assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC026_EXT_STUDENT_CANNOT_TRIGGER_SPEAKING_AI: scenario('student', async (ctx, ui, data) => {
    await ctx.step('Học viên bị từ chối khi gọi API kích hoạt AI đánh giá phát âm Speaking', async () => {
      await assertForbiddenOrNotFound(ctx, 'student', 'POST', `/submission-modules/${data.submissionModuleId}/grading/ai-analyze`, undefined, 'student-ai-speaking-trigger-denied');
    });
  }, ctx => gradingFixture(ctx, 'SPEAKING')),

  UC026_EXT_TEACHER_GRADES_SPEAKING_MANUALLY_BEFORE_AI: scenario('teacher', async (ctx, ui, data) => {
    await ctx.step('Giáo viên vẫn chấm điểm Speaking chính thức thành công kể cả khi chưa chạy AI', async () => {
      await editor(ctx, ui, data);
      await grade(ctx, ui, data, 7.5, 'Manual speaking grade without waiting AI');
      const actual = await ctx.pool.get('teacher', `/gradings/${data.grading.id}`);
      assert.equal(Number(actual.finalScore), 7.5);
      assert.equal(actual.status, 'COMPLETED');
      await ctx.evidence('speaking-manual-fallback', actual);
    });
  }, ctx => gradingFixture(ctx, 'SPEAKING'))
};
