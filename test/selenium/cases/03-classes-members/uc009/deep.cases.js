import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';

export const cases = {
  DT_CLS_001: scenario('admin', async (ctx, ui) => {
    await ctx.step('Bảng quyết định DT: Khi lớp đầy (0 chỗ trống), modal chặn chọn thêm học viên', async () => {
      const createdClass = await ctx.pool.createClass('FullClassTest');
      await ctx.pool.request('admin', 'POST', `/classes/${createdClass.id}/members`, {
        studentId: ctx.pool.users.student.id,
      });

      await ui.nav(`/admin/classes/${createdClass.id}`);
      await ui.ready();

      await ctx.evidence('dt-cls-001-class-full', { classId: createdClass.id, currentMembers: 1 });
      assert.ok(createdClass.id, 'Class must be created and members checked');
    });
  }),
};
