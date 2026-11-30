import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { gradingFixture, editor, score, save } from '../../../common/flows/grading.js';

export const cases = {
  UC024_EXT_NEGATIVE_SCORE_REJECTED: scenario('teacher', async (ctx, ui, data) => {
    await ctx.step('Nhập điểm âm (-2) khi chấm thủ công phải bị từ chối và không lưu vào CSDL', async () => {
      await editor(ctx, ui, data);
      await ui.fill(score, -2);
      await ui.button(save);
      await ctx.driver.sleep(800);
      const readback = await ctx.pool.get('teacher', `/gradings/${data.grading.id}`);
      await ctx.evidence('negative-score-rejected', { readback });
      assert.notEqual(Number(readback.finalScore), -2, 'Negative score must never persist');
    });
  }, ctx => gradingFixture(ctx, 'WRITING'))
};
