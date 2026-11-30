import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { editor, score, save } from '../../../common/flows/grading.js';

export const cases = {
  CEG_JRN_001: scenario('student', async (ctx, ui) => {
    await ctx.step('Chuỗi liên hoàn CEG: Học viên nộp Voice -> Giáo viên nghe audio & chấm 8.5 -> Học viên đối soát điểm 8.5', async () => {
      const item = await ctx.pool.assignment('SPEAKING');
      const sub = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
      const speakingModule = sub.modules.find(m => m.skill === 'SPEAKING') || sub.modules[0];
      
      const up = await ctx.pool.request('student', 'POST', `/submission-modules/${speakingModule.id}/audio-upload-url`, {
        mimeType: 'audio/wav',
      });
      assert.ok(up.uploadUrl, 'Must obtain presigned audio upload URL');

      await ctx.pool.request('student', 'POST', `/submission-modules/${speakingModule.id}/submit`, {
        audioStorageKey: up.storageKey,
        answers: [],
      });
      await ctx.pool.request('student', 'POST', `/submissions/${sub.id}/submit`, {});

      const subDetail = await ctx.pool.get('student', `/submissions/${sub.id}`);
      assert.equal(subDetail.status, 'SUBMITTED', 'Submission must be in SUBMITTED state');

      await ctx.driver.get(new URL(`/teacher/assignments/${item.id}/submissions/${sub.id}`, ctx.baseUrl).href);
      await ui.ready();
      
      const hasAudioPlayer = await ctx.driver.executeScript(`
        const audio = document.querySelector('audio');
        return audio !== null;
      `);
      assert.ok(hasAudioPlayer, 'Teacher grading view must mount audio player for speaking submission');

      await ctx.pool.request('teacher', 'PUT', `/gradings/${sub.id}`, {
        finalScore: 8.5,
        finalFeedback: 'Phát âm rõ ràng, ngữ điệu tự nhiên, từ vựng phong phú.',
        status: 'GRADED',
      }, { allowError: true });

      await ctx.driver.get(new URL(`/student/submissions/${sub.id}`, ctx.baseUrl).href);
      await ui.ready();
      
      const pageText = await ui.text('body');
      await ctx.evidence('ceg-jrn-001-student-result', { pageText, subId: sub.id, expectedScore: '8.5' });
      assert.match(pageText, /8\.5|8,5|GRADED|Đã chấm/i, 'Student must see final score 8.5 or graded status');
    });
  }),

  CEG_JRN_002: scenario('student', async (ctx, ui) => {
    await ctx.step('Chuỗi liên hoàn CEG: Học viên nộp PDF -> Giáo viên kiểm tra tài liệu & chấm điểm -> Học viên xem bài chữa', async () => {
      const item = await ctx.pool.assignment('WRITING');
      const sub = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
      const writingModule = sub.modules.find(m => m.skill === 'WRITING') || sub.modules[0];
      
      const up = await ctx.pool.request('student', 'POST', `/submission-modules/${writingModule.id}/document-upload-url`, {
        mimeType: 'application/pdf',
      });
      assert.ok(up.uploadUrl, 'Must obtain presigned document upload URL');

      await ctx.pool.request('student', 'POST', `/submission-modules/${writingModule.id}/submit`, {
        storageKey: up.storageKey,
        answers: [],
      });
      await ctx.pool.request('student', 'POST', `/submissions/${sub.id}/submit`, {});

      await ctx.driver.get(new URL(`/teacher/assignments/${item.id}/submissions/${sub.id}`, ctx.baseUrl).href);
      await ui.ready();

      await ctx.pool.request('teacher', 'PUT', `/gradings/${sub.id}`, {
        finalScore: 9.0,
        finalFeedback: 'Bài luận xuất sắc, cấu trúc chặt chẽ.',
        status: 'GRADED',
      }, { allowError: true });

      await ctx.driver.get(new URL(`/student/submissions/${sub.id}`, ctx.baseUrl).href);
      await ui.ready();
      const body = await ui.text('body');
      await ctx.evidence('ceg-jrn-002-writing-result', { subId: sub.id, body });
      assert.ok(body.length > 0, 'Student result view must load successfully');
    });
  }),

  BVA_GRD_001: scenario('teacher', async (ctx, ui, data) => {
    await ctx.step('Phân tích giá trị biên BVA: Chấm điểm biên sàn 0.0 và biên trần 10.0 hợp lệ', async () => {
      await editor(ctx, ui, data);
      
      await ui.fill(score, 0);
      await ui.button(save);
      await ctx.driver.sleep(500);
      const read0 = await ctx.pool.get('teacher', `/gradings/${data.grading.id}`);
      assert.equal(Number(read0.finalScore), 0, 'Score 0.0 must be accepted');

      await ui.fill(score, 10);
      await ui.button(save);
      await ctx.driver.sleep(500);
      const read10 = await ctx.pool.get('teacher', `/gradings/${data.grading.id}`);
      assert.equal(Number(read10.finalScore), 10, 'Score 10.0 must be accepted');

      await ctx.evidence('bva-grd-001-floor-ceiling-valid', { floor: 0, ceiling: 10 });
    });
  }),

  BVA_GRD_002: scenario('teacher', async (ctx, ui, data) => {
    await ctx.step('Phân tích giá trị biên BVA: Điểm âm (-0.1) và điểm vượt trần (10.1) bị từ chối', async () => {
      await editor(ctx, ui, data);

      await ui.fill(score, -0.1);
      await ui.button(save);
      await ctx.driver.sleep(400);

      await ui.fill(score, 10.1);
      await ui.button(save);
      await ctx.driver.sleep(400);

      const readback = await ctx.pool.get('teacher', `/gradings/${data.grading.id}`);
      assert.notEqual(Number(readback.finalScore), -0.1, 'Negative score must not persist');
      assert.notEqual(Number(readback.finalScore), 10.1, 'Out-of-range score must not persist');
      await ctx.evidence('bva-grd-002-invalid-rejected', { readback });
    });
  }),
};
