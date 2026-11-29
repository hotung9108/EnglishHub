import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';
import { scenario } from '../../../common/ui/ui.js';
import { gradingFixture } from '../../../common/flows/grading.js';
import { official, normalize } from '../../../common/flows/low-uc-support.js';
import { numericScore } from '../../../common/flows/uc-review-assertions.js';
import { assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC032_EXT_DOCUMENT_SUBMISSION_VIEW_DOWNLOAD: scenario('student', async (ctx, ui, data) => {
    await ctx.step('Màn bài chữa Writing nộp bằng tệp PDF cho phép xem nhận xét, điểm và tải lại tệp bài làm (#27)', async () => {
      await ui.open(`/student/submissions/${data.submissionId}`);
      assert.equal(numericScore(await ui.text('.result-score-number')), 8);
      assert.equal(normalize(await ui.text('.result-teacher-feedback-content')), normalize(data.note));
      const dlBtn = await ui.visible('.result-doc-card button, .result-card-header button');
      assert.match(await dlBtn.getText(), /Tải tệp bài làm|Download Submission File/i);
      assert.equal(await dlBtn.isEnabled(), true);
      const dlMeta = await ctx.pool.get('student', `/submission-modules/${data.submissionModuleId}/document-download-url`);
      assert.equal(new URL(dlMeta.downloadUrl).protocol, 'https:');
      await ctx.evidence('writing-pdf-correction-download', { submissionId: data.submissionId, hasHttpsDownloadUrl: true });
    });
  }, async ctx => {
    const item = await ctx.pool.assignment('WRITING');
    const sub = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
    const sm = sub.modules[0];
    const pdfPath = fileURLToPath(new URL('../../../fixtures/requirements/writing-30.pdf', import.meta.url));
    const pdfBytes = await readFile(pdfPath);
    const up = await ctx.pool.request('student', 'POST', `/submission-modules/${sm.id}/document-upload-url`, { mimeType: 'application/pdf' });
    const put = await fetch(up.uploadUrl, { method: 'PUT', headers: { 'Content-Type': 'application/pdf' }, body: pdfBytes, signal: AbortSignal.timeout(25000) });
    assert.ok(put.ok);
    await ctx.pool.request('student', 'POST', `/submission-modules/${sm.id}/submit`, { answers: [], storageKey: up.storageKey });
    await ctx.pool.request('student', 'POST', `/submissions/${sub.id}/submit`);
    const grading = await ctx.pool.get('teacher', `/submission-modules/${sm.id}/grading`);
    const note = `Reviewed PDF Writing submission ${sub.id}`;
    const data = { item, submissionId: sub.id, submissionModuleId: sm.id, grading, note };
    await official(ctx, data, 8, note);
    return data;
  }),

  UC032_EXT_FOREIGN_STUDENT_SUBMISSION_DENIED: scenario('other', async (ctx, ui, data) => {
    await ctx.step('Học viên khác không thể xem bài chữa hoặc tải kết quả chấm của bạn cùng lớp', async () => {
      await assertForbiddenOrNotFound(ctx, 'other', 'GET', `/submissions/${data.submissionId}`, undefined, 'other-student-read-submission');
      await assertForbiddenOrNotFound(ctx, 'other', 'GET', `/gradings/${data.grading.id}`, undefined, 'other-student-read-grading');
      await ctx.driver.get(new URL(`/student/submissions/${data.submissionId}`, ctx.baseUrl).href);
      await ui.ready();
      const body = await ui.text();
      assert.ok(!body.includes(data.note), 'Private teacher feedback must never leak to another student');
    });
  }, async ctx => {
    const data = await gradingFixture(ctx, 'WRITING');
    data.note = `Confidential feedback for owner only ${data.submissionId}`;
    await official(ctx, data, 9, data.note);
    return data;
  }),

  UC032_EXT_SPEAKING_FEEDBACK_AND_AUDIO: scenario('student', async (ctx, ui, data) => {
    await ctx.step('Màn bài chữa Speaking đã chấm hiển thị đúng điểm, nhận xét Giáo viên và phát lại audio HTTPS (#27)', async () => {
      await ui.open(`/student/submissions/${data.submissionId}`);
      assert.equal(numericScore(await ui.text('.result-score-number')), 7.5);
      assert.equal(normalize(await ui.text('.result-teacher-feedback-content')), normalize(data.note));
      const audio = await ui.visible('audio');
      const src = await audio.getAttribute('src');
      assert.equal(new URL(src).protocol, 'https:');
      await ctx.evidence('speaking-correction-audio-feedback', { submissionId: data.submissionId, protocol: 'https:' });
    });
  }, async ctx => {
    const data = await gradingFixture(ctx, 'SPEAKING');
    data.note = `Speaking pronunciation feedback ${data.submissionId}`;
    await official(ctx, data, 7.5, data.note);
    return data;
  })
};
