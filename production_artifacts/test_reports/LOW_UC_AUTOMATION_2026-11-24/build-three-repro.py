import hashlib
import html
import json
import os
import shutil
from pathlib import Path

root = Path(__file__).resolve().parents[3]
campaign = Path(__file__).parent
out = campaign / 'three-fail-reproduction'
out.mkdir(exist_ok=True)
read = lambda p: json.loads(p.read_text(encoding='utf-8'))
esc = lambda value: html.escape(str(value))
link = lambda p: os.path.relpath(p, out).replace('\\', '/')
fresh = root / 'test/selenium/reports/low-uc-reproduce-three-20261124-225302'
retry = sorted((root / 'test/selenium/reports').glob('low-uc-reproduce-ai-retry-*'))[-1]
latest = {c['id']: (c, fresh) for c in read(fresh / 'summary.json')['results']}
for c in read(retry / 'summary.json')['results']:
    latest[c['id']] = (c, retry)
manifest = []

def image(source, filename, caption):
    target = out / filename
    shutil.copyfile(source, target)
    manifest.append({'file': filename, 'source': source.relative_to(root).as_posix(), 'sha256': hashlib.sha256(target.read_bytes()).hexdigest()})
    return f'<figure><a href="{filename}" target="_blank"><img src="{filename}" alt="{esc(caption)}"></a><figcaption>{esc(caption)}</figcaption></figure>'

content = []
descriptions = {
 'UC015_AUTO_EXACT_DEADLINE': ('Hạn nộp hiển thị sai',
  'Tạo bài Reading mới với closeAt sau 13 ngày; học viên mở bài từ danh sách và xem đúng ô Thời hạn nộp.',
  'Phải hiện 7/12/2026; thực tế hiện “Mở trực tuyến”.',
  'Ca cũ DO_001 chỉ tìm chữ Hạn/Deadline/Due trên toàn trang, không so giá trị ngày với cấu hình. Ảnh ngày 21/11 cũng hiện “Mở trực tuyến” dù request tạo bài có closeAt; ca vẫn PASS. Đây là thiếu sót của điều kiện kiểm tra cũ.'),
 'UC026_AUTO_FULL_TRANSCRIPT': ('Transcript AI không cập nhật trên giao diện',
  'Tạo bài Speaking và bản ghi tổng hợp mới; giáo viên mở bài nộp, bấm chấm AI; chờ kết quả AI thực rồi đối chiếu toàn bộ transcript trên UI.',
  'Lượt đã xác nhận trước: API có aiTranscript, giao diện vẫn báo chưa có bản ghi tự động. Lượt mới phải phân biệt AI xử lý thất bại với lỗi UI sau khi AI đã xử lý xong.',
  'Đã được ca GRD_011 phát hiện ngày 21/11: FAILED khi không tìm thấy “Today I would like to talk” trên UI. Không có cơ sở gọi đây là lỗi hoàn toàn mới. Việc giải thích trước đó chưa chỉ rõ lỗi đã có trong lịch sử.'),
 'UC031_AUTO_OFFICIAL_ZERO': ('Điểm 0 bị coi là chưa có điểm',
  'Tạo học viên và lớp riêng; nộp Reading, giáo viên chấm chính thức 0; học viên mở Phân tích học tập và kiểm đúng thẻ Reading.',
  'API có finalScore=0, trạng thái COMPLETED; API báo cáo có Reading 0%; UI thẻ Reading phải hiện 0/10 nhưng hiện “Chưa có điểm”.',
  'Ca cũ RES_001 tạo điểm 7 và tìm số trên toàn trang; RES_002 dùng học viên chưa có bài chấm. Hai ca không kiểm biên “đã chấm 0” khác với “chưa chấm”, nên bỏ sót tình huống này.')
}

