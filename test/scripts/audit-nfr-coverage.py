"""Reproduce the route inventory and collect available NFR metrics without remote writes.

Run: python test/scripts/audit-nfr-coverage.py
Coverage commands are documented in NFR.md; this collector never runs product flows.
"""
import csv
import hashlib
import json
from pathlib import Path
import re
import subprocess
import shutil
from datetime import datetime, timezone
import xml.etree.ElementTree as ET
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'production_artifacts/test_reports/QASE_COVERAGE_AUDIT_20261130'
OUT.mkdir(parents=True, exist_ok=True)

def read_json(path):
    return json.loads(path.read_text(encoding='utf-8-sig')) if path.exists() else None

def provenance(path):
    return {'path': str(path.relative_to(ROOT)), 'sha256': hashlib.sha256(path.read_bytes()).hexdigest(),
            'modifiedAt': datetime.fromtimestamp(path.stat().st_mtime, timezone.utc).isoformat()}

def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT, text=True).strip()

sample_script = """
import {targets} from './test/lighthouse/targets.mjs';
const item={id:123,moduleId:234};
const data={classId:123,studentId:456,teacherId:456,reading:item,draft:item,
skills:Object.fromEntries(['reading','listening','writing','speaking'].map(x=>[x,item])),
running:Object.fromEntries(['reading','listening','writing','speaking'].map(x=>[x,item])),
submitted:{submissionId:123},...Object.fromEntries(['reading','listening','writing','speaking'].map(x=>[x+'Submitted',{item}]))};
console.log(JSON.stringify(targets.map(t=>({...t,route:typeof t.route==='function'?t.route(data):t.route}))));
"""
targets = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', sample_script], cwd=ROOT, text=True, encoding='utf-8'))
catalog = read_json(ROOT / 'test/selenium/catalog/cases.json')['cases']
nfr_cases = [c for c in catalog if c['id'].startswith('NFR_')]
layout = [c for c in nfr_cases if c.get('parentId') == 'NFR_008']
layout_components = {'login': 'Login', 'class-step1': 'AddClass', 'class-step2': 'AddClass', 'class': 'AddClass',
                     'assignment': 'TeacherCreateAssignment', 'grading': 'TeacherSubmissionDetails',
                     'writing': 'StudentAssignmentWriting', 'reading': 'StudentAssignmentReading',
                     'listening': 'StudentAssignmentListening', 'speaking': 'StudentAssignmentSpeaking',
                     'result': 'StudentSubmissionResult', 'accounts-table': 'Accounts'}
latest_path = ROOT / 'test/reports/lighthouse/runs/staging-live-20261130/summary.json'
latest = read_json(latest_path) or {'results': []}
fresh_path = ROOT / 'test/reports/lighthouse/runs/coverage-audit-20261130/summary.json'
fresh = read_json(fresh_path) or {'results': []}
if fresh_path.exists():
    shutil.copyfile(fresh_path, OUT / 'lighthouse-summary.json')

rows = []
prefix = ''
canonical = {}
for number, line in enumerate((ROOT / 'frontend/src/App.tsx').read_text(encoding='utf-8').splitlines(), 1):
    match = re.search(r'<Route path="([^"]+)" element=\{<([A-Za-z]+)', line)
    if not match:
        continue
    route, component = match.groups()
    if route.startswith('/'):
        prefix = route if component == 'MainLayout' else prefix
        full = route
    else:
        full = prefix + '/' + route
    if component == 'MainLayout':
        continue
    kind = 'redirect' if component in ('Navigate', 'ReportsRedirect') else 'page'
    if route == '*':
        full = '*'
    role = next((r for r in ['admin', 'teacher', 'student'] if full.startswith('/' + r + '/')), 'public')
    key = (role, component)
    canonical_path = canonical.setdefault(key, full) if kind == 'page' else ''
    pattern = '^' + re.sub(r':[A-Za-z]+', '[^/]+', re.escape(full)) + '$'
    # A wildcard fallback is exercised by a separate explicit invalid-path scenario.
    matching = [t for t in targets if full != '*' and re.match(pattern, t['route'].split('?')[0])]
    observed = [r for r in latest['results'] if r.get('status') == 'AUDITED' and full != '*'
                and re.match(pattern, re.sub(r'^https?://[^/]+', '', r.get('url', '')).split('?')[0])]
    fresh_observed = [r for r in fresh['results'] if r.get('status') == 'AUDITED' and full != '*'
                and re.match(pattern, re.sub(r'^https?://[^/]+', '', r.get('url', '')).split('?')[0])]
    layout_cases = [c for c in layout if layout_components.get(c.get('variant', {}).get('form')) == component]
    rows.append({'route': full, 'component': component, 'role': role, 'kind': kind,
                 'canonicalRouteByComponent': canonical_path, 'sourceLine': number,
                 'plannedSnapshotIds': ';'.join(t['id'] for t in matching),
                 'latestAuditedSnapshotIds': ';'.join(r['id'] for r in observed),
                 'freshAuditedSnapshots': ';'.join(r.get('browserName','') + '/' + r['id'] for r in fresh_observed),
                 'layoutCaseIds': ';'.join(c['id'] for c in layout_cases),
                 'usaScope': 'Supporting static snapshots only; dynamic assertions require separate evidence'})

