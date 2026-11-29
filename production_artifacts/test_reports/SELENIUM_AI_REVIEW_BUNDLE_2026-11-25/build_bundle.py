import csv
import hashlib
import io
import json
import os
import re
import shutil
import subprocess
import zipfile
from collections import Counter
from datetime import datetime, timezone, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
STAMP = datetime.now(timezone(timedelta(hours=7))).strftime('%Y%m%d-%H%M%S')
EXPORTS = ROOT.parents[1] / 'exports'
BUNDLE = EXPORTS / ('EnglishHub-Selenium-AI-Review-' + STAMP)
PROJECT = BUNDLE / 'project' / 'EnglishHub'
PROJECT.mkdir(parents=True, exist_ok=False)
REVIEW = BUNDLE / 'review'
REVIEW.mkdir()
print('Preparing complete Selenium source and selected execution evidence...', flush=True)

TEXT = {'.js', '.mjs', '.cjs', '.json', '.jsonl', '.md', '.txt', '.csv', '.html', '.xml', '.yml', '.yaml', '.properties', '.ts', '.tsx', '.css', '.scss', '.py', '.ps1', '.bat', '.cmd', '.sh', '.gradle', '.log', '.toml', '.sql'}
SKIP_DIRS = {'node_modules', '.git', '.cache', '__pycache__', '.pytest_cache', '.venv', 'venv', 'build', 'dist', 'target', 'tmp'}
secrets = set()
for env in [ROOT / '.env', ROOT / 'test/.env', ROOT / 'test/selenium/.env', ROOT / 'backend/.env', ROOT / 'frontend/.env', ROOT / 'ai-service/.env']:
    if env.exists():
        for line in env.read_text(encoding='utf-8-sig', errors='replace').splitlines():
            m = re.match(r'\s*(?:export\s+)?([\w]+)\s*=\s*(.*?)\s*$', line)
            if m and re.search(r'PASSWORD|TOKEN|SECRET|API_KEY|PRIVATE_KEY|ADMIN_EMAIL', m[1], re.I):
                value = m[2].strip('"\'')
                if len(value) >= 6 and '${' not in value:
                    secrets.add(value)
secret_values = sorted(secrets, key=len, reverse=True)
manifest = []
omissions = Counter()
redactions = Counter()
source_files = set()

def selected_file(p):
    if p.is_symlink():
        omissions['symlinks'] += 1
        return False
    if p.name.startswith('.env') and p.name != '.env.example':
        omissions['actual_environment_files'] += 1
        return False
    if p.suffix.lower() in {'.pem', '.key', '.p12', '.pfx', '.jks', '.pyc', '.zip', '.har'}:
        omissions['keys_caches_archives_or_raw_network_captures'] += 1
        return False
    return True

def gather(relative, excluded=()):
    p = ROOT / relative
    if not p.exists():
        omissions['missing_optional_path:' + relative] += 1
        return
    if p.is_file():
        if selected_file(p):
            source_files.add(p)
        return
    for directory, dirs, files in os.walk(p):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS and d not in excluded and not (Path(directory) / d).is_symlink()]
        for name in files:
            f = Path(directory) / name
            if selected_file(f):
                source_files.add(f)

gather('test/selenium', excluded={'reports'})
for rel in ['test/requirements', 'test/docs', 'test/scripts', 'test/README.md', 'test/package.json', 'AGENTS.md', 'docs/core', 'docs/features', 'docs/guidelines', 'frontend/src', 'frontend/package.json', 'frontend/package-lock.json', 'frontend/tsconfig.json', 'backend/src', 'backend/build.gradle', 'backend/settings.gradle', 'backend/gradle', 'backend/gradlew', 'backend/gradlew.bat', 'ai-service/app', 'ai-service/tests', 'ai-service/README.md', 'ai-service/requirements.txt', 'ai-service/.env.example']:
    gather(rel)
