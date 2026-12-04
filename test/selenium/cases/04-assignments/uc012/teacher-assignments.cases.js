import {reconciled} from "../../../common/flows/reconciled.js";
import assert from 'node:assert/strict';

import { By, Key } from 'selenium-webdriver';

import { scenario, UI } from "../../../common/ui/ui.js";

import { Blocked } from "../../../common/runner/core.js";

import { businessDateTime } from "../../../common/time.js";

import {writeFile} from 'node:fs/promises';

import {join} from 'node:path';

import {fileURLToPath} from 'node:url';

import { prompt, reserve, form, created, openAssignment, publishDraft, teacher, fixture, creation, withCoverage, requiredTitle, attemptLimit } from "../../../common/flows/support/teacher/assignments.js";

const titleBoundary = length => teacher(async(ctx,ui)=>{
  const resource=await reserve(ctx);const prefix=`${ctx.pool.prefix}-`;
  const value=prefix+'T'.repeat(length-prefix.length);
  await ctx.step(`Tiêu đề ${length} ký tự theo max đã chốt 200`,async()=>{
    await form(ctx,ui,resource);
    const field=await ui.visible('.assignment-edit-title-input');
    await field.sendKeys(Key.chord(Key.CONTROL,'a'),Key.BACK_SPACE,value);
    const entered=await field.getAttribute('value');
    await ctx.evidence('title-boundary',{requestedLength:length,enteredLength:entered.length});
    if(length<=200||entered.length===200){
      assert.equal(entered,length<=200?value:value.slice(0,200));resource.title=entered;await ctx.pool.journal();
      await ui.button(/^(Lưu bản nháp|Save Draft)$/i);await ui.path('/teacher/assignments');
      const actual=await created(ctx,resource,'DRAFT','WRITING');assert.equal(actual.title,entered);
    }else{
      assert.equal(entered,value);await ui.button(/^(Lưu bản nháp|Save Draft)$/i);
      await ui.error(/tiêu đề|title|200|ký tự|character/i);await ui.path('/teacher/assignments/create');
      const list=await ctx.pool.get('teacher',`/classes/${ctx.pool.class.id}/assignments?limit=100`);
      assert.ok(!list.data.some(a=>a.title===value));
    }
  });
});

