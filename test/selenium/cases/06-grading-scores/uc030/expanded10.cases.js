import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { gradingFixture, editor, score, save } from '../../../common/flows/grading.js';
import { adjust } from '../../../common/flows/low-uc-support.js';

export const cases = {
  UC030_EXT_AUDIT_LOG_CREATED_ON_SCORE_EDIT: scenario('teacher', async (ctx, ui, data) => {
    await ctx.step('Sửa điểm đã chấm ghi nhận bản ghi lịch sử chỉnh sửa (oldScore -> newScore + lý do)', async () => {
      await ctx.pool.request('teacher', 'PUT', `/gradings/${data.grading.id}`, { finalScore: 6, finalFeedback: 'Initial score', note: 'Initial' });
      const logs = await adjust(ctx, ui, data, 8, 'Re-evaluated grammar section');
      const items = logs.data || logs;
      await ctx.evidence('grading-change-log-recorded', items);
      assert.ok(items.some(l => Number(l.oldScore) === 6 && Number(l.newScore) === 8 && /Re-evaluated/i.test(l.reason || l.note || '')), 'Audit log must record 6 -> 8 transition');
    });
  }, ctx => gradingFixture(ctx, 'WRITING')),

  UC030_EXT_ADMIN_VIEW_AUDIT_GRADINGS_PAGE: scenario('admin', async (ctx, ui) => {
    await ctx.step('Admin mở trang Quản lý lịch sử chấm điểm hiển thị danh sách nhật ký chuẩn xác', async () => {
      await ui.nav('/admin/audit/gradings');
      await ui.ready();
      await ui.visible('main table, main');
      await ui.has(/Lịch sử|Chỉnh sửa|Điểm|Grading.*Audit/i);
      await ctx.evidence('admin-grading-audit-page', { url: await ctx.driver.getCurrentUrl() });
    });
  })
};
