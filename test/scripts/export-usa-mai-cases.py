from pathlib import Path
import json, csv, re, html

ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'production_artifacts/test_reports/USA_MAI_HANDOVER_2026-11-20'
def load(path):return json.loads(path.read_text(encoding='utf-8-sig'))
def clean(s):return re.sub(r'\*\*|`','',re.sub(r'<br\s*/?>',' — ',s)).strip()
rows=[]
for line in (ROOT/'docs/core/03.TP.md').read_text(encoding='utf8').splitlines():
 if line.startswith('| RV-USA') or line.startswith('| RV-MAI'):
  cells=[clean(c) for c in line.strip().strip('|').split('|')]
  if len(cells)==5:
   code=re.search(r'RV-(?:USA|MAI)\d{2}-\d{2}',cells[0]).group()
   rows.append(dict(group='Đặc tả Test Plan',id=code,requirement=cells[0],title=cells[0],precondition=cells[1],steps=cells[2],expected=cells[3],status='Xem ma trận NFR; không mặc định đã chạy đủ',actual=cells[4],evidence='sources/docs/core/03.TP.md'))
main=load(OUT/'selenium-main/summary.json')
for case in main['results']:
 steps='\n'.join(entry['description'] for entry in case.get('log',[]) if entry.get('phase')=='Execution')
 rows.append(dict(group='Selenium chính — kết quả gốc',id=case['id'],requirement=case.get('requirement',''),title=case.get('title',''),precondition=case.get('precondition',''),steps=steps,expected=case.get('expected',''),status=case['status'],actual=case.get('reason') or 'Các assertion đã triển khai đều hoàn tất. Không suy ra toàn bộ NFR PASS.',evidence=f"selenium-main/{case['id']}/execution.json"))
for item in load(OUT/'layout-matrix.json'):
 case=load(OUT/item['execution'])
 rows.append(dict(group='Ma trận bố cục — lần mới nhất',id=item['caseId'],requirement='USA-05',title=f"{item['browser']} {item['width']}×{item['height']} — {item['form']}",precondition='Fixture QA đúng vai trò; viewport CSS đã đo thực tế',steps='\n'.join(entry['description'] for entry in case.get('log',[]) if entry.get('phase')=='Execution'),expected='Viewport đúng kích thước; controls của form không bị che/cắt theo probe đã triển khai. Chưa thay thế mọi tác vụ của USA-05.',status=item['status'],actual=json.dumps(item['actualViewport'],ensure_ascii=False),evidence=item['execution']))
for case in load(OUT/'login-matrix/manifest.json')['results']:
 rows.append(dict(group='Login validation — UI-8',id='LOGIN_'+case['id'],requirement='USA-01, USA-05',title=case['id'],precondition='Chưa đăng nhập; Chrome/Edge headless ở viewport chỉ định',steps='1. Kiểm nhãn Email/Mật khẩu.\n2. Gửi form rỗng.\n3. Nhập email hợp lệ, bỏ trống mật khẩu và gửi.\n4. Nhập email sai định dạng.\n5. Kiểm controls không che/cắt.',expected='Có nhãn, required; chặn bỏ trống/sai định dạng, có thông báo native và focus đúng ô; viewport đúng, controls thao tác được.',status=case['status'],actual=json.dumps(case,ensure_ascii=False),evidence='login-matrix/manifest.json'))
for case in load(OUT/'lighthouse-v2/manifest.json')['results']:
 if 'score' not in case:continue
 rows.append(dict(group='Lighthouse — minh chứng hỗ trợ',id=f"LH_{case['id']}_{case['width']}",requirement=', '.join(case['nfr']),title=f"{case['id']} {case['width']}×{case['height']}",precondition=f"Role {case['role'] or 'Guest'}; đúng URL và selector; giữ phiên đăng nhập",steps='Mở đúng trang → đặt CSS viewport → chụp trạng thái → Lighthouse Snapshot Accessibility → lưu HTML/JSON.',expected='Thu được audit trên đúng trang/trạng thái; phân loại từng finding theo SRS, không đặt ngưỡng điểm nghiệm thu.',status='ĐÃ THU AUDIT',actual=f"Điểm {case['score']}/100; audit chưa đạt: "+', '.join(f['id'] for f in case['failures']),evidence='lighthouse-v2/'+case['report']))
