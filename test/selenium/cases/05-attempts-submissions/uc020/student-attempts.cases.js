import assert from 'node:assert/strict';

import { By } from 'selenium-webdriver';

import { writeFile } from 'node:fs/promises';

import { join } from 'node:path';

import { scenario } from "../../../common/ui/ui.js";

import { Blocked } from "../../../common/runner/core.js";

import { essay, attempts, assignmentCard, overview, start, answer, submit, verifySubmitted, saveQuizAnswers, student, record } from "../../../common/flows/support/student/attempts.js";

export const cases = {
DO_022:student(async(ctx,ui,{item})=>{await ctx.step('Rà câu hỏi và đánh dấu trước nộp; không dùng lịch sử sau nộp',async()=>{
 await start(ctx,ui,item);const nav=await ctx.driver.findElements(By.css('.exam-nav-btn'));assert.equal(nav.length,2);
 await ui.button(/^Câu sau$/i);await(await ui.visible('button[aria-label="Đánh dấu câu hỏi"]')).click();
 assert.match(await nav[1].getAttribute('class'),/is-bookmarked/);await nav[0].click();await answer(ctx,ui,item,'apple');
 await nav[1].click();assert.match(await nav[1].getAttribute('class'),/is-bookmarked/);
 const list=await attempts(ctx,item);assert.ok(list.every(s=>!s.submittedAt));await ctx.evidence('review-before-submit',{questions:2,bookmarkedQuestion:2,attempts:list});
 });},'READING',{questions:2})
};