campaigns = ['LOW_UC_AUTOMATION_2026-11-24', 'FOCUSED_UC_AUTOMATION_2026-11-24', 'FINAL_SRS_STAGING_2026-11-21', 'APPROVED_REQUIREMENTS_2026-11-20', 'TESTING_NEW_RETEST_2026-11-24', 'TESTING_DEEP_RETEST_2026-11-24', 'ACCEPTANCE_2026-11-22']
for name in campaigns:
    gather('production_artifacts/test_reports/' + name)
report_names = []
for p in (ROOT / 'test/selenium/reports').iterdir():
    if p.is_dir() and (p.name == 'final-srs-full-20261121' or p.name.startswith(('low-uc-', 'focused-uc-'))):
        report_names.append(p.name)
        gather(p.relative_to(ROOT).as_posix())

credential_key = re.compile(r'password|access.?token|refresh.?token|authorization|cookie|secret|api.?key|presignedurl|uploadurl|downloadurl', re.I)
def redact_json(value):
    if isinstance(value, dict):
        result = {}
        for k, v in value.items():
            if credential_key.search(k) and v not in (None, '', '[REDACTED]'):
                result[k] = '[REDACTED]'
                redactions['sensitive_report_fields'] += 1
            else:
                result[k] = redact_json(v)
        return result
    if isinstance(value, list):
        return [redact_json(v) for v in value]
    return value

for i, src in enumerate(sorted(source_files), 1):
    relative = src.relative_to(ROOT).as_posix()
    data = src.read_bytes()
    original_hash = hashlib.sha256(data).hexdigest()
    if b'-----BEGIN PRIVATE KEY-----' in data or b'-----BEGIN RSA PRIVATE KEY-----' in data:
        omissions['private_key_content'] += 1
        continue
    if src.suffix.lower() in TEXT or src.name.startswith('.env') or src.name in {'gradlew', '.gitignore'}:
        try:
            text = data.decode('utf-8-sig')
        except UnicodeDecodeError:
            text = None
        if text is not None:
            for value in secret_values:
                n = text.count(value)
                if n:
                    text = text.replace(value, '[REDACTED]')
                    redactions['actual_environment_values'] += n
            is_report = relative.startswith('production_artifacts/') or relative.startswith('test/selenium/reports/')
            if is_report:
                if src.suffix.lower() == '.json':
                    try:
                        parsed = json.loads(text)
                        scrubbed = redact_json(parsed)
                        if parsed != scrubbed:
                            text = json.dumps(scrubbed, ensure_ascii=False, indent=2) + '\n'
                    except json.JSONDecodeError:
                        pass
                text, n = re.subn(r'eyJ[A-Za-z0-9_-]{5,}\.[A-Za-z0-9_-]{5,}\.[A-Za-z0-9_-]{8,}', '[REDACTED_JWT]', text)
                redactions['jwt_strings'] += n
                text, n = re.subn(r'(Bearer\s+)[A-Za-z0-9_.+/=-]{10,}', r'\1[REDACTED]', text, flags=re.I)
                redactions['bearer_strings'] += n
                text, n = re.subn(r'((?:X-Amz-(?:Signature|Credential|Security-Token)|access_token|refresh_token)=)[^\s"\'<>\\&]+', r'\1[REDACTED]', text, flags=re.I)
                redactions['signed_url_parameters'] += n
            # Keep original bytes and BOM when no sanitization changed content.
            if text != data.decode('utf-8-sig'):
                data = text.encode('utf-8')
    destination = PROJECT / relative
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_bytes(data)
    manifest.append({'path': 'project/EnglishHub/' + relative, 'size': len(data), 'sha256': hashlib.sha256(data).hexdigest(), 'originalSha256': original_hash, 'sanitized': hashlib.sha256(data).hexdigest() != original_hash})
    if i % 1000 == 0:
        print(f'Collected {i}/{len(source_files)} files...', flush=True)

