import assert from 'node:assert/strict';
import { numericScore } from './uc-review-assertions.js';

export async function exactStudentResult(ctx, ui, data, value, feedback) {
  await ui.login('student');
  await ui.open('/student/submissions/'+data.submissionId);
  assert.equal(numericScore(await ui.text('.result-score-number')), value);
  assert.ok((await ui.text('body')).includes(feedback), 'Exact teacher feedback must be visible');
  const readSaved = async () => {
    const saved = await ctx.pool.get('student', '/submissions/'+data.submissionId);
    assert.equal(saved.id,data.submissionId,'Read back the exact submission');
    assert.equal(saved.studentId,ctx.pool.users.student.id,'Result belongs to the exact student');
    assert.equal(saved.assignmentId,data.item.id,'Result belongs to the exact assignment');
    const module=saved.modules.find(m=>m.id===data.submissionModuleId&&m.moduleId===data.item.moduleId);
    assert.ok(module,'Read back the exact submission module');
    assert.equal(module.grading?.status,'COMPLETED','Published grading must be completed');
    assert.equal(Number(module.grading.finalScore),value,'Persist the exact raw score');
    assert.equal(module.grading.finalFeedback,feedback,'Persist exact teacher feedback');
    return saved;
  };
  const before=await readSaved();
  await ctx.driver.navigate().refresh();await ui.ready();
  assert.equal(numericScore(await ui.text('.result-score-number')),value,'Same score after reload');
  assert.ok((await ui.text('body')).includes(feedback),'Same feedback after reload');
  const saved=await readSaved();
  await ctx.evidence('student-exact-result',{submissionId:data.submissionId,value,feedback,before,saved});
  if(ctx.captureState)await ctx.captureState('student-exact-result-after-reload');
  // Q9 decided 2026-12-04 (DEC-PARENT-SUBMISSION-STATUS-OBSERVATIONAL):
  // Do not force parent submission.status to GRADED when module grading is COMPLETED;
  // record parent status as observational evidence without blocking PASS.
  ctx.result.parentStatusObservations??=[];
  ctx.result.parentStatusObservations.push({issue:480,decisionId:'DEC-PARENT-SUBMISSION-STATUS-OBSERVATIONAL',field:'submission.status',observed:saved.status,gradingStatus:'COMPLETED',source:'https://github.com/hotung9108/EnglishHub/issues/480#issuecomment-7405796391'});
  await ctx.evidence('parent-status-observation-480',ctx.result.parentStatusObservations);
  return saved;
}
export async function playableAudio(ctx, ui) {
  const audio = await ui.visible('audio');
  await ctx.driver.wait(() => ctx.driver.executeScript('return arguments[0].readyState>=1 && Number.isFinite(arguments[0].duration) && arguments[0].duration>0 && !arguments[0].error', audio),20000,'Real audio metadata must load');
  assert.ok(await audio.getAttribute('controls'),'Audio must expose native playback controls');
  await ctx.driver.executeScript('arguments[0].scrollIntoView({block:"center",inline:"nearest"})',audio);
  const rect=await audio.getRect();
  assert.ok(rect.width>=80&&rect.height>=25,'Native audio control must be large enough to operate');
  const clickPlayPause=()=>ctx.driver.actions().move({origin:audio,x:Math.round(-rect.width/2+22),y:0}).click().perform();
  if(!await ctx.driver.executeScript('return arguments[0].paused',audio))await clickPlayPause();
  await clickPlayPause();
  await ctx.driver.wait(() => ctx.driver.executeScript('return arguments[0].currentTime>0 && !arguments[0].error',audio),15000,'Audio must play');
  const actual = await ctx.driver.executeScript('return {duration:arguments[0].duration,currentTime:arguments[0].currentTime}',audio);
  if(ctx.captureState)await ctx.captureState('native-audio-playing');
  if(!await ctx.driver.executeScript('return arguments[0].paused',audio))await clickPlayPause();
  const identity=await ctx.driver.executeScript('const u=JSON.parse(localStorage.getItem("eh_user")||"null");return u?{id:u.id,role:u.role}:null');
  const evidence={...actual,identity,trigger:'NATIVE_CHROME_AUDIO_PLAY_CONTROL',elementWidth:rect.width,elementHeight:rect.height};
  ctx.result.audioPlaybackCount=(ctx.result.audioPlaybackCount||0)+1;
  await ctx.evidence('actual-audio-playback-'+String(ctx.result.audioPlaybackCount).padStart(3,'0'),evidence);
  await ctx.evidence('actual-audio-playback',evidence);
}
export async function adjustment(ctx,ui,data,value,note) {
  const {editor,score,save,reason} = await import('./grading.js');
  await editor(ctx,ui,data); await ui.fill(score,value); await ui.button(save); await ui.visible(reason);
  const before = await ctx.pool.get('teacher','/gradings/'+data.grading.id);
  const confirm = await ui.button(/^Xác nhận & Cập nhật điểm$|^Confirm.*Update/i,'body',false);
  assert.equal(await confirm.isEnabled(),false,'Empty reason must block an adjustment');
  assert.equal(Number((await ctx.pool.get('teacher','/gradings/'+data.grading.id)).finalScore),Number(before.finalScore));
  await ui.fill(reason,note); await ui.button(/^Xác nhận & Cập nhật điểm$|^Confirm.*Update/i,'body');
  await ctx.driver.wait(async()=>Number((await ctx.pool.get('teacher','/gradings/'+data.grading.id)).finalScore)===value,15000);
  const history=await ctx.pool.get('teacher','/gradings/'+data.grading.id+'/change-logs');
  const entry=history.data.find(e=>Number(e.oldScore)===Number(before.finalScore)&&Number(e.newScore)===value&&e.note===note);
  assert.ok(entry,'History must contain old/new score and exact reason');
  await ctx.evidence('adjustment-history',{gradingId:data.grading.id,entry}); return entry;
}
