import assert from 'node:assert/strict';
import { By } from 'selenium-webdriver';
import { scenario } from '../../../common/ui/ui.js';
import { gradingFixture } from '../../../common/flows/grading.js';
import { official, scoreCell } from '../../../common/flows/low-uc-support.js';
import { numericScore } from '../../../common/flows/uc-review-assertions.js';
import { assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC029_EXT_STUDENT_CLASS_AND_SKILL_FILTER: scenario('student', async (ctx, ui, { reading, writing }) => {
    await ctx.step('Học viên lọc và tìm kiếm trên Bảng điểm chỉ hiển thị đúng bài khớp kỹ năng và từ khóa', async () => {
      await ui.nav('/student/grades');
      await ui.row(reading.item.title);
      await ui.row(writing.item.title);

      await ui.select('.std-eco-filter-bar select', 'Reading');
      await ui.ready();
      await ui.row(reading.item.title);
      assert.ok(!(await ui.text('.grades-table')).includes(writing.item.title), 'Writing row must be hidden when filtering Reading');

      await ui.select('.std-eco-filter-bar select', 'all');
      await ui.fill('.std-eco-search-input', writing.item.title);
      await ui.ready();
      await ui.row(writing.item.title);
      assert.ok(!(await ui.text('.grades-table')).includes(reading.item.title), 'Reading row must be hidden when searching Writing title');
      await ctx.evidence('student-gradebook-filtered', { readingTitle: reading.item.title, writingTitle: writing.item.title });
    });
  }, async ctx => {
    const reading = await gradingFixture(ctx, 'READING');
    const writing = await gradingFixture(ctx, 'WRITING');
    await official(ctx, reading, 7);
    await official(ctx, writing, 9);
    return { reading, writing };
  }),

  UC029_EXT_RAW_AND_SCALED_10_COLUMNS: scenario('student', async (ctx, ui, { graded }) => {
    await ctx.step('Bảng điểm hiển thị minh bạch đồng thời cột Điểm gốc và cột chuẩn hóa Thang 10 (#360)', async () => {
      await ui.nav('/student/grades');
      const headers = await Promise.all((await ctx.driver.findElements(By.css('.grades-table thead th'))).map(h => h.getText()));
      await ctx.evidence('gradebook-headers', headers);
      assert.ok(headers.some(h => /Thang 10|Scale 10/i.test(h)), 'Gradebook must expose normalized Scale 10 column');
      assert.ok(headers.some(h => /Điểm gốc|Điểm thô|Raw/i.test(h)), 'Gradebook must preserve raw score column for transparency (#360)');
      assert.equal(numericScore(await scoreCell(ctx, ui, graded.item.title)), 8.5);
    });
  }, async ctx => {
    const graded = await gradingFixture(ctx, 'WRITING');
    await official(ctx, graded, 8.5);
    return { graded };
  }),

  UC029_EXT_FOREIGN_CLASS_GRADEBOOK_DENIED: scenario('outsider', async (ctx, ui, { item }) => {
    await ctx.step('Giáo viên ngoài lớp bị chặn truy cập danh sách bài nộp và sổ điểm của lớp khác', async () => {
      await assertForbiddenOrNotFound(ctx, 'outsider', 'GET', `/reports/classes/${ctx.pool.class.id}/progress`, undefined, 'foreign-gradebook-progress');
      await assertForbiddenOrNotFound(ctx, 'outsider', 'GET', `/classes/${ctx.pool.class.id}/members`, undefined, 'foreign-gradebook-members');
      await ctx.driver.get(new URL(`/teacher/classes/${ctx.pool.class.id}/progress`, ctx.baseUrl).href);
      await ui.ready();
      assert.ok(!(await ui.text()).includes(item.title));
    });
  }, async ctx => {
    const item = await ctx.pool.assignment('READING');
    await ctx.pool.submitted(item);
    return { item };
  })
};
