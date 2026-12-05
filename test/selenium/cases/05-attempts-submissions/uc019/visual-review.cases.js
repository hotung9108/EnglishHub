import assert from 'node:assert/strict';
import {By} from 'selenium-webdriver';
import {scenario} from '../../../common/ui/ui.js';
import {start,answer,attempts} from '../../../common/flows/support/student/attempts.js';

export const cases={},definitions=[];
for(const answered of [1,3]){
 const blank=4-answered,id=`VIS_UC019_WARNING_${blank}_EMPTY`;
 definitions.push({id,title:`UC019 — cảnh báo chính xác ${blank}/4 câu Nghe còn trống; tiếp tục làm bài`,requirement:'UC019',priority:'Cao',technique:'Phân lớp tương đương + Giá trị biên',requirementDecisionIds:['SRS-UC019'],precondition:'Student thuộc lớp; Listening PUBLISHED có audio hợp lệ và4câu; chưa có lượt nộp.',testData:`Tổng4câu, trả lời${answered}, còn trống${blank}; đáp án apple.`,steps:'1. Mở phần Nghe qua UI. 2. Nhập các câu trả lời và chuyển câu bằng nút thật. 3. Bấm hoàn thành. 4. Chụp hộp cảnh báo. 5. Chọn tiếp tục làm bài. 6. Kiểm giữ câu trả lời và chưa nộp chính thức.',expected:`Modal nêu đúng${blank}câu chưa trả lời, không lấy số câu đã trả lời. Chọn tiếp tục đóng modal, giữ câu trả lời đã nhập và không tạo bài nộp hoàn tất. Không áp expected này cho trường hợp bỏ trống toàn bộ.`,sourceReferences:{srs:'test/requirements/sources/final-srs-2026-11-21/text.txt',uc:'UC019 dòng phụ cảnh báo số lượng câu còn trống',gap:'UC019-ALTERNATIVE'},qaseId:null});
 cases[id]=scenario('student',async(ctx,ui,{item})=>{
  await ctx.step('Mở phần Nghe với4câu và dữ liệu thuộc đúng lớp',async()=>{await start(ctx,ui,item);});
  for(let n=0;n<answered;n++)await ctx.step(`Nhập câu Nghe ${n+1}/${answered}`,async()=>{await answer(ctx,ui,item,'apple');if(n<answered-1)await ui.button(/^Câu sau$/i);});
  await ctx.step(`Bấm hoàn thành; cảnh báo đúng${blank}câu trống`,async()=>{
   await ui.button(/^Hoàn thành & Nộp phần Nghe$/i);
   const modal=await ui.visible('[role=dialog]');const text=await modal.getText();
   await ctx.evidence('unanswered-warning',{total:4,answered,blank,text});
   assert.match(text,new RegExp(`(?:còn|trống)\\s*${blank}\\s*câu`,'i'));
   const list=await attempts(ctx,item);assert.equal(list.length,1);assert.equal(list[0].submittedAt??null,null);assert.equal(list[0].status,'IN_PROGRESS');
  });
  await ctx.step('Tiếp tục làm bài; đóng modal và giữ đúng dữ liệu đã nhập',async()=>{
   await ui.button(/^Tiếp tục làm bài$/i,'[role=dialog]');
   await ctx.driver.wait(async()=>{for(const e of await ctx.driver.findElements(By.css('[role=dialog]')))if(await e.isDisplayed())return false;return true;},10000,'Warning must close by its real continue button');
   const retained=[];
   for(let n=answered;n>=1;n--){
    const value=await(await ui.visible('.exam-short-answer-input')).getAttribute('value');
    assert.equal(value,'apple',`Answer ${n} must remain after cancelling submission`);retained.push({question:n,value});
    if(n>1)await ui.button(/^Câu trước$/i);
   }
   await ctx.evidence('preserved-answer-fields',retained);
   const list=await attempts(ctx,item);assert.equal(list.length,1);assert.equal(list[0].submittedAt??null,null);assert.equal(list[0].status,'IN_PROGRESS');
   await ctx.evidence('continue-without-submission',list);
  });
 },async ctx=>({item:await ctx.pool.assignment('LISTENING',{questions:4})}));
}