metrics = {'generatedAt': datetime.now(timezone.utc).isoformat(), 'localSha': git('rev-parse', 'HEAD'),
           'productWorkingTreeStatusAtCollection': git('status', '--porcelain', '--', 'frontend/src', 'backend/src', 'ai-service/app'),
           'deployedSha': 'NOT_VERIFIED', 'nfrCatalogCount': len(nfr_cases), 'layoutCaseCount': len(layout),
           'layoutForms': sorted({c['variant']['form'] for c in layout}),
           'lighthouseTargets': len(targets), 'latestSnapshotCount': len(latest['results']),
           'latestBrowsers': latest.get('browsers'), 'sources': []}
metrics['routeGroups'] = {'roleComponentCount': len(canonical),
    'withPlannedSnapshot': len({(r['role'], r['component']) for r in rows if r['plannedSnapshotIds']}),
    'withFreshAuditedSnapshot': len({(r['role'], r['component']) for r in rows if r['freshAuditedSnapshots']})}
metrics['collectorAndProfileSources'] = [provenance(ROOT / path) for path in [
    'test/scripts/audit-nfr-coverage.py', 'frontend/vitest.config.ts',
    'frontend/vitest.full-coverage.config.ts', 'test/lighthouse/targets.mjs', 'test/scripts/collect-sonar-metrics.py']]
source_paths = set()
for folder in ['frontend/src', 'backend/src', 'ai-service/app', 'test/selenium/cases',
               'test/selenium/common', 'test/selenium/catalog', 'test/lighthouse',
               'test/selenium/tools', 'test/selenium/tests', 'test/scripts']:
    for path in (ROOT / folder).rglob('*'):
        if path.is_file() and path.suffix in {'.ts','.tsx','.java','.py','.js','.mjs','.json'} and not any(
                part in {'node_modules','__pycache__','runs'} for part in path.relative_to(ROOT / folder).parts):
            source_paths.add(path)
source_paths.update(ROOT / path for path in ['frontend/vitest.config.ts','frontend/vitest.full-coverage.config.ts','test/scripts/audit-nfr-coverage.py','test/scripts/collect-sonar-metrics.py'])
source_paths.update(ROOT / path for path in ['frontend/package.json', 'frontend/package-lock.json',
    'backend/build.gradle', 'ai-service/requirements.txt', 'test/package.json'] if (ROOT / path).is_file())
source_manifest = [{'path': str(path.relative_to(ROOT)).replace('\\','/'),
                    'sha256': hashlib.sha256(path.read_bytes()).hexdigest()} for path in sorted(source_paths)]
manifest_bytes = json.dumps(source_manifest, ensure_ascii=False, indent=2).encode('utf-8')
(OUT / 'nfr-source-manifest.json').write_bytes(manifest_bytes)
metrics['sourceFingerprintAtCollection'] = {'algorithm':'sha256', 'files':len(source_manifest),
    'digest':hashlib.sha256(manifest_bytes).hexdigest(), 'manifest':'nfr-source-manifest.json',
    'note':'Collection-time working-tree fingerprint. Selenium assertion changes occurred after the Lighthouse run started; Lighthouse imports its own snapshot runner, not Selenium case procedures. This is not a claim that later Selenium edits were executed.'}
