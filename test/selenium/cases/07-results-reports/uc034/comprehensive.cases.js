import assert from 'node:assert/strict';
import { By } from 'selenium-webdriver';
import { scenario } from '../../../common/ui/ui.js';

export const cases = {
  UC034_EXT_SEARCH_AND_STATUS_FILTER: scenario('teacher', async (ctx, ui, { clazz }) => {
    await ctx.step('Tìm kiếm tên học viên trên bảng tiến độ lớp lọc đúng 1 học viên và khôi phục đủ sĩ số khi xóa lọc', async () => {
      await ui.open(`/teacher/classes/${clazz.id}/progress`);
      await ui.visible('.tcd-table');
      await ui.row(ctx.pool.users.student.fullName);
      await ui.row(ctx.pool.users.other.fullName);

      await ui.fill('.tcd-search-input', ctx.pool.users.student.fullName);
      await ui.ready();
      const filteredRows = await ctx.driver.findElements(By.css('.tcd-table tbody tr'));
      assert.equal(filteredRows.length, 1);
      assert.ok((await filteredRows[0].getText()).includes(ctx.pool.users.student.fullName));
      assert.ok(!(await ui.text('.tcd-table')).includes(ctx.pool.users.other.fullName));

      await ui.clearSearch('.tcd-search-input');
      const restoredRows = await ctx.driver.findElements(By.css('.tcd-table tbody tr'));
      assert.equal(restoredRows.length, 2);
      await ctx.evidence('class-progress-roster-search', { classId: clazz.id, filtered: 1, restored: 2 });
    });
  }, async ctx => {
    const clazz = await ctx.pool.createClass('UC034Search', ctx.pool.users.teacher.id);
    await ctx.pool.member(clazz.id, ctx.pool.users.student.id);
    await ctx.pool.member(clazz.id, ctx.pool.users.other.id);
    return { clazz };
  })
};
