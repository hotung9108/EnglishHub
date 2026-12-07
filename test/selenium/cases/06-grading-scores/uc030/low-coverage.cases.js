import assert from 'node:assert/strict';
import {manual, grade, editor, score} from '../../../common/flows/grading.js';
import {adjust} from '../../../common/flows/low-uc-support.js';
export const cases = {
  UC030_AUTO_ADJUST_TO_ZERO: manual(async (ctx, ui, data) => {
    await ctx.step('Điều chỉnh điểm 5 xuống 0, lưu lý do và lịch sử chính xác', async () => {
      await grade(ctx, ui, data, 5); const note = `Reviewed zero ${data.submissionId}`;
      const before = await ctx.pool.get('teacher', `/gradings/${data.grading.id}/change-logs`);
      const history = await adjust(ctx, ui, data, 0, note);
      // Change-log DTO identifies entries by their audit content and timestamp;
      // it does not expose a database ID.
      const added = history.data.filter(e => e.note === note); assert.equal(added.length, 1);
      assert.equal(history.data.length, before.data.length + 1);
      for (const old of before.data) assert.ok(history.data.some(e => JSON.stringify(e) === JSON.stringify(old)), 'Previous audit entries must remain unchanged');
      assert.equal(Number(added[0].oldScore), 5); assert.equal(Number(added[0].newScore), 0); assert.equal(added[0].note, note);
      await editor(ctx, ui, data); assert.equal(Number(await (await ui.visible(score)).getAttribute('value')), 0);
      await ctx.evidence('zero-adjustment-audit', added);
    });
  }),
  UC030_AUTO_MULTIPLE_AUDIT_ENTRIES: manual(async (ctx, ui, data) => {
    await ctx.step('Hai lần điều chỉnh giữ cả hai mốc điểm và lý do riêng', async () => {
      await grade(ctx, ui, data, 5); const first = `First review ${data.submissionId}`, second = `Second review ${data.submissionId}`;
      await adjust(ctx, ui, data, 7, first); const history = await adjust(ctx, ui, data, 6, second);
      const a = history.data.filter(e => e.note === first), b = history.data.filter(e => e.note === second);
      assert.equal(a.length, 1); assert.equal(b.length, 1);
      assert.ok(a[0].changedAt && b[0].changedAt); assert.notEqual(a[0].changedAt, b[0].changedAt);
      assert.deepEqual([Number(a[0].oldScore), Number(a[0].newScore)], [5, 7]);
      assert.deepEqual([Number(b[0].oldScore), Number(b[0].newScore)], [7, 6]);
      await editor(ctx, ui, data); assert.equal(Number(await (await ui.visible(score)).getAttribute('value')), 6);
      await ctx.evidence('two-adjustment-audit', history);
    });
  })
};
