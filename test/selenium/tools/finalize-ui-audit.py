"""Build additive UI audit evidence; never rewrite the earlier audit/run outcomes."""
import csv
import hashlib
import json
import shutil
import subprocess
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
SEL = ROOT / 'test/selenium'
DEST = ROOT / 'production_artifacts/test_reports/QASE_COVERAGE_AUDIT_20261130'

def read(path):
    return json.loads(path.read_text(encoding='utf-8'))

def dump(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2), encoding='utf-8')

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def main():
    command = subprocess.run(['node', str(SEL / 'tools/run-ui-audit.mjs'), '--list'], cwd=ROOT,
                             capture_output=True, text=True, encoding='utf-8', check=True)
    catalog = json.loads(command.stdout)
    manual = {r['localId']: r for r in read(SEL / 'catalog/ui-audit-manual.json')}
    qase = read(SEL / 'catalog/ui-audit-qase.json')
    mapping = {r['id']: r for r in qase['cases']}
    current = digest(SEL / 'common/flows/ui-audit.js')
    runs, latest = [], {}
    for path in sorted((SEL / 'reports').glob('ui-audit-*/summary.json')):
        run = read(path)
        if not run.get('finishedAt'):
            continue
        runs.append({'path': path.parent.relative_to(ROOT).as_posix(),
                     'runId': run['runId'], 'source': run.get('source'),
                     'deployment': run.get('deployment'), 'browser': run.get('browser'),
                     'finishedAt': run['finishedAt'], 'cleanupErrors': run.get('cleanupErrors', []),
                     'retainedFixtures': run.get('retainedFixtures', []),
                     'results': [{k: r.get(k) for k in ['id', 'status', 'reason', 'startedAt', 'finishedAt']}
                                 for r in run['results']]})
        for result in run['results']:
            key = result['id']
            if key in mapping and result.get('finishedAt', '') >= latest.get(key, {}).get('result', {}).get('finishedAt', ''):
                latest[key] = {'run': run, 'path': path.parent, 'result': result}
    records, hashes = [], []
    for c in catalog:
        entry = latest.get(c['id'])
        if not entry:
            records.append({**c, **mapping[c['id']], 'executionStatus': 'NOT_RUN'})
            continue
        source, result = entry['path'], entry['result']
        target = DEST / 'ui-evidence' / c['id']
        target.mkdir(parents=True, exist_ok=True)
        # Recover a source snapshot only when its bytes match the hash measured at execution.
        source_dir = DEST / 'ui-source-snapshots' / source.name
        for relative, key in [('common/flows/ui-audit.js', 'procedureSha256'), ('tools/run-ui-audit.mjs', 'runnerSha256')]:
            file = SEL / relative
            if digest(file) == entry['run']['source'][key]:
                source_dir.mkdir(parents=True, exist_ok=True)
                shutil.copy2(file, source_dir / file.name)
        files = ['execution.json'] + [Path(x).name for x in result.get('screenshots', []) + result.get('evidence', [])]
        for name in set(files):
            src = source / c['id'] / name
            if not src.is_file():
                raise RuntimeError(f'Missing mandatory evidence: {src}')
            dst = target / name
            shutil.copy2(src, dst)
            hashes.append({'path': dst.relative_to(DEST).as_posix(), 'sha256': digest(dst)})
        dump(target / 'provenance.json', {k: entry['run'].get(k) for k in ['runId', 'source', 'deployment', 'browser', 'finishedAt']})
        hashes.append({'path': (target / 'provenance.json').relative_to(DEST).as_posix(), 'sha256': digest(target / 'provenance.json')})
        records.append({**c, **mapping[c['id']], 'executionStatus': result['status'],
                        'reason': result.get('reason'), 'sourceRun': source.name,
                        'procedureSha256': entry['run']['source']['procedureSha256'],
                        'matchesCurrentProcedure': entry['run']['source']['procedureSha256'] == current,
                        'evidence': (target / 'execution.json').relative_to(DEST).as_posix(),
                        'checkpoints': [{k: x.get(k) for k in ['description', 'status', 'error']}
                                        for x in result['log'] if x['phase'] == 'Execution'],
                        'journey': result.get('journey')})
    stamp = datetime.now(timezone.utc).isoformat()
    dump(DEST / 'ui-audit-history.json', {'generatedAt': stamp, 'runs': runs,
         'notice': 'Raw outcomes retained, including invalid early procedures. Use UI_REVIEW.md triage and the latest case evidence for acceptance.'})
    dump(DEST / 'ui-audit-results.json', {'generatedAt': stamp, 'currentProcedureSha256': current,
         'cases': records, 'hashes': hashes})
    dump(DEST / 'ui-audit-qase-sync.json', qase)
    with (DEST / 'ui-uc-matrix.csv').open('w', encoding='utf-8-sig', newline='') as handle:
        writer = csv.DictWriter(handle, fieldnames=['uc', 'designedCaseIds', 'coded', 'executedCaseIds', 'passedCaseIds', 'limitation'])
        writer.writeheader()
        for i in range(1, 36):
            uc = f'UC{i:03d}'
            linked = []
            for r in records:
                related = {r['requirement']}
                if r['id'].startswith('UI_E2E_'):
                    related |= {'UC001','UC010','UC011','UC012','UC013','UC015','UC021','UC022','UC023','UC032'}
                    related.add({'READING':'UC018','LISTENING':'UC019','WRITING':'UC016','SPEAKING':'UC017'}[r['id'].split('_')[-1]])
                if r['id'] == 'UI_CLASS_001':
                    related |= {'UC009','UC010'}
                if uc in related:
                    linked.append(r)
            writer.writerow({'uc': uc, 'designedCaseIds': '|'.join(r['id'] for r in linked),
                             'coded': bool(linked), 'executedCaseIds': '|'.join(r['id'] for r in linked if r['executionStatus'] != 'NOT_RUN'),
                             'passedCaseIds': '|'.join(r['id'] for r in linked if r['executionStatus'] == 'PASSED'),
                             'limitation': 'Bounded UI checkpoint evidence only. Whole-UC coverage remains governed by the existing semantic matrix; an interrupted journey does not prove later checkpoints.'})
    lines = ['# Ca thủ công và Selenium bổ sung', '',
             'Các bước dưới đây có thể thực hiện thủ công; bằng chứng của đợt này do Selenium điều khiển trình duyệt, không phải một lượt nghiệm thu của người kiểm thử thủ công.', '',
             'Tài khoản thử nghiệm duy nhất theo run; không dùng dữ liệu học viên thật. Đổi vai trò bằng phiên đăng nhập sạch. API chỉ chuẩn bị tài khoản, kiểm tra chéo và cleanup.', '']
    for r in records:
        lines += [f"## {r['id']} — {r['title']}", '', f"Qase: [{r['qaseId']}]({r['url']}); UC: {r['requirement']}; quyết định: {', '.join(r['requirementDecisionIds'])}.", '',
                  f"Tiền điều kiện: {r['precondition']}", '', f"Dữ liệu: {r['testData']}", '',
                  f"Thao tác: {r['steps']}", '', f"Expected: {r['expected']}", '',
                  f"Thực thi: **{r['executionStatus']}**. {r.get('reason') or ''}", '']
        lines += ['| Bước | Thao tác | Expected |', '|---|---|---|']
        for index, step in enumerate(manual[r['id']]['steps'], 1):
            lines.append(f"| {index} | {step['action'].replace('|', '/')} | {step['expected_result'].replace('|', '/')} |")
        lines.append('')
        if r.get('evidence'):
            lines += [f"[Bằng chứng và các checkpoint]({r['evidence']}). Nguồn: `{r['sourceRun']}`; hash toàn bộ procedure khớp hiện tại: `{r['matchesCurrentProcedure']}`.", '']
        for step in r.get('checkpoints', []):
            lines.append(f"- {step['status']}: {step['description']}" + (f" — {step['error']}" if step.get('error') else ''))
        lines.append('')
    (DEST / 'UI_MANUAL_CASES.md').write_text('\n'.join(lines), encoding='utf-8')
    print(json.dumps({'cases': len(records), 'counts': {s: sum(r['executionStatus'] == s for r in records) for s in ['PASSED','FAILED','BLOCKED','NOT_RUN']}, 'evidenceFiles': len(hashes), 'completedRuns': len(runs)}, ensure_ascii=False))

if __name__ == '__main__':
    main()
