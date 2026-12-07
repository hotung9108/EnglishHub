import assert from 'node:assert/strict';
import {By} from 'selenium-webdriver';
import {Blocked} from '../runner/core.js';
import {editor, aiSuggestion, score, save, reason} from './grading.js';
import {AI_WAIT_MS, AI_UI_WAIT_MS} from './ai-wait.js';

export const normalize = value => String(value).replace(/\s+/g, ' ').trim();
export function transcriptOf(value) {
  let parsed = value;
  if (typeof value === 'string') {
    try { parsed = JSON.parse(value); } catch { parsed = {transcript: value}; }
  }
  const transcript = typeof parsed === 'string' ? parsed : parsed?.transcript;
  const text = Array.isArray(transcript) ? transcript.map(entry => {
    assert.equal(typeof entry.word, 'string'); return entry.word;
  }).join(' ') : transcript;
  assert.equal(typeof text, 'string', 'AI must provide a transcript');
  assert.ok(normalize(text), 'Empty transcript is not a successful AI result');
  return normalize(text);
}
export async function question(ctx, ui, number, value) {
  const matches = [];
  for (const el of await ctx.driver.findElements(By.css('.exam-nav-btn'))) {
    if ((await el.getText()).trim() === String(number)) matches.push(el);
  }
  assert.equal(matches.length, 1); await matches[0].click();
  const input = await ui.visible('.exam-short-answer-input');
  if (value !== undefined) await ui.fill('.exam-short-answer-input', value);
  return input;
}
export async function savedAnswers(ctx, item, submission) {
  const module = submission.modules.find(m => m.moduleId === item.moduleId);
  assert.ok(module?.id);
  const actual = await ctx.pool.get('student', `/submission-modules/${module.id}`);
  const entries = actual.answers.map(a => [a.questionId, a.content?.text]);
  assert.equal(new Set(entries.map(a => a[0])).size, entries.length, 'No duplicate answer for a question');
  await ctx.evidence('exact-question-answers', {assignmentId: item.id, submissionId: submission.id, entries});
  return Object.fromEntries(entries);
}
export async function official(ctx, data, value, text = 'Controlled official feedback') {
  await ctx.pool.request('teacher', 'PUT', `/gradings/${data.grading.id}`, {finalScore: value, finalFeedback: text, note: 'Synthetic isolated Selenium fixture'});
  const actual = await ctx.pool.get('teacher', `/gradings/${data.grading.id}`);
  assert.equal(actual.status, 'COMPLETED'); assert.equal(Number(actual.finalScore), value);
  assert.equal(actual.finalFeedback, text); return actual;
}
export async function actualSpeakingAI(ctx, ui, data) {
  await editor(ctx, ui, data);
  await ui.button(/^(AI hỗ trợ đánh giá phát âm|Chấm bài bằng AI|Grade with AI)$/i);
  const started = Date.now();
  await ctx.evidence('ai-wait-settings', {processingBudgetMs: AI_WAIT_MS, uiBudgetMs: AI_UI_WAIT_MS});
  let actual;
  try {
    await ctx.driver.wait(async () => {
      actual = await ctx.pool.get('teacher', `/gradings/${data.grading.id}`);
      return actual.aiTranscript || actual.status === 'FAILED';
    }, AI_WAIT_MS, 'Actual AI service must return transcript', 2000);
  } catch (error) {
    if (error.name !== 'TimeoutError') throw error;
    throw new Blocked(`Actual Speaking AI did not finish within ${AI_WAIT_MS / 1000}s; last status ${actual?.status ?? 'unknown'}.`);
  } finally {
    await ctx.evidence('ai-processing-wait', {budgetMs: AI_WAIT_MS, elapsedMs: Date.now() - started, lastStatus: actual?.status ?? null, hasTranscript: !!actual?.aiTranscript});
  }
  if (actual.status === 'FAILED' || !actual.aiTranscript) throw new Blocked(`Actual Speaking AI returned ${actual.status} after ${Math.round((Date.now() - started) / 1000)}s without a transcript; this is not the Selenium wait deadline.`);
  const suggestion = await aiSuggestion(ctx, data);
  await ctx.evidence('actual-speaking-ai', {actual, suggestion});
  return {actual, suggestion};
}
export async function adjust(ctx, ui, data, value, note) {
  await editor(ctx, ui, data); await ui.fill(score, value); await ui.button(save);
  await ui.fill(reason, note); await ui.button(/^Xác nhận & Cập nhật điểm$|^Confirm.*Update/i);
  await ctx.driver.wait(async () => Number((await ctx.pool.get('teacher', `/gradings/${data.grading.id}`)).finalScore) === value, 15000);
  return ctx.pool.get('teacher', `/gradings/${data.grading.id}/change-logs`);
}
export async function scoreCell(ctx, ui, title) {
  const headers = await ctx.driver.findElements(By.css('.grades-table thead th'));
  const names = await Promise.all(headers.map(e => e.getText()));
  const index = names.findIndex(t => /Thang 10|Scale 10/i.test(t));
  assert.ok(index >= 0, 'Locate the normalized score column by its header');
  const row = await ui.row(title);
  return (await row.findElements(By.css('td')))[index].getText();
}
