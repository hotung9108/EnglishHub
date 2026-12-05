import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { customAssignment } from '../../../common/flows/comprehensive-support.js';
import { start, answer, submit, verifySubmitted,attempts } from '../../../common/flows/support/student/attempts.js';

export const cases = {
  UC022_EXT_MAX_ATTEMPT_LIMIT_BLOCKED: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Sau khi dùng hết maxSubmissions = 1, hệ thống chặn tạo lần làm bài thứ 2', async () => {
      await start(ctx, ui, item);
      await answer(ctx, ui, item);
      await submit(ctx, ui, item);
      await verifySubmitted(ctx, item);
      const res = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`, undefined, { allowError: true });
      await ctx.evidence('max-attempt-blocked', { id: item.id, status: res.status });
      assert.ok([400, 403, 409].includes(res.status), `Must block attempt exceeding maxSubmissions=1, got ${res.status}`);
    });
  }, async ctx => ({ item: await customAssignment(ctx, { maxSubmissions: 1 }) })),

  UC022_EXT_SECOND_ATTEMPT_INCREMENTS_COUNT: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Khi maxSubmissions = 2, nộp xong lần 1 vẫn cho phép tạo lần làm bài thứ 2', async () => {
      await start(ctx, ui, item);
      await answer(ctx, ui, item);
      await submit(ctx, ui, item);
      const first=await verifySubmitted(ctx,item);
      const second = await start(ctx,ui,item);
      assert.ok(second.id, 'Second attempt must be created when maxSubmissions=2');
      assert.notEqual(second.id,first.id);
      const all = await attempts(ctx,item);
      assert.equal(all.length, 2);assert.equal(all.find(s=>s.id===first.id)?.submittedAt,first.submittedAt);
      assert.equal(all.find(s=>s.id===second.id)?.status,'IN_PROGRESS');
      await ctx.evidence('second-attempt-created', {first,second,all});
    });
  }, async ctx => ({ item: await customAssignment(ctx, { maxSubmissions: 2 }) }))
};
