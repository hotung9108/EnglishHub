import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { start, record, submit, verifySubmitted, attempts, overview } from '../../../common/flows/support/student/attempts.js';

export const cases = {
  UC017_EXT_SUBMIT_DISABLED_WITHOUT_AUDIO: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Khi chưa thu âm, nút Nộp bài Nói bị khóa disabled và trạng thái báo Chưa ghi âm', async () => {
      await start(ctx, ui, item);
      const submitBtn = await ui.visible('.btn-submit-speaking');
      assert.equal(await submitBtn.isEnabled(), false, 'Submit button must remain disabled before recording audio');
      const statusText = await ui.text('.submission-file-status');
      assert.match(statusText, /Chưa ghi âm|Chưa có bài|Pending/i);
      const finalized = (await attempts(ctx, item)).filter(s => s.submittedAt || s.status === 'SUBMITTED');
      assert.equal(finalized.length, 0);
      await ctx.evidence('speaking-submit-disabled-before-record', { assignmentId: item.id, statusText });
    });
  }, async ctx => ({ item: await ctx.pool.assignment('SPEAKING') })),

  UC017_EXT_AUDIO_MIME_BOUNDARY: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('API cấp URL upload bài Nói từ chối MIME giả mạo và chấp nhận MIME âm thanh đã chốt', async () => {
      const running = await start(ctx, ui, item);
      const subMod = running.modules.find(m => m.moduleId === item.moduleId);
      assert.ok(subMod?.id);

      for (const badMime of ['text/plain', 'application/x-msdownload']) {
        const bad = await ctx.pool.request('student', 'POST', `/submission-modules/${subMod.id}/audio-upload-url`, { mimeType: badMime }, { allowError: true });
        await ctx.evidence(`speaking-bad-mime-${badMime.replace('/', '_')}`, { status: bad.status });
        assert.ok([400, 415, 422].includes(bad.status), `Invalid audio mimeType ${badMime} must be rejected, got ${bad.status}`);
      }

      for (const goodMime of ['audio/wav', 'audio/webm']) {
        const ok = await ctx.pool.request('student', 'POST', `/submission-modules/${subMod.id}/audio-upload-url`, { mimeType: goodMime });
        assert.equal(new URL(ok.uploadUrl).protocol, 'https:');
        assert.ok(ok.storageKey);
      }
    });
  }, async ctx => ({ item: await ctx.pool.assignment('SPEAKING') })),

  UC017_EXT_SECOND_ATTEMPT_SPEAKING: scenario('student', async (ctx, ui, { item, first }) => {
    await ctx.step('Học viên thực hiện thu âm và nộp lượt 2 Speaking thành công độc lập với lượt 1', async () => {
      await overview(ctx, ui, item);
      const cta = await ui.visible('.overview-cta-btn');
      assert.equal(await cta.isEnabled(), true);
      await cta.click();
      await ui.visible('.speaking-btn-record');
      await record(ctx, ui);
      await submit(ctx, ui, item);
      await verifySubmitted(ctx, item, 2);
      const secondItem = (await attempts(ctx, item)).find(s => s.id !== first.submissionId && (s.submittedAt || s.status !== 'IN_PROGRESS'));
      assert.ok(secondItem?.id, 'Second Speaking attempt must be recorded separately');
      const second = await ctx.pool.get('student', `/submissions/${secondItem.id}`);
      assert.notEqual(second.id, first.submissionId);
      const firstMod = (await ctx.pool.get('student', `/submissions/${first.submissionId}`)).modules.find(m => m.moduleId === item.moduleId);
      const secondMod = second.modules.find(m => m.moduleId === item.moduleId);
      const d1 = await ctx.pool.get('student', `/submission-modules/${firstMod.id}`);
      const d2 = await ctx.pool.get('student', `/submission-modules/${secondMod.id}`);
      const k1 = d1.answers.find(a => a.audioStorageKey)?.audioStorageKey;
      const k2 = d2.answers.find(a => a.audioStorageKey)?.audioStorageKey;
      assert.ok(k1 && k2 && k1 !== k2, 'Both Speaking attempts must retain distinct audioStorageKey objects');
      await ctx.evidence('speaking-second-attempt-distinct', { firstSubmissionId: first.submissionId, secondSubmissionId: second.id });
    });
  }, async ctx => {
    const item = await ctx.pool.assignment('SPEAKING', { maxSubmissions: 2 });
    const first = await ctx.pool.submitted(item);
    return { item, first };
  })
};
