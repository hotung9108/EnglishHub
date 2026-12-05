import assert from 'node:assert/strict';
import test from 'node:test';
import { exactStudentResult } from '../common/flows/deep-evidence.js';

const data={submissionId:42,submissionModuleId:43,item:{id:44,moduleId:45}};
function fixture({score='8.5',text='Exact feedback',status='GRADED',studentId=99,gradingStatus='COMPLETED',savedScore=8.5}={}) {
  const ctx={result:{},driver:{navigate:()=>({refresh:async()=>{}})},pool:{users:{student:{id:99}},get:async()=>({id:42,studentId,assignmentId:44,status,modules:[{id:43,moduleId:45,grading:{status:gradingStatus,finalScore:savedScore,finalFeedback:'Exact feedback'}}]})},evidence:async()=>{}};
  const ui={login:async()=>{},open:async()=>{},ready:async()=>{},text:async selector=>selector==='.result-score-number'?score:text};
  return {ctx,ui};
}
test('grade verification rejects an unrelated graded page without the expected score',async()=>{
  const {ctx,ui}=fixture({score:'7',text:'Đã chấm Exact feedback'});
  await assert.rejects(exactStudentResult(ctx,ui,data,8.5,'Exact feedback'),assert.AssertionError);
});
test('grade verification rejects missing feedback even when the score matches',async()=>{
  const {ctx,ui}=fixture({text:'Other feedback'});
  await assert.rejects(exactStudentResult(ctx,ui,data,8.5,'Exact feedback'),assert.AssertionError);
});
test('completed grade with SUBMITTED parent records observational evidence without blocking PASS (Q9)',async()=>{
  const {ctx,ui}=fixture({status:'SUBMITTED'});
  const saved=await exactStudentResult(ctx,ui,data,8.5,'Exact feedback');
  assert.equal(saved.status,'SUBMITTED');
  assert.equal(ctx.result.parentStatusObservations[0].issue,480);
  assert.equal(ctx.result.parentStatusObservations[0].decisionId,'DEC-PARENT-SUBMISSION-STATUS-OBSERVATIONAL');
  assert.ok(!ctx.result.pendingOracleReviews?.length);
});

test('visible score cannot conceal a pending grade or another student identity',async()=>{
  for(const options of [{gradingStatus:'AI_GRADED'},{studentId:98},{savedScore:7}]){
    const {ctx,ui}=fixture(options);
    await assert.rejects(exactStudentResult(ctx,ui,data,8.5,'Exact feedback'),assert.AssertionError);
  }
});
