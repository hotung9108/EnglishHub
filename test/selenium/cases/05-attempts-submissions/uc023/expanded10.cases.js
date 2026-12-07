import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { gradingFixture } from '../../../common/flows/grading.js';
import { official } from '../../../common/flows/low-uc-support.js';
import {assignmentCard} from '../../../common/flows/support/student/attempts.js';
import {openAssignment} from '../../../common/flows/support/teacher/assignments.js';

export const cases = {
  UC023_EXT_GRADED_STATUS_VISIBLE_ON_STUDENT_LIST: scenario('student', async (ctx, ui, data) => {
    await ctx.step('Bài tập sau khi được Giáo viên chấm hiển thị trạng thái Đã chấm trên danh sách Học viên', async () => {
      await official(ctx, data, 9, 'Status graded check');
      await ui.nav('/student/assignments');
      await ui.ready();
      await ui.has(new RegExp(data.item.title));
      const rowText = await (await assignmentCard(ctx,ui,data.item)).getText();
      await ctx.evidence('student-list-graded-badge', { rowText });
      assert.match(rowText, /Đã có điểm|Đã chấm|Graded|Hoàn thành|Completed/i);
    });
  }, ctx => gradingFixture(ctx, 'WRITING')),

  UC023_EXT_TEACHER_SUBMISSIONS_SHOWS_SUBMITTED_COUNT: scenario('teacher', async (ctx, ui, data) => {
    await ctx.step('Giáo viên xem danh sách bài nộp thấy đúng trạng thái bài đã nộp của Học viên', async () => {
      await openAssignment(ctx,ui,data.item);
      await ui.button(/^Quản lý bài nộp$|^Manage Submissions$/i);
      await ui.path(`/teacher/assignments/${data.item.id}/submissions`);
      await ui.ready();
      await ui.has(new RegExp(ctx.pool.users.student.fullName));
      await ui.has(/Chờ chấm|Đã chấm|Submitted|Pending|Graded/i);
      await ctx.evidence('teacher-submission-status-list', { assignmentId: data.item.id });
    });
  }, ctx => gradingFixture(ctx, 'WRITING'))
};
