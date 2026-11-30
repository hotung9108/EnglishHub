import assert from 'node:assert/strict';
import {scenario} from '../../../common/ui/ui.js';
import {gradingFixture, grade} from '../../../common/flows/grading.js';
import {actualSpeakingAI, transcriptOf, normalize} from '../../../common/flows/low-uc-support.js';
import {numericScore} from '../../../common/flows/uc-review-assertions.js';
import {waitForAIText} from '../../../common/flows/ai-wait.js';
const speaking = run => scenario('teacher', run, ctx => gradingFixture(ctx, 'SPEAKING'));
export const cases = {
  UC026_AUTO_FULL_TRANSCRIPT: speaking(async (ctx, ui, data) => {
    await ctx.step('Toàn bộ transcript Speaking trên UI khớp kết quả AI thực', async () => {
      const {actual} = await actualSpeakingAI(ctx, ui, data); const expected = transcriptOf(actual.aiTranscript);
      await waitForAIText(ctx, '.tsd-speaking-transcript-text', text => normalize(text) === expected, 'Full actual AI transcript must appear without refreshing');
      assert.equal(normalize(await ui.text('.tsd-speaking-transcript-text')), expected);
      await ctx.driver.navigate().refresh(); await ui.ready();
      assert.equal(normalize(await ui.text('.tsd-speaking-transcript-text')), expected);
    });
  }),
  UC026_AUTO_SUGGESTION_NOT_OFFICIAL: speaking(async (ctx, ui, data) => {
    await ctx.step('Điểm AI Speaking hiển thị đúng nhưng chưa thành điểm chính thức', async () => {
      const {suggestion} = await actualSpeakingAI(ctx, ui, data);
      assert.equal(typeof suggestion.suggestedScore, 'number'); assert.ok(Number.isFinite(suggestion.suggestedScore));
      assert.ok(suggestion.suggestedScore >= 0 && suggestion.suggestedScore <= 10);
      const displayed = normalize(await waitForAIText(ctx, '.tsd-speaking-ai-score', text => /\/\s*10\s*$/.test(text)));
      assert.match(displayed, /\/\s*10$/); assert.equal(Number(await ui.text('.tsd-speaking-ai-score strong')), suggestion.suggestedScore);
      await ctx.driver.navigate().refresh(); await ui.ready();
      const actual = await ctx.pool.get('teacher', `/gradings/${data.grading.id}`);
      assert.equal(actual.finalScore, null); assert.notEqual(actual.status, 'COMPLETED');
      await ctx.evidence('suggestion-vs-official', {suggestedScore: suggestion.suggestedScore, finalScore: actual.finalScore});
    });
  }),
  UC026_AUTO_TEACHER_OVERRIDES_AI: speaking(async (ctx, ui, data) => {
    await ctx.step('Giáo viên quyết định điểm khác đề xuất AI và học viên nhận đúng điểm đó', async () => {
      const {suggestion} = await actualSpeakingAI(ctx, ui, data);
      assert.equal(typeof suggestion.suggestedScore, 'number'); assert.ok(Number.isFinite(suggestion.suggestedScore));
      const chosen = suggestion.suggestedScore === 7 ? 6 : 7;
      await grade(ctx, ui, data, chosen, 'Teacher reviewed actual Speaking AI and chose an independent final score.');
      await ui.login('student'); await ui.open(`/student/submissions/${data.submissionId}`);
      assert.equal(numericScore(await ui.text('.result-score-number')), chosen);
      assert.notEqual(chosen, suggestion.suggestedScore);
    });
  })
};
