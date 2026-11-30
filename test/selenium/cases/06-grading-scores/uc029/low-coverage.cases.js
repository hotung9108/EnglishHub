import assert from 'node:assert/strict';
import {scenario} from '../../../common/ui/ui.js';
import {gradingFixture} from '../../../common/flows/grading.js';
import {official, scoreCell} from '../../../common/flows/low-uc-support.js';
import {numericScore} from '../../../common/flows/uc-review-assertions.js';
export const cases = {
  UC029_AUTO_ZERO_VS_PENDING: scenario('student', async (ctx, ui, {zero, pending}) => {
    await ctx.step('Bảng điểm phân biệt điểm 0 đã chấm và ô chờ chấm của bài khác', async () => {
      assert.equal((await ctx.pool.get('teacher', `/gradings/${pending.grading.id}`)).finalScore, null);
      await ui.nav('/student/grades');
      assert.equal(numericScore(await scoreCell(ctx, ui, zero.item.title)), 0);
      assert.match((await scoreCell(ctx, ui, pending.item.title)).trim(), /^(?:--|—|–|-|Chờ chấm|Đang chấm|Pending)$/i);
      assert.match(await (await ui.row(pending.item.title)).getText(), /Chờ chấm|Đang chấm|Pending|Grading/i);
    });
  }, async ctx => {const zero = await gradingFixture(ctx); const pending = await gradingFixture(ctx); await official(ctx, zero, 0); return {zero, pending};}),
  UC029_AUTO_DISTINCT_SKILL_SCORES: scenario('student', async (ctx, ui, {reading, writing}) => {
    await ctx.step('Điểm từng bài và kỹ năng không bị gán chéo giữa hai hàng', async () => {
      await ui.nav('/student/grades');
      assert.equal(numericScore(await scoreCell(ctx, ui, reading.item.title)), 3);
      assert.equal(numericScore(await scoreCell(ctx, ui, writing.item.title)), 8);
      assert.match(await (await ui.row(reading.item.title)).getText(), /Reading|Đọc/i);
      assert.match(await (await ui.row(writing.item.title)).getText(), /Writing|Viết/i);
    });
  }, async ctx => {const reading = await gradingFixture(ctx, 'READING'); const writing = await gradingFixture(ctx); await official(ctx, reading, 3); await official(ctx, writing, 8); return {reading, writing};})
};
