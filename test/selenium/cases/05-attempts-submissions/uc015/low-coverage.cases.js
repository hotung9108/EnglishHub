import assert from 'node:assert/strict';
import {By} from 'selenium-webdriver';
import {scenario} from '../../../common/ui/ui.js';
import {overview, attempts} from '../../../common/flows/support/student/attempts.js';
export const cases = {
  UC015_AUTO_EXACT_DEADLINE: scenario('student', async (ctx, ui, {item, closeAt}) => {
    await ctx.step('Hạn nộp trên tổng quan khớp đúng bài được mở', async () => {
      const detail = await ctx.pool.get('student', `/assignments/${item.id}`);
      assert.equal(detail.id, item.id);
      await overview(ctx, ui, item);
      // closeAt is optional in AssignmentDetail. The oracle is the explicit
      // deadline sent when creating this fixture, not the optional GET field.
      const expected = new Date(closeAt).toLocaleDateString('vi-VN');
      const cards = await ctx.driver.findElements(By.css('.overview-rule-card'));
      const matches = [];
      for (const card of cards) if (/Thời hạn nộp/i.test(await card.getText())) matches.push(card);
      assert.equal(matches.length, 1);
      assert.equal((await matches[0].findElement(By.css('.overview-rule-val')).getText()).trim(), expected);
      await ctx.evidence('deadline-oracle', {assignmentId: item.id, configuredCloseAt: closeAt, detailCloseAt: detail.closeAt ?? null, expectedDate: expected});
    });
  }, async ctx => {
    const closeAt = new Date(Date.now() + 13 * 86400000).toISOString();
    return {item: await ctx.pool.assignment('READING', {closeAt}), closeAt};
  }),
  UC015_AUTO_REFRESH_NO_ATTEMPT: scenario('student', async (ctx, ui, {item}) => {
    await ctx.step('Chỉ xem và tải lại tổng quan không tiêu hao lượt làm', async () => {
      assert.equal((await attempts(ctx, item)).length, 0); await overview(ctx, ui, item);
      for (let i = 0; i < 2; i++) { await ctx.driver.navigate().refresh(); await ui.ready(); await ui.visible('.overview-cta-btn'); }
      assert.equal((await attempts(ctx, item)).length, 0); await ui.has(/Đã nộp 0\/3/, '.overview-rules-grid');
      assert.equal(await (await ui.visible('.overview-cta-btn')).isEnabled(), true);
    });
  }, async ctx => ({item: await ctx.pool.assignment('READING', {maxSubmissions: 3})})),
  UC015_AUTO_FOREIGN_OVERVIEW: scenario('student', async (ctx, ui, {item}) => {
    await ctx.step('URL tổng quan bài ngoài lớp không lộ đề hoặc tạo lượt', async () => {
      const control = await ctx.pool.get('outsider', `/assignments/${item.id}`); assert.equal(control.id, item.id);
      const response = await ctx.pool.request('student', 'GET', `/assignments/${item.id}`, undefined, {allowError: true});
      assert.ok([403, 404].includes(response.status), 'Only an authorization denial proves privacy');
      await ctx.driver.get(new URL(`/student/assignments/${item.id}/overview`, ctx.baseUrl).href); await ui.ready();
      assert.ok(!(await ui.text()).includes(item.title)); assert.ok(!(await ui.text()).includes(item.instructions));
      assert.equal((await attempts(ctx, item, 'outsider')).length, 0); await ctx.evidence('foreign-overview-denied', {status: response.status, assignmentId: item.id});
    });
  }, async ctx => ({item: await ctx.pool.assignment('READING', {owner: 'outsider', classId: ctx.pool.foreignClass.id})}))
};
