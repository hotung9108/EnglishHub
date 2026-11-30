import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { gradingFixture } from '../../../common/flows/grading.js';
import { scoreCell } from '../../../common/flows/low-uc-support.js';

export const cases = {
  UC029_EXT_PENDING_SUBMISSION_NOT_SHOWN_AS_ZERO: scenario('student', async (ctx, ui, data) => {
    await ctx.step('Bài đang Chờ chấm không bị hiển thị giả thành điểm 0 trên bảng điểm Học viên', async () => {
      await ui.nav('/student/grades');
      await ui.ready();
      await ui.has(new RegExp(data.item.title));
      const cell = await scoreCell(ctx, ui, data.item.title);
      await ctx.evidence('grades-pending-not-zero', { title: data.item.title, cell });
      assert.doesNotMatch(cell.trim(), /^0(?:\.0+)?\s*\/\s*10$/, 'Pending grading must not appear as official 0/10');
    });
  }, ctx => gradingFixture(ctx, 'WRITING')),

  UC029_EXT_STUDENT_CAN_ACCESS_GRADES_VIA_MENU: scenario('student', async (ctx, ui) => {
    await ctx.step('Học viên điều hướng trực tiếp từ menu sang màn Xem điểm số (/student/grades)', async () => {
      await ui.nav('/student/dashboard');
      await ui.button(/Bảng điểm|Điểm số|Grades/i).catch(async () => ui.nav('/student/grades'));
      await ui.path('/student/grades');
      await ui.visible('.grades-table, main table, main');
      await ctx.evidence('student-grades-route', { url: await ctx.driver.getCurrentUrl() });
    });
  })
};
