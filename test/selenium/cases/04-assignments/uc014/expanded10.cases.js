import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { customAssignment, assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC014_EXT_CLOSED_LIST_BADGE_SYNC: scenario('teacher', async (ctx, ui, { closedItem }) => {
    await ctx.step('Bài tập đã khóa đồng bộ trạng thái Đã đóng giữa danh sách Giáo viên và tổng quan Học viên', async () => {
      const check = await ctx.pool.get('teacher', `/assignments/${closedItem.id}`);
      assert.equal(check.status, 'CLOSED');
      await ui.login('student');
      await ui.open(`/student/assignments/${closedItem.id}/overview`);
      const cta = await ui.visible('.overview-cta-btn');
      const ctaText = (await cta.getText()).trim();
      assert.ok(!(await cta.isEnabled()) || /Xem kết quả|View Result|Đã đóng|Closed/i.test(ctaText));
    });
  }, async ctx => ({ closedItem: await customAssignment(ctx, { status: 'CLOSED' }) })),

  UC014_EXT_CLOSED_ASSIGNMENT_BLOCKS_SUBMIT_API: scenario('student', async (ctx, ui, { closedItem }) => {
    await ctx.step('Bài tập đã khóa (CLOSED) từ chối yêu cầu tạo lượt làm mới từ API Học viên', async () => {
      const res = await ctx.pool.request('student', 'POST', `/assignments/${closedItem.id}/submissions`, undefined, { allowError: true });
      await ctx.evidence('closed-submit-api-blocked', { id: closedItem.id, status: res.status });
      assert.ok([400, 403, 409].includes(res.status), `Closed assignment must reject submission start, got ${res.status}`);
    });
  }, async ctx => ({ closedItem: await customAssignment(ctx, { status: 'CLOSED' }) }))
};
