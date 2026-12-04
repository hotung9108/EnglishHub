import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';

export const cases = {
  UC010_EXT_STUDENT_CLASS_SEARCH_AND_RESET: scenario('student', async (ctx, ui) => {
    await ctx.step('Học viên tìm lớp theo tên và xóa tìm kiếm để khôi phục lớp đang tham gia', async () => {
      await ui.nav('/student/classes');
      await ui.ready();
      const input = 'main input[type=search], main input[type=text], main input';
      await ui.fill(input, ctx.pool.class.name);
      await ui.has(new RegExp(ctx.pool.class.name));
      await ui.fill(input, 'no_class_match_999');
      await ui.has(/Không tìm thấy|Chưa tham gia|No .*found|No classes/i);
      await ui.clearSearch(input);
      await ui.has(new RegExp(ctx.pool.class.name));
      await ctx.evidence('student-class-search-reset', { classId: ctx.pool.class.id });
    });
  }),

  UC010_EXT_TEACHER_CLASS_VIEW_CONSISTENT: scenario('teacher', async (ctx, ui) => {
    await ctx.step('Danh sách lớp của Giáo viên khớp dữ liệu lớp được gán từ API', async () => {
      const apiClasses = await ctx.pool.get('teacher', '/classes');
      const items = apiClasses.data || apiClasses;
      assert.ok(items.some(c => c.id === ctx.pool.class.id), 'Teacher API must return assigned class');
      await ui.nav('/teacher/classes');
      await ui.ready();
      await ui.has(new RegExp(ctx.pool.class.name));
      await ctx.evidence('teacher-class-api-ui-sync', { count: items.length, classId: ctx.pool.class.id });
    });
  })
};
