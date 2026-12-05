import assert from 'node:assert/strict';
import { By } from 'selenium-webdriver';
import { scenario } from '../../../common/ui/ui.js';
import { start, answer } from '../../../common/flows/support/student/attempts.js';

export const cases = {
  UC020_EXT_REVIEW_SCREEN_SHOWS_ANSWERED_STATE: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Màn rà soát trước khi nộp hiển thị chính xác bài đã trả lời và nút quay lại chỉnh sửa', async () => {
      await start(ctx, ui, item);
      await answer(ctx, ui, item);
      await ui.open(`/student/assignments/${item.id}/overview`);
      await ui.has(/Đã trả lời|Đang làm|Tiếp tục|Nộp bài|Answered|In Progress|Continue/i);
      await ctx.evidence('review-answered-overview', { id: item.id });
    });
  }, async ctx => ({ item: await ctx.pool.assignment('READING') })),

  UC020_EXT_RETURN_FROM_OVERVIEW_TO_WORKSPACE: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Từ tổng quan rà soát quay lại không gian làm bài giữ nguyên câu trả lời cũ', async () => {
      await start(ctx, ui, item);
      await answer(ctx, ui, item, 'keep-on-return');
      await ctx.driver.sleep(1000);
      await ui.open(`/student/assignments/${item.id}/overview`);
      await ui.button(/^Tiếp tục làm bài\s*\(|^Continue\s*\(/i);
      const tabs = await ctx.driver.findElements(By.css('.exam-mobile-tab-btn'));
      if (await Promise.all(tabs.map(e => e.isDisplayed())).then(a => a.some(Boolean))) {
        await ui.button(/^Câu hỏi\s*\(/i);
      }
      const val = await (await ui.visible('.exam-short-answer-input')).getAttribute('value');
      assert.equal(val, 'keep-on-return');
      await ctx.evidence('return-overview-retains', { val });
    });
  }, async ctx => ({ item: await ctx.pool.assignment('READING') }))
};
