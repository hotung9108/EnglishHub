import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  MEM_009_DUPLICATE_ADD_GUARD: scenario('admin', async (ctx, ui, { clazz, student }) => {
    await ctx.step('Thêm học viên đã có trong lớp qua API phải từ chối trùng lặp an toàn', async () => {
      const dup = await ctx.pool.request('admin', 'POST', `/classes/${clazz.id}/members`, { studentId: student.id }, { allowError: true });
      await ctx.evidence('duplicate-class-member', { status: dup.status, body: dup.body });
      assert.ok([400, 409].includes(dup.status), `Duplicate add must reject with 400/409, got ${dup.status}`);
      const list = await ctx.pool.get('admin', `/classes/${clazz.id}/members`);
      const occurrences = (list.data || list).filter(m => m.id === student.id || m.userId === student.id).length;
      assert.equal(occurrences, 1, 'Student must appear only once in class members');
    });
  }, async ctx => {
    const clazz = await ctx.pool.createClass('DupMemGuard');
    const student = await ctx.pool.createUser('STUDENT', 'DupMemStd');
    await ctx.pool.member(clazz.id, student.id);
    return { clazz, student };
  }),

  MEM_010_STUDENT_CANNOT_MUTATE_MEMBERS: scenario('student', async (ctx, ui) => {
    await ctx.step('Học viên không thể tự thêm hoặc xóa thành viên lớp học qua API', async () => {
      await assertForbiddenOrNotFound(ctx, 'student', 'POST', `/classes/${ctx.pool.class.id}/members`, { studentId: ctx.pool.users.student.id }, 'student-add-member-denied');
      await assertForbiddenOrNotFound(ctx, 'student', 'DELETE', `/classes/${ctx.pool.class.id}/members/${ctx.pool.users.student.id}`, undefined, 'student-remove-member-denied');
    });
  })
};
