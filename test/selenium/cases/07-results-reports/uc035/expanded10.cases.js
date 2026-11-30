import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC035_EXT_TEACHER_DENIED_ADMIN_REPORTS: scenario('teacher', async (ctx, ui) => {
    await ctx.step('Giáo viên bị từ chối quyền truy cập API báo cáo tổng hợp toàn hệ thống của Admin', async () => {
      await assertForbiddenOrNotFound(ctx, 'teacher', 'GET', '/reports/overview', undefined, 'teacher-denied-admin-overview');
      await assertForbiddenOrNotFound(ctx, 'teacher', 'GET', '/reports/classes', undefined, 'teacher-denied-admin-classes-report');
    });
  })
};
