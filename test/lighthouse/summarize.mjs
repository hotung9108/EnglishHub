import {readFile,writeFile,mkdir,readdir} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {targets,limitations} from './targets.mjs';
import {renderIndex,escapeHtml as h} from './config.mjs';
const arg=n=>process.argv.slice(2).find(a=>a.startsWith(`--${n}=`))?.slice(n.length+3);
const ids=(arg('runs')||'').split(',').filter(Boolean),id=arg('run-id');
if(!ids.length||!id||[...ids,id].some(x=>!/^[a-zA-Z0-9_-]+$/.test(x))||ids.includes(id))throw new Error('Use --runs=id1,id2 --run-id=combined-id');
const library=resolve(import.meta.dirname,'../reports/lighthouse'),out=join(library,'runs',id);await mkdir(out);
const sources=[];for(const source of ids)sources.push(JSON.parse(await readFile(join(library,'runs',source,'summary.json'),'utf8')));
const definitions=JSON.parse((await readFile(new URL('./audit-explanations.json',import.meta.url),'utf8')).replace(/^\uFEFF/,''));
const latest=new Map(),attempts=[];
for(const s of sources)for(const r of s.results){
 if(!targets.some(t=>t.id===r.id))continue;
 const canonical=targets.find(t=>t.id===r.id);
 const item={...r,label:canonical.label,originalUc:r.uc,uc:canonical.uc,requirements:canonical.requirements,metadataNote:'UC references reconciled against final SRS PDF; original metadata preserved in source run',sourceRun:s.runId,sourceSha256:s.sourceSha256};
 for(const k of ['report','json','screenshot'])if(item[k])item[k]='../'+s.runId+'/'+item[k];
 if(r.json){const lhr=JSON.parse(await readFile(join(library,'runs',s.runId,r.json),'utf8'));item.browserEvidence=lhr.environment?.hostUserAgent;if(r.browserName==='edge'&&!item.browserEvidence?.includes('Edg/'))throw new Error('Edge evidence mismatch');}
 attempts.push({...item});latest.set(r.browserName+'/'+r.id,item);
}
const results=[];for(const browserName of ['chrome','edge'])for(const t of targets)results.push(latest.get(browserName+'/'+t.id)||{id:t.id,label:t.label,browserName,role:t.role,uc:t.uc,requirements:t.requirements,status:'NOT_RUN',error:'No result in selected runs'});
const summary={...sources[0],runId:id,startedAt:sources[0].startedAt,finishedAt:sources.at(-1).finishedAt,generatedAt:new Date().toISOString(),scope:'Combined Lighthouse snapshots; latest result per target/browser, preserved historical attempts',limitations,sourceRuns:ids,results,attempts,cleanup:{errors:sources.flatMap(s=>s.cleanup.errors.map(e=>({sourceRun:s.runId,error:e}))),remaining:sources.flatMap(s=>s.cleanup.remaining.map(r=>({...r,sourceRun:s.runId})))}};
const findings=new Map();for(const r of results)for(const f of r.failures||[]){const item=findings.get(f.id)||{id:f.id,title:f.title,explanation:definitions[f.id]||null,requiresSrsReview:true,affected:[]};item.affected.push({page:r.id,browser:r.browserName,report:r.report});findings.set(f.id,item);}
const counts={expected:results.length,audited:results.filter(r=>r.status==='AUDITED').length,errors:results.filter(r=>r.status==='ERROR').length,notRun:results.filter(r=>r.status==='NOT_RUN').length,historicalAttempts:attempts.length,uniqueAuditTypes:findings.size};summary.counts=counts;
await writeFile(join(out,'summary.json'),JSON.stringify(summary,null,2));await writeFile(join(out,'findings.json'),JSON.stringify([...findings.values()],null,2));await writeFile(join(out,'plan.json'),JSON.stringify({sources:ids,targets:targets.map(({id,label,role,uc,requirements})=>({id,label,role,uc,requirements})),browsers:['chrome','edge'],note:'Original pre-execution plans remain in source runs; this is a consolidation manifest.'},null,2));
let html=renderIndex(summary);
const extra=`<h2>Kết quả tổng hợp</h2><p>${counts.audited}/${counts.expected} lượt audit; ${counts.errors} lỗi công cụ; ${counts.notRun} chưa chạy. ${targets.length} màn hình/trạng thái × 2 trình duyệt. ${counts.historicalAttempts} lần thử được giữ nguyên.</p><p>Báo cáo tổng hợp nhiều lượt chạy: ${ids.map(s=>`<a href="../${h(s)}/index.html">${h(s)}</a>`).join(' · ')}. Mỗi kết quả dẫn về đúng HTML/JSON/ảnh của lượt gốc. Lượt chạy lại chỉ thay kết quả được chọn ở đây, không ghi đè lịch sử.</p><h2>Phát hiện cần đối chiếu SRS</h2><p>Các dòng dưới là loại audit kỹ thuật; không phải số bug sản phẩm đã xác nhận.</p><ul>${[...findings.values()].map(f=>`<li><strong>${h(f.explanation?.title||f.id)}</strong> (${h(f.id)}): ${f.affected.length} lượt bị ảnh hưởng. ${h(f.explanation?.meaning||f.title)}<br><em>${h(f.explanation?.srs||'Cần rà yêu cầu')}</em></li>`).join('')}</ul><p><a href="findings.json">Danh sách phát hiện</a></p><label>Tìm màn hình, UC, vai trò: <input id="search" type="search"></label><script>document.addEventListener('DOMContentLoaded',()=>{const q=document.querySelector('#search'),rows=[...document.querySelectorAll('table tr')].slice(1);q.addEventListener('input',()=>{for(const r of rows)r.hidden=!r.innerText.toLocaleLowerCase('vi').includes(q.value.toLocaleLowerCase('vi'));});});</script>`;
html=html.replace('<div class="table">',extra+'<div class="table">');await writeFile(join(out,'index.html'),html);
const runs=[];for(const d of await readdir(join(library,'runs'),{withFileTypes:true}))if(d.isDirectory())try{runs.push(JSON.parse(await readFile(join(library,'runs',d.name,'summary.json'),'utf8')));}catch{}
await writeFile(join(library,'index.html'),`<!doctype html><html lang="vi"><meta charset="utf-8"><title>Lighthouse</title><body style="font:16px system-ui;margin:32px"><h1>Lịch sử Lighthouse</h1><ul>${runs.sort((a,b)=>b.startedAt.localeCompare(a.startedAt)).map(s=>`<li><a href="runs/${h(s.runId)}/index.html">${h(s.runId)}</a> — ${s.results.filter(r=>r.status==='AUDITED').length}/${s.results.length} audit</li>`).join('')}</ul><a href="../index.html">Kho báo cáo chung</a></body></html>`);
console.log(JSON.stringify(counts));console.log(out);
