import assert from 'node:assert/strict';
import { By } from 'selenium-webdriver';
import { scenario } from '../../../common/ui/ui.js';
import { start, submit, verifySubmitted } from '../../../common/flows/support/student/attempts.js';
import { customAssignment } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC019_EXT_MCQ_WITH_AUDIO_PLAYBACK: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Bài Nghe trắc nghiệm MCQ phát audio đề bài thành công và lưu đúng lựa chọn đã chọn', async () => {
      await ui.open(`/student/assignments/${item.id}/overview`);
      await (await ui.visible('.overview-cta-btn')).click();
      await ui.visible('.exam-options-group');
      await ui.button(/^(Phát âm thanh|Phát|Play|Phát audio|Play Audio)$/i);
      await ctx.driver.wait(() => ctx.driver.executeScript('return Array.from(document.querySelectorAll("audio")).some(a=>a.currentTime>0&&!a.error)'), 15000);

      for (const el of await ctx.driver.findElements(By.css('.exam-option-item'))) {
        if ((await el.getText()).includes('banana')) {
          await el.click();
          break;
        }
      }
      await submit(ctx, ui, item);
      const sub = await verifySubmitted(ctx, item, 1);
      const subMod = sub.modules.find(m => m.moduleId === item.moduleId);
      const stored = await ctx.pool.get('student', `/submission-modules/${subMod.id}`);
      await ctx.evidence('listening-mcq-stored', stored);
      assert.deepEqual(stored.answers[0].content?.selectedOptionIds, [2]);
    });
  }, async ctx => ({
    item: await customAssignment(ctx, {
      modules: [{
        skill: 'LISTENING',
        maxScore: 10,
        questions: [{ type: 'MULTIPLE_CHOICE', options: ['apple', 'banana', 'orange', 'pear'], answer: 'banana', score: 10 }]
      }]
    })
  })),

  UC019_EXT_PAUSE_SEEK_KEEPS_ANSWERS: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Tạm dừng và tua vị trí phát audio bài Nghe không làm mất đáp án học viên đã nhập', async () => {
      await start(ctx, ui, item);
      await ui.fill('.exam-short-answer-input', 'station');
      await ui.button(/^(Phát âm thanh|Phát|Play|Phát audio|Play Audio)$/i);
      await ctx.driver.wait(() => ctx.driver.executeScript('return Array.from(document.querySelectorAll("audio")).some(a=>a.currentTime>0)'), 15000);
      await ctx.driver.executeScript('for(const a of document.querySelectorAll("audio")){a.pause();a.currentTime=0.5;}');

      const currentVal = await (await ui.visible('.exam-short-answer-input')).getAttribute('value');
      assert.equal(currentVal, 'station', 'Audio pause/seek must never clear typed student answer');
      await ui.has(/1\s*\/\s*2\s*đã làm/i, '.exam-progress-badge');
      await ctx.evidence('listening-pause-seek-answer-kept', { currentVal });
    });
  }, async ctx => ({ item: await ctx.pool.assignment('LISTENING', { questions: 2 }) })),

  UC019_EXT_SUBMITTED_LISTENING_LOCK: scenario('student', async (ctx, ui, { item, submitted }) => {
    await ctx.step('Sau khi hoàn tất nộp bài Nghe 1 lượt, API và UI từ chối gửi đè đáp án mới', async () => {
      const overwrite = await ctx.pool.request('student', 'POST', `/submission-modules/${submitted.submissionModuleId}/submit`, {
        answers: [{ questionId: item.questions[0].id, content: { text: 'changed-after-submit' } }]
      }, { allowError: true });
      await ctx.evidence('listening-post-submit-lock', { status: overwrite.status });
      assert.ok([400, 403, 409, 422].includes(overwrite.status));

      const stored = await ctx.pool.get('student', `/submission-modules/${submitted.submissionModuleId}`);
      assert.equal(stored.answers[0].content?.text, 'apple');
    });
  }, async ctx => {
    const item = await ctx.pool.assignment('LISTENING', { maxSubmissions: 1 });
    const submitted = await ctx.pool.submitted(item, { answer: 'apple' });
    return { item, submitted };
  })
};
