import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { start,attempts } from '../../../common/flows/support/student/attempts.js';

export const cases = {
  UC017_EXT_SPEAKING_PROMPT_AND_CONTROLS_VISIBLE: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Mở bài Speaking hiển thị đầy đủ đề bài hướng dẫn và nút ghi âm/nộp bài', async () => {
      await start(ctx, ui, item);
      await ui.visible('.speaking-btn-record');
      await ui.has(new RegExp(item.instructions.slice(0, 20)));
      await ctx.evidence('speaking-workspace-ui', { id: item.id, instructions: item.instructions });
    });
  }, async ctx => ({ item: await ctx.pool.assignment('SPEAKING') })),

  UC017_EXT_SPEAKING_RELOAD_KEEPS_IN_PROGRESS: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Tải lại trang khi đang làm bài Speaking vẫn giữ nguyên phiên IN_PROGRESS', async () => {
      const active=await start(ctx, ui, item);
      await ctx.driver.navigate().refresh();
      await ui.ready();
      await ui.visible('.speaking-btn-record');
      const rows = await attempts(ctx,item);
      assert.equal(rows.length,1,'Reload must not create an additional attempt');
      assert.ok(rows.some(s => s.id===active.id&&s.status === 'IN_PROGRESS'&&!s.submittedAt), 'Speaking reload must retain this exact unfinished attempt');
      await ctx.evidence('speaking-reload-in-progress', { before:active,after:rows });
    });
  }, async ctx => ({ item: await ctx.pool.assignment('SPEAKING') }))
};
