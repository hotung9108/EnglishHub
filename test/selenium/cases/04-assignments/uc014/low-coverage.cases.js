import assert from 'node:assert/strict';
import {scenario} from '../../../common/ui/ui.js';
import {openAssignment} from '../../../common/flows/support/teacher/assignments.js';
import {start, answer, submit, verifySubmitted} from '../../../common/flows/support/student/attempts.js';

export const cases = {
  UC014_AUTO_CANCEL_STILL_SUBMIT: scenario('teacher', async (ctx, ui, {item}) => {
    await ctx.step('Hủy đóng bài rồi học viên thực sự nộp được bài', async () => {
      await openAssignment(ctx, ui, item); await ui.button(/^(Đóng bài tập|Close Assignment)$/i); await ui.confirm(false);
      await ui.login('student'); await start(ctx, ui, item); await answer(ctx, ui, item); await submit(ctx, ui, item);
      await verifySubmitted(ctx, item); assert.equal((await ctx.pool.get('teacher', `/assignments/${item.id}`)).status, 'PUBLISHED');
    });
  }, async ctx => ({item: await ctx.pool.assignment('READING')})),
  UC014_AUTO_CLOSED_RELOAD: scenario('teacher', async (ctx, ui, {item}) => {
    await ctx.step('Trạng thái đóng được lưu sau tải lại và đồng bộ tới học viên', async () => {
      await openAssignment(ctx, ui, item); await ui.button(/^(Đóng bài tập|Close Assignment)$/i); await ui.confirm();
      await ctx.driver.wait(async () => (await ctx.pool.get('teacher', `/assignments/${item.id}`)).status === 'CLOSED', 10000);
      await ctx.driver.navigate().refresh(); await ui.ready(); await ui.has(/Đã đóng|Đã khóa|Closed/i);
      await ui.login('student'); await ui.open(`/student/assignments/${item.id}/overview`);
      assert.equal(await (await ui.visible('.overview-cta-btn')).isEnabled(), false);
      await ctx.driver.navigate().refresh(); await ui.ready();
      assert.equal(await (await ui.visible('.overview-cta-btn')).isEnabled(), false);
      const actual = await ctx.pool.get('student', `/assignments/${item.id}`);
      assert.equal(actual.id, item.id); assert.equal(actual.status, 'CLOSED'); await ctx.evidence('closed-after-reload', actual);
    });
  }, async ctx => ({item: await ctx.pool.assignment('READING')}))
};
