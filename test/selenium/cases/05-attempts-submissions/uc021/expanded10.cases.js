import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { start, answer, attempts } from '../../../common/flows/support/student/attempts.js';
import { customAssignment } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC021_EXT_DRAFT_NOT_MARKED_SUBMITTED_BEFORE_CONFIRM: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Chưa xác nhận nộp bài thì bản ghi vẫn là IN_PROGRESS và chưa có submittedAt', async () => {
      await start(ctx, ui, item);
      await answer(ctx, ui, item);
      const list = await attempts(ctx, item);
      assert.ok(list.length >= 1);
      assert.equal(list.every(s => s.submittedAt === null), true, 'Unsubmitted draft must not record submittedAt');
      await ctx.evidence('draft-not-submitted', { attempts: list });
    });
  }, async ctx => ({ item: await ctx.pool.assignment('READING') })),

  UC021_EXT_CLOSED_ASSIGNMENT_SUBMIT_API_DENIED: scenario('student', async (ctx, ui, { closedItem }) => {
    await ctx.step('Từ chối nộp bài chính thức khi bài tập vừa bị Giáo viên đóng (CLOSED)', async () => {
      const res = await ctx.pool.request('student', 'POST', `/assignments/${closedItem.id}/submissions`, undefined, { allowError: true });
      await ctx.evidence('closed-submit-denied', { id: closedItem.id, status: res.status });
      assert.ok([400, 403, 409].includes(res.status), `Closed assignment submission must be rejected, got ${res.status}`);
    });
  }, async ctx => ({ closedItem: await customAssignment(ctx, { status: 'CLOSED' }) }))
};
