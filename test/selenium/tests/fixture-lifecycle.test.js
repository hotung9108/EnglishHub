import assert from 'node:assert/strict';
import test from 'node:test';
import {customAssignment} from '../common/flows/comprehensive-support.js';

function environment(){
 let state='DRAFT';const transitions=[];
 const pool={prefix:'Fixture',class:{id:1},resources:[],journal:async()=>{},
  request:async(role,method,path,body)=>{
   if(method==='POST'&&path==='/classes/1/assignments')return {id:2};
   if(method==='POST'&&path==='/assignments/2/modules')return {id:3};
   if(method==='PATCH'&&path==='/assignments/2/status'){
    assert.ok((state==='DRAFT'&&body.status==='PUBLISHED')||(state==='PUBLISHED'&&body.status==='CLOSED'),'Fixture must obey the backend lifecycle');
    state=body.status;transitions.push(state);return {};
   }
   throw Error('Unexpected request '+method+' '+path);
  },get:async()=>({id:2,status:state})};
 return {ctx:{pool},transitions};
}
test('a closed assignment fixture traverses publication first and persists CLOSED',async()=>{
 const {ctx,transitions}=environment();
 const item=await customAssignment(ctx,{status:'CLOSED',modules:[{skill:'WRITING'}]});
 assert.equal(item.status,'CLOSED');assert.deepEqual(transitions,['PUBLISHED','CLOSED']);
});
test('a draft fixture remains unpublished',async()=>{
 const {ctx,transitions}=environment();
 const item=await customAssignment(ctx,{status:'DRAFT',modules:[{skill:'WRITING'}]});
 assert.equal(item.status,'DRAFT');assert.deepEqual(transitions,[]);
});