def write_json(name, value):
    (REVIEW / name).write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

catalog = json.loads((PROJECT / 'test/selenium/catalog/cases.json').read_text(encoding='utf-8'))
index = json.loads((PROJECT / 'test/selenium/catalog/case-index.json').read_text(encoding='utf-8'))
counts = Counter(re.search(r'UC\d{3}', c['requirement'])[0] if re.search(r'UC\d{3}', c['requirement']) else 'NFR' for c in catalog['cases'] if not c.get('scopeExclusion'))
assert catalog['total'] == 406 and sum(bool(c.get('scopeExclusion')) for c in catalog['cases']) == 4
assert all((PROJECT / 'test/selenium' / index[c['id']]['sourceFile']).is_file() for c in catalog['cases'] if not c.get('scopeExclusion'))
with (REVIEW / 'UC_COUNTS.csv').open('w', encoding='utf-8-sig', newline='') as f:
    writer = csv.writer(f); writer.writerow(['UC', 'Active Selenium procedures']); writer.writerows(sorted(counts.items()))

commands = [(['node', 'test/selenium/run.js', '--list'], 'inspection.json'), (['npm.cmd', '--prefix', 'test/selenium', 'run', 'check'], 'framework-checks.txt')]
for command, output in commands:
    run = subprocess.run(command, cwd=ROOT, capture_output=True, encoding='utf-8', errors='replace', check=True)
    (REVIEW / output).write_text(run.stdout + run.stderr, encoding='utf-8')
inspection = json.loads((REVIEW / 'inspection.json').read_text(encoding='utf-8'))
assert inspection['procedures'] == 402 and inspection['excluded'] == 4
git_head = subprocess.run(['git', 'rev-parse', 'HEAD'], cwd=ROOT, capture_output=True, encoding='utf-8', check=True).stdout.strip()
write_json('CONTEXT.json', {'createdAt': datetime.now(timezone(timedelta(hours=7))).isoformat(), 'localGitHead': git_head, 'uncommittedWorkspaceSnapshot': True, 'catalogTotal':406, 'activeProcedures':402, 'approvedExclusions':4, 'originalWorkbookCaseIds':170, 'ucCounts':dict(sorted(counts.items())), 'frameworkChecks':{'passed':49,'failed':0,'meaning':'Internal runner tests, not application business PASS'}, 'includedExecutionFolders':sorted(report_names), 'includedReportCampaigns':campaigns, 'manualDrafts':'Outside project; excluded from Selenium review bundle per user instruction', 'missingOriginalWorkbook':catalog['sources']['workbook'], 'originalWorkbookNote':'The original XLSX matching this hash was not located. Canonical JSON/CSV, parent-cases and split-plan are included; no unrelated workbook substituted.', 'deploymentCaveat':'Application source is a local reference snapshot. Do not assume this HEAD equals the exact deployed code of every historical execution.'})
write_json('SANITIZATION.json', {'excluded':dict(omissions), 'redactionCounts':dict(redactions), 'credentialPolicy':'Actual .env files and values, private keys, report auth fields and signed URL credentials removed. Synthetic test inputs in source are retained. Screenshots are original test fixture images, not edited.', 'sourceFilesIncluded':len(manifest), 'filesSanitized':sum(e['sanitized'] for e in manifest)})
write_json('SOURCE_MANIFEST.json', manifest)

