import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { openAssignment } from '../../../common/flows/support/teacher/assignments.js';
import { attempts } from '../../../common/flows/support/student/attempts.js';
import { assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC014_EXT_CLOSED_PRESERVES_SUBMITTED: scenario('teacher', async (ctx, ui, { item, submitted }) => {
    await ctx.step('Đóng bài tập bảo toàn nguyên vẹn bài đã nộp trước đó và khóa tạo lượt mới', async () => {
      await openAssignment(ctx, ui, item);
      await ui.button(/^(Đóng bài tập|Close Assignment)$/i);
      await ui.confirm(true);
      await ctx.driver.wait(async () => (await ctx.pool.get('teacher', `/assignments/${item.id}`)).status === 'CLOSED', 10000);

      const preserved = await ctx.pool.get('teacher', `/submissions/${submitted.submissionId}`);
      assert.ok(preserved.submittedAt, 'Existing submittedAt must remain intact after closing assignment');

      await ui.login('student');
      await ui.open(`/student/submissions/${submitted.submissionId}`);
      await ui.has(new RegExp(item.title));
      await ui.open(`/student/assignments/${item.id}/overview`);
      const cta = await ui.visible('.overview-cta-btn');
      const ctaText = (await cta.getText()).trim();
      assert.ok(!(await cta.isEnabled()) || /Xem kết quả|View Result/i.test(ctaText), `Closed assignment CTA must either be disabled or view-only result link, got "${ctaText}"`);
      const retryAttempt = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`, undefined, { allowError: true });
      assert.ok([400, 403, 409, 422].includes(retryAttempt.status), `Closed assignment must block starting 2nd attempt, got ${retryAttempt.status}`);
      await ctx.evidence('closed-preserved-submission', { assignmentId: item.id, submissionId: submitted.submissionId, submittedAt: preserved.submittedAt, ctaText, retryStatus: retryAttempt.status });
    });
  }, async ctx => {
    const item = await ctx.pool.assignment('READING', { maxSubmissions: 2 });
    const submitted = await ctx.pool.submitted(item);
    return { item, submitted };
  }),

  UC014_EXT_FOREIGN_TEACHER_CLOSE_DENIED: scenario('outsider', async (ctx, ui, { item }) => {
    await ctx.step('Giáo viên không phụ trách lớp bị chặn đóng bài tập của lớp khác', async () => {
      await assertForbiddenOrNotFound(ctx, 'outsider', 'PATCH', `/assignments/${item.id}/status`, { status: 'CLOSED' }, 'foreign-teacher-close');
      await ctx.driver.get(new URL(`/teacher/assignments/${item.id}`, ctx.baseUrl).href);
      await ui.ready();
      const current = await ctx.pool.get('teacher', `/assignments/${item.id}`);
      assert.equal(current.status, 'PUBLISHED', 'Assignment must remain PUBLISHED');
    });
  }, async ctx => ({ item: await ctx.pool.assignment('READING', { status: 'PUBLISHED' }) })),

  UC014_EXT_STUDENT_START_AFTER_CLOSE_API: scenario('teacher', async (ctx, ui, { item }) => {
    await ctx.step('Sau khi Giáo viên khóa bài tập, cả UI lẫn API đều từ chối khởi tạo lượt làm mới', async () => {
      await openAssignment(ctx, ui, item);
      await ui.button(/^(Đóng bài tập|Close Assignment)$/i);
      await ui.confirm(true);
      await ctx.driver.wait(async () => (await ctx.pool.get('teacher', `/assignments/${item.id}`)).status === 'CLOSED', 10000);

      await ui.login('student');
      await ui.open(`/student/assignments/${item.id}/overview`);
      assert.equal(await (await ui.visible('.overview-cta-btn')).isEnabled(), false);
      const startAttempt = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`, undefined, { allowError: true });
      await ctx.evidence('start-after-close-rejected', { status: startAttempt.status, response: startAttempt.data });
      assert.ok([400, 403, 409, 422].includes(startAttempt.status), `Closed assignment must reject startAttempt, got ${startAttempt.status}`);
      assert.equal((await attempts(ctx, item)).length, 0);
    });
  }, async ctx => ({ item: await ctx.pool.assignment('READING', { status: 'PUBLISHED' }) }))
};
