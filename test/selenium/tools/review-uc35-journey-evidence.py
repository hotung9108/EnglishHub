"""Index terminal cross-role runs; validate evidence geometry, never infer full UC PASS."""
import json
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[3]
folder = root / 'production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203'
queue = json.loads((folder / 'serial-queue-state.json').read_text(encoding='utf-8'))
extra_run = folder / 'mobile-2026-12-04T02-38-13-082Z' / 'summary.json'
if extra_run.exists() and json.loads(extra_run.read_text(encoding='utf-8')).get('finishedAt'):
    queue['tasks'].append(dict(task=dict(journeys=True), status='EXECUTION_RECORDED', run=extra_run.parent.name))
resumed = folder / 'resume-20261204-state.json'
if resumed.exists():
    queue['tasks'].extend(json.loads(resumed.read_text(encoding='utf-8'))['tasks'])
rows = []
for task in queue['tasks']:
    if not task['task'].get('journeys') or task['status'] != 'EXECUTION_RECORDED':
        continue
    run = folder / task['run']
    summary = json.loads((run / 'summary.json').read_text(encoding='utf-8'))
    assert summary.get('finishedAt') and not task.get('cleanupErrors') and not summary.get('cleanupErrors')
    for case in summary['results']:
        states = []
        for path in sorted((run / case['id']).glob('named-state-*.json')):
            state = json.loads(path.read_text(encoding='utf-8'))
            assert state['viewport']['width'] == summary['profile']['width']
            assert state['viewport']['height'] == summary['profile']['height']
            with Image.open(run / state['screenshot']) as im:
                assert im.size == (summary['profile']['width'], summary['profile']['height'])
            assert (run / state['fullpage']).is_file()
            assert (run / state['stateEvidence']).is_file()
            states.append(dict(label=state['label'], role=state['identity']['role'],
                               userId=state['identity']['id'], at=state['at'],
                               screenshot=f"{task['run']}/{state['screenshot']}",
                               fullpage=f"{task['run']}/{state['fullpage']}"))
        log = case['log']
        rows.append(dict(run=task['run'], device=summary['device'], caseId=case['id'],
                         status=case['status'], reason=case.get('reason'),
                         loggedStepsPassed=sum(s.get('status') == 'PASSED' for s in log),
                         loggedStepsTotal=len(log), screenshots=len(case['screenshots']),
                         journeyAdmin=case.get('journeyAdmin'), journey=case.get('journey'),
                         namedStates=states, geometryVerified=True, visualReview='NOT_VERIFIED',
                         fullUseCaseCoverage='NOT_VERIFIED', deploymentSha='NOT_VERIFIED'))
out = dict(source='serial-queue-state.json; terminal journey tasks only', cases=rows,
           limits=['Logged step assertions and file geometry are checked separately from manual visual review.',
                   'BLOCKED #480 remains BLOCKED; answer policy #481 is reviewed separately.',
                   'Tablet/mobile are CSS viewport and touch simulation, not physical-device certification.'])
(folder / 'journey-evidence-review.json').write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')
lines = ['# Đối soát bằng chứng E2E xuyên vai trò', '',
         'Chỉ liệt kê các lượt E2E đã kết thúc trong hàng đợi tuần tự. Số bước assertion đạt không thay kết luận toàn case; ảnh đúng kích thước không thay review nội dung ảnh. Chưa chứng minh mọi luồng của 35 UC.', '',
         '| Cấu hình | Case | Kết quả | Bước đã ghi đạt/tổng | Ảnh | Trạng thái có identity và ảnh |',
         '|---|---|---|---:|---:|---:|']
for row in rows:
    link = f"{row['run']}/{row['caseId']}/execution.json"
    lines.append(f"| {row['device']} | [{row['caseId']}]({link}) | {row['status']} | {row['loggedStepsPassed']}/{row['loggedStepsTotal']} | {row['screenshots']} | {len(row['namedStates'])} |")
lines += ['', 'Toàn bộ trạng thái được lập chỉ mục đã kiểm file tồn tại, viewport CSS và kích thước ảnh viewport khớp cấu hình; ảnh fullpage và dữ liệu trạng thái tồn tại. Xem [metadata và liên kết từng ảnh](journey-evidence-review.json). Chưa gọi đó là review trực quan toàn bộ.', '',
          'Các ca BLOCKED bởi oracle trạng thái cha #480 giữ nguyên kết quả. Quan sát Reading lộ đáp án khi còn lượt được ghi riêng tại [Qase EAM-8034](https://app.qase.io/case/EAM-8034) và [GitHub #481](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7384695277); chưa chạy đầy đủ mọi biến thể của EAM-8034.', '',
          'Mobile: bốn ca FAILED procedure tại bước tìm nút Xuất bản bài tập; ảnh cho thấy thanh thao tác tràn ngang. Chưa xác minh nút có thể được tiếp cận bằng cuộn ngang hoặc bàn phím, nên chưa kết luận lỗi sản phẩm. Các bước Student nộp, Teacher chấm và Student làm lại chưa được thực thi trong bốn ca mobile này.', '',
          'Commit triển khai chưa xác minh. Tablet/mobile là mô phỏng viewport/touch Chrome. Việc hoàn tất các checkpoint E2E không đại diện toàn bộ nhánh SRS, ngoại lệ hay sáu kỹ thuật.']
(folder / 'JOURNEY_EVIDENCE_REVIEW.md').write_text('\n'.join(lines) + '\n', encoding='utf-8')
print(json.dumps(dict(terminalCases=len(rows), images=sum(r['screenshots'] for r in rows), namedStates=sum(len(r['namedStates']) for r in rows))))