for label, path in [('frontendFull', ROOT / 'frontend/coverage-full/coverage-summary.json'),
                    ('frontendBaselineExisting', ROOT / 'frontend/coverage/coverage-summary.json'),
                    ('aiFull', OUT / 'ai-coverage.json')]:
    report = read_json(path)
    if report:
        metrics[label] = report.get('total', report.get('totals'))
        metrics['sources'].append(provenance(path))
        if label == 'frontendFull':
            shutil.copyfile(path, OUT / 'frontend-full-coverage-summary.json')

jacoco = ROOT / 'backend/build/reports/jacoco/test/jacocoTestReport.xml'
if jacoco.exists():
    root = ET.parse(jacoco).getroot()
    metrics['backendJacoco'] = {c.attrib['type']: {**{k: int(c.attrib[k]) for k in ['missed', 'covered']},
        'pct': round(100 * int(c.attrib['covered']) / max(1, int(c.attrib['covered']) + int(c.attrib['missed'])), 2)}
        for c in root.findall('counter')}
    metrics['sources'].append(provenance(jacoco))
test_xml = list((ROOT / 'backend/build/test-results/test').glob('TEST-*.xml'))
if test_xml:
    suites = [ET.parse(p).getroot() for p in test_xml]
    metrics['backendJUnitExisting'] = {key: sum(int(s.attrib.get(key, 0)) for s in suites)
        for key in ['tests', 'failures', 'errors', 'skipped']}
    metrics['backendJUnitExisting']['note'] = 'Read existing XML; consult current run metadata before claiming freshly executed.'

sonar = {'endpoint': 'http://localhost:9000', 'status': 'UNAVAILABLE'}
try:
    with urlopen(sonar['endpoint'] + '/api/server/version', timeout=3) as response:
        sonar.update(status='REACHABLE', version=response.read().decode())
except Exception as error:
    sonar['reason'] = str(error)
metrics['sonar'] = sonar
measured_sonar = read_json(OUT / 'sonar-metrics.json')
if measured_sonar:
    measured_sonar['reason'] = measured_sonar.get('failure', {}).get('reason', '')
    metrics['sonar'] = measured_sonar
    metrics['sources'].append(provenance(OUT / 'sonar-metrics.json'))
    sonar = measured_sonar
metrics['freshLighthouse'] = {key: fresh.get(key) for key in ['runId','startedAt','finishedAt','localSha','deployedSha','browsers','cleanup']}
metrics['freshLighthouse']['resultCount'] = len(fresh['results'])
metrics['freshLighthouse']['statuses'] = {s: sum(r.get('status') == s for r in fresh['results']) for s in sorted({r.get('status','UNKNOWN') for r in fresh['results']})}
failure_rows = []
for path in test_xml:
    for case in ET.parse(path).getroot().findall('testcase'):
        for failure in case.findall('failure'):
            detail = failure.text or ''
            category = ('DOCKER_UNAVAILABLE' if 'Docker' in detail else
                        'DB_CONNECTION_REFUSED' if 'ConnectException' in detail or 'Connection refused' in detail else
                        'CONTEXT_FAILURE_THRESHOLD_UNREACHED' if 'failure threshold' in detail else 'REQUIRES_INDIVIDUAL_DIAGNOSIS')
            failure_rows.append({'class': case.attrib.get('classname'), 'case': case.attrib.get('name'),
                'type': failure.attrib.get('type'), 'classification': category,
                'xml': str(path.relative_to(ROOT))})
metrics['backendFailureClassifications'] = {s: sum(r['classification']==s for r in failure_rows) for s in sorted({r['classification'] for r in failure_rows})}
(OUT / 'backend-failure-classifications.json').write_text(json.dumps(failure_rows, ensure_ascii=False, indent=2), encoding='utf-8')
ai_xml = OUT / 'ai-junit.xml'
if ai_xml.exists():
    ai_cases = list(ET.parse(ai_xml).getroot().iter('testcase'))
    metrics['aiJUnit'] = {'total': len(ai_cases), 'failures': sum(c.find('failure') is not None or c.find('error') is not None for c in ai_cases),
        'skipped': [{'case': c.attrib.get('name'), 'reason': c.find('skipped').attrib.get('message')} for c in ai_cases if c.find('skipped') is not None]}
metrics['coveragePolicy'] = 'Whole-source metrics are diagnostic; final SRS MAI-05 acceptance remains the four designated frontend files, each metric >=80%. Existing metrics are not proof of fresh execution or deployment.'

