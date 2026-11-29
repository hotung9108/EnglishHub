// One-time migration. Reads source; does not execute tests or contact services.
import {readFile,writeFile,mkdir,copyFile,readdir,stat} from 'node:fs/promises';
import {resolve,relative,dirname} from 'node:path';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const root=resolve(import.meta.dirname,'../../..');
const old=resolve(root,'test_reborn');
const require=createRequire(import.meta.url);
const {parse}=require(resolve(root,'frontend/node_modules/acorn'));
const archive='test/archive/test-reborn-20261117';
const read=async p=>readFile(resolve(root,p),'utf8');
const json=async p=>JSON.parse(await read(p));
const put=async(p,data)=>{await mkdir(dirname(resolve(root,p)),{recursive:true});await writeFile(resolve(root,p),typeof data==='string'?data:JSON.stringify(data,null,2)+'\n');};
const copies=[];
async function copy(from,to){assert(!copies.some(c=>c.to===to));await mkdir(dirname(resolve(root,to)),{recursive:true});await copyFile(resolve(root,from),resolve(root,to));const hash=createHash('sha256').update(await readFile(resolve(root,from))).digest('hex');assert.equal(hash,createHash('sha256').update(await readFile(resolve(root,to))).digest('hex'));copies.push({from,to,sha256:hash});}
const cat=await json('test_reborn/black-box/api/catalog.json');
const suites=[];
function requests(items){return(items||[]).reduce((n,i)=>n+(i.request?1:0)+requests(i.item),0);}
for(const s of cat.suites){const target=`test/api/review/${s.id}/collection.json`;await copy(`test_reborn/black-box/api/${s.collection}`,target);const c=await json(target);suites.push({id:s.id,title:s.suiteName,status:'NEEDS_REVIEW',role:s.role,legacyRequirements:s.useCases,requirementsStatus:'Legacy UC mapping must be checked against Group-04 before acceptance',requestCount:requests(c.item),collection:relative(resolve(root,'test/api'),resolve(root,target)).replaceAll('\\','/'),origin:`${archive}/black-box/api/${s.collection}`});}
await put('test/api/catalog.json',{status:'review-only',executionEnabled:false,source:'test_reborn; imported for review, not approved',suites});
await copy('test_reborn/bugs/templates/BUG_REPORT_TEMPLATE.md','test/docs/templates/BUG_REPORT_TEMPLATE.md');
await copy('test_reborn/docs/edge-cases-matrix.md','test/docs/review/legacy-edge-cases.md');
const cases=[];
const files=['admin/cases/account-lifecycle.spec.js','teacher/cases/assignment-flow.spec.js','teacher/cases/grading-flow.spec.js','student/cases/exam-taking.spec.js','student/cases/navigation-flow.spec.js'];
function walk(n,fn){if(!n||typeof n!=='object')return;fn(n);for(const v of Object.values(n))if(Array.isArray(v))v.forEach(x=>walk(x,fn));else if(v&&typeof v==='object')walk(v,fn);}
for(const f of files){const text=await read('test_reborn/black-box/e2e/'+f),ast=parse(text,{ecmaVersion:'latest',sourceType:'module',locations:true});let admin=0;const role=f.split('/')[0];
 const add=(id,title,n)=>{if(typeof title!=='string'||!id)return;assert(!cases.some(c=>c.id===id),id);cases.push({id,title,role,status:'NEEDS_SPEC_AND_DUPLICATE_REVIEW',origin:`${archive}/black-box/e2e/${f}`,line:n.loc.start.line});};
 walk(ast,n=>{
  if(n.type==='ObjectExpression'){const props=Object.fromEntries(n.properties.filter(p=>p.type==='Property'&&!p.computed).map(p=>[p.key.name||p.key.value,p.value]));if(props.id?.type==='Literal'&&props.title?.type==='Literal')add(props.id.value,props.title.value,n);}
  if(n.type==='CallExpression'&&n.callee.name==='test'&&role==='admin'&&n.arguments[0]?.type==='Literal')add(`ADM-${String(++admin).padStart(3,'0')}`,n.arguments[0].value,n);
  if(n.type==='CallExpression'&&n.callee.name==='add'&&role==='student'&&n.arguments[0]?.type==='Literal')add(`STU-${String(n.arguments[0].value).padStart(3,'0')}`,n.arguments[1]?.value,n);
  if(n.type==='VariableDeclarator'&&n.id.name==='definitions'&&role==='teacher')for(const e of n.init.elements)add(`TEA-${String(e.elements[0].value).padStart(3,'0')}`,e.elements[1].value,e);
 });
}
await put('test/docs/review/selenium-candidates.json',{status:'review-only',method:'Static AST extraction of active definitions only; comments/disabled definitions are not imported. No legacy tests were run.',cases});
const bugs=[];for(const entry of await readdir(resolve(old,'bugs/active'),{withFileTypes:true})){if(!entry.isDirectory())continue;const p=`test_reborn/bugs/active/${entry.name}/README.md`;let t;try{t=await read(p);}catch{continue;}bugs.push({id:entry.name.split('-').slice(0,3).join('-'),title:t.split(/\r?\n/).find(l=>l.startsWith('# '))?.slice(2)||entry.name,status:'HISTORICAL_NOT_REVERIFIED',origin:`${archive}/bugs/active/${entry.name}/README.md`});}
await put('test/docs/review/historical-bugs.json',{status:'history-only',note:'Folder name active and old OPEN status do not prove a current product defect.',bugs});
const edgeText=await read('test_reborn/docs/edge-cases-matrix.md');
const edges=edgeText.split(/\r?\n/).filter(l=>l.startsWith('| **')).map((line,n)=>{const c=line.split('|').slice(1,-1).map(s=>s.trim());return{id:`LEGACY-EDGE-${String(n+1).padStart(2,'0')}`,group:c[0],legacyRequirements:c[1],scenario:c[2],legacyExpected:c[3],legacyIssueReferences:c[4],status:'NEEDS_SPEC_AND_DUPLICATE_REVIEW'};});
await put('test/docs/review/edge-candidates.json',{status:'review-only',entries:edges});
await put('production_artifacts/test_reports/TEST_REBORN_CONSOLIDATION_2026-11-17/manifest.json',{backup:'D:/ki7/prj1/backups/test-reborn-before-consolidation-20261117/test-reborn-full.zip',archive,apiSuites:suites.length,apiRequests:suites.reduce((n,s)=>n+s.requestCount,0),legacySeleniumDefinitions:cases.length,historicalBugs:bugs.length,edgeCandidates:edges.length,copies});
console.log(JSON.stringify({apiSuites:suites.length,apiRequests:suites.reduce((n,s)=>n+s.requestCount,0),legacyCases:cases.length,historicalBugs:bugs.length,edgeCandidates:edges.length}));
