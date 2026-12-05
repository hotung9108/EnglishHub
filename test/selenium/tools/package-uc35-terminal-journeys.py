"""Freeze every terminal journey's screenshots, state JSON and result for Qase."""
import hashlib
import argparse
import json
from pathlib import Path
import zipfile

repo = Path(__file__).resolve().parents[3]
root = repo / 'production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203'
parser = argparse.ArgumentParser()
parser.add_argument('--latest-mobile', action='store_true')
args = parser.parse_args()
out = root / ('journey-qase-mobile-retest-20261204' if args.latest_mobile else 'journey-qase-publication-20261204')
out.mkdir(exist_ok=False)
review = json.loads((root / 'journey-evidence-review.json').read_text(encoding='utf-8'))
if args.latest_mobile:
    latest = {}
    for case in sorted(review['cases'], key=lambda c: c['run']):
        if case['device'] == 'mobile':
            latest[case['caseId']] = case
    assert len(latest) == 4
    review['cases'] = list(latest.values())
ids = dict(UI_E2E_READING=8030, UI_E2E_LISTENING=8031, UI_E2E_WRITING=8032, UI_E2E_SPEAKING=8033)
files = []
results = []
for case in review['cases']:
    run = root / case['run']
    summary = json.loads((run / 'summary.json').read_text(encoding='utf-8'))
    result = next(c for c in summary['results'] if c['id'] == case['caseId'])
    archive = out / f"{case['device']}-{case['caseId']}-all-evidence.zip"
    with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED) as z:
        for p in sorted((run / case['caseId']).rglob('*')):
            if p.is_file() and not {'browser-profiles', 'browser-tmp'}.intersection(p.parts):
                z.write(p, p.relative_to(run))
        for name in ['procedure-files.json', 'runner-source-at-start.mjs']:
            z.write(run / name, name)
        z.writestr('case-version-context.json', json.dumps({k: summary.get(k) for k in ['runId','device','profile','browser','source','deployment','finishedAt','cleanupErrors']}, ensure_ascii=False, indent=2))
    data = archive.read_bytes()
    assert len(data) < 32 * 1024 * 1024
    files.append(dict(caseId=ids[case['caseId']], device=case['device'], filename=archive.name, file_path=str(archive), bytes=len(data), sha256=hashlib.sha256(data).hexdigest()))
    verdict = 'Các checkpoint nghiệp vụ đã chạy; BLOCKED tại oracle enum cha #480, chưa kết luận toàn ca PASS.' if result['status'] == 'BLOCKED' else 'FAILED procedure: đọc actual để phân loại lỗi sản phẩm/procedure/môi trường; không suy lỗi sản phẩm từ timeout.'
    comment = f"""Lượt UI thực tế {case['run']}; {case['caseId']}; {case['device']}; viewport {summary['profile']}.
Thời gian: {result['startedAt']} → {result['finishedAt']}.
Kết quả procedure: {result['status']}. Actual: {result.get('reason')}.
{case['screenshots']} ảnh trong ZIP, kèm execution/checkpoint/state JSON; {len(case['namedStates'])} trạng thái có identity. Bước log đạt {case['loggedStepsPassed']}/{case['loggedStepsTotal']}; số bước đạt không đổi kết luận toàn case.
{verdict}
Procedure SHA256 {summary['source']['procedureSha256']}. Triển khai {summary['deployment']}; SHA triển khai NOT_VERIFIED. Tablet/mobile chỉ mô phỏng CSS viewport/touch Chrome, chưa phải thiết bị thật.
Một E2E không đại diện mọi luồng UC. Đây là kết quả mới, giữ nguyên lịch sử FAIL/BLOCKED. Quan sát chính sách đáp án #481 được ghi riêng ở EAM-8034, chưa chạy đủ mọi biến thể.
"""
    results.append(dict(case_id=ids[case['caseId']], device=case['device'], status=result['status'].lower(), comment=comment, time_ms=result['durationMs'], filename=archive.name))
(out / 'files.json').write_text(json.dumps(files, ensure_ascii=False, indent=2), encoding='utf-8')
(out / 'results-source.json').write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps(dict(cases=len(results), archives=len(files), bytes=sum(f['bytes'] for f in files))))
