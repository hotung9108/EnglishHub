"""Đóng gói bằng chứng đã chạy; không thực thi lại test hoặc đổi kết quả thô."""
import hashlib
import json
import re
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
manifest = json.loads((HERE / 'SYNC_PLAN.json').read_text(encoding='utf-8'))
OUT = HERE / 'sync-evidence'
OUT.mkdir(exist_ok=True)

def clean(value):
    if isinstance(value, dict):
        return {k: ('[REDACTED]' if re.search(r'password|token|authorization|cookie|secret|signature', k, re.I) else clean(v)) for k, v in value.items()}
    if isinstance(value, list):
        return [clean(v) for v in value]
    if isinstance(value, str):
        value = re.sub(r'(https?://[^\s"<>?]+)\?[^\s"<>]+', r'\1?[QUERY_REDACTED]', value)
        value = re.sub(r'Bearer\s+[^\s"<>]+', 'Bearer [REDACTED]', value, flags=re.I)
    return value

for entry in manifest['plan']:
    observations = []
    for ref in entry['probes']:
        source = ROOT / 'test/selenium/reports' / ref['dir'] / 'summary.json'
        report = json.loads(source.read_text(encoding='utf-8'))
        result = next(r for r in report['results'] if r.get('id') == ref['id'])
        observations.append(clean({
            'source': str(source.relative_to(ROOT)).replace('\\', '/'),
            'sourceSha256': hashlib.sha256(source.read_bytes()).hexdigest(),
            'runStartedAt': report.get('startedAt'),
            'runFinishedAt': report.get('finishedAt'),
            'cleanupErrors': report.get('cleanupErrors'),
            'result': {k: result[k] for k in ('id', 'task', 'startedAt', 'status', 'reason', 'observed', 'requirementDecisionIds', 'url') if k in result},
        }))
    evidence = {
        'task': entry['task'], 'card': entry['url'], 'pr': entry['pr'],
        'sourceSHA': manifest['sourceSHA'], 'baseUrl': 'https://staging.hotung9108.me',
        'businessStatus': entry['status'], 'actual': entry['actual'], 'conclusion': entry['conclusion'],
        'note': 'Trạng thái thô PASSED chỉ có thể xác nhận phép thu thập. businessStatus là kết luận nghiệp vụ sau đối chiếu PM; không cộng PASS thô để nghiệm thu toàn thẻ. Network body/page text không được đưa vào gói chia sẻ.',
        'observations': observations,
    }
    evidence_path = OUT / (entry['task'] + '-evidence.json')
    evidence_path.write_text(json.dumps(evidence, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    readme = f"# Retest {entry['task']} — 24/11/2026\n\nStaging: https://staging.hotung9108.me\n\nSHA: `{manifest['sourceSHA']}`; PR #{entry['pr']}, promote PR421.\n\n## Thực tế\n\n{entry['actual']}\n\n## Kết luận\n\n{entry['conclusion']}\n\n## Đọc minh chứng\n\n`evidence.json` chứa quan sát thực tế, thời điểm và hash summary gốc. Các ảnh đi kèm chụp từ các lượt đã chạy, không phải mock. Dữ liệu fixture đã cleanup; cần tạo fixture tương đương khi chạy lại. Đây là đồng bộ kết quả đã chạy ngày 24/11, không phải một lượt chạy mới.\n\nGiữ riêng kết quả máy chạy và kết luận nghiệp vụ; các ca đối chứng có thể PASSED nhưng số đo chỉ ra yêu cầu chưa đạt. Mật khẩu, token và query URL ký đã được loại khỏi JSON chia sẻ. Không chứng nhận coverage/Doctor hay nhánh chưa kiểm.\n"
    zip_path = OUT / (entry['task'] + '-retest-20261124.zip')
    with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as archive:
        archive.writestr('MINH_CHUNG.md', readme)
        archive.write(evidence_path, 'evidence.json')
        for image in entry['images']:
            image_path = ROOT / image
            assert image_path.is_file(), image
            archive.write(image_path, 'images/' + image_path.name)
    entry['zip'] = str(zip_path.relative_to(ROOT)).replace('\\', '/')
    entry['evidence'] = str(evidence_path.relative_to(ROOT)).replace('\\', '/')
    entry['sha256'] = hashlib.sha256(zip_path.read_bytes()).hexdigest()
    entry['bytes'] = zip_path.stat().st_size
(HERE / 'SYNC_PLAN.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(json.dumps([{'task': e['task'], 'bytes': e['bytes'], 'observations': len(e['probes'])} for e in manifest['plan']]))
