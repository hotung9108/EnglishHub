import {reconciled} from "../../../common/flows/reconciled.js";
import assert from 'node:assert/strict';

import { By } from 'selenium-webdriver';

import { readdir, readFile } from 'node:fs/promises';

import { join } from 'node:path';

import { scenario } from "../../../common/ui/ui.js";

import { Blocked } from "../../../common/runner/core.js";

import { openAssignment } from "../../../common/flows/support/teacher/assignments.js";

import { start, answer, submit, verifySubmitted } from "../../../common/flows/support/student/attempts.js";

import {csvRows} from "../../../common/csv-evidence.js";

import { score, feedback, save, reason, escapeRegex, aiSuggestion, annotationCard, gradingFixture, editor, grade, manual, classProgress } from "../../../common/flows/grading.js";

const listeningScore = correctCount => scenario('student',async(ctx,ui,{item})=>{
  await ctx.step(`Nộp bài Nghe ${correctCount}/2 câu đúng, mỗi câu 5 điểm`,async()=>{
    await start(ctx,ui,item);
    for(let q=0;q<2;q++){
      await answer(ctx,ui,item,q<correctCount?'apple':'wrong');
      if(q===0)await ui.button(/^Câu sau$/i);
    }
    await submit(ctx,ui,item);const detail=await verifySubmitted(ctx,item);
    const module=detail.modules.find(m=>m.moduleId===item.moduleId);assert.ok(module?.id);
    let grading;await ctx.driver.wait(async()=>{grading=await ctx.pool.get('teacher',`/submission-modules/${module.id}/grading`);return grading.finalScore!==null;},30000);
    const expected=correctCount*5;
    await ctx.evidence('listening-independent-score',{correctCount,questionCount:2,pointsPerQuestion:5,expected,grading});
    assert.equal(Number(grading.finalScore),expected);
  });
},async ctx=>({item:await ctx.pool.assignment('LISTENING',{questions:2})}));



export const cases = {
GRD_018_LISTENING_ZERO:listeningScore(0),
GRD_018_LISTENING_HALF:listeningScore(1),
GRD_018_LISTENING_FULL:listeningScore(2),
GRD_014:reconciled.GRD_014
};
