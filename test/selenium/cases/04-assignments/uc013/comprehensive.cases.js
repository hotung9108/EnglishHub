import assert from 'node:assert/strict';
import { By } from 'selenium-webdriver';
import { scenario } from '../../../common/ui/ui.js';
import { businessDateTime } from '../../../common/time.js';
import { openAssignment } from '../../../common/flows/support/teacher/assignments.js';
import { assignmentCard } from '../../../common/flows/support/student/attempts.js';
import { assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC013_EXT_EDIT_PUBLISHED_METADATA: scenario('teacher', async (ctx, ui, { item }) => {
    await ctx.step('Giáo viên cập nhật tiêu đề và gia hạn hạn nộp bài đang mở, đồng bộ sang Học viên', async () => {
      const updatedTitle = `${item.title}-UPD`;
      const resource = ctx.pool.resources.find(r => r.type === 'assignment' && r.id === item.id);
      await openAssignment(ctx, ui, item);
      await ui.button(/^(Chỉnh sửa bài tập|Edit Assignment)$/i);
      await ui.visible('.assignment-edit-title-input');
      await ui.fill('.assignment-edit-title-input', updatedTitle);
      const dates = await ctx.driver.findElements(By.css('main input[type=datetime-local]'));
      if (dates.length >= 2) await ui.date(dates[1], businessDateTime(14));
      await ui.button(/^(Lưu thay đổi(?: bài tập)?|Lưu cập nhật|Cập nhật|Giao bài tập|Xuất bản bài tập|Save.*|Update.*|Publish.*)$/i);
      await ctx.driver.wait(async () => (await ctx.pool.get('teacher', `/assignments/${item.id}`)).title === updatedTitle, 15000);
      if (resource) {
        resource.title = updatedTitle;
        await ctx.pool.journal();
      }
      const after = await ctx.pool.get('teacher', `/assignments/${item.id}`);
      assert.equal(after.status, 'PUBLISHED');
      assert.equal(after.title, updatedTitle);
      await ui.login('student');
      const card = await assignmentCard(ctx, ui, { ...item, title: updatedTitle });
      assert.ok((await card.getText()).includes(updatedTitle));
      await ctx.evidence('published-assignment-updated', { id: item.id, updatedTitle, status: after.status });
    });
  }, async ctx => ({ item: await ctx.pool.assignment('WRITING', { status: 'PUBLISHED' }) })),

  UC013_EXT_FOREIGN_TEACHER_PUBLISH_DENIED: scenario('outsider', async (ctx, ui, { item }) => {
    await ctx.step('Giáo viên ngoài lớp bị chặn sửa hoặc xuất bản bản nháp của lớp khác', async () => {
      assert.equal((await ctx.pool.get('teacher', `/assignments/${item.id}`)).status, 'DRAFT');
      await assertForbiddenOrNotFound(ctx, 'outsider', 'PATCH', `/assignments/${item.id}/status`, { status: 'PUBLISHED' }, 'foreign-teacher-publish');
      await assertForbiddenOrNotFound(ctx, 'outsider', 'PUT', `/assignments/${item.id}`, {
        title: `${item.title}-HACK`,
        description: 'Unauthorized update',
        maxSubmissions: 2,
        openAt: new Date(Date.now() - 86400000).toISOString(),
        closeAt: new Date(Date.now() + 7 * 86400000).toISOString()
      }, 'foreign-teacher-edit');
      await ctx.driver.get(new URL(`/teacher/assignments/${item.id}`, ctx.baseUrl).href);
      await ui.ready();
      const unchanged = await ctx.pool.get('teacher', `/assignments/${item.id}`);
      assert.equal(unchanged.status, 'DRAFT');
      assert.equal(unchanged.title, item.title);
    });
  }, async ctx => ({ item: await ctx.pool.assignment('READING', { status: 'DRAFT' }) }))
};
