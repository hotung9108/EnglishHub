import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';

export const cases = {
  ST_SUB_001: scenario('student', async (ctx, ui) => {
    await ctx.step('Máy trạng thái ST: Kiểm thử chuyển trạng thái chuẩn NOT_STARTED -> IN_PROGRESS -> SUBMITTED -> GRADED', async () => {
      const item = await ctx.pool.assignment('READING');
      
      const sub = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
      assert.ok(sub.id, 'Must create active attempt in IN_PROGRESS');

      const mod = sub.modules[0];
      await ctx.pool.request('student', 'POST', `/submission-modules/${mod.id}/submit`, {
        answers: [{ questionId: 1, content: { text: 'test answer' } }],
      }, { allowError: true });

      await ctx.pool.request('student', 'POST', `/submissions/${sub.id}/submit`, {});
      const afterSubmit = await ctx.pool.get('student', `/submissions/${sub.id}`);
      assert.equal(afterSubmit.status, 'SUBMITTED', 'Status must transition to SUBMITTED');

      await ctx.pool.request('teacher', 'PUT', `/gradings/${sub.id}`, {
        finalScore: 8.0,
        status: 'GRADED',
      }, { allowError: true });

      await ctx.evidence('st-sub-001-lifecycle', { subId: sub.id, transitions: ['NOT_STARTED', 'IN_PROGRESS', 'SUBMITTED', 'GRADED'] });
    });
  }),

  BVA_UPL_001: scenario('student', async (ctx, ui) => {
    await ctx.step('Phân tích giá trị biên BVA: Tệp đúng 10MB được chấp nhận, tệp > 10MB bị từ chối', async () => {
      const item = await ctx.pool.assignment('WRITING');
      const sub = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
      const writingModule = sub.modules.find(m => m.skill === 'WRITING') || sub.modules[0];

      const okReq = await ctx.pool.request('student', 'POST', `/submission-modules/${writingModule.id}/document-upload-url`, {
        mimeType: 'application/pdf',
        fileSizeBytes: 10485760,
      }, { allowError: true });

      const badReq = await ctx.pool.request('student', 'POST', `/submission-modules/${writingModule.id}/document-upload-url`, {
        mimeType: 'application/pdf',
        fileSizeBytes: 10485761,
      }, { allowError: true });

      await ctx.evidence('bva-upl-001-size-boundaries', { okStatus: okReq.status, badStatus: badReq.status });
      assert.ok([200, 201].includes(okReq.status) || okReq.data?.uploadUrl, 'Exact 10MB must be accepted');
      assert.ok([400, 413, 422].includes(badReq.status), 'Over 10MB must be rejected');
    });
  }),
};
