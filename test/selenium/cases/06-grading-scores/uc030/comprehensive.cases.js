import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { manual, grade, editor, score, gradingFixture } from '../../../common/flows/grading.js';
import { adjust, official, scoreCell } from '../../../common/flows/low-uc-support.js';
import { numericScore } from '../../../common/flows/uc-review-assertions.js';
import { assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC030_EXT_DECIMAL_SCORE_ADJUSTMENT: manual(async (ctx, ui, data) => {
    await ctx.step('Giáo viên điều chỉnh điểm sang số thập phân 7.5 kèm lý do giữ chính xác giá trị lẻ', async () => {
      await grade(ctx, ui, data, 6);
      const note = `Decimal adjustment ${data.submissionId}`;
      const history = await adjust(ctx, ui, data, 7.5, note);
      const entry = history.data.find(e => e.note === note);
      assert.ok(entry, 'Audit log entry must persist');
      assert.equal(Number(entry.oldScore), 6);
      assert.equal(Number(entry.newScore), 7.5);
      await editor(ctx, ui, data);
      assert.equal(Number(await (await ui.visible(score)).getAttribute('value')), 7.5);
      await ctx.evidence('decimal-score-adjustment', entry);
    });
  }),

  UC030_EXT_STUDENT_SEES_UPDATED_SCORE: manual(async (ctx, ui, data) => {
    await ctx.step('Sau khi Giáo viên điều chỉnh điểm từ 5 lên 8.5, Học viên mở kết quả và bảng điểm thấy ngay 8.5', async () => {
      await grade(ctx, ui, data, 5);
      const note = `Updated for student visibility ${data.submissionId}`;
      await adjust(ctx, ui, data, 8.5, note);

      await ui.login('student');
      await ui.open(`/student/submissions/${data.submissionId}`);
      assert.equal(numericScore(await ui.text('.result-score-number')), 8.5);
      await ui.nav('/student/grades');
      assert.equal(numericScore(await scoreCell(ctx, ui, data.item.title)), 8.5);
      await ctx.evidence('student-updated-score-sync', { submissionId: data.submissionId, expected: 8.5 });
    });
  }),

  UC030_EXT_FOREIGN_TEACHER_ADJUST_DENIED: scenario('outsider', async (ctx, ui, data) => {
    await ctx.step('Giáo viên ngoài lớp không thể điều chỉnh điểm hoặc tạo audit log trái phép', async () => {
      const beforeLogs = await ctx.pool.get('teacher', `/gradings/${data.grading.id}/change-logs`);
      await assertForbiddenOrNotFound(ctx, 'outsider', 'PUT', `/gradings/${data.grading.id}`, {
        finalScore: 2,
        finalFeedback: 'Unauthorized tamper',
        note: 'Tamper attempt'
      }, 'foreign-teacher-adjust-score');

      const afterGrading = await ctx.pool.get('teacher', `/gradings/${data.grading.id}`);
      const afterLogs = await ctx.pool.get('teacher', `/gradings/${data.grading.id}/change-logs`);
      assert.equal(Number(afterGrading.finalScore), 8);
      assert.equal(afterLogs.data.length, beforeLogs.data.length);
    });
  }, async ctx => {
    const data = await gradingFixture(ctx, 'WRITING');
    await official(ctx, data, 8, 'Initial official score');
    return data;
  })
};
