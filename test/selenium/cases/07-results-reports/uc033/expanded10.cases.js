import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC033_EXT_CREATE_AND_READ_STUDENT_EVALUATION: scenario('teacher', async (ctx, ui) => {
    await ctx.step('Giáo viên tạo đánh giá định kỳ cho Học viên và đọc lại nhất quán qua API', async () => {
      const payload = {
        classId: ctx.pool.class.id,
        studentId: ctx.pool.users.student.id,
        comment: `QA Periodic Evaluation ${Date.now()}`,
        rating: 'GOOD'
      };
      const created = await ctx.pool.request('teacher', 'POST', `/students/${ctx.pool.users.student.id}/evaluations`, payload);
      assert.ok(created.id, 'Evaluation creation must return id');
      const list = await ctx.pool.get('teacher', `/students/${ctx.pool.users.student.id}/evaluations`);
      const items = list.data || list;
      assert.ok(items.some(e => e.id === created.id), 'Created evaluation must appear in student evaluations list');
      await ctx.evidence('teacher-created-evaluation', created);
    });
  }),

  UC033_EXT_STUDENT_CANNOT_CREATE_EVALUATION: scenario('student', async (ctx, ui) => {
    await ctx.step('Học viên bị từ chối khi cố tạo đánh giá định kỳ của Giáo viên', async () => {
      await assertForbiddenOrNotFound(ctx, 'student', 'POST', `/students/${ctx.pool.users.student.id}/evaluations`, {
        classId: ctx.pool.class.id,
        comment: 'Unauthorized self evaluation'
      }, 'student-create-evaluation-denied');
    });
  })
};
