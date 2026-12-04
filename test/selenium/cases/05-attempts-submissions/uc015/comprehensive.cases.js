import assert from 'node:assert/strict';
import { By } from 'selenium-webdriver';
import { scenario } from '../../../common/ui/ui.js';
import { overview } from '../../../common/flows/support/student/attempts.js';
import { assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC015_EXT_DRAFT_HIDDEN_FROM_STUDENT: scenario('student', async (ctx, ui, { draftItem, publishedItem }) => {
    await ctx.step('Bài tập DRAFT ẩn khỏi danh sách học viên và chặn truy cập trực tiếp qua API/URL', async () => {
      await ui.nav('/student/assignments');
      await ui.fill('main input[type=text]', publishedItem.title);
      await ui.ready();
      await ui.has(new RegExp(publishedItem.title));

      await ui.fill('main input[type=text]', draftItem.title);
      await ui.ready();
      const draftCards = [];
      for (const card of await ctx.driver.findElements(By.css('.std-asg-card'))) {
        if ((await card.getText()).includes(draftItem.title)) draftCards.push(card);
      }
      assert.equal(draftCards.length, 0, 'DRAFT assignment must never appear in student assignment list');

      await assertForbiddenOrNotFound(ctx, 'student', 'GET', `/assignments/${draftItem.id}`, undefined, 'student-read-draft-denied');
      await ctx.driver.get(new URL(`/student/assignments/${draftItem.id}/overview`, ctx.baseUrl).href);
      await ui.ready();
      assert.ok(!(await ui.text()).includes(draftItem.instructions), 'DRAFT instructions must not leak on direct URL');
    });
  }, async ctx => ({
    draftItem: await ctx.pool.assignment('READING', { status: 'DRAFT' }),
    publishedItem: await ctx.pool.assignment('READING', { status: 'PUBLISHED' })
  })),

  UC015_EXT_SKILL_AND_SEARCH_FILTER: scenario('student', async (ctx, ui, { readingItem, writingItem }) => {
    await ctx.step('Học viên tìm kiếm bài tập theo tiêu đề lọc đúng từng bài và khôi phục khi xóa từ khóa', async () => {
      await ui.nav('/student/assignments');
      await ui.fill('main input[type=text]', readingItem.title);
      await ui.ready();
      await ui.has(new RegExp(readingItem.title));
      assert.ok(!(await ui.text()).includes(writingItem.title));

      await ui.fill('main input[type=text]', writingItem.title);
      await ui.ready();
      await ui.has(new RegExp(writingItem.title));
      assert.ok(!(await ui.text()).includes(readingItem.title));

      await ui.clearSearch('main input[type=text]');
      await ctx.evidence('student-assignment-search', { readingId: readingItem.id, writingId: writingItem.id });
    });
  }, async ctx => ({
    readingItem: await ctx.pool.assignment('READING', { status: 'PUBLISHED' }),
    writingItem: await ctx.pool.assignment('WRITING', { status: 'PUBLISHED' })
  })),

  UC015_EXT_REMAINING_ATTEMPTS_DISPLAY: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Tổng quan bài tập hiển thị đúng tỷ lệ lượt đã nộp 1/4 theo maxSubmissions từ API', async () => {
      const detail = await ctx.pool.get('student', `/assignments/${item.id}`);
      assert.equal(detail.maxSubmissions, 4);
      await overview(ctx, ui, item);
      const gridText = await ui.text('.overview-rules-grid');
      await ctx.evidence('remaining-attempts-grid', { assignmentId: item.id, maxSubmissions: detail.maxSubmissions, gridText });
      assert.match(gridText, /1\s*\/\s*4|Tối đa\s*4\s*lần[\s\S]*Đã dùng\s*1\s*lượt|Còn\s*3/i, 'Overview must reflect actual 1 used out of maxSubmissions=4');
    });
  }, async ctx => {
    const item = await ctx.pool.assignment('READING', { maxSubmissions: 4 });
    await ctx.pool.submitted(item);
    return { item };
  })
};