full = read_json(ROOT / 'frontend/coverage-full/coverage-summary.json') or {}
metrics['frontendFullSourceFileCount'] = max(0, len(full) - 1)
metrics['frontendZeroCoveredLines'] = [
    {'path': path.replace('\\','/').split('/frontend/')[-1], 'lines': data['lines']['total']}
    for path, data in full.items() if path != 'total' and data['lines']['total'] > 0 and data['lines']['covered'] == 0]
metrics['frontendZeroCoveredLines'].sort(key=lambda r: -r['lines'])
designated = ['Login.tsx', 'TeacherCreateAssignment.tsx', 'StudentAssignmentWriting.tsx', 'TeacherSubmissionDetails.tsx']
metrics['designatedFrontendFilesFromFullRun'] = {
    name: next(({metric: data[metric]['pct'] for metric in ['statements', 'branches', 'functions', 'lines']}
                for path, data in full.items() if path.endswith('\\' + name) or path.endswith('/' + name)), None)
    for name in designated}
metrics['runs'] = {}
for name, relative in [('frontend', 'frontend/full-coverage-run.log'), ('backend', 'backend/nfr-coverage-run.log'),
                       ('backendJacocoReport', 'backend/nfr-jacoco-report.log'), ('ai', 'ai-service/nfr-coverage-run.log')]:
    path = ROOT / relative
    if not path.exists():
        path = OUT / (name + '-run.log')
    if not path.exists():
        continue
    # PowerShell redirection can write UTF-16; preserve original bytes and decode only for inspection.
    raw = path.read_bytes()
    content = raw.decode('utf-16') if raw.startswith(b'\xff\xfe') else raw.decode('utf-8', errors='replace')
    if path.resolve() != (OUT / (name + '-run.log')).resolve():
        shutil.copyfile(path, OUT / (name + '-run.log'))
    metrics['runs'][name] = {'source': provenance(path), 'log': name + '-run.log',
        'summaryLines': [line.strip() for line in content.splitlines()
                         if re.search(r'Test Files|Tests\s+\d|tests completed|BUILD FAILED|BUILD SUCCESSFUL|passed.*in |No module named|No data to report', line)],
        'note': 'This is a local working-tree run, not staging acceptance.'}
    if name == 'backend':
        totals = re.search(r'(\d+) tests completed, (\d+) failed, (\d+) skipped', content)
        if totals:
            metrics['backendCurrentRunTotals'] = dict(zip(['total','failed','skipped'], map(int, totals.groups())))
metrics['backendMeasurementLimit'] = 'Jacoco covers the partial local run. Failures include unavailable PostgreSQL/Flyway and Docker. JUnit XML directory can contain stale files; exact current-run totals are in backend-run.log. Do not infer product FAIL or complete regression PASS from this run.'
requirements = [
    ('USA-01','Nhãn + required + valid/empty/invalid trên 4 form','Snapshot có; chưa thực thi lại toàn validation matrix sau sửa assertion'),
    ('USA-02','Loading, success/failure, disabled và chống gửi lặp','Chưa chạy lại dynamic Selenium trên release chọn'),
    ('USA-03','Menu đúng vai trò, đường đi và quay lại','Snapshot direct URL không thay click/back/alias'),
    ('USA-04','Tên/icon/trạng thái nhất quán và có chữ','Checklist mới là mẫu; findings lịch sử chưa retest'),
    ('USA-05','Không che khuất controls trên Chrome và Edge','Có snapshot mới; chưa lặp layout geometry tất cả trang'),
    ('USA-06','Empty/filter/reset khôi phục danh sách','Snapshot empty có; assertion audit reset mới chưa chạy live'),
    ('MAI-01','Trách nhiệm module và review thay đổi','Chưa review đầy đủ diff release được chốt'),
    ('MAI-02','Flyway có phiên bản và migration trên DB sạch','Run mới bị chặn DB/Docker'),
    ('MAI-03','Commit/PR/task/review truy vết release','Chưa xác minh quy trình trên SHA release chốt'),
    ('MAI-04','Thành viên mới thiết lập hệ thống theo hướng dẫn','Chưa fresh-member setup lại'),
    ('MAI-05','Hồi quy trọng yếu PASS + 16 chỉ số coverage >=80','16/16 coverage đạt; regression BE chưa PASS và AI có skip'),
    ('MAI-06','CI test/lint/typecheck/build thành công đúng commit','Chưa kiểm CI/deployed SHA nghiệm thu'),
]
with (OUT / 'nfr-requirement-checklist.csv').open('w', newline='', encoding='utf-8-sig') as handle:
    writer = csv.writer(handle)
    writer.writerow(['requirement','applicable','releaseVerdict','acceptanceCriterion','evidenceLimit'])
    writer.writerows((identifier, True, 'NOT_VERIFIED', criterion, limit) for identifier,criterion,limit in requirements)
