import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join, relative } from 'node:path';
import { readCheckpoint } from '../common/runner/checkpoint.js';
const root = fileURLToPath(new URL('../',import.meta.url));
const repo = fileURLToPath(new URL('../../../',import.meta.url));
const read = async p => JSON.parse(await readFile(join(root,p),'utf8'));
const progress=await readCheckpoint(join(root,'catalog/reviews/progress.json')),catalog=await read('catalog/cases.json');
const output=join(repo,'production_artifacts/test_reports/UC_REVIEW_2026-11-18');await mkdir(output,{recursive:true});
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=p=>relative(output,join(root,p)).replaceAll('\\','/');
const renderMarkdown = text => {
 const lines=text.split(/\r?\n/);let html='',table=false;
 for(const line of lines){
  if(/^\|/.test(line)){
   if(/^\|[\s:|-]+\|$/.test(line))continue;
   const cells=line.slice(1,-1).split(/(?<!\\)\|/).map(v=>esc(v.trim().replaceAll('\\|','|')));
   if(!table){html+='<div class="scroll"><table>';table=true;}
   html+='<tr>'+cells.map(c=>'<td>'+c+'</td>').join('')+'</tr>';continue;
  }
  if(table){html+='</table></div>';table=false;}
  const heading=line.match(/^(#{1,4})\s+(.*)$/);
  if(heading){const level=Math.min(heading[1].length+1,5);html+=`<h${level}>${esc(heading[2])}</h${level}>`;}
  else if(line.trim())html+=`<p>${esc(line)}</p>`;
 }
 if(table)html+='</table></div>';return html;
};
let rows='',reviews='';const inventory=[];
const labels={CHECKED:'Đã rà code',NOT_STARTED:'Chưa rà',COMPLETE_WITH_GAPS:'Đã chạy, còn khoảng trống',NOT_RUN_ENVIRONMENT_BLOCKED:'Chưa chạy: API bị chặn',RUNNING:'Đang chạy',COMPLETE:'Đã chạy đủ',INTERRUPTED:'Bị gián đoạn'};
const countsText=counts=>counts?Object.entries(counts).filter(([,n])=>n).map(([state,n])=>`${n} ${state}`).join(' · '):'Chưa có lượt chạy';
for(const item of progress.items){
 const cases=catalog.cases.filter(c=>c.requirement.match(/UC\d{3}/)?.[0]===item.uc&&!c.scopeExclusion);
 const reviewed=item.designStatus!=='NOT_STARTED';const entry={...item,currentCaseCount:cases.length,caseIds:cases.map(c=>c.id)};inventory.push(entry);
 if(reviewed){const markdown=await readFile(join(root,item.reviewFile),'utf8');reviews+=`<details id="${item.uc}"><summary>${esc(item.uc+' — '+item.title)}</summary>${renderMarkdown(markdown)}</details>`;}
 rows+=`<tr><td>${esc(item.uc)}</td><td>${esc(item.title)}</td><td style="white-space:nowrap">${item.baselineCaseCount} → ${cases.length}</td><td>${esc(labels[item.designStatus]||item.designStatus)}</td><td>${esc(labels[item.executionStatus]||item.executionStatus)}</td><td>${reviewed?`<a href="#${item.uc}">Rà soát</a>`:'Chưa rà'} ${item.latestRun?`<a href="${esc(link(item.latestRun+'/index.html'))}">Kết quả lịch sử</a>`:''}</td><td>${esc(countsText(item.latestCounts))}</td><td>Còn tình huống chưa phủ hoặc yêu cầu cần làm rõ; xem hồ sơ ${esc(item.uc)}.</td></tr>`;
}
const reviewed=inventory.filter(i=>i.designStatus!=='NOT_STARTED').length;
await writeFile(join(output,'progress.json'),JSON.stringify({generatedAt:new Date().toISOString(),...progress,currentTotalCases:catalog.total,items:inventory},null,2)+'\n');
await writeFile(join(output,'INDEX.html'),`<!doctype html><html lang="vi"><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><title>Rà soát Selenium theo UC</title><style>body{font:15px system-ui;margin:28px;color:#172b4d}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccd5df;padding:10px;text-align:left;vertical-align:top}th{background:#eaf0f7}a{margin-right:8px}p{max-width:1200px;overflow-wrap:anywhere}.scroll{overflow:auto}td:last-child{min-width:230px}details{margin:22px 0;padding:16px;border:1px solid #ccd5df}summary{font-size:20px;font-weight:600;cursor:pointer}</style><h1>Rà soát Selenium theo UC — 18/11/2026</h1><p>Tiến độ hồ sơ: ${reviewed}/35 UC. Catalog hiện có ${catalog.total} ca, gồm ${catalog.additionsTotal} ca bổ sung. Trạng thái chiến dịch: <strong>${esc(progress.campaignStatus)}</strong>.</p><p>CHECKED là đã kiểm tra thiết kế/code và harness, không phải PASS trên staging. COMPLETE_WITH_GAPS còn khoảng trống phải xử lý. Kết quả ở các fingerprint khác nhau giữ riêng; không cộng thành một lượt chạy. Các ca mới chưa thực thi không được tính PASS. API 530 là chặn môi trường, không phải lỗi sản phẩm. 70 ca NFR nằm ngoài đợt rà UC chức năng này.</p><p><a href="${esc(link('catalog/reviews/PLAN.md'))}">Kế hoạch</a><a href="progress.json">Checkpoint đầy đủ</a><a href="${esc(link('catalog/case-index.csv'))}">Danh mục case</a></p><div class="scroll"><table><thead><tr><th>UC</th><th>Chức năng</th><th>Số ca</th><th>Thiết kế/code</th><th>Thực thi</th><th>Tài liệu</th><th>Kết quả lượt gần nhất</th><th>Khoảng trống</th></tr></thead><tbody>${rows}</tbody></table></div><h2>Hồ sơ rà từng UC</h2>${reviews}</html>`);
console.log(output);
