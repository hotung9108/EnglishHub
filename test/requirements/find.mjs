import {readFile} from 'node:fs/promises';

const query=process.argv.slice(2).filter(x=>x!=='--sources').join(' ').trim().toLocaleLowerCase('vi');
const registry=JSON.parse(await readFile(new URL('./approved.json',import.meta.url),'utf8'));
const pending=JSON.parse(await readFile(new URL('./pending.json',import.meta.url),'utf8'));
if(query==='pending'){
  console.log(JSON.stringify(pending,null,2));
}else{
  const matches=registry.rules.filter(r=>!query||JSON.stringify({id:r.id,title:r.title,uc:r.uc,rule:r.rule,cases:r.cases,manualCases:r.manualCases,sources:r.sources}).toLocaleLowerCase('vi').includes(query));
  console.log(JSON.stringify({updatedAt:registry.updatedAt,refs:registry.refs,totalMatches:matches.length,rules:matches.slice(0,query?30:10).map(r=>({...r,sources:r.sources.map(id=>{const s=registry.sources[id];return {id,title:s.title,url:s.url,path:s.path,state:s.state,reviewDecision:s.reviewDecision,date:s.date,mergeCommit:s.mergeCommit,...(process.argv.includes('--sources')?{excerpt:s.text.slice(0,3000),comments:s.comments}: {})}})}))},null,2));
}
