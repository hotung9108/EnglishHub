import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { gradingFixture, editor, aiSuggestion } from '../../../common/flows/grading.js';
import { assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC025_EXT_STUDENT_CANNOT_TRIGGER_WRITING_AI: scenario('student', async (ctx, ui, data) => {
    await ctx.step('Học viên bị từ chối khi gọi API kích hoạt AI chấm bài viết', async () => {
      await assertForbiddenOrNotFound(ctx, 'student', 'POST', `/submission-modules/${data.submissionModuleId}/grading/ai-analyze`, undefined, 'student-ai-writing-trigger-denied');
    });
  }, ctx => gradingFixture(ctx, 'WRITING')),

  UC025_EXT_AI_STATUS_VISIBLE_ON_GRADING_EDITOR: scenario('teacher', async (ctx, ui, data) => {
    await ctx.step('Màn chấm bài Writing hiển thị đầy đủ công cụ kích hoạt AI gợi ý cho Giáo viên', async () => {
      await editor(ctx, ui, data);
      await ctx.evidence('teacher-writing-ai-editor-ready', { submissionModuleId: data.submissionModuleId });
    });
  }, ctx => gradingFixture(ctx, 'WRITING'))
};