(OUT/'test-cases.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf8')
with (OUT/'test-cases.csv').open('w',encoding='utf-8-sig',newline='') as file:
 writer=csv.DictWriter(file,fieldnames=list(rows[0]));writer.writeheader();writer.writerows(rows)
esc=lambda s:html.escape(str(s))
content=''
for row in rows:
 content+=f'''<article data-search="{esc(' '.join(str(v) for v in row.values()).lower())}"><details><summary><b>{esc(row['id'])}</b> · {esc(row['title'])} <span>{esc(row['status'])}</span></summary><p><b>Nhóm:</b> {esc(row['group'])}<br><b>NFR:</b> {esc(row['requirement'])}</p><p><b>Điều kiện:</b> {esc(row['precondition'])}</p><b>Bước kiểm tra thực thi / đặc tả:</b><pre>{esc(row['steps'])}</pre><b>Expected:</b><pre>{esc(row['expected'])}</pre><b>Actual:</b><pre>{esc(row['actual'])}</pre><a href="{esc(row['evidence'])}">Mở minh chứng gốc</a></details></article>'''
page='''<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>EnglishHub — Danh sách test case USA & MAI</title><style>body{font:16px/1.6 system-ui;color:#193a30;background:#f4f7f5;max-width:1150px;margin:auto;padding:24px}header{background:#123f35;color:white;padding:25px;border-radius:12px}a{color:#075e49}input{font:inherit;padding:13px;box-sizing:border-box;width:100%;border:1px solid #9bbbad;border-radius:7px}nav{position:sticky;top:0;background:#f4f7f5;padding:14px 0}details{background:white;padding:18px;margin:12px 0;border:1px solid #cbdcd0;border-radius:9px}summary{cursor:pointer}summary span{font-size:12px;font-weight:bold;color:#4b6257;margin-left:15px}pre{font:inherit;white-space:pre-wrap;overflow-wrap:anywhere;background:#f4f7f5;padding:12px}article[hidden]{display:none}</style><header><h1>Test case USA & MAI</h1><p>Đặc tả, bước kiểm tra, expected, actual và minh chứng của đợt 20/11/2026.</p></header><p><a href="index.html">Về báo cáo tổng hợp</a> · <a href="test-cases.csv">CSV mở bằng Excel</a> · <a href="test-cases.json">JSON</a></p><p>Gồm 23 tình huống trong TP, 72 execution Selenium gốc, 48 tham chiếu ma trận bố cục mới nhất, 8 probe login và 14 audit Lighthouse. Các nhóm có thể tham chiếu cùng một execution; không cộng lại thành số case độc lập. FAIL lịch sử vẫn được giữ, kết quả kiểm lại xem nhóm ma trận.</p><p>Điều kiện catalog của một số ca còn tổng quát; xem log execution và variant trong minh chứng để biết thiết lập thực. Với Vitest/JUnit/Pytest, xem report suite trong báo cáo tổng hợp; danh sách này không giả lập tên từng test tham số hóa.</p><nav><input id="search" placeholder="Tìm NFR, mã case, tên, trạng thái…"><span id="count"></span></nav>'''+content+'''<script>const rows=[...document.querySelectorAll('article')];const input=document.querySelector('#search');function update(){let count=0;const q=input.value.toLowerCase();for(const row of rows){row.hidden=!row.dataset.search.includes(q);if(!row.hidden)count++;}document.querySelector('#count').textContent=count+' mục đang hiển thị';}input.addEventListener('input',update);update();</script></html>'''
(OUT/'test-cases.html').write_text(page,encoding='utf8')
print(json.dumps({'rows':len(rows),'groups':{group:sum(r['group']==group for r in rows) for group in sorted({r['group'] for r in rows})}},ensure_ascii=False))
