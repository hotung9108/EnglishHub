import assert from 'node:assert/strict';
import {By} from 'selenium-webdriver';
import { scenario } from '../../../common/ui/ui.js';
import { customAssignment } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC013_EXT_PUBLISH_EMPTY_DRAFT_REJECTED: scenario('teacher', async (ctx, ui, { draft }) => {
    await ctx.step('Teacher mở bài nháp rỗng và thử xuất bản bằng control giao diện',async()=>{
      await ui.open(`/teacher/assignments/${draft.id}/edit`);
      await ui.visible('.assignment-edit-title-input');
      let publish;
      await ctx.driver.wait(async()=>{
        for(const b of await ctx.driver.findElements(By.css('main button')))
          if(/^(Xuất bản bài tập|Publish)$/i.test((await b.getAttribute('textContent')).trim())){publish=b;return true;}
        return false;
      },10000,'Editor must expose its publish action');
      const enabled=await publish.isEnabled();
      if(enabled){await ui.click(publish);await ui.error(/module|phần|câu hỏi|nội dung|trống|empty|at least|question|invalid/i);}
      const actual=await ctx.pool.get('teacher',`/assignments/${draft.id}`);
      assert.equal(actual.status,'DRAFT','UI must not publish an empty assignment');
      await ctx.evidence('empty-draft-ui-publish-denied',{id:draft.id,enabled,actual});
      if(ctx.captureState)await ctx.captureState('empty-draft-ui-publish-denied');
      await ctx.driver.navigate().refresh();await ui.visible('.assignment-edit-title-input');
      assert.equal((await ctx.pool.get('teacher',`/assignments/${draft.id}`)).status,'DRAFT');
    });
    await ctx.step('Probe API riêng và ghi giới hạn đã được Q8 chấp nhận, không thay tiêu chí UI', async () => {
      const res = await ctx.pool.request('teacher', 'PATCH', `/assignments/${draft.id}/status`, { status: 'PUBLISHED' }, { allowError: true });
      const readback = await ctx.pool.get('teacher', `/assignments/${draft.id}`);
      await ctx.evidence('publish-empty-draft', { id: draft.id, status: res.status, body: res.data, readback });
      assert.equal(readback.id,draft.id);
      ctx.result.acceptedLimitations??=[];
      ctx.result.acceptedLimitations.push({decision:'DEC-EMPTY-DRAFT-UI-ONLY',source:'https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7399880481',apiStatus:res.status,observedAssignmentStatus:readback.status,scope:'API may publish zero-module draft; UI rejection was verified separately before this probe'});
    });
  }, async ctx => {
    const title=`${ctx.pool.prefix}-EmptyDraft`;
    const draft = await ctx.pool.request('teacher', 'POST', `/classes/${ctx.pool.class.id}/assignments`, {
      title,
      description: 'Draft without modules',
      maxSubmissions: 1,
      openAt: new Date(Date.now() - 3600000).toISOString(),
      closeAt: new Date(Date.now() + 86400000).toISOString()
    });
    ctx.pool.resources.push({ type: 'assignment', id: draft.id, title, classId: ctx.pool.class.id, owner: 'teacher', state: 'CREATED' });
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
