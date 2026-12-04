"""Capture acceptance provenance and reconcile evidence without rewriting old runs.

Usage: python test/scripts/acceptance-audit.py OUTPUT [--run REPORT_DIR ...]
Only the output directory is written. HTTP probes and GitHub queries are read-only.
"""
import argparse
import csv
import hashlib
import html
import json
import re
import subprocess
from collections import Counter
from datetime import datetime, timezone, timedelta
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError

ROOT = Path(__file__).resolve().parents[2]
NOW = lambda: datetime.now(timezone(timedelta(hours=7))).isoformat()


def load(path):
    return json.loads(Path(path).read_text(encoding='utf-8-sig'))


def sha(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def command(args):
    p = subprocess.run(args, cwd=ROOT, capture_output=True, text=True, encoding='utf-8', errors='replace')
    return {'exitCode': p.returncode, 'stdout': p.stdout, 'stderr': p.stderr}


def probe(url):
    result = {'url': url, 'at': NOW()}
    try:
        try:
            response = urlopen(Request(url, headers={'User-Agent': 'EnglishHub-QA-Acceptance'}), timeout=25)
        except HTTPError as error:
            response = error
        with response:
            body = response.read()
            result.update(status=response.status, sha256=hashlib.sha256(body).hexdigest(), bytes=len(body),
                          headers={k: v for k, v in response.headers.items() if k.lower() in
                                   ['etag', 'last-modified', 'content-type', 'server', 'date']})
            if 'text/html' in response.headers.get('Content-Type', '') and response.status == 200:
                result['assets'] = re.findall(r'(?:src|href)=["\']([^"\']*/assets/[^"\']+)["\']', body.decode('utf-8', 'replace'))
    except Exception as error:
        result['error'] = str(error)
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path)
    parser.add_argument('--run', action='append', default=[], type=Path)
    args = parser.parse_args()
    out = args.output.resolve()
    out.mkdir(parents=True, exist_ok=True)

    def save(name, data):
        (out / name).write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')

    def table(name, rows):
        if not rows:
            return
        with (out / name).open('w', encoding='utf-8-sig', newline='') as file:
            writer = csv.DictWriter(file, fieldnames=list(rows[0]))
            writer.writeheader()
            writer.writerows(rows)

    catalog = load(ROOT / 'test/selenium/catalog/cases.json')
    listing = command(['node', 'test/selenium/run.js', '--list'])
    if listing['exitCode']:
        raise RuntimeError(listing['stderr'])
    inventory = json.loads(listing['stdout'])
    save('inventory.json', inventory)
    definitions = catalog['cases']
    approved = load(ROOT / 'test/requirements/approved.json')
    table('requirements.csv', [{'decisionId': rule['id'], 'title': rule.get('title', ''), 'status': rule.get('status', ''),
          'uc': json.dumps(rule.get('uc', [])), 'rule': rule.get('rule', ''),
          'explicitCaseIds': json.dumps(rule.get('cases', []) + rule.get('manualCases', [])),
          'sources': json.dumps(rule.get('sources', []), ensure_ascii=False)} for rule in approved['rules']])
    api_catalog = load(ROOT / 'test/api/catalog.json')
    requests = []
    for suite in api_catalog['suites']:
        collection = load(ROOT / 'test/api' / suite['collection'])

        def visit(items, ancestors=(), inherited=()):
            for item in items:
                events = (*inherited, *item.get('event', []))
                path = (*ancestors, item.get('name', ''))
                if 'request' in item:
                    request = item['request']
                    tests = '\n'.join('\n'.join(e.get('script', {}).get('exec', [])) for e in events if e.get('listen') == 'test')
                    pre = '\n'.join('\n'.join(e.get('script', {}).get('exec', [])) for e in events if e.get('listen') == 'prerequest')
                    requests.append({'suite': suite['id'], 'path': ' / '.join(path), 'method': request.get('method', '') if isinstance(request, dict) else '',
                                     'hasTestScript': bool(tests.strip()), 'assertionCalls': len(re.findall(r'\b(?:pm\.expect|pm\.response\.to|assert\.)', tests)),
                                     'statusAssertionHint': bool(re.search(r'\.status\s*\(|\.code\b', tests)),
                                     'hasPrerequest': bool(pre.strip()), 'cleanupHint': bool(re.search(r'cleanup|clean.up|delete|remove|dọn', tests + pre + ' '.join(path), re.I)),
                                     'skipCallsInScript': len(re.findall(r'pm\.test\.skip\s*\(', tests)),
                                     'embeddedRequestCalls': len(re.findall(r'pm\.sendRequest\s*\(', tests + pre)),
                                     'hasCustomResultStatus': bool(re.search(r'QA19_RESULT|apiStatus|PARTIAL|BLOCKED', tests)),
                                     'hasRequirementDecisionIds': 'requirementDecisionIds' in tests + pre,
                                     'reviewStatus': 'NEEDS_SEMANTIC_REVIEW'})
                visit(item.get('item', []), path, events)
        visit(collection.get('item', []), inherited=tuple(collection.get('event', [])))
    table('api-request-review.csv', requests)
    save('api-review-summary.json', {'requests': len(requests), 'suites': len(api_catalog['suites']),
         'withTestScripts': sum(r['hasTestScript'] for r in requests), 'withAssertionCalls': sum(r['assertionCalls'] > 0 for r in requests),
         'withStatusAssertionHints': sum(r['statusAssertionHint'] for r in requests),
         'limitation': 'Static heuristics only. Assertions, fixture isolation, oracle and cleanup require semantic review. No collection approved or executed.'})

    baseline = {'capturedAt': NOW(), 'localHead': command(['git', 'rev-parse', 'HEAD']),
                'worktree': command(['git', 'status', '--porcelain']),
                'stagingRef': command(['gh', 'api', 'repos/hotung9108/EnglishHub/commits/staging', '--jq', '{sha,date:.commit.committer.date,message:.commit.message}']),
                'pipelines': command(['gh', 'run', 'list', '--branch', 'staging', '--limit', '10', '--json', 'databaseId,headSha,name,status,conclusion,updatedAt']),
                'runtimeIdentity': 'UNVERIFIED: branch and successful CD do not prove running frontend/backend/AI commit',
                'srsSha256': sha(ROOT / 'test/requirements/sources/final-srs-2026-11-21/SRS-final.pdf'),
                'catalogSha256': sha(ROOT / 'test/selenium/catalog/cases.json')}
    baseline['probes'] = [probe(url) for url in ['https://staging.hotung9108.me/login', 'https://api-staging.hotung9108.me/actuator/health', 'https://api-staging.hotung9108.me/actuator/info']]
    for asset in baseline['probes'][0].get('assets', []):
        baseline['probes'].append(probe('https://staging.hotung9108.me' + asset if asset.startswith('/') else asset))
    baseline_file = out / 'baseline.json'
    save('baseline-after.json' if baseline_file.exists() else 'baseline.json', baseline)
    historical_path = ROOT / 'production_artifacts/test_reports/QA29_QASE_SYNC_2026-11-22/reconciliation.json'
    historical = {x['caseId']: x for x in load(historical_path)} if historical_path.exists() else {}
    issue_numbers = sorted({int(m.group(1)) for item in historical.values() for issue in item.get('issues', [])
                            if (m := re.search(r'/issues/(\d+)', issue.get('url', '')))})
    query = '{repository(owner:"hotung9108",name:"EnglishHub"){' + ''.join(
        f'i{n}:issue(number:{n}){{number title url state updatedAt closedAt comments(last:3){{nodes{{body createdAt author{{login}}}}}}}}'
        for n in issue_numbers) + '}}'
    snapshot = command(['gh', 'api', 'graphql', '-f', 'query=' + query])
    save('issue-current.json', json.loads(snapshot['stdout']) if snapshot['exitCode'] == 0 else snapshot)
    manual = load(ROOT / 'test/manual/pm-decisions-2026-11-21/cases.json')['cases']
    rows, runs, failures = [], [], []
    for run_path in args.run:
        run_path = run_path.resolve()
        summary = load(run_path / 'summary.json')
        results = {x['id']: x for x in summary['results']}
        label = run_path.name
        runs.append({'name': label, 'path': str(run_path), 'runId': summary['runId'], 'counts': dict(Counter(x['status'] for x in results.values())),
                     'finishedAt': summary.get('finishedAt'), 'procedureSha256': summary.get('procedureSha256'),
                     'cleanup': summary.get('cleanupDisposition'), 'cleanupErrors': summary.get('cleanupErrors'), 'selected': summary['total']})
        for case in [*definitions, *manual]:
            r = results.get(case['id'])
            if not r:
                continue
            execution = run_path / case['id'] / 'execution.json'
            missing = []
            for shot in [*r.get('screenshots', []), *r.get('evidence', [])]:
                if isinstance(shot, str):
                    target = run_path / shot
                else:
                    continue
                if not target.resolve().is_relative_to(run_path) or not target.is_file():
                    missing.append(shot)
            old = historical.get(case['id'], {})
            row = {'run': label, 'requirement': case.get('requirement', ''), 'caseId': case['id'], 'title': case['title'],
                   'decisionIds': json.dumps(case.get('requirementDecisionIds', []), ensure_ascii=False),
                   'expected': case['expected'], 'status': r['status'], 'reason': r.get('reason', ''),
                   'precondition': case.get('precondition', ''), 'steps': case.get('steps', ''), 'priorityFromDefinitionNotBugSeverity': case.get('priority', ''),
                   'executedAt': r.get('startedAt', ''), 'procedureSha256': summary.get('procedureSha256', ''),
                   'failureType': r.get('failureType', ''),
                   'historicalStatus': old.get('status', ''), 'historicalIssueLinksNotRootCause': json.dumps(old.get('issues', []), ensure_ascii=False),
                   'evidence': str(execution), 'evidenceExists': execution.exists(), 'missingEvidence': json.dumps(missing),
                   'classification': 'NEEDS_TRIAGE' if r['status'] == 'FAILED' else r['status']}
            rows.append(row)
            if r['status'] in ['FAILED', 'BLOCKED']:
                failures.append(row)
    table('traceability.csv', rows)
    table('triage.csv', failures)
    manual_latest = {}
    for row in rows:
        if row['caseId'].startswith('PM_MAN_') and row['executedAt'] >= manual_latest.get(row['caseId'], {}).get('executedAt', ''):
            manual_latest[row['caseId']] = row
    table('manual-current.csv', list(manual_latest.values()))
    save('manual-current-summary.json', {'counts': dict(Counter(row['status'] for row in manual_latest.values())),
         'notObserved': [case['id'] for case in manual if case['id'] not in manual_latest],
         'interpretation': 'Per-case reconciliation across explicitly identified runs, NOT a new execution or a combined full-run PASS rate.'})
    defects = ['# Các kết quả cần triage', '', 'Mỗi mục dưới đây là quan sát thực thi; FAILED chưa tự xác nhận lỗi sản phẩm. Các lần retest giữ riêng, không ghi đè lần đầu.', '']
    for row in failures:
        defects += [f'## {row["run"]} / {row["caseId"]} — {row["title"]}', '',
                    f'- Trạng thái: {row["status"]}; loại runner: {row["failureType"]}.',
                    f'- Thời điểm: {row["executedAt"]}; procedure SHA: {row["procedureSha256"]}.',
                    f'- Tiền điều kiện: {row["precondition"]}', f'- Tái hiện: {row["steps"]}',
                    f'- Expected: {row["expected"]}', f'- Actual: {row["reason"]}',
                    f'- Nguồn yêu cầu: {row["requirement"]}; quyết định: {row["decisionIds"]}.',
                    f'- Bằng chứng: {row["evidence"]}', f'- Issue lịch sử cần đối soát: {row["historicalIssueLinksNotRootCause"]}',
                    '- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.', '']
    (out / 'defect-observations.md').write_text('\n'.join(defects), encoding='utf-8')
    save('manual-backlog.json', manual)
    save('runs.json', runs)
    full_run = next((r for r in reversed(runs) if r['selected'] == inventory['total']), None)
    risk_map = [
        ('Phân quyền và lớp không phụ trách', ['RBAC_008_TEACHER', 'RBAC_008_STUDENT', 'GRD_016']),
        ('Nộp hai lần và gián đoạn mạng', ['DO_015', 'DO_016']),
        ('Đóng bài và giới hạn lượt', ['ASG_026_BLOCK_EXISTING_ATTEMPT', 'DO_019_EXHAUSTED']),
        ('Phiên hết hạn thật', ['LOGOUT_004']),
        ('Điểm tự động Reading/Listening', ['GRD_013_SCORE_0', 'GRD_013_SCORE_5', 'GRD_013_SCORE_10', 'GRD_018_LISTENING_ZERO', 'GRD_018_LISTENING_HALF', 'GRD_018_LISTENING_FULL']),
        ('AI chậm, lỗi và audio nhiễu', ['GRD_009', 'GRD_012']),
        ('Sức chứa lớp vượt giới hạn', ['MEM_004_ABOVE']),
        ('HTTP submit đồng thời từ hai client độc lập', []),
    ]
    full_rows = {r['caseId']: r for r in rows if full_run and r['run'] == full_run['name']}
    table('risk-coverage.csv', [{'risk': risk, 'caseIds': ', '.join(ids),
          'observations': json.dumps({i: full_rows.get(i, {}).get('status', 'NOT_OBSERVED') for i in ids}),
          'limitation': 'No reviewed independent two-client concurrency procedure executed' if not ids else 'These cases cover only their documented assertions, not every variant of the risk.'}
         for risk, ids in risk_map])
    lighthouse_path = ROOT / 'test/reports/lighthouse/runs/acceptance-20261122/summary.json'
    lighthouse = load(lighthouse_path) if lighthouse_path.exists() else None
    if lighthouse:
        save('lighthouse-summary.json', lighthouse)
    before = load(out / 'baseline.json')
    before_assets = {p['url']: p.get('sha256') for p in before['probes'] if '/assets/' in p['url']}
    after_assets = {p['url']: p.get('sha256') for p in baseline['probes'] if '/assets/' in p['url']}
    save('baseline-comparison.json', {'at': NOW(), 'frontendAssetSetStable': bool(before_assets) and before_assets == after_assets,
         'changedAssets': [u for u in before_assets.keys() | after_assets.keys() if before_assets.get(u) != after_assets.get(u)],
         'limitation': 'Stable sampled frontend bytes do not prove backend/AI identity or absence of deployment during the run.'})
    report = ['# Nghiệm thu EnglishHub — 22/11/2026', '', '**Khuyến nghị: CHƯA ĐỦ ĐIỀU KIỆN BÀN GIAO.**', '',
              '## Phiên bản và phạm vi', '',
              f'- Kiểm kê thực tế: {inventory["total"]} mã; {inventory["procedures"]} procedure; {inventory["excluded"]} ngoài phạm vi.',
              f'- API: {len(requests)} request trong {len(api_catalog["suites"])} collection; chưa được duyệt thực thi. Xem api-request-review.csv.',
              '- SRS: PDF cuối ngày 21/11 và quyết định bổ sung trong test/requirements. PENDING hiện không còn câu hỏi nghiệp vụ; thiếu fixture không phải thiếu yêu cầu.',
              '- baseline.json lưu HEAD local, trạng thái worktree, staging SHA, pipeline và dấu vân tay HTTP. HEAD local khác staging; không dùng kết quả local để chứng nhận staging.',
              '- Chưa chứng minh runtime commit của cả frontend/backend/AI; CD thành công chỉ là bằng chứng pipeline.', '', '## Lượt chạy mới', '']
    for run in runs:
        report.append(f'- {run["name"]}: {json.dumps(run["counts"])}; kết thúc: {run["finishedAt"]}; cleanup: {json.dumps(run["cleanup"], ensure_ascii=False)}.')
    report += ['', f'Đối soát PM theo từng ca: {json.dumps(dict(Counter(r["status"] for r in manual_latest.values())))}. Xem manual-current.csv để biết lượt và procedure SHA của từng kết quả; đây không phải một lượt chạy gộp mới.', '']
    if lighthouse:
        report.append(f'Lighthouse: {len(lighthouse.get("results", []))} quan sát; xem lighthouse-summary.json và kho báo cáo gốc. AUDITED không đồng nghĩa PASS; không đo Performance trong snapshot này.')
    report += ['', '## Bằng chứng và giới hạn', '',
               '- traceability.csv: yêu cầu → case → kết quả mới → liên kết issue lịch sử → execution.json. triage.csv giữ FAIL/BLOCKED; liên kết issue chưa xác nhận nguyên nhân.',
               f'- {len(manual)} ca PM có định nghĩa riêng; kết quả supplement được liệt kê theo lượt riêng nếu có. NOT_RUN trong định nghĩa gốc không bị sửa. Các kết luận BLOCKED vẫn cần xử lý độc lập.',
               '- Các báo cáo ngày 21/11, manual run 27 và Qase run 30 là lịch sử, không cộng vào lượt này.',
               '- Chưa gửi bình luận, đổi trạng thái Trello/GitHub hoặc đồng bộ Qase trong lượt này.',
               '- AI: procedure kiểm tra tích hợp không thay thế đánh giá chất lượng bằng rubric/bộ bài chuẩn. Performance chỉ đạt khi đo đúng tải và ngưỡng yêu cầu.', '',
               '## Điều kiện đóng nghiệm thu', '',
               '1. Xác minh runtime SHA/image digest và thời điểm deploy cho frontend/backend/AI; đối chiếu baseline trước/sau.',
               '2. Triage từng FAIL, phân biệt sản phẩm/script/dữ liệu/môi trường; retest bản sửa cùng luồng và phân quyền liên quan.',
               '3. Hoàn tất manual PM, API semantic review và các nhánh rủi ro chưa có bằng chứng (đồng thời/mất mạng/hết phiên thật).',
               '4. Chạy regression trên bản bàn giao; luồng trọng yếu PASS, không còn lỗi nghiêm trọng về quyền/mất bài/sai điểm hoặc BLOCKED trọng yếu.',
               '5. Chủ dự án xác nhận các lỗi chấp nhận còn lại; giữ journal ARCHIVED riêng với DELETED.', '']
    (out / 'README.md').write_text('\n'.join(report), encoding='utf-8')
    body = '<html lang="vi"><meta charset="utf-8"><title>Nghiệm thu EnglishHub</title><style>body{font:16px system-ui;max-width:1100px;margin:40px auto;padding:20px;line-height:1.6}pre{white-space:pre-wrap}a{margin-right:20px}</style><h1>Nghiệm thu EnglishHub</h1><p><a href="traceability.csv">Ma trận truy vết</a><a href="triage.csv">Triage</a><a href="api-request-review.csv">API review</a><a href="baseline.json">Phiên bản</a></p><pre>' + html.escape('\n'.join(report)) + '</pre></html>'
    (out / 'index.html').write_text(body, encoding='utf-8')
    save('manifest.json', {'generatedAt': NOW(), 'files': {p.name: sha(p) for p in out.iterdir() if p.is_file() and p.name != 'manifest.json'}})
    print(json.dumps({'output': str(out), 'inventory': inventory['total'], 'apiRequests': len(requests), 'runs': runs}, ensure_ascii=False))


if __name__ == '__main__':
    main()