intro = '''GÓI REVIEW SELENIUM ENGLISHHUB — 25/11/2026

Đọc PROMPT_REVIEW.txt rồi bắt đầu tại project/EnglishHub.
Gói này là snapshot workspace có thay đổi chưa commit, không phải một release đã nghiệm thu.

1. Phạm vi
- Toàn bộ source test/selenium: cases, common, runner, UI helpers, fixture pool, config, tools, tests, package-lock, fixtures, catalog, Qase mapping.
- 406 mã trong catalog = 402 procedure có mã chạy + 4 ngoài phạm vi. Giữ truy vết 170 ID gốc; không hiểu 406 là 406 mục tiêu độc lập đã PASS.
- SRS cuối PDF 21/11, sổ quyết định đã duyệt và các cập nhật PM mới trong TESTING_DEEP_RETEST_2026-11-24.
- Mã frontend/backend/AI service để đối chiếu selector, DTO và nghiệp vụ. Mã local không tự chứng minh phiên bản đã deploy trong log lịch sử.
- Toàn bộ bằng chứng lượt full 361 ca ngày 21/11 và các lượt bổ sung/retest low-uc, focused-uc ngày 24/11.
- Báo cáo Testing mới/Testing sâu, đối chiếu PM, mapping Qase và danh mục CSV.

2. Điểm bắt đầu
project/EnglishHub/test/selenium/catalog/cases.json
project/EnglishHub/test/selenium/catalog/case-index.csv
project/EnglishHub/test/selenium/common/runner/registry.js
project/EnglishHub/test/requirements/README.md và approved.json
project/EnglishHub/production_artifacts/test_reports/TESTING_DEEP_RETEST_2026-11-24/DOI_CHIEU_CHOT_PM.md
project/EnglishHub/production_artifacts/test_reports/LOW_UC_AUTOMATION_2026-11-24/
review/CONTEXT.json, UC_COUNTS.csv, SOURCE_MANIFEST.json, SANITIZATION.json

3. Kiểm tra mà không chạy staging
Yêu cầu Node >=22, npm; mở terminal tại project/EnglishHub:
  npm --prefix test/selenium ci
  node test/selenium/run.js --list
  npm --prefix test/selenium run check
  node test/selenium/tools/find-cases.js --requirement=UC026
  node test/requirements/find.mjs UC026
49/49 là test nội bộ của runner, KHÔNG phải 49 TC nghiệp vụ của ứng dụng đã PASS.
Chạy thật cần Chrome/driver, Windows PowerShell/System.Speech cho fixture Speaking, tài khoản Admin staging riêng và .env mới. Các run thật tạo/sửa/xóa fixture; chỉ thực hiện khi chủ dự án yêu cầu. Không dùng dữ liệu người dùng thật.

4. Cách đọc lịch sử kết quả
- Mốc 21/11: 361 ca, 301 PASS / 53 FAILED / 3 BLOCKED / 4 SKIPPED; đây là snapshot lịch sử, không phải 406 ca hiện tại.
- 28 ca bổ sung: sau sửa lỗi mã test và retest có 23 PASS / 3 FAIL / 2 BLOCKED, Qase run 33. Đây là tổng hợp kết quả mới nhất từng ca qua nhiều lượt, không phải một lượt 406 ca chung phiên bản code.
- Tái hiện 3 lỗi: hạn nộp và điểm 0 tái hiện được; transcript lần tái hiện mới bị BLOCKED khi AI không tạo kết quả. Ảnh lịch sử UI transcript vẫn giữ riêng.
- Lượt AI chờ dài: 3 BLOCKED. Budget xử lý 300s, UI 120s nhưng cả ba job trả FAILED sau khoảng 62–63s; không gọi là Selenium hết timeout. Xem ai-long-wait/summary.json.
- Qase run 34 có phản hồi ghi/complete thành công nhưng GET chưa xác minh được; xem three-fail-reproduction/qase-run.json. Không dùng lời ACK làm bằng chứng đã đồng bộ.
- Ảnh, kết quả và hash procedure có nguồn/thời điểm riêng. Không đổi FAIL cũ thành PASS chỉ vì source mới đã thay đổi.

5. Các vấn đề cần đặc biệt review
- DO_001 chỉ kiểm có chữ Hạn/Deadline, không kiểm ngày; ảnh 21/11 đã hiện Mở trực tuyến nhưng ca PASS. Ca UC015_AUTO_EXACT_DEADLINE bắt được lệch giá trị.
- RES_001 dùng điểm 7, tìm số trên toàn trang; thiếu biên điểm 0. UC031_AUTO_OFFICIAL_ZERO kiểm đúng thẻ Reading và API, thấy Chưa có điểm thay vì 0/10.
- GRD_011 ngày 21/11 đã FAIL vì transcript không hiện. Không coi lỗi này là hoàn toàn mới; phân biệt AI không có kết quả với API có kết quả nhưng UI không cập nhật.
- Kiểm hiện trạng các case cap/lượt làm theo chốt PM mới, không mặc nhiên áp expected cũ về giảm cap dưới số lượt đã dùng.
- Kiểm assertion có thể PASS giả, sai role, sai submissionId, nhầm điểm thô/thang10, fixture dùng chung làm nhiễu, cleanup/retention, snapshot đã cũ, TC trùng mục tiêu và các nhánh chưa có assertion thực.

6. Các thành phần không đưa vào
Không có .env thật, private key, node_modules, cache, build, profile trình duyệt hay toàn bộ hàng GB báo cáo lặp.
Manual draft chưa duyệt vẫn nằm tmp ngoài dự án, không tính vào Selenium.
Không tìm thấy XLSX gốc đúng hash đã ghi trong catalog; bản JSON/CSV, split-plan và nguồn PDF đã có đầy đủ. Các đường dẫn tuyệt đối cũ và URL GitHub/Trello có thể cần môi trường/tài khoản gốc.
Ảnh không chỉnh sửa. Bản báo cáo text/JSON được che thông tin xác thực; manifest ghi hash trước/sau để phân biệt bản đã làm sạch.
'''
(BUNDLE / 'START_HERE.txt').write_text(intro, encoding='utf-8')
prompt = '''Bạn là reviewer độc lập cho bộ kiểm thử Selenium EnglishHub.
Hãy đọc START_HERE.txt và review source trong project/EnglishHub, ưu tiên toàn bộ 402 procedure, đối chiếu 406 mã catalog và 4 loại trừ.

Mục tiêu là đánh giá ĐỘ ĐÚNG VÀ ĐỘ PHỦ THỰC, không đánh giá bằng số lượng TC hoặc số unit test runner PASS.

Yêu cầu review:
1) Truy vết SRS/quyết định PM → UC → test ID → fixture → thao tác Selenium → assertion UI/API → bằng chứng. Ưu tiên các quyết định đã chốt mới, nêu xung đột thay vì tự suy diễn nghiệp vụ.
2) Kiểm toàn bộ registry và case-index: ID có procedure thật, không stub, đúng vai trò và suite; phân biệt split variant với mục tiêu mới, TC trùng lặp và ID ngoài phạm vi.
3) Tìm PASS giả: regex chỉ kiểm nhãn, tìm số toàn trang, falsy 0/null, selector nhầm/ẩn, ràng buộc fixture không đủ, API setup thay cho thao tác UI cần test, assertion không kiểm mục tiêu trong title/expected, bỏ qua nhánh cuối.
4) Kiểm fixture biệt lập, đồng thời, điều kiện ban đầu, xác minh dữ liệu tạo, upload/audio thật, quyền sở hữu, thời gian/múi giờ, maxSubmissions và cleanup/retention.
5) Kiểm AI: chờ 300s cho job, 120s cho UI; không mock thành công, không refresh che lỗi tự cập nhật; phân biệt FAILED terminal phía job, pending chậm và timeout phía Selenium. Không coi 49 test nội bộ runner PASS là ứng dụng đạt.
6) Đối chiếu report lịch sử, source hash và ảnh. Kiểm đặc biệt UC015 hạn nộp, UC026 transcript, UC031 điểm0 và vì sao ca cũ lọt lỗi. Không biến mọi FAILED thành bug sản phẩm khi chưa loại lỗi test/fixture/runtime.
7) Chạy kiểm tra read-only/offline nếu có môi trường, nhưng không gọi staging hoặc tạo dữ liệu ngoài hệ thống chỉ để review. Không sửa sản phẩm hay tự commit/push.

Đầu ra tiếng Việt:
- Findings theo P0/P1/P2/P3: mã TC/UC, file:dòng, mô tả chính xác, bằng chứng, cơ chế PASS giả/FAIL giả hoặc nhánh bị thiếu, tác động và đề xuất sửa.
- Bảng đủ 35 UC: số ca, luồng chính/luồng phụ/biên/quyền/lỗi nào đã có và còn thiếu; chỉ kết luận phần đã đọc.
- Tách rõ lỗi test, lỗi sản phẩm có bằng chứng, giả thuyết cần xác minh và phần chưa review.
- Đề xuất TC bổ sung có mục tiêu/fixture/bước/assertion cụ thể; không tăng số lượng bằng cách tách tên mà không thêm kiểm tra.
- Nêu rõ giới hạn: XLSX gốc thiếu, mã local khác khả năng deploy, kết quả hỗn hợp nhiều snapshot, dữ liệu xác thực đã che và các link lịch sử không có trong gói.
Không đánh dấu cả bộ đạt nếu chỉ mới xem vài ca mẫu. Không bịa kết quả runtime.
'''
(BUNDLE / 'PROMPT_REVIEW.txt').write_text(prompt, encoding='utf-8')