metrics['releaseRequirementChecklist'] = {'applicable':12,'verifiedPass':0,'verifiedFail':0,'notVerified':12,
    'reason':'Release SHA not verified and dynamic/regression prerequisites incomplete. Supporting evidence is reported separately; NOT_VERIFIED does not mean product FAIL.'}

with (OUT / 'nfr-route-matrix.csv').open('w', newline='', encoding='utf-8-sig') as handle:
    writer = csv.DictWriter(handle, fieldnames=rows[0].keys())
    writer.writeheader()
    writer.writerows(rows)
(OUT / 'nfr-route-matrix.json').write_text(json.dumps(rows, ensure_ascii=False, indent=2), encoding='utf-8')
(OUT / 'nfr-metrics.json').write_text(json.dumps(metrics, ensure_ascii=False, indent=2), encoding='utf-8')

def pct(metric, key):
    value = metrics.get(metric) or {}
    cell = value.get(key)
    return cell.get('pct', 'N/A') if isinstance(cell, dict) else cell if cell is not None else 'N/A'

missing_snapshots = [r['route'] for r in rows if r['kind']=='page' and not r['plannedSnapshotIds'] and r['canonicalRouteByComponent']==r['route']]
alias_explanations = [r['route'] + ' → ' + ', '.join(x['route'] for x in rows if x['role']==r['role']
    and x['component']==r['component'] and x['plannedSnapshotIds']) for r in rows
    if r['route'] in missing_snapshots]
