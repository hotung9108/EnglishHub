import assert from 'node:assert/strict';
import {By} from 'selenium-webdriver';
import {student, start, attempts} from '../../../common/flows/support/student/attempts.js';
import {assertQuestionState} from '../../../common/flows/uc-review-assertions.js';

async function snapshot(ctx) {
  return ctx.driver.executeScript(`return {
    questions:Array.from(document.querySelectorAll('.exam-nav-btn'),e=>({number:Number(e.innerText),active:e.classList.contains('is-active'),flagged:e.classList.contains('is-bookmarked'),answered:e.classList.contains('is-answered')})),
    progress:document.querySelector('.exam-progress-badge')?.innerText||'',
    value:document.querySelector('.exam-short-answer-input')?.value
  }`);
}
async function question(ctx, ui, number, item) {
  const buttons = await ctx.driver.findElements(By.css('.exam-nav-btn'));
  assert.equal(buttons.length, item.questions.length);
  await buttons[number - 1].click();
  await ctx.driver.wait(async () => (await ui.visible('.exam-short-answer-input')).getAttribute('id').then(id => id === `short-answer-${item.questions[number - 1].id}`), 10000);
  await ui.has(new RegExp(`SRS question ${number}:`), '.exam-question-prompt');
}
async function unsent(ctx, item, initialId) {
  const list = await attempts(ctx, item);
  assert.equal(list.length, 1);
  assert.equal(list[0].id, initialId);
  assert.equal(list[0].status, 'IN_PROGRESS');
  assert.ok(!list[0].submittedAt);
  await ctx.evidence('review-unsubmitted-attempt', list);
}
const reading = run => student(run, 'READING', {questions: 4});

export const cases = {
  UC020_NEW_COMPLETION_STATES: reading(async (ctx, ui, {item}) => {
    await ctx.step('Rà trạng thái đúng từng câu: hai câu có đáp án và hai câu trống', async () => {
      const attempt = await start(ctx, ui, item);
      await ui.fill('.exam-short-answer-input', 'alpha');
      await question(ctx, ui, 3, item); await ui.fill('.exam-short-answer-input', 'gamma');
      await question(ctx, ui, 4, item);
      const state = await snapshot(ctx); await ctx.evidence('question-completion-states', state);
      assertQuestionState(state, {count: 4, active: 4, answered: [1, 3], text: ''});
      await unsent(ctx, item, attempt.id);
    });
  }),
  UC020_NEW_UNANSWERED_WARNING: reading(async (ctx, ui, {item}) => {
    await ctx.step('Yêu cầu nộp khi còn ba câu trống; phải cảnh báo đúng số trước khi chốt', async () => {
      const attempt = await start(ctx, ui, item);
      await ui.fill('.exam-short-answer-input', 'alpha');
      // Capture native confirmation without suppressing or auto-accepting it.
      await ui.button(/^Hoàn thành & Nộp/i);
      let warning;
      await ctx.driver.wait(async () => {
        try { const alert = await ctx.driver.switchTo().alert(); warning = {kind: 'native', text: await alert.getText()}; return true; }
        catch (error) { if (error.name !== 'NoSuchAlertError') throw error; }
        for (const el of await ctx.driver.findElements(By.css('[role=dialog],[role=alert],.exam-alert-warning,.confirm-dialog'))) {
          if (await el.isDisplayed()) { const text = await el.getText(); if (/trống|chưa.*trả lời|unanswered/i.test(text)) { warning = {kind: 'ui', text}; return true; } }
        }
        return false;
      }, 10000, 'A warning must identify the three unanswered questions');
      await ctx.evidence('unanswered-warning', warning);
      assert.match(warning.text, /(?:3\s*(?:câu|questions)|(?:trống|unanswered)[^\d]*3)/i);
      if (warning.kind === 'native') await (await ctx.driver.switchTo().alert()).dismiss();
      else await ui.confirm(false);
      await unsent(ctx, item, attempt.id);
    });
  }),
  UC020_NEW_FLAGGED_STATE: reading(async (ctx, ui, {item}) => {
    await ctx.step('Đánh dấu câu 3 để rà lại, không đánh dấu nhầm và giữ sau điều hướng', async () => {
      const attempt = await start(ctx, ui, item);
      await question(ctx, ui, 3, item); await ui.button(/^Đánh dấu câu hỏi$/i);
      await question(ctx, ui, 1, item);
      const state = await snapshot(ctx); await ctx.evidence('flagged-question', state);
      assertQuestionState(state, {count: 4, active: 1, flagged: [3], text: ''});
      await unsent(ctx, item, attempt.id);
    });
  }),
  UC020_NEW_JUMP_TO_QUESTION: reading(async (ctx, ui, {item}) => {
    await ctx.step('Chọn câu 4 từ bộ điều hướng và trở lại câu 2 đúng ID/nội dung', async () => {
      const attempt = await start(ctx, ui, item);
      await question(ctx, ui, 4, item); await ui.fill('.exam-short-answer-input', 'delta');
      await question(ctx, ui, 2, item);
      assertQuestionState(await snapshot(ctx), {count: 4, active: 2, answered: [4], text: ''});
      await question(ctx, ui, 4, item);
      const state = await snapshot(ctx); await ctx.evidence('jump-question-mapping', state);
      assertQuestionState(state, {count: 4, active: 4, answered: [4], text: 'delta'});
      await unsent(ctx, item, attempt.id);
    });
  }),
  UC020_NEW_EDIT_AND_RETURN: reading(async (ctx, ui, {item}) => {
    await ctx.step('Sửa alpha thành beta và rà lại: đáp án/trạng thái giữ đúng, không tự nộp', async () => {
      const attempt = await start(ctx, ui, item);
      await ui.fill('.exam-short-answer-input', 'alpha');
      await question(ctx, ui, 2, item); await ui.fill('.exam-short-answer-input', 'second');
      await question(ctx, ui, 1, item); await ui.fill('.exam-short-answer-input', 'beta');
      await question(ctx, ui, 2, item);
      assertQuestionState(await snapshot(ctx), {count: 4, active: 2, answered: [1, 2], text: 'second'});
      await question(ctx, ui, 1, item);
      const state = await snapshot(ctx); await ctx.evidence('edited-review-answer', state);
      assertQuestionState(state, {count: 4, active: 1, answered: [1, 2], text: 'beta'});
      await unsent(ctx, item, attempt.id);
    });
  })
};
