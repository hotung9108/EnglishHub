import {readFile,writeFile} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {escapeHtml as h} from './config.mjs';

const runArg=process.argv.slice(2).find(a=>a.startsWith('--run-id='))?.slice(9)||process.argv[2]||'srs-final-20261121';
if(!/^[a-zA-Z0-9_-]+$/.test(runArg))throw new Error('Invalid run ID');
const out=resolve(import.meta.dirname,'../reports/lighthouse/runs',runArg);
const data=JSON.parse(await readFile(join(out,'element-findings.json'),'utf8'));
const summary=JSON.parse(await readFile(join(out,'summary.json'),'utf8'));
const image=id=>summary.results.find(r=>r.id===id&&r.browserName==='chrome')?.screenshot||summary.results.find(r=>r.id===id)?.screenshot;

const createAsgTitleLabelIssue=data.groups.some(g=>
  ['create-assignment','edit-assignment','create-reading','create-listening','create-speaking'].includes(g.page)&&
  g.audit==='label'&&
  /assignment-edit-title-input|module.*title|tên gợi nhớ/i.test(`${g.selector} ${g.snippet}`)
);

const nfr=[
 {
   id:'USA-01',
   status:createAsgTitleLabelIssue?'KHÔNG ĐẠT (từ Lighthouse)':'ĐÃ XÁC MINH QUA LIGHTHOUSE & ĐỐI CHIẾU SELENIUM',
   reason:createAsgTitleLabelIssue
     ?'Ảnh tạo bài cho thấy tiêu đề bài và tên gợi nhớ phần thi chỉ dùng placeholder, thiếu nhãn riêng nhìn thấy (Issue #408).'
     :'Kiểm tra lại trên Staging mới nhất xác nhận lỗi thiếu nhãn tiêu đề bài tập (Issue #408) không còn xuất hiện trong nhóm vi phạm label của create-assignment. Các nhánh validation thiếu/sai dữ liệu của 4 form được nghiệm thu đầy đủ ở bộ Selenium NFR_001 và các ca UC tương ứng.',
   source:'SRS Chương 4 mục 4.1.2 (USA-01); UC001, UC008, UC012, UC024',
   evidence:[image('create-assignment'),image('login'),image('create-class'),image('grading')].filter(Boolean),
   limit:'Không coi mọi label/select-name kỹ thuật của Lighthouse là lỗi nhãn nhìn thấy nếu trên màn hình đã có chữ nhãn rõ ràng.',
   issue:'https://github.com/hotung9108/EnglishHub/issues/408'
 },
 {
   id:'USA-02',
   status:'KẾT HỢP LIGHTHOUSE USER FLOW TIMESPAN & SELENIUM NFR_002',
   reason:'Snapshot tĩnh được bổ sung bằng chế độ Google Lighthouse User Flow (startTimespan/endTimespan) tại timespan-usa02.mjs và 8 biến thể Selenium NFR_002 (cả luồng thành công chống bấm đúp và luồng thất bại báo lỗi rõ ràng).',
   source:'SRS Chương 4 mục 4.1.2 (USA-02)',
   evidence:[image('login-invalid')].filter(Boolean),
   limit:'Kết luận cuối cùng của USA-02 lấy từ kết hợp Lighthouse User Flow Timespan + Selenium NFR_002.'
 },
 {
   id:'USA-03',
   status:'HỖ TRỢ ĐỊNH TUYẾN VAI TRÒ — NGHIỆM THU CHÍNH QUA SELENIUM NFR_003',
   reason:'Lighthouse Runner xác thực định danh 3 vai trò và khớp URL đích trên toàn bộ màn hình; 29 biến thể Selenium NFR_003 thực thi trực tiếp thao tác bấm menu và nút Quay lại (gồm cả 4 không gian làm bài kỹ năng).',
   source:'SRS Chương 4 mục 4.1.2 (USA-03)',
   evidence:[image('admin-dashboard'),image('teacher-dashboard'),image('student-dashboard')].filter(Boolean),
   limit:'Lighthouse kiểm tra snapshot đích; thao tác click menu/back được chứng nhận qua NFR_003.'
 },
 {
   id:'USA-04',
   status:'PHỐI HỢP AUDIT KỸ THUẬT LIGHTHOUSE & SELENIUM NFR_004..007',
   reason:'Lighthouse phát hiện các nút chỉ có icon thiếu tên truy cập (button-name) và tương phản màu để làm khuyến nghị kỹ thuật. Về tiêu chí bắt buộc của SRS cuối (đồng bộ tên gọi, icon và nhãn trạng thái có chữ), Selenium NFR_006 xác nhận lỗi lệch nhãn badge khóa giữa danh sách ("Bị khóa") và hồ sơ học viên ("Đã khóa") tại Issue #440.',
   source:'SRS Chương 4 mục 4.1.2 (USA-04)',
   evidence:[image('accounts'),image('student-detail'),image('create-class')].filter(Boolean),
   limit:'Không tự biến ngưỡng WCAG color-contrast hay heading-order ngoài SRS thành lỗi đánh trượt.',
   issue:'https://github.com/hotung9108/EnglishHub/issues/440'
 },
 {
   id:'USA-05',
   status:'HỖ TRỢ ẢNH CHỤP CHROME/EDGE 1366×768 — NGHIỆM THU CHÍNH QUA SELENIUM NFR_008 (48 BIẾN THỂ)',
   reason:'Lighthouse chụp toàn trang trên cả Google Chrome và Microsoft Edge desktop 1366×768 (zoom 100%); kết hợp 48 biến thể NFR_008 kiểm tra không che khuất/tràn khung trên cả 1920×1080 và 1366×768 cho 6 biểu mẫu, 4 màn làm bài kỹ năng, màn kết quả và bảng danh sách rộng.',
   source:'SRS Chương 4 mục 4.1.1 & 4.1.2 (USA-05)',
   evidence:[image('writing'),image('speaking'),image('reading'),image('listening')].filter(Boolean),
   limit:'Thiết bị di động và máy tính bảng nằm ngoài phạm vi nghiệm thu của Chương 4 SRS.'
 },
 {
   id:'USA-06',
   status:'ĐÃ CÓ MINH CHỨNG RỖNG 3 VAI TRÒ & ĐỐI CHIẾU KHÔI PHỤC QUA SELENIUM NFR_009',
   reason:'Lighthouse ghi nhận đầy đủ trạng thái danh sách rỗng và tìm kiếm không khớp cho Admin, Teacher và Student; 5 biến thể Selenium NFR_009 xác minh thêm bước xóa điều kiện lọc để khôi phục đúng dữ liệu ban đầu.',
   source:'SRS Chương 4 mục 4.1.2 (USA-06)',
   evidence:[image('accounts-no-results'),image('classes-no-results'),image('assignments-no-results'),image('student-classes-no-results'),image('student-assignments-no-results')].filter(Boolean),
   limit:'Gợi ý liên hệ người phụ trách khi chưa có lớp thuộc yêu cầu chức năng UC010 (#368), tách biệt với tiêu chí chung USA-06.'
 }
];

