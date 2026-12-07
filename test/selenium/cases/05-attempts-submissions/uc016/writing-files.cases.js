import assert from 'node:assert/strict';
import {By} from 'selenium-webdriver';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {student,start,submit,verifySubmitted,attempts} from '../../../common/flows/support/student/attempts.js';
const fixture=name=>fileURLToPath(new URL('../../../fixtures/requirements/'+name,import.meta.url));
const validatedPdf=name=>fileURLToPath(new URL('../../../fixtures/visual-20261203/'+name,import.meta.url));
export const cases={};
const specs=[...[-1,0,1].map(offset=>({id:'WRT_FILE_SIZE_'+({[-1]:'BELOW',0:'AT',1:'ABOVE'}[offset]),format:'pdf',words:30,size:10_000_000+offset})),...['pdf'].flatMap(format=>[0,19,20,21].map(words=>({id:`WRT_${format.toUpperCase()}_WORDS_${words}`,format,words}))),...[20,21].map(words=>({id:`WRT_DOCX_WORDS_${words}`,format:'docx',words})),...['txt','doc','pdf','docx'].map(format=>({id:'WRT_FILE_FORMAT_'+format.toUpperCase(),format,words:30}))];
for(const spec of specs)cases[spec.id]=student(async(ctx,ui,{item})=>{
 await ctx.step(`Writing ${spec.format}: ${spec.words} từ${spec.size?', '+spec.size+' byte':''}`,async()=>{
  await start(ctx,ui,item);
  const file=spec.format==='pdf'?validatedPdf(spec.size?`writing-size-${spec.size}.pdf`:`writing-${spec.words}.pdf`):fixture(`writing-${spec.words}.${spec.format}`);
  const bytes=await readFile(file);
  if(spec.size)assert.equal(bytes.length,spec.size,'Boundary fixture must have the exact advertised size');
  await ctx.evidence('writing-input-fixture',{spec,file,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex'),validation:spec.format==='pdf'?'test/selenium/fixtures/visual-20261203/manifest.json':null});
  const rejected=spec.size>10_000_000||(['pdf','docx'].includes(spec.format)&&spec.words<=20);
  const before=await ctx.driver.executeScript('return (window.__srsNetwork||[]).length');
  await(await ctx.driver.findElement(By.css('input[type=file]'))).sendKeys(file);
  if(rejected){
   const pattern=spec.size?/10\s*(?:MB|Mb)|kích thước|dung lượng|size|too large/i:/20|từ|word|rỗng|empty|nội dung|text/i;
   const errorText=()=>ctx.driver.executeScript(`return Array.from(document.querySelectorAll('[role=alert],.eh-toast-item,main div:has(>svg.lucide-circle-alert):has(>span),main div:has(>svg.lucide-alert-circle):has(>span),.writing-error-message,.writing-error,.text-error,.text-red-500,.text-red-600')).filter(e=>e.getClientRects().length).map(e=>e.innerText).join('\\n')`);
   let message=await errorText(),submitError;
   if(!pattern.test(message)){
     try{await submit(ctx,ui,item);}catch(error){if(error.name!=='TimeoutError')throw error;submitError=error;}
     message=await errorText();
   }
   const list=await attempts(ctx,item);const finalized=list.filter(s=>s.submittedAt||['SUBMITTED','GRADED'].includes(s.status));
   const requests=await ctx.driver.executeScript('return (window.__srsNetwork||[]).slice(arguments[0])',before);
   await ctx.evidence('writing-invalid-file',{spec,attempts:list,finalized,message,requests,submitError:submitError?.message});
   assert.equal(finalized.length,0,'Invalid document was accepted through final assignment confirmation');
   if(submitError&&!pattern.test(message))throw submitError;
   assert.match(message,pattern,'Rejection must explain the invalid file');

  }else{await submit(ctx,ui,item);const result=await verifySubmitted(ctx,item);const module=result.modules.find(m=>m.moduleId===item.moduleId);assert.ok(module?.id);const stored=await ctx.pool.get('student',`/submission-modules/${module.id}`);await ctx.evidence('writing-valid-file',{spec,result,stored});assert.ok(stored.answers?.some(a=>a.docStorageKey&&a.docUploadStatus==='READY'),'Uploaded document must persist with READY status on this exact module');}
 });
});
