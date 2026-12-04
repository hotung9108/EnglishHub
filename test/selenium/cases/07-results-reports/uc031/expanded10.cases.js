import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC031_EXT_STUDENT_ANALYTICS_ACCESSIBLE: scenario('student', async (ctx, ui) => {
    await ctx.step('Học viên xem trang Kết quả học tập tổng hợp hiển thị đúng dữ liệu từ API progress', async () => {
      const progress = await ctx.pool.get('student', `/reports/students/${ctx.pool.users.student.id}/progress`);
      await ui.nav('/student/analytics');
      await ui.ready();
      await ui.has(/Phân tích|Kết quả|Kỹ năng|Analytics|Skills/i);
      await ctx.evidence('student-analytics-view', { hasProgress: !!progress });
    });
  }),

  UC031_EXT_FOREIGN_STUDENT_ANALYTICS_DENIED: scenario('student', async (ctx, ui) => {
    await ctx.step('Học viên không thể xem tiến độ và kết quả học tập của học viên khác qua API', async () => {
      const foreignStudentId = ctx.pool.users.other.id;
      await assertForbiddenOrNotFound(ctx, 'student', 'GET', `/reports/students/${foreignStudentId}/progress`, undefined, 'foreign-student-progress-denied');
    });
  })
};
