import assert from 'node:assert/strict';
import { By } from 'selenium-webdriver';
import { scenario } from '../../../common/ui/ui.js';
import { assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC010_EXT_FOREIGN_CLASS_STUDENT_DENIED: scenario('student', async (ctx, ui, { foreign }) => {
    await ctx.step('Học viên ngoài lớp bị từ chối API và không xem được chi tiết lớp khác trên UI', async () => {
      const ownerRead = await ctx.pool.get('outsider', `/classes/${foreign.id}`);
      assert.equal(ownerRead.id, foreign.id);
      await assertForbiddenOrNotFound(ctx, 'student', 'GET', `/classes/${foreign.id}`, undefined, 'student-foreign-class-api');
      await ctx.driver.get(new URL(`/student/classes/${foreign.id}`, ctx.baseUrl).href);
      await ui.ready();
      const bodyText = await ui.text();
      assert.ok(!bodyText.includes(foreign.name), 'Foreign class name must not leak to unenrolled student');
    });
  }, async ctx => ({ foreign: ctx.pool.foreignClass })),

  UC010_EXT_SEARCH_FILTER_CLASS: scenario('teacher', async (ctx, ui, { alpha, beta }) => {
    await ctx.step('Tìm kiếm theo tên lớp chỉ hiển thị đúng lớp khớp từ khóa và khôi phục khi xóa lọc', async () => {
      await ui.nav('/teacher/classes');
      await ui.fill('.teacher-search-input', alpha.name);
      await ui.ready();
      await ui.has(new RegExp(alpha.name));
      assert.ok(!(await ui.text()).includes(beta.name), 'Unmatched class must be filtered out');
      await ui.clearSearch('.teacher-search-input');
      await ui.has(new RegExp(alpha.name));
      await ui.has(new RegExp(beta.name));
      const cards = await ctx.driver.findElements(By.css('.teacher-class-card'));
      await ctx.evidence('teacher-class-search-filter', { alphaId: alpha.id, betaId: beta.id, visibleCards: cards.length });
    });
  }, async ctx => ({
    alpha: await ctx.pool.createClass('SearchAlpha', ctx.pool.users.teacher.id),
    beta: await ctx.pool.createClass('SearchBeta', ctx.pool.users.teacher.id)
  }))
};
