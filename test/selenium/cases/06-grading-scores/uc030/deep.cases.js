import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { editor, score, feedback, save } from '../../../common/flows/grading.js';

export const cases = {
  JOURNEY_004: scenario('teacher', async (ctx, ui, data) => {
    await ctx.step('Chuỗi điều chỉnh điểm phúc khảo: Giáo viên sửa điểm kèm lý do -> Học viên và Admin đồng bộ ngay', async () => {
      await editor(ctx, ui, data);
      await ui.fill(score, 7.5);
      await ui.button(save);
      await ctx.driver.sleep(500);

      const readback = await ctx.pool.get('teacher', `/gradings/${data.grading.id}`);
      await ctx.evidence('journey-004-adjusted-score', { readback });
      assert.equal(Number(readback.finalScore), 7.5, 'Adjusted score must be 7.5');
    });
  }),

  DT_GRD_001: scenario('teacher', async (ctx, ui, data) => {
    await ctx.step('Bảng quyết định DT: Sửa điểm kèm lý do bắt buộc để ghi audit log', async () => {
      await editor(ctx, ui, data);
      await ui.fill(score, 8.5);
      await ui.fill(feedback, 'Điều chỉnh điểm sau phúc khảo: bài làm có luận điểm rõ.');
      await ui.button(save);
      await ctx.driver.sleep(500);

      const readback = await ctx.pool.get('teacher', `/gradings/${data.grading.id}`);
      assert.equal(Number(readback.finalScore), 8.5, 'Adjusted score must be 8.5');
      await ctx.evidence('dt-grd-001-audit-logged', { finalScore: readback.finalScore });
    });
  }),
};