selected = []
for case_id, (title, steps, expected, history) in descriptions.items():
    c, source = latest[case_id]
    selected.append({**c, 'sourceReport': source.relative_to(root).as_posix()})
    execution = source / case_id
    shots = c.get('screenshots', [])
    shot = source / shots[-1] if shots else sorted(execution.glob('*final.png'))[-1]
    block = f'<section id="{case_id}"><h2>{esc(title)} — {esc(c["status"])}</h2><p><code>{case_id}</code> · {esc(c["startedAt"])}</p><p><b>Cách tái hiện:</b> {esc(steps)}</p><p><b>Kỳ vọng / triệu chứng:</b> {esc(expected)}</p><pre>{esc(c.get("reason", ""))}</pre>'
    block += image(shot, case_id + '-latest.png', 'Ảnh lượt mới nhất — ' + c['status'])
    block += f'<p><a href="{link(execution / "execution.json")}">Log thực thi</a> · <a href="{link(execution / "api-responses.json")}">Dữ liệu API đã che thông tin nhạy cảm</a> · <a href="{link(source / "index.html")}">Toàn bộ lượt chạy</a></p><p><b>Vì sao trước đây:</b> {esc(history)}</p>'
    if case_id == 'UC015_AUTO_EXACT_DEADLINE':
        old = root / 'test/selenium/reports/final-srs-full-20261121/student/DO_001'
        block += image(old / '003-final.png', 'DO_001-20261121.png', 'Ảnh cũ ngày 21/11: ca PASS nhưng ô hạn nộp hiện Mở trực tuyến')
    if case_id == 'UC026_AUTO_FULL_TRANSCRIPT':
        prior = root / 'test/selenium/reports/low-uc-rerun-20261124-213933/UC026_AUTO_FULL_TRANSCRIPT'
        block += image(prior / '003-final.png', 'AI-confirmed-20261124.png', 'Ảnh lịch sử 24/11 khi API đã có transcript nhưng UI chưa hiện — không phải ảnh lượt mới')
        block += f'<p><a href="{link(prior / "actual-speaking-ai.json")}">API đối chứng có transcript của lượt lỗi UI 24/11</a></p>'
        old = root / 'test/selenium/reports/final-srs-full-20261121/teacher/GRD_011'
        block += image(old / '004-final.png', 'GRD_011-20261121.png', 'Ảnh lịch sử 21/11: GRD_011 đã FAILED tại bước hiển thị transcript')
        block += f'<p><a href="{link(old / "execution.json")}">Log GRD_011 ngày 21/11</a></p>'
    content.append(block + '</section>')

counts = {status: sum(c['status'] == status for c in selected) for status in ['PASSED', 'FAILED', 'BLOCKED']}
summary = {'counts': counts, 'results': selected, 'runs': [fresh.relative_to(root).as_posix(), retry.relative_to(root).as_posix()], 'imageManifest': manifest, 'note': 'Ảnh mới và lịch sử được ghi rõ riêng; không sửa ảnh, không thay đổi kết quả cũ, không sửa mã ứng dụng.'}
(out / 'summary.json').write_text(json.dumps(summary, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
page = '<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tái hiện 3 ca lỗi — 24/11/2026</title><style>body{font:16px/1.6 system-ui;background:#f3f6f8;color:#173044;margin:24px}main{max-width:1100px;margin:auto}section{background:white;padding:24px;margin:24px 0;border-radius:12px}img{width:100%;border:1px solid #ccd6df}figure{margin:20px 0}figcaption{color:#536878}pre{white-space:pre-wrap;background:#f6f7f9;padding:12px}a{color:#006b60}code{overflow-wrap:anywhere}</style><main><h1>Tái hiện 3 ca lỗi — 24/11/2026</h1><p>Lượt mới nhất: '+esc(counts)+'. Dữ liệu staging mới cho mỗi ca; ảnh chụp Selenium nguyên bản. Bấm ảnh để mở ảnh gốc.</p><p>Lần chạy AI có thể BLOCKED trước bước kiểm UI. Khi đó ảnh lỗi UI lịch sử chỉ là bằng chứng của lượt được ghi rõ, không chứng nhận tái hiện thành công hôm nay.</p>'+''.join(content)+'<p><a href="summary.json">Kết quả và mã băm ảnh</a></p></main></html>'
(out / 'index.html').write_text(page, encoding='utf-8')
print(json.dumps({'counts': counts, 'report': (out / 'index.html').relative_to(root).as_posix(), 'images': len(manifest)}))
