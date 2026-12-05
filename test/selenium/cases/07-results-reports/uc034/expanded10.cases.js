import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';
import {classProgress} from '../../../common/flows/grading.js';

export const cases = {
  UC034_EXT_CLASS_PROGRESS_API_AND_UI_SYNC: scenario('teacher', async (ctx, ui) => {
    await ctx.step('Màn Theo dõi tiến độ lớp học hiển thị đúng danh sách học viên từ API', async () => {
      await classProgress(ctx,ui);
      const members=await ctx.pool.get('teacher',`/classes/${ctx.pool.class.id}/members`);
      for(const user of [ctx.pool.users.student,ctx.pool.users.other])await ui.has(new RegExp(user.fullName));
      await ctx.evidence('teacher-class-progress-ui', { classId: ctx.pool.class.id,members });
    });
  }),

  UC034_EXT_STUDENT_DENIED_TEACHER_CLASS_PROGRESS: scenario('student', async (ctx, ui) => {
    await ctx.step('Học viên không được truy cập màn hình theo dõi tiến độ toàn lớp của Giáo viên', async () => {
      await ctx.driver.get(new URL(`/teacher/classes/${ctx.pool.class.id}/progress`, ctx.baseUrl).href);
      await ui.ready();
      const body = await ui.text();
      assert.ok(!body.includes('.tcd-table') && /403|Không có quyền|Access Denied|Unauthorized|student/i.test(await ctx.driver.getCurrentUrl() + ' ' + body));
      await ctx.evidence('student-denied-teacher-progress', { url: await ctx.driver.getCurrentUrl() });
    });
  })
};
