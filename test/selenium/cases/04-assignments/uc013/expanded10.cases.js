import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { customAssignment } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC013_EXT_PUBLISH_EMPTY_DRAFT_REJECTED: scenario('teacher', async (ctx, ui, { draft }) => {
    await ctx.step('Mở bài tập DRAFT chưa có câu hỏi hoặc module hợp lệ phải bị từ chối rõ ràng', async () => {
      const res = await ctx.pool.request('teacher', 'PATCH', `/assignments/${draft.id}/status`, { status: 'PUBLISHED' }, { allowError: true });
      await ctx.evidence('publish-empty-draft', { id: draft.id, status: res.status, body: res.body });
      assert.ok([400, 422].includes(res.status), `Empty assignment must not publish (got HTTP ${res.status})`);
      const readback = await ctx.pool.get('teacher', `/assignments/${draft.id}`);
      assert.equal(readback.status, 'DRAFT');
    });
  }, async ctx => {
    const draft = await ctx.pool.request('teacher', 'POST', `/classes/${ctx.pool.class.id}/assignments`, {
      title: `${ctx.pool.prefix}-EmptyDraft`,
      description: 'Draft without modules',
      maxSubmissions: 1,
      openAt: new Date(Date.now() - 3600000).toISOString(),
      closeAt: new Date(Date.now() + 86400000).toISOString()
    });
    ctx.pool.resources.push({ type: 'assignment', id: draft.id, classId: ctx.pool.class.id, owner: 'teacher', state: 'CREATED' });
    await ctx.pool.journal();
    return { draft };
  }),

  UC013_EXT_PUBLISHED_VISIBLE_TO_STUDENT: scenario('teacher', async (ctx, ui, { draft }) => {
    await ctx.step('Sau khi Giáo viên mở bài tập từ DRAFT sang PUBLISHED, Học viên nhìn thấy bài trên danh sách', async () => {
      await ctx.pool.request('teacher', 'PATCH', `/assignments/${draft.id}/status`, { status: 'PUBLISHED' });
      const actual = await ctx.pool.get('student', `/assignments/${draft.id}`);
      assert.equal(actual.status, 'PUBLISHED');
      await ui.login('student');
      await ui.nav('/student/assignments');
      await ui.has(new RegExp(draft.title));
      await ctx.evidence('published-visible-student', { id: draft.id });
    });
  }, async ctx => ({ draft: await customAssignment(ctx, { status: 'DRAFT' }) }))
};
