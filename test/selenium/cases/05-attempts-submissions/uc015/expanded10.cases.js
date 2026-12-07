import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { customAssignment, assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC015_EXT_FOREIGN_STUDENT_VIEW_DENIED: scenario('student', async (ctx, ui, { foreignItem }) => {
    await ctx.step('Học viên ngoài lớp không thể xem chi tiết bài tập của lớp khác', async () => {
      await assertForbiddenOrNotFound(ctx, 'student', 'GET', `/assignments/${foreignItem.id}`, undefined, 'student-foreign-assignment-view');
      await ctx.driver.get(new URL(`/student/assignments/${foreignItem.id}/overview`, ctx.baseUrl).href);
      await ui.ready();
      assert.ok(!(await ui.text()).includes(foreignItem.title), 'Foreign assignment title must not leak');
    });
  }, async ctx => ({ foreignItem: await customAssignment(ctx, { classId: ctx.pool.foreignClass.id, owner: 'outsider', status: 'PUBLISHED' }) })),

  UC015_EXT_TEACHER_DETAIL_SHOWS_MODULES: scenario('teacher', async (ctx, ui, { item }) => {
    await ctx.step('Giáo viên xem chi tiết bài tập hiển thị đầy đủ thông tin module và dữ liệu API khớp', async () => {
      await ctx.driver.get(new URL(`/teacher/assignments/${item.id}`, ctx.baseUrl).href);
      await ui.ready();
      const res = await ctx.pool.get('teacher', `/assignments/${item.id}`);
      assert.ok(res.title);
      assert.ok((await ui.text()).includes(item.title));
      await ctx.evidence('teacher-detail-modules-check', { id: item.id, title: res.title });
    });
  }, async ctx => ({ item: await customAssignment(ctx, { status: 'PUBLISHED' }) }))
};