const allBlankId='VIS_UC019_ALL_BLANK_BLOCKED';
definitions.push({
 id:allBlankId,
 title:'UC019 — bỏ trống toàn bộ 4/4 câu Nghe: chỉ hiện hộp thoại cảnh báo và không cho nộp bài',
 requirement:'UC019',
 priority:'Cao',
 technique:'Phân lớp tương đương + Bảng quyết định',
 requirementDecisionIds:['SRS-UC019','DEC-LISTENING-ALL-BLANK-NO-SUBMIT'],
 precondition:'Student thuộc lớp; Listening PUBLISHED có audio hợp lệ và 4 câu; chưa có lượt nộp.',
 testData:'Tổng 4 câu, trả lời 0, bỏ trống toàn bộ 4 câu.',
 steps:'1. Mở phần Nghe qua UI. 2. Không nhập bất kỳ câu trả lời nào (0/4). 3. Bấm Hoàn thành & Nộp phần Nghe. 4. Chụp hộp thoại cảnh báo. 5. Kiểm tra hộp thoại chỉ cảnh báo và không cho phép nộp bài (trạng thái giữ IN_PROGRESS, submittedAt = null).',
 expected:'Theo quyết định Q7 (DEC-LISTENING-ALL-BLANK-NO-SUBMIT): khi bỏ trống toàn bộ 4/4 câu Nghe, hệ thống chỉ hiển thị hộp thoại cảnh báo và không cho phép nộp bài; bài làm phải giữ nguyên trạng thái IN_PROGRESS (submittedAt = null).',
 sourceReferences:{srs:'test/requirements/sources/final-srs-2026-11-21/text.txt',uc:'UC019 cảnh báo bỏ trống toàn bộ theo chốt Q7',decision:'DEC-LISTENING-ALL-BLANK-NO-SUBMIT',github:'https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7405796929'},
 qaseId:null
});
cases[allBlankId]=scenario('student',async(ctx,ui,{item})=>{
 await ctx.step('Mở phần Nghe với 4 câu và không nhập câu trả lời nào',async()=>{
  await start(ctx,ui,item);
 });
 let feedbackKind='',feedbackText='';
 await ctx.step('Bấm Hoàn thành & Nộp phần Nghe khi bỏ trống toàn bộ 4/4 câu',async()=>{
  await ui.button(/^Hoàn thành & Nộp phần Nghe$/i);
  await ctx.driver.wait(async()=>{
   for(const el of await ctx.driver.findElements(By.css('[role=dialog],.tad-modal-overlay,.modal-overlay'))){
    if(await el.isDisplayed()){feedbackKind='dialog';feedbackText=(await el.getText()).trim();return true;}
   }
   for(const el of await ctx.driver.findElements(By.css('[role=alert],[role=status],.eh-toast-item,.tad-toast'))){
    if(await el.isDisplayed()){
     const t=(await el.getText()).trim();
     if(/Vui lòng trả lời ít nhất một câu hỏi|chưa trả lời|còn.*câu|trống/i.test(t)){feedbackKind='toast';feedbackText=t;return true;}
    }
   }
   return false;
  },10000,'Expected warning dialog or alert toast when submitting all-blank Listening');
  await ctx.evidence('all-blank-warning',{total:4,answered:0,blank:4,kind:feedbackKind,text:feedbackText});
  assert.match(feedbackText,/Vui lòng trả lời ít nhất một câu hỏi|(?:còn|trống|chưa trả lời)\s*4\s*câu|chưa trả lời câu nào/i,'Cảnh báo phải nêu rõ cần trả lời câu hỏi hoặc 4 câu trống');
 });
 await ctx.step('Xác nhận không cho phép nộp bài khi bỏ trống toàn bộ',async()=>{
  if(feedbackKind==='dialog'){
   const scope='[role=dialog],.tad-modal-overlay,.modal-overlay';
   const buttons=await ctx.driver.findElements(By.css(`:is(${scope}) button`));
   const buttonStates=[];
   let submitButton=null;
   for(const b of buttons){
    const displayed=await b.isDisplayed();
    const enabled=await b.isEnabled();
    const text=(await b.getText()).trim();
    buttonStates.push({text,displayed,enabled});
    if(displayed&&/^(Nộp bài|Vẫn nộp|Xác nhận|Xác nhận nộp|Nộp luôn|Submit)/i.test(text))submitButton=b;
   }
   await ctx.evidence('all-blank-dialog-buttons',buttonStates);
   if(submitButton&&await submitButton.isEnabled()){
    await ui.click(submitButton);
    await new Promise(r=>setTimeout(r,2500));
    const afterClick=await attempts(ctx,item);
    await ctx.evidence('all-blank-after-dialog-submit-click',afterClick);
    const submitted=afterClick.some(s=>s.status!=='IN_PROGRESS'||!!s.submittedAt);
    assert.equal(submitted,false,'Q7 (DEC-LISTENING-ALL-BLANK-NO-SUBMIT): Giao diện vẫn cho phép nộp bài Nghe khi bỏ trống toàn bộ 4/4 câu');
   }else{
    await ui.button(/^(Tiếp tục làm bài|Đóng|Hủy|Quay lại|Cancel|Close)$/i,scope);
   }
  }
  const list=await attempts(ctx,item);
  await ctx.evidence('all-blank-blocked-no-submit',list);
  assert.equal(list.length,1);
  assert.equal(list[0].status,'IN_PROGRESS');
  assert.equal(list[0].submittedAt??null,null);
 });
},async ctx=>({item:await ctx.pool.assignment('LISTENING',{questions:4})}));