export const cases = {
ASG_023_SPEAKING:creation('SPEAKING'),
ASG_024_TITLE_BELOW:titleBoundary(199),
ASG_024_TITLE_AT:titleBoundary(200),
ASG_024_TITLE_ABOVE:titleBoundary(201),
ASG_004:creation('WRITING'),
ASG_005:creation('READING',true,{mcq:true}),
ASG_006:creation('LISTENING',false,{mp3:true}),
ASG_007:withCoverage({objective:'reject-audio-format',skill:'LISTENING',extension:'.exe'},teacher(async(ctx,ui)=>{const resource=await reserve(ctx);await ctx.step('Chọn bài Nghe, upload file .exe vô hại; phải từ chối và không gửi audio-upload',async()=>{await form(ctx,ui,resource,'LISTENING');const file=join(ctx.output,'invalid-audio.exe');await writeFile(file,'This is plain text for a negative upload test, not executable code.');const before=await ctx.driver.executeScript('return (window.__srsNetwork||[]).length');await(await ctx.driver.findElement(By.css('input[type=file]'))).sendKeys(file);await ui.has(/định dạng|không hỗ trợ|unsupported|format|âm thanh không hợp lệ|invalid audio|Vui lòng chọn tệp âm thanh hợp lệ|valid audio file/i,'body');const requests=await ctx.driver.executeScript('return (window.__srsNetwork||[]).slice(arguments[0])',before);assert.equal(requests.filter(r=>r.method==='POST'&&/\/audio(?:\/|$)/.test(r.path)).length,0);await ctx.evidence('rejected-exe-audio',{fileName:'invalid-audio.exe',requests});});})),
ASG_008:withCoverage({objective:'audio-size-boundary',skill:'LISTENING'},teacher(async(ctx,ui)=>{
  const size=50_000_000+ctx.variant.offset;
  const resource=await reserve(ctx);
  await ctx.step(`Audio giáo viên ${size} byte; giới hạn đã chốt 50 MB`,async()=>{
    await form(ctx,ui,resource,'LISTENING');
    // Valid 8-bit mono PCM WAV, exact byte length; size is tested independently of format.
    const wav=Buffer.alloc(size,128);wav.write('RIFF',0);wav.writeUInt32LE(size-8,4);wav.write('WAVEfmt ',8);
    wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);
    wav.writeUInt32LE(8000,24);wav.writeUInt32LE(8000,28);wav.writeUInt16LE(1,32);wav.writeUInt16LE(8,34);
    wav.write('data',36);wav.writeUInt32LE(size-44,40);
    const file=join(ctx.output,`audio-${size}.wav`);await writeFile(file,wav);
    const before=await ctx.driver.executeScript('return (window.__srsNetwork||[]).length');
    await(await ctx.driver.findElement(By.css('input[type=file]'))).sendKeys(file);
    if(size>50_000_000){
      const pattern=/dung lượng|kích thước|size|50|quá lớn|too large/i;
      const errorText=()=>ctx.driver.executeScript(()=>Array.from(document.querySelectorAll('[role=alert],.edit-toast,.adm-alert-error,.text-error,.text-red-500,.text-red-600')).filter(e=>e.getClientRects().length).map(e=>e.innerText).join('\n'));
      let message=await errorText();let outcome='rejected-on-selection';
      if(!pattern.test(message)){
        await ui.button(/^(Thêm câu hỏi mới|Add Question|Điền từ \/ Ngắn|Short Answer)$/i);
        await ui.fill('input[placeholder^="Enter question text"],input[placeholder^="Nhập nội dung câu hỏi"]','Which fruit?');
        await ui.fill('input[placeholder$="renewable energy"],input[placeholder$="dummy text"],input[placeholder$="apple"],input[placeholder$="Apple"],input[placeholder$="Central Park"]','apple');
        await ui.button(/^(Lưu bản nháp|Save Draft)$/i);
        await ctx.driver.wait(async()=>{message=await errorText();if(pattern.test(message)){outcome='rejected-on-save';return true;}if(new URL(await ctx.driver.getCurrentUrl()).pathname==='/teacher/assignments'){outcome='persisted';return true;}return false;},120000,'Oversized audio must be rejected when selecting or saving');
      }
      const list=await ctx.pool.get('teacher',`/classes/${ctx.pool.class.id}/assignments?limit=100`);const actual=list.data.find(a=>a.title===resource.title);
      if(actual){Object.assign(resource,{id:actual.id,state:'CREATED'});await ctx.pool.journal();}
      const requests=await ctx.driver.executeScript('return (window.__srsNetwork||[]).slice(arguments[0])',before);
      await ctx.evidence('audio-size-rejected',{size,limit:50_000_000,outcome,message,persistedAssignment:actual,requests});
      assert.notEqual(outcome,'persisted','Oversized audio must not be saved as an assignment');assert.ok(!actual,'Invalid audio must not leave a saved assignment');assert.match(message,pattern);
    }else{
      await ctx.driver.wait(()=>ctx.driver.executeScript('return Array.from(document.querySelectorAll("audio")).some(a=>a.readyState>=1&&a.duration>0&&Number.isFinite(a.duration))'),60000,'Valid audio at/below 50 MB must load');
      await ctx.evidence('audio-size-accepted',{size,limit:50_000_000,audio:await ctx.driver.executeScript('const a=document.querySelector("audio");return {duration:a.duration,readyState:a.readyState}')});
      await ui.button(/^(Thêm câu hỏi mới|Add Question|Điền từ \/ Ngắn|Short Answer)$/i);
      await ui.fill('input[placeholder^="Enter question text"],input[placeholder^="Nhập nội dung câu hỏi"]','Which fruit?');
      await ui.fill('input[placeholder$="renewable energy"],input[placeholder$="dummy text"],input[placeholder$="apple"],input[placeholder$="Apple"],input[placeholder$="Central Park"]','apple');
      await ui.button(/^(Lưu bản nháp|Save Draft)$/i);
      await ctx.driver.wait(async()=>new URL(await ctx.driver.getCurrentUrl()).pathname==='/teacher/assignments',120000,'Large audio draft must finish saving');
      await created(ctx,resource,'DRAFT','LISTENING');

    }
  });
})),
ASG_009:requiredTitle(),
ASG_010:attemptLimit(-1),
ASG_011:attemptLimit(0),
ASG_014:reconciled.ASG_014,
ASG_015:reconciled.ASG_015,
ASG_016:teacher(async(ctx,ui)=>{const r=await reserve(ctx);await ctx.step('Đặt hạn nộp quá khứ; xuất bản phải bị từ chối',async()=>{await form(ctx,ui,r);await ui.date((await ctx.driver.findElements(By.css('input[type=datetime-local]')))[0],businessDateTime(-3));await ui.date((await ctx.driver.findElements(By.css('input[type=datetime-local]')))[1],businessDateTime(-1));await ui.button(/^(Giao bài tập|Create & Publish)$/i);await ui.error(/hạn|deadline|quá khứ|past/i);await ui.path('/teacher/assignments/create');});})
};

for(const [id,count] of [['ASG_012',1],['ASG_013',2]])cases[id]=teacher(async(ctx,ui)=>{const r=await reserve(ctx);await ctx.step(`Tạo nháp với số lần tối đa ${count}; đọc lại đúng số`,async()=>{await form(ctx,ui,r);await ui.fill('input[type=number][placeholder="1"]',count);await ui.button(/^(Lưu bản nháp|Save Draft)$/i);await ui.path('/teacher/assignments');const actual=await created(ctx,r,'DRAFT','WRITING');assert.equal(actual.maxSubmissions,count);});});
