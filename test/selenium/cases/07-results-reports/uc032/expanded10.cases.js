import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { gradingFixture } from '../../../common/flows/grading.js';
import { official } from '../../../common/flows/low-uc-support.js';
import { assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC032_EXT_TEACHER_FEEDBACK_VISIBLE_ON_RESULT: scenario('student', async (ctx, ui, data) => {
    await ctx.step('Nhận xét chi tiết của Giáo viên hiển thị đầy đủ trên màn Xem bài chữa của Học viên', async () => {
      await official(ctx, data, 8.5, 'Excellent paragraph structure and clear examples');
      await ui.open(`/student/submissions/${data.submissionId}`);
      await ui.ready();
      await ui.has(/Excellent paragraph structure and clear examples/);
      await ctx.evidence('feedback-visible-on-result', { submissionId: data.submissionId });
    });
  }, ctx => gradingFixture(ctx, 'WRITING')),

  UC032_EXT_STUDENT_FEEDBACK_LIST_ACCESSIBLE: scenario('student', async (ctx, ui) => {
    await ctx.step('Học viên truy cập màn Danh sách bài chữa & phản hồi (/student/feedback)', async () => {
      await ui.nav('/student/feedback');
      await ui.ready();
      await ui.has(/Bài chữa|Phản hồi|Nhận xét|Feedback/i);
      await ctx.evidence('student-feedback-page', { url: await ctx.driver.getCurrentUrl() });
    });
  })
};
