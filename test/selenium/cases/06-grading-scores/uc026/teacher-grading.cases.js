import assert from 'node:assert/strict';
import {AI_WAIT_MS, AI_UI_WAIT_MS} from '../../../common/flows/ai-wait.js';

import { By } from 'selenium-webdriver';

import { readdir, readFile, writeFile } from 'node:fs/promises';

import { join } from 'node:path';

import { scenario } from "../../../common/ui/ui.js";

import { Blocked } from "../../../common/runner/core.js";

import { openAssignment } from "../../../common/flows/support/teacher/assignments.js";

import { start, answer, submit, verifySubmitted } from "../../../common/flows/support/student/attempts.js";

import {csvRows} from "../../../common/csv-evidence.js";

import { score, feedback, save, reason, escapeRegex, aiSuggestion, annotationCard, gradingFixture, editor, grade, manual, classProgress } from "../../../common/flows/grading.js";




async function noisyFixture(ctx){
  const clean=await gradingFixture(ctx,'SPEAKING');
  const original=await readFile(join(ctx.pool.output,'fixture-speech.wav'));const noisy=Buffer.from(original);
  assert.equal(original.toString('ascii',0,4),'RIFF');let offset=12,pcm,dataStart,dataSize;
  while(offset+8<=original.length){const type=original.toString('ascii',offset,offset+4),size=original.readUInt32LE(offset+4);if(type==='fmt ')pcm={format:original.readUInt16LE(offset+8),bits:original.readUInt16LE(offset+22)};if(type==='data'){dataStart=offset+8;dataSize=size;break;}offset+=8+size+(size%2);}
  assert.equal(pcm?.format,1);assert.equal(pcm.bits,16);assert.ok(dataSize>0&&dataStart+dataSize<=original.length);
  let seed=123456789,signalEnergy=0,noiseEnergy=0;
  for(let i=dataStart;i+1<dataStart+dataSize;i+=2){seed=(1664525*seed+1013904223)>>>0;const voice=original.readInt16LE(i)*0.04,noise=((seed/4294967296)*2-1)*14000;signalEnergy+=voice*voice;noiseEnergy+=noise*noise;noisy.writeInt16LE(Math.max(-32768,Math.min(32767,Math.round(voice+noise))),i);}
  const file=join(ctx.pool.output,'controlled-noisy-speech.wav');await writeFile(file,noisy);await ctx.evidence('audio-quality-fixture',{seed:123456789,format:'PCM16 WAV',dataSize,signalToNoiseDb:10*Math.log10(signalEnergy/noiseEnergy),note:'Controlled severe interference, a test input, not an invented acceptance threshold.'});
  const item=await ctx.pool.assignment('SPEAKING');const sub=await ctx.pool.submitted(item,{audioFile:file});const grading=await ctx.pool.get('teacher',`/submission-modules/${sub.submissionModuleId}/grading`);return{clean,noisy:{item,...sub,grading},publicData:{cleanAssignmentId:clean.item.id,noisyAssignmentId:item.id,syntheticAudio:true}};
}
async function requestAudioAI(ctx,ui,data){ui.timeout=AI_UI_WAIT_MS;await editor(ctx,ui,data);await ui.button(/^(AI hỗ trợ đánh giá phát âm|Chấm bài bằng AI|Grade with AI)$/i);let actual;await ctx.driver.wait(async()=>{actual=await ctx.pool.get('teacher',`/gradings/${data.grading.id}`);return actual.aiTranscript||actual.status==='FAILED';},AI_WAIT_MS,'Wait for actual AI audio processing result');return actual;}

export const cases = {
GRD_012:scenario('teacher',async(ctx,ui,{clean,noisy})=>{
  await ctx.step('Bản ghi sạch đối chứng phải được AI xử lý trước khi đánh giá cảnh báo tạp âm',async()=>{const actual=await requestAudioAI(ctx,ui,clean);await ctx.evidence('clean-audio-control',actual);if(!actual.aiTranscript||actual.status==='FAILED')throw new Blocked('Clean audio positive control failed; cannot attribute generic AI service failure to noisy-audio validation. SRS UC026 warning remains required.');});
  await ctx.step('Gửi bản ghi lẫn nhiễu và kiểm cảnh báo độ chính xác suy giảm trên UI',async()=>{const actual=await requestAudioAI(ctx,ui,noisy);await ctx.evidence('noisy-audio-result',actual);await ui.has(/độ chính xác.*(giảm|thấp)|chất lượng.*(kém|thấp)|nhiều tạp âm|âm thanh.*nhiễu|accuracy.*(reduc|low)|poor audio quality|noisy audio/i);assert.notEqual(actual.status,'COMPLETED','AI output must not silently become an official teacher grade');});
},noisyFixture),
GRD_011:manual(async(ctx,ui,data)=>{ui.timeout=AI_UI_WAIT_MS;await ctx.step('Phân tích bản ghi: đối chiếu transcript, phiên âm thực và điểm; không bắt literal chữ IPA',async()=>{
    await ui.button(/^(AI hỗ trợ đánh giá phát âm|Chấm bài bằng AI|Grade with AI)$/i);await ctx.driver.wait(async()=>!!(await ctx.pool.get('teacher',`/gradings/${data.grading.id}`)).aiTranscript,AI_WAIT_MS,'Speaking AI transcript');
    const actual=await ctx.pool.get('teacher',`/gradings/${data.grading.id}`);const suggestion=await aiSuggestion(ctx,data);await ctx.evidence('ai-speaking',{actual,suggestion});
    const parsed=JSON.parse(actual.aiTranscript);const transcript=Array.isArray(parsed.transcript)?parsed.transcript.map(w=>w.word).join(' '):parsed.transcript;
    assert.ok(transcript&&typeof transcript==='string');await ui.has(new RegExp(escapeRegex(transcript.split(/\s+/).slice(0,6).join(' '))));
    assert.ok(Number.isFinite(suggestion.suggestedScore));await ui.has(new RegExp(`(?:Điểm AI đề xuất|AI Suggested(?: Score)?)\\s*:?\\s*${escapeRegex(suggestion.suggestedScore)}\\s*\\/\\s*10`,'i'));
    const pronunciations=suggestion.annotations?.filter(a=>a.errorType==='PRONUNCIATION'&&/\/[^/]+\//u.test(a.suggestedFix??''))??[];
    if(!pronunciations.length)throw new Blocked('Bản ghi tổng hợp không tạo lỗi phát âm kèm phiên âm; cần dữ liệu AI có từ sai để kiểm phần IPA, không kết luận thiếu chức năng từ kết quả AI không có lỗi.');
    for(const annotation of pronunciations){const ipa=annotation.suggestedFix.match(/\/[^/]+\//u)[0];await ui.has(new RegExp(escapeRegex(ipa)));}
    assert.notEqual(actual.status,'COMPLETED');
  });},'SPEAKING')
};