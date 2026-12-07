import {targets,limitations} from './targets.mjs';
export {targets};
export function selectTargets(ids){
 if(!ids)return targets;
 const requested=ids.split(',').filter(Boolean);
 if(!requested.length||requested.some(id=>!targets.some(t=>t.id===id)))throw new Error('Unknown page ID; use --list');
 return targets.filter(t=>requested.includes(t.id));
}
export function assertRoute(actual,expected){
 const a=new URL(actual),e=new URL(expected);
 if(a.origin!==e.origin||a.pathname!==e.pathname||[...e.searchParams].some(([k,v])=>a.searchParams.get(k)!==v))throw new Error(`Unexpected redirect: ${a.pathname}; expected ${e.pathname}`);
}
export const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function renderIndex(summary){
 const h=escapeHtml;
 return `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Lighthouse — EnglishHub</title><style>body{font:16px system-ui;margin:24px;color:#17243a}table{border-collapse:collapse;width:100%}td,th{padding:10px;border:1px solid #ccc;text-align:left}pre{white-space:pre-wrap}a{color:#175aa5}.table{overflow:auto}</style><h1>Lighthouse — khả năng truy cập desktop</h1><p>${h(summary.startedAt)} · ${h(summary.baseUrl)} · Chrome + Edge desktop 1366 × 768, zoom mặc định 100%</p><p>Audit bổ trợ Usability theo SRS cuối ngày 21/11/2026, trang PDF 114–115. Điểm không phải tiêu chí nghiệm thu; phát hiện cần đối chiếu SRS và kiểm tra thủ công. Không chứng nhận toàn bộ USA, validation, loading, bố cục đầy đủ. Snapshot không đo Performance/SEO.</p><h2>Phạm vi và giới hạn</h2><ul>${limitations.map(l=>`<li><strong>${h(l.requirement)}</strong>: ${h(l.remaining)}</li>`).join('')}</ul><p>${summary.results.filter(r=>r.status==='AUDITED').length}/${summary.results.length} snapshots audited. <a href="plan.json">Kế hoạch / phạm vi</a></p><p>Commit deploy: ${h(summary.deployedSha)}. Không đồng nhất với commit local ${h(summary.localSha)}.</p><div class="table"><table><tr><th>Màn hình / vai trò</th><th>Trạng thái chạy</th><th>Accessibility</th><th>Audit cần rà</th><th>Yêu cầu / minh chứng</th></tr>${summary.results.map(r=>`<tr><td>${h(r.label||r.id)}<br><small>${h(r.id)}</small><br>${h(r.browserName||'chrome')} / ${h(r.role||'public')}</td><td>${h(r.status)} ${h(r.error||'')}</td><td>${h(r.score??'—')}</td><td>${h(r.failures?.map(f=>f.id).join(', ')||'—')}</td><td>${h(r.requirements?.join(', '))}<br>${h(r.uc?.join(', '))}<br>${r.report?`<a href="${h(r.report)}">HTML</a> · <a href="${h(r.json)}">JSON</a> · <a href="${h(r.screenshot)}">Ảnh</a>`:''}</td></tr>`).join('')}</table></div><h2>Cleanup</h2><pre>${h(JSON.stringify(summary.cleanup,null,2))}</pre><p>DELETED khác ARCHIVED. Tài nguyên còn giữ được ghi rõ bên trên. Không lưu mật khẩu/token vào báo cáo.</p><p><a href="summary.json">Summary JSON</a> · <a href="../../index.html">Lịch sử Lighthouse</a> · <a href="../../../index.html">Kho báo cáo chung</a></p></html>`;
}
