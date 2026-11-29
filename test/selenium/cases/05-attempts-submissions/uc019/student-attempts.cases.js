import assert from 'node:assert/strict';

import { By } from 'selenium-webdriver';

import { writeFile } from 'node:fs/promises';

import { join } from 'node:path';

import { scenario } from "../../../common/ui/ui.js";

import { Blocked } from "../../../common/runner/core.js";

import { essay, attempts, assignmentCard, overview, start, answer, submit, verifySubmitted, saveQuizAnswers, student, record } from "../../../common/flows/support/student/attempts.js";

export const cases = {
DO_011:student(async(ctx,ui,{item})=>{let attempt;await ctx.step('Phát audio thật, xác nhận thời gian phát tiến lên',async()=>{attempt=await start(ctx,ui,item);await ui.button(/^(Phát âm thanh|Phát|Play|Phát audio|Play Audio)$/i);await ctx.driver.wait(()=>ctx.driver.executeScript('return Array.from(document.querySelectorAll("audio")).some(a=>a.currentTime>0&&!a.error)'),10000);});await ctx.step('Nhập và ghi nhận đáp án Nghe, đọc lại đúng bài nộp/module',async()=>{await answer(ctx,ui,item);await saveQuizAnswers(ctx,ui,item,attempt);});},'LISTENING'),
DO_012:student(async(ctx,ui,{item})=>{
  await ctx.step(`Nghe lại ${ctx.variant.replays} lần theo quy tắc không giới hạn lượt nghe`,async()=>{
    await start(ctx,ui,item);
    const observations=[];
    for(let count=1;count<=ctx.variant.replays;count++){
      await ui.button(/^(Phát âm thanh|Phát|Play|Phát audio|Play Audio)$/i);
      await ctx.driver.wait(()=>ctx.driver.executeScript('const a=document.querySelector("audio");return !!a&&!a.paused&&a.currentTime>0&&!a.error'),10000);
      await ctx.driver.wait(()=>ctx.driver.executeScript('return document.querySelector("audio")?.ended===true'),15000,'The 3-second fixture must finish before a replay');
      observations.push({play:count,...await ctx.driver.executeScript('const a=document.querySelector("audio");return {duration:a.duration,currentTime:a.currentTime,ended:a.ended,error:!!a.error}')});
    }
    const play=await ui.button(/^(Phát âm thanh|Phát|Play|Phát audio|Play Audio)$/i,'main',false);
    assert.equal(await play.isEnabled(),true,'Playback must remain available after the sampled repeats');
    assert.equal((await attempts(ctx,item)).length,1,'Replays must not consume assignment attempts');
    await ctx.evidence('repeat-playback',{sampledCount:ctx.variant.replays,observations,claim:'Finite replay sample only; not a proof of infinitely many executions'});
  });
},'LISTENING')
};