print('Verifying package contents and secret removal...', flush=True)
for entry in manifest:
    p = BUNDLE / entry['path']
    data = p.read_bytes()
    assert hashlib.sha256(data).hexdigest() == entry['sha256']
    if p.suffix.lower() in TEXT:
        for secret in secret_values:
            assert secret.encode('utf-8') not in data, 'Actual environment value remains in ' + entry['path']
for p in BUNDLE.rglob('*'):
    if p.is_file():
        assert not (p.name.startswith('.env') and p.name != '.env.example')
        assert 'node_modules' not in p.parts

all_files = sorted(p for p in BUNDLE.rglob('*') if p.is_file())
write_json('PACKAGE_MANIFEST.json', [{'path':p.relative_to(BUNDLE).as_posix(),'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()} for p in all_files])
zip_path = BUNDLE.with_suffix('.zip')
print(f'Creating ZIP: {len(all_files) + 1} files, {sum(p.stat().st_size for p in all_files)/1048576:.1f} MiB uncompressed...', flush=True)
with zipfile.ZipFile(zip_path, 'x', compression=zipfile.ZIP_DEFLATED, compresslevel=6) as archive:
    for p in sorted(BUNDLE.rglob('*')):
        if p.is_file():
            archive.write(p, p.relative_to(BUNDLE).as_posix())
with zipfile.ZipFile(zip_path) as archive:
    assert archive.testzip() is None
    assert 'START_HERE.txt' in archive.namelist()
    assert 'project/EnglishHub/test/selenium/catalog/cases.json' in archive.namelist()
checksum = hashlib.sha256(zip_path.read_bytes()).hexdigest()
zip_path.with_suffix('.zip.sha256').write_text(checksum + '  ' + zip_path.name + '\n', encoding='ascii')
receipt = {'zip':str(zip_path),'folder':str(BUNDLE),'zipBytes':zip_path.stat().st_size,'zipMiB':round(zip_path.stat().st_size/1048576,2),'files':len(all_files)+1,'sha256':checksum,'catalog':406,'procedures':402,'excluded':4,'internalChecksPassed':49,'sanitizedFiles':sum(e['sanitized'] for e in manifest),'verification':'CRC all ZIP entries, staged-file SHA256 manifest, known environment-value scan, source/registry inventory verified'}
Path(__file__).with_name('bundle-result.json').write_text(json.dumps(receipt, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(json.dumps(receipt, ensure_ascii=False), flush=True)