missing_layout = [r['route'] for r in rows if r['kind']=='page' and not r['layoutCaseIds'] and r['canonicalRouteByComponent']==r['route']]
table = '\n'.join('| ' + name + ' | ' + ' | '.join(str((metrics['designatedFrontendFilesFromFullRun'][name] or {}).get(k, 'N/A')) for k in ['statements','branches','functions','lines']) + ' |' for name in designated)
report = f'''# Kiểm toán Usability và Maintainability — 30/11/2026

## Kết luận và phạm vi bằng chứng

Chưa có căn cứ tuyên bố phủ toàn trang hoặc nghiệm thu toàn dự án. Có {len(nfr_cases)} ca `NFR_` trong catalog, gồm {len(layout)} ca layout (12 trạng thái × Chrome/Edge × 1366/1920). Báo cáo `docs/core/05.EVIDENCE.md:56` còn ghi 60 ca. Route inventory đếm {len(rows)} đường dẫn khai báo tường minh, {sum(r['kind']=='page' for r in rows)} page routes và {len(canonical)} nhóm vai trò + component; alias/redirect được ghi riêng trong CSV, không suy ra một route tương đương đã thực thi.

Nguồn chuẩn là final PDF 21/11 và `test/requirements/approved.json`, theo `test/requirements/README.md`. `docs/core/01.SRS.md` còn mô tả USA/MAI phiên bản cũ. MAI-05 cuối chỉ yêu cầu bốn trang chỉ định đạt 80% ở từng chỉ số; coverage toàn src dưới 80% là chẩn đoán bổ sung, không tự thành vi phạm MAI-05.

## Usability: trang, assertion, lần chạy

- Registry Lighthouse có {len(targets)} target; lần bổ sung này thêm archive, reset form chưa có token, 403 và 404. Tình trạng thực thi từng target/browser nằm ở `freshAuditedSnapshots` và raw run mới phía dưới. Reset không dùng token giả, không thực hiện reset mật khẩu.
- Có {metrics['routeGroups']['withPlannedSnapshot']}/{len(canonical)} nhóm vai trò + component có ít nhất một target; {metrics['routeGroups']['withFreshAuditedSnapshot']}/{len(canonical)} nhóm đã có snapshot mới khi thu thập. Đây là độ phủ mẫu trang; không tự bao phủ mọi URL alias, dữ liệu, trạng thái hoặc thao tác trong trang.
- URL canonical chưa target trực tiếp nhưng cùng component đã có target qua URL khác: {'; '.join(alias_explanations) or 'không còn'}. Đây là alias/template mapping; đường đi, quyền và redirect từng alias vẫn phải kiểm riêng.
- Màn canonical chưa có case layout theo component: {', '.join(missing_layout)}. Trường `layoutCaseIds` ánh xạ theo component; nó không chứng minh mọi route alias hoặc trạng thái trên component đã chạy.
- Đã sửa hai false-positive trong `nfr-expanded10.cases.js`: reset kiểm đúng controls/nhãn và BLOCKED khi thiếu token thật, thay vì body không rỗng; audit bắt buộc search, empty rows và reset khôi phục record gốc, BLOCKED nếu không có baseline fixture. Internal harness check không thay live execution của hai ca mới sửa.
- Nhất quán nhãn/icon/trạng thái mới kiểm mẫu: `nfr.cases.js:150` draft/cancel hai cặp; `:166` icon tại accounts/classes/assignments; `:175` badge locked student list/detail. Không đủ tuyên bố mọi trạng thái trên mọi trang nhất quán.
- Run `staging-live-20261130/summary.json` có {len(latest['results'])} snapshot, browser {latest.get('browsers')}, deployedSha `{latest.get('deployedSha')}`. Raw scope là supporting evidence, không automatic PASS/FAIL. Không lấy trung bình 94 làm điểm Usability toàn hệ thống.
- Run lịch sử `nfr-complete-v2-20261126` có 128 snapshot Chrome/Edge nhưng raw startedAt 21/11 và local SHA ec5f9ca; deployed SHA chưa xác minh. Không kế thừa nghiệm thu cho source hiện tại.
- Run mới `coverage-audit-20261130` đã ghi {len(fresh['results'])} kết quả: {metrics['freshLighthouse']['statuses']}; finishedAt `{fresh.get('finishedAt','RUNNING_OR_NOT_FINISHED')}`. Xem raw `test/reports/lighthouse/runs/coverage-audit-20261130/summary.json`; snapshot AUDITED không có nghĩa USA PASS. `freshAuditedSnapshots` trong matrix ghi browser thực sự đã audit.
- Cleanup run mới: {json.dumps(fresh.get('cleanup',{}), ensure_ascii=False)}. `ARCHIVED` khác `DELETED`; không ghi toàn bộ fixture đã xóa khi vẫn còn lớp lưu trữ.

## Maintainability và số đo cục bộ

Checklist nghiệm thu có **12/12 yêu cầu áp dụng: 0 PASS đã xác minh, 0 FAIL mới được xác minh, 12 NOT_VERIFIED** trên release hiện tại (chưa chốt deployed SHA và thiếu dynamic/regression/setup/CI). Đây là denominator cấp yêu cầu, không phải snapshot hoặc case count. `nfr-requirement-checklist.csv` nêu điều kiện còn thiếu cho từng USA/MAI. Bằng chứng thành phần như 16/16 chỉ số coverage bốn file đạt được báo riêng; không chuyển thành PASS cả nhóm.

Profile mới `frontend/vitest.full-coverage.config.ts` đo toàn bộ `src/**/*.ts,tsx`, loại test/type declaration, ghi `coverage-full`; giữ baseline `vitest.config.ts` nguyên trạng. Dùng cùng component/unit suite hiện có; không coi đó là API/e2e suite hoặc coverage toàn bộ các tầng của dự án.

| Phạm vi | Statements | Branches | Functions | Lines |
|---|---:|---:|---:|---:|
| Toàn frontend src | {pct('frontendFull','statements')} | {pct('frontendFull','branches')} | {pct('frontendFull','functions')} | {pct('frontendFull','lines')} |
{table}

Chi tiết counts, hash và thời gian artifact: `nfr-metrics.json`. Stdout từng lần: `*-run.log`. Các file FE baseline đọc từ báo cáo toàn src này chỉ là đối chiếu; lệnh acceptance baseline vẫn chạy riêng bằng `npm run test:ui`.

Số test runner không đồng nghĩa số record Qase: tham số hóa, component/unit và các cấp tổng hợp khác nhau. Không so trực tiếp 1.665 FE tests hay 1.730 BE tests với số bản ghi Qase để kết luận đồng bộ.

Profile toàn FE đo {metrics['frontendFullSourceFileCount']} file nguồn; {len(metrics['frontendZeroCoveredLines'])} file có dòng thực thi nhưng 0 dòng được chạy trong suite này. Các file lớn chưa được suite unit/component chạy gồm: {', '.join(r['path'] for r in metrics['frontendZeroCoveredLines'][:10])}. Điều này không phủ nhận E2E riêng nếu có; hai loại coverage cần chứng cứ riêng.

Phân loại từng failure BE từ XML: {metrics['backendFailureClassifications']}. Context failure-threshold là ca chưa đạt tới assertion sau khi context trước đó lỗi; chưa tự xác nhận nguyên nhân gốc cho từng ca. Không ghi các ca này PASS hoặc tự phân loại lỗi sản phẩm. XML directory có thể giữ file cũ; dùng `backendCurrentRunTotals`/stdout để báo tổng run mới. AI skips và lý do được lưu riêng trong `aiJUnit` (FFmpeg/FFprobe thiếu trong PATH nếu có).

- MAI-01: có cấu trúc FE/BE/AI và review lịch sử; chưa thực hiện review trách nhiệm toàn bộ diff release hiện tại. Không suy PASS từ cấu trúc thư mục đơn thuần.
- MAI-02: lần BE mới không hoàn thành kiểm migration vì PostgreSQL/Flyway không kết nối và Docker không có; giữ kết quả môi trường riêng với bug sản phẩm.
- MAI-03: Git/PR review cần đúng release SHA; collector không ghi remote và không kế thừa verdict lịch sử.
- MAI-04: chưa lặp fresh-member setup end-to-end; account/bootstrap trong source có thể đã thay so báo cáo 26/11, nên không giữ FAIL cũ khi chưa retest.
- MAI-05: lưu frontend full-source, bốn file chỉ định, Jacoco partial và AI nếu công cụ chạy được. Bộ hồi quy chưa PASS đầy đủ vì run BE thiếu dịch vụ; TODO/SKIP không tính PASS.
- MAI-06: local coverage test không thay CI đúng SHA và build; chưa xác minh deployed SHA hoặc CI nghiệm thu.
- Sonar `{sonar['endpoint']}`: `{sonar['status']}`; {sonar.get('reason', sonar.get('version',''))}. Không suy số đo Sonar từ Lighthouse hoặc độ phủ test.

Số đo BE từ partial execution: {metrics.get('backendJacoco',{})}. Số đo AI app: {metrics.get('aiFull',{})}. Tỷ lệ coverage sử dụng số dòng/nhánh được instrument, không phải tỷ lệ record Qase hoặc tỷ lệ use case.

## Tái lập

1. `cd frontend; npx vitest run --coverage --config vitest.full-coverage.config.ts` (report `frontend/coverage-full`).
2. `cd backend; ./gradlew.bat test jacocoTestReport`; khi DB/Docker thiếu, báo partial/blocker. `./gradlew.bat jacocoTestReport -x test` chỉ dựng báo cáo từ execution đã có, không chạy lại test.
3. AI cần Python + dependencies trong requirements và coverage. `python -m coverage run --branch --source=app -m pytest --junitxml=<output>/ai-junit.xml`, sau đó `python -m coverage json -o <output>/ai-coverage.json`. Lần này công cụ cài riêng tại `D:/tmp/englishhub-nfr-coverage-tools` qua PYTHONPATH; không sửa dependency repo.
4. Tại root: `python test/scripts/audit-nfr-coverage.py`; `node --test test/lighthouse/tests/config.test.mjs` xác minh registry. Collector không gọi staging hoặc ghi Qase.

Giới hạn: matrix tạo từ Route khai báo trong App.tsx và registry hiện có, không phải browser crawl. Component chung không đồng nghĩa dữ liệu/permission/alias giống nhau. Chỉ khẳng định đã chạy khi có log/raw result gắn đúng commit và môi trường.

Fingerprint source hiện tại (cả file chưa commit) là `{metrics['sourceFingerprintAtCollection']['digest']}`, {len(source_manifest)} file; xem `nfr-source-manifest.json`. Fingerprint thu lúc collect, không hồi tố chứng minh các assertion Selenium mới sửa đã chạy. Lighthouse dùng snapshot runner riêng, không load file case Selenium vừa chỉnh.
'''
(OUT / 'NFR.md').write_text(report, encoding='utf-8')
print(json.dumps({'routes': len(rows), 'pageRoutes': sum(r['kind']=='page' for r in rows),
                  'canonicalPagesByRoleAndComponent': len(canonical), 'nfrCatalogCount': len(nfr_cases),
                  'output': str(OUT)}, ensure_ascii=False))