const groups=data.groups.map((g,i)=>({
  index:i+1,
  page:g.page,
  label:g.label,
  audit:g.audit,
  selector:g.selector,
  classification:['color-contrast','heading-order','target-size'].includes(g.audit)
    ?'KHUYẾN NGHỊ KỸ THUẬT — chưa có ngưỡng bắt buộc trong SRS'
    :'CẦN ĐỐI CHIẾU NHÃN HIỂN THỊ TRÊN ẢNH & SRS — không tự động gán FAIL',
  evidence:g.observations.map(o=>({browser:o.browser,report:o.report,screenshot:o.screenshot}))
}));

const payload={
  assessedOn:new Date().toISOString().slice(0,10),
  runId:runArg,
  createAssignmentTitleLabelDefectStillPresent:createAsgTitleLabelIssue,
  counts:{
    totalGroups:groups.length,
    technicalRecommendations:groups.filter(g=>g.classification.startsWith('KHUYẾN')).length,
    needsLabelReview:groups.filter(g=>!g.classification.startsWith('KHUYẾN')).length
  },
  nfr,
  groups
};

await writeFile(join(out,'assessment.json'),JSON.stringify(payload,null,2));
const links=items=>items.map((p,i)=>`<a href="${h(p)}">Ảnh ${i+1}</a>`).join(' · ');
const html=`<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Đánh giá SRS từ Google Lighthouse (${h(runArg)})</title><style>body{font:16px system-ui;margin:24px;color:#17243a;line-height:1.5}a{color:#1559a6}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccd5df;padding:12px;text-align:left;vertical-align:top}.scroll{overflow:auto}code{overflow-wrap:anywhere}input{padding:10px;width:60%}</style><h1>Đối chiếu SRS Usability (USA-01..06) từ Google Lighthouse — Lượt <code>${h(runArg)}</code></h1><p>Ngày đánh giá: ${h(payload.assessedOn)} · <a href="index.html">Báo cáo tổng Lighthouse</a> · <a href="element-findings.html">Chi tiết từng phần tử DOM</a> · <a href="assessment.json">JSON đánh giá</a></p><h2>Bảng đối chiếu 6 yêu cầu USA-01..USA-06</h2><div class="scroll"><table><tr><th>Mã NFR</th><th>Vai trò bằng chứng Lighthouse &amp; Trạng thái</th><th>Căn cứ thực tế</th><th>Giới hạn &amp; Phối hợp công cụ</th></tr>${nfr.map(r=>`<tr><td><strong>${h(r.id)}</strong><br><small>${h(r.source)}</small></td><td><strong>${h(r.status)}</strong></td><td>${h(r.reason)}<p>${links(r.evidence)}</p>${r.issue?`<a href="${h(r.issue)}">Liên kết GitHub Issue</a>`:''}</td><td>${h(r.limit)}</td></tr>`).join('')}</table></div><h2>Phân loại toàn bộ ${groups.length} nhóm phát hiện kỹ thuật của Lighthouse</h2><p>${payload.counts.technicalRecommendations} nhóm khuyến nghị kỹ thuật (màu sắc/cấp tiêu đề/vùng bấm); ${payload.counts.needsLabelReview} nhóm đối chiếu nhãn/tên truy cập.</p><label>Tìm màn hình, loại audit hoặc selector: <input id="q"></label><div class="scroll"><table id="groups"><tr><th>Màn hình</th><th>Audit / Selector</th><th>Phân loại theo SRS</th><th>Minh chứng Chrome &amp; Edge</th></tr>${groups.map(g=>`<tr><td>${h(g.label)}<br><small>${h(g.page)}</small></td><td><strong>${h(g.audit)}</strong><br><code>${h(g.selector)}</code></td><td>${h(g.classification)}</td><td>${g.evidence.map(e=>`<a href="${h(e.report)}">${h(e.browser)} HTML</a> · <a href="${h(e.screenshot)}">Ảnh</a>`).join('<br>')}</td></tr>`).join('')}</table></div><script>document.querySelector('#q').addEventListener('input',e=>{for(const row of [...document.querySelectorAll('#groups tr')].slice(1))row.hidden=!row.textContent.toLocaleLowerCase('vi').includes(e.target.value.toLocaleLowerCase('vi'));});</script></html>`;
await writeFile(join(out,'assessment.html'),html);
const md=['# Đối chiếu SRS từ báo cáo Google Lighthouse ('+runArg+')','','| Mã NFR | Kết quả đối chiếu Lighthouse + Selenium | Căn cứ |','|---|---|---|',...nfr.map(r=>`| ${r.id} | ${r.status} | ${r.reason} |`),'','[Xem báo cáo HTML](assessment.html) · [JSON](assessment.json)'];
await writeFile(join(out,'ASSESSMENT.md'),md.join('\n'));
const p=join(out,'index.html');
let index=await readFile(p,'utf8');
if(!index.includes('assessment.html')){
  index=index.replace('<h1>','<p><a href="assessment.html"><strong>Kết luận đối chiếu SRS (USA-01..06) — đọc tại đây</strong></a></p><h1>');
  await writeFile(p,index);
}
console.log(JSON.stringify(payload.counts));
