"""Build the evidence-backed USA/MAI handover for the 20 November QA round."""
from pathlib import Path
from datetime import datetime, timezone, timedelta
from collections import Counter
import hashlib
import html
import json
import shutil
import subprocess
import csv

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'production_artifacts/test_reports/USA_MAI_HANDOVER_2026-11-20'
OUT.mkdir(parents=True, exist_ok=True)


def read_json(path, default=None):
    path = Path(path)
    if not path.exists():
        return default
    raw = path.read_bytes()
    return json.loads(raw.decode('utf-16' if raw.startswith((b'\xff\xfe', b'\xfe\xff')) else 'utf-8-sig'))


def save(name, data):
    (OUT / name).write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')


def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT, encoding='utf-8').strip()


now = datetime.now(timezone(timedelta(hours=7))).isoformat(timespec='seconds')
display_time = datetime.now(timezone(timedelta(hours=7))).strftime('%H:%M %d/%m/%Y (UTC+7)')
main = read_json(OUT / 'selenium-main/summary.json', {})
lighthouse = read_json(OUT / 'lighthouse-v2/manifest.json', {})
coverage_raw = read_json(OUT / 'coverage/coverage-summary.json', {})
coverage = []
for name, metrics in coverage_raw.items():
    if name != 'total':
        coverage.append({'file': name.replace('\\', '/').split('/')[-1], **{key: metrics[key]['pct'] for key in ['statements', 'branches', 'functions', 'lines']}})
backend = read_json(OUT / 'backend-counts.json', {})
ci_raw = read_json(OUT / 'ci-runs-head.json', {})
ci = [{k: run.get(k) for k in ['name', 'id', 'head_sha', 'conclusion', 'html_url']} for run in ci_raw.get('workflow_runs', []) if run['name'] in ['CI-Frontend', 'CI-Backend', 'CI-AI-Service']]
sonar = read_json(OUT / 'sonar-measures.json', {})
sonar_metrics = {m['metric']: m.get('value') for m in sonar.get('component', {}).get('measures', [])}

# Consolidate by browser/viewport/form, keeping every original attempt separately.
layout = {}
layout_runs = [('selenium-main', main)]
for directory in ['layout-supplement-v3', 'layout-desktop-recheck', 'layout-desktop-single']:
    run = read_json(OUT / directory / 'summary.json', {})
    layout_runs.append((directory, run))
for directory, run in layout_runs:
    for result in run.get('results', []):
        variant = result.get('variant', {})
        if result.get('parentId') != 'NFR_008':
            continue
        key = (variant.get('browser'), variant.get('width'), variant.get('height'), variant.get('form'))
        actual = read_json(OUT / directory / result['id'] / 'actual-viewport.json')
        layout[key] = {'browser': key[0], 'width': key[1], 'height': key[2], 'form': key[3], 'status': result['status'], 'actualViewport': actual, 'caseId': result['id'], 'source': directory, 'execution': f"{directory}/{result['id']}/execution.json"}
layout_rows = sorted(layout.values(), key=lambda r: (r['browser'], r['width'], r['form']))
save('layout-matrix.json', layout_rows)

# Archive the exact acceptance sources with the report for portable review.
sources = ['docs/core/01.SRS.md', 'docs/core/03.TP.md', 'AGENTS.md', 'test/requirements/README.md', 'test/requirements/approved.json', '.agents/rules/convention-fe.md', '.agents/rules/convention-be.md', '.agents/rules/convention-ai.md', '.agents/rules/git-user-mapping.md', 'README.md']
source_manifest = []
for relative in sources:
    path = ROOT / relative
    target = OUT / 'sources' / relative
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(path, target)
    source_manifest.append({'path': relative, 'sha256': hashlib.sha256(path.read_bytes()).hexdigest()})
code_hashes = []
for directory in ['frontend/src', 'backend/src/main', 'ai-service/app', 'test/selenium/cases/08-nfr', 'test/selenium/common', 'test/tools/lighthouse-runner']:
    for path in sorted((ROOT / directory).rglob('*')):
        if path.is_file() and not any(part in ['node_modules', '__pycache__'] for part in path.parts) and path.suffix in ['.java', '.ts', '.tsx', '.py', '.js', '.mjs', '.sql', '.json', '.properties']:
            code_hashes.append({'path': path.relative_to(ROOT).as_posix(), 'sha256': hashlib.sha256(path.read_bytes()).hexdigest()})
save('source-hashes.json', code_hashes)

requirements = [
    ('USA-01', 'FAIL', 'Nhãn và phản hồi biểu mẫu', 'NFR_001 + login-matrix + Vitest + Lighthouse', 'Đăng nhập có nhãn và native validation; 8/8 môi trường đăng nhập đạt. Màn tạo bài tập dùng placeholder thay nhãn cho tiêu đề, đã đối chiếu ảnh và Lighthouse. Các nhánh validation còn thiếu không được suy PASS.', 'RV-USA01-01..05', 'lighthouse-v2/create-assignment-1366.html'),
    ('USA-02', 'NOT VERIFIED', 'Trạng thái và kết quả thao tác', 'NFR_002 + Vitest/RTL + snapshot hỗ trợ', '4 ca Selenium pending/kết quả đạt; component test có API mock, pending và lỗi. Chưa đủ mọi instance thành công/thất bại trên UI-8; snapshot ban đầu không chứng minh trạng thái thoáng qua.', 'RV-USA02-01..04', 'selenium-main/index.html'),
    ('USA-03', 'NOT VERIFIED', 'Điều hướng đúng vai trò và quay lại', 'NFR_003, Selenium bấm menu thật', 'Các menu và đường quay lại trong catalog đã chạy đạt. Chưa đủ đường đi tới cả bốn kỹ năng và mọi màn trên UI-8; không dùng mở URL trực tiếp của Lighthouse thay execution điều hướng.', 'RV-USA03-01..03', 'selenium-main/index.html'),
    ('USA-04', 'FAIL', 'Nhất quán và tên truy cập', 'Checklist ảnh/DOM + NFR_004..007 + Lighthouse', 'Nút quay lại chỉ có biểu tượng tại AddClass không có tên truy cập, vi phạm tiêu chí nút icon có tên. Sai khác Bị khóa/Tạm khóa (Blocked) cần đánh giá ngữ nghĩa; không dùng assertion khớp chuỗi để tự kết luận thêm bug. Lỗi tương phản và heading là khuyến nghị theo audit, không tạo ngưỡng NFR mới.', 'RV-USA04-01', 'lighthouse-v2/create-class-1366.html'),
    ('USA-05', 'NOT VERIFIED', 'Ma trận trình duyệt và viewport', 'Chrome/Edge WebDriver + ảnh + CSS viewport', 'Đã kiểm tra bố cục sáu form tại bốn viewport trên hai trình duyệt, xem ma trận kết quả mới nhất. Đây là probe controls/clipping, chưa chứng minh hoàn thành tất cả tác vụ/màn hình bắt buộc, đặc biệt bốn workspace kỹ năng. Lỗi native window sizing được tách thành lỗi runner và kiểm lại bằng CSS emulation.', 'RV-USA05-01', 'layout-matrix.json'),
    ('USA-06', 'NOT VERIFIED', 'Danh sách rỗng và khôi phục bộ lọc', 'NFR_009 + thủ công/ảnh', 'Ba ca tìm không khớp và xóa từ khóa ở Accounts/Classes/TeacherAssignments đạt. Chưa đủ Student, rỗng tự nhiên, loading/error và mọi tổ hợp UI-8. Regex toàn trang không đủ để chứng minh dữ liệu baseline chính xác.', 'RV-USA06-01..02', 'selenium-main/index.html'),
    ('MAI-01', 'PASS', 'Phân chia trách nhiệm và tài liệu module', 'Review repo, guideline/ADR, SonarQube hỗ trợ', 'Đạt trong phạm vi candidate local và diff HEAD^1→HEAD: bốn file thay đổi đều thuộc FE presentation/layout/styles; API đi qua services. FE/BE/AI tách riêng, có tài liệu trách nhiệm/module và convention. Sonar chỉ hỗ trợ ưu tiên bảo trì; không áp dụng Quality Gate làm điều kiện SRS.', 'RV-MAI01-01', 'module-review.md'),
    ('MAI-02', 'PASS', 'Migration có phiên bản và kiểm tra Backend', 'Git + Flyway + JUnit/Mockito/PostgreSQL', 'Đạt trên candidate local: V1..V5 được Git theo dõi, Flyway áp dụng thành công trên DB riêng, JPA schema validation khởi chạy thành công; suite Backend không có failure/error. Kết quả không tự chuyển sang staging chưa xác nhận SHA.', 'RV-MAI02-01', 'flyway-history.csv'),
    ('MAI-03', 'NOT VERIFIED', 'Truy vết commit/PR và review', 'Git/GitHub + ruleset và roster', 'HEAD là merge PR323 về develop, có FE-86/Trello. API reviews chỉ có APPROVED của hotung9108 (PM), chưa có APPROVED của Zawn-Tsu theo DoD hoặc ngoại lệ được ghi nhận. Có khả năng QA được ghi nơi khác; chưa đủ căn cứ đóng nghiệm thu quy trình.', 'RV-MAI03-01', 'git-review.md'),
    ('MAI-04', 'FAIL', 'Hướng dẫn thiết lập và chạy lại', 'README + Compose config + khởi chạy thực tế', 'FE, BE, AI đã khởi chạy và trả HTTP 200; kiểm riêng bằng port QA, AI mock và dependencies đã cài. README mục 6 hướng dẫn admin@eh.com với mật khẩu bất kỳ nhưng DB mới trả 404, giao diện hiển thị lỗi. Thiếu bước chuẩn bị account khiến hướng dẫn sử dụng sau thiết lập không tái lập được. Chưa thay kiểm tra máy sạch bởi thành viên khác.', 'RV-MAI04-01', 'setup-probes.json'),
    ('MAI-05', 'NOT VERIFIED', 'Hồi quy trọng yếu và coverage', 'Vitest/RTL + JUnit/Mockito + Pytest + Selenium', 'Coverage cả 4 file × 4 metric đạt ≥80%. FE 1022 passed/1 todo; Backend 1856 passed/26 skipped; AI 194 passed. Skip/todo không được tính PASS. Chưa có manifest hồi quy trọng yếu do PM chốt trên cùng release và chưa thực thi các ca bị skip.', 'RV-MAI05-01..02', 'coverage/index.html'),
    ('MAI-06', 'FAIL', 'CI đúng commit và thành phần', 'GitHub Actions run/job/step theo SHA', 'Trên HEAD ec5f9ca: CI Backend success, CI Frontend failure ở Run UI Component Tests and Coverage; bước build bị skipped. Local check đạt không sửa lịch sử CI. Không có CI AI trên SHA này; AI không đổi trong diff candidate và không tự bắt buộc một run mới.', 'RV-MAI06-01', 'ci-jobs-42653370189.json'),
]
req_rows = [{'id': r[0], 'verdict': r[1], 'title': r[2], 'tools': r[3], 'actual': r[4], 'cases': r[5], 'evidence': r[6]} for r in requirements]

findings = [
    {'id':'QA-NFR-01','type':'Defect xác nhận','nfr':'USA-01','severity':'Medium','title':'Tiêu đề bài tập chỉ có placeholder, không có nhãn hiển thị','steps':'Teacher → tạo bài tập → quan sát ô tiêu đề trước/sau khi nhập nội dung.','actual':'Ảnh form trống chỉ có “Nhập tiêu đề bài tập mới...”; placeholder biến mất khi nhập. Lighthouse label/select-name cung cấp chi tiết node liên quan.','expected':'Theo USA-01, placeholder không thay thế nhãn trường nhập.','owner':'Frontend','evidence':'lighthouse-v2/create-assignment-1366.png','retest':'Thêm nhãn rõ ràng, liên kết đúng ô nhập; kiểm lại ở UI-8 và Lighthouse.'},
    {'id':'QA-NFR-02','type':'Defect xác nhận','nfr':'USA-04','severity':'Medium','title':'Nút quay lại tạo lớp thiếu tên truy cập','steps':'Admin → tạo lớp → kiểm tra nút icon mũi tên quay lại.','actual':'Lighthouse button-name thất bại, nút không có tên truy cập phù hợp. Ảnh/DOM xác nhận nút chỉ có biểu tượng.','expected':'Nút chỉ có biểu tượng phải có tên truy cập theo USA-04.','owner':'Frontend','evidence':'lighthouse-v2/create-class-1366.html','retest':'Đặt accessible name theo ngôn ngữ; audit lại và thử thao tác bàn phím.'},
    {'id':'QA-NFR-03','type':'Defect tài liệu','nfr':'MAI-04','severity':'Medium','title':'Hướng dẫn tài khoản mẫu không dùng được sau thiết lập','steps':'Theo README mục 6, thử admin@eh.com và mật khẩu bất kỳ trên DB kiểm thử mới sau migration.','actual':'API 404 Tài khoản không tồn tại; browser vẫn ở Login với thông báo lỗi.','expected':'Hướng dẫn phải nêu cách tạo/seed account hoạt động và prerequisites đúng, không hướng dẫn tài khoản mock đã bỏ.','owner':'Docs/PM + Backend','evidence':'setup-browser.png','retest':'Thành viên khác làm lại hướng dẫn đầy đủ trên môi trường sạch.'},
    {'id':'QA-NFR-04','type':'Điều kiện nghiệm thu chưa đạt','nfr':'MAI-06','severity':'High','title':'CI Frontend thất bại trên SHA candidate','steps':'Mở run 42653370189 và đối chiếu head_sha ec5f9ca.','actual':'UI Component Tests and Coverage failure; Production Build skipped.','expected':'Các bước CI bắt buộc cho thành phần thay đổi phải thành công trên đúng commit nghiệm thu.','owner':'Frontend/DevOps','evidence':'ci-jobs-42653370189.json','retest':'Chạy CI trên commit release đã chốt sau khi xử lý nguyên nhân; lưu run/job/step URL.'},
    {'id':'QA-NFR-05','type':'Thiếu minh chứng','nfr':'MAI-03','severity':'Medium','title':'Chưa có review Tester hoặc ngoại lệ quy trình cho PR323','steps':'Đối chiếu GitHub reviews với roster và DoD.','actual':'PR gọi Zawn-Tsu review; review APPROVED trả về chỉ của PM hotung9108.','expected':'Có bằng chứng review Tester theo quy trình hoặc ngoại lệ được ghi nhận rõ.','owner':'PM/Tester','evidence':'git-review.md','retest':'Bổ sung nguồn review/ngoại lệ thực tế; không dùng bình luận gọi review làm APPROVED.'},
    {'id':'QA-NFR-06','type':'Khuyến nghị hỗ trợ','nfr':'USA-04','severity':'Low','title':'Tương phản chữ và thứ tự heading','steps':'Xem audit color-contrast/heading-order trong 14 snapshot.','actual':'Login subtitle 3.46:1; Lighthouse kỳ vọng 4.5:1. Một số màn có heading-order và các trường có chữ nhãn nhưng chưa liên kết programmatic.','expected':'Cải thiện khả năng đọc và truy cập; không dùng audit/điểm làm ngưỡng nghiệm thu mới.','owner':'Frontend','evidence':'lighthouse-v2/login-1366.html','retest':'Đối chiếu node sau sửa, chạy lại audit và kiểm tra trực quan.'},
]
for requirement in req_rows:
    if requirement['id']=='MAI-06':
        requirement['actual']='CI lịch sử ngày 09/11/2026 trên HEAD ec5f9ca: Backend success; Frontend failure vì test “R3 delete old finally cannot unlock a new operation on the same answer” không tìm thấy nút Xóa. 1021 test passed, 1 failed, 1 todo; build skipped. Lượt local 20/11 đạt 1022 passed/1 todo. Chưa xác định nguyên nhân chênh lệch hoặc SHA staging hiện tại, nên không kết luận staging đang có cùng lỗi. Cần CI thành công trên commit release được chọn.'
for finding in findings:
    if finding['id']=='QA-NFR-04':
        finding['actual']='Run ngày 09/11/2026: test R3 delete old finally cannot unlock a new operation on the same answer trượt vì TestingLibraryElementError không tìm thấy nút Xóa. Local ngày 20/11 chạy đạt; chưa xác định đây là lỗi test không ổn định, môi trường hay sản phẩm. CI lịch sử không tự trở thành success.'
if (OUT/'revalidation/review.json').exists():
    for requirement in req_rows:
        if requirement['id']=='MAI-04':
            requirement['verdict']='NOT VERIFIED'
            requirement['actual']='Đính chính sau rà soát: FE/BE/AI đã khởi chạy được. Tài khoản demo trong README sai là vấn đề tài liệu có thật, nhưng SRS MAI-04 xét hướng dẫn khởi chạy; chưa đủ căn cứ FAIL chỉ từ account demo. Chưa hoàn tất kiểm tra môi trường sạch bởi thành viên khác nên NOT VERIFIED.'
        elif requirement['id']=='MAI-05':
            requirement['actual']='Coverage 4 file × 4 metric đạt ≥80%. FE 1022 passed/1 todo; Backend gốc 1856 passed/26 skipped. Đã bật condition riêng và chạy lại đủ 26/26 PASS, không sửa test gốc. TODO bước điểm là marker lỗi thời vì DEC-GRADING-PRECISION đã chốt; probe dấu phẩy cần ghi locale. Chưa có manifest hồi quy trọng yếu và release được chốt; standard pipeline vẫn giữ Disabled.'
        elif requirement['id']=='MAI-06':
            requirement['actual']='FAIL pipeline trên candidate ec5f9ca, không kết luận bug sản phẩm: CI 09/11 trượt test R3 delete. Chạy riêng nguyên bản 7/8 PASS, thêm log 18/20 PASS. Trace lần lỗi cho thấy first chưa tạo request, second mới tạo request đầu tiên; test sai điều kiện tiền đề khi đánh giá old finally. Chưa sửa test/pipeline hoặc chạy CI release mới, nên CI success đúng SHA vẫn chưa được đáp ứng.'
    for finding in findings:
        if finding['id']=='QA-NFR-03':
            finding['type']='Vấn đề tài liệu, chưa đủ kết luận MAI-04 FAIL'
            finding['expected']='Cập nhật hướng dẫn account cho đúng thực tế. Không dùng lỗi demo-account riêng lẻ để suy ra tiêu chí khởi chạy của MAI-04 thất bại; cần hoàn tất fresh-member setup.'
        elif finding['id']=='QA-NFR-04':
            finding['type']='Lỗi pipeline/test, chưa chứng minh lỗi sản phẩm'
            finding['actual']='CI lịch sử thất bại là có thật. Test không ổn định và trace xác nhận first có0 request, second có1 request. Mock oldRequest được cấp cho thao tác hiện hành, nên assertion nút Xóa sau resolve không kiểm đúng tình huống request cũ như tên case. Cần sửa precondition/callback của test trước khi đánh giá guard sản phẩm.'
            finding['retest']='Bảo đảm thao tác first/second thực sự tạo hai request đúng context; chạy lặp lại và CI đúng SHA release. Giữ nguyên bằng chứng CI thất bại lịch sử.'
save('findings.json', findings)
save('requirements.json', req_rows)
with (OUT / 'requirements.csv').open('w', encoding='utf-8-sig', newline='') as file:
    writer = csv.DictWriter(file, fieldnames=list(req_rows[0])); writer.writeheader(); writer.writerows(req_rows)

retained = []
for directory in ['selenium-main','lighthouse','lighthouse-v2','layout-supplement','layout-supplement-v2','layout-supplement-v3','layout-desktop-recheck','layout-desktop-single']:
    run = read_json(OUT / directory / ('manifest.json' if directory.startswith('lighthouse') else 'summary.json'), {})
    resources = run.get('remainingResources', []) or run.get('retainedFixtures', [])
    retained.extend({'source':directory,'type':r.get('type'),'id':r.get('id'),'state':r.get('state')} for r in resources)
save('retained-fixtures.json', retained)
manifest = {'generatedAt':now,'scope':['USA-01..06','MAI-01..06'],'localHead':git('rev-parse','HEAD'),'reviewBaseline':git('rev-parse','HEAD^1'),'productWorkingTreeChanges':git('status','--porcelain','--','frontend','backend','ai-service'),'testHarnessWorkingTree':'Changed locally; execution reports retain original per-run procedure fingerprint.','deployedStagingSha':'NOT_VERIFIED','releaseApprovedByPM':False,'acceptanceSources':source_manifest,'sourceHashes':'source-hashes.json','environment':{'OS':'Windows','Node':'22.19.0','Java':'21','PythonLocal':'3.10.6','PythonCI':'3.11','database':'PostgreSQL 16, isolated QA container','AI':'mock provider; FFmpeg available','Lighthouse':'13.6.0'},'seleniumMain':main.get('counts'),'layoutLatest':dict(Counter(r['status'] for r in layout_rows)),'layoutUniqueInstances':len(layout_rows),'backend':{k:v for k,v in backend.items() if k!='skippedCases'},'coverage':coverage,'lighthouseReports':len([r for r in lighthouse.get('results',[]) if 'score' in r]),'ci':ci,'sonarMaintainability':sonar_metrics,'retainedFixtures':retained,'requirements':req_rows}
save('manifest.json', manifest)

module_review = '''# MAI-01 — Kiểm tra tổ chức module và phạm vi thay đổi

Candidate: HEAD ec5f9ca; review diff so với HEAD^1, không suy ra toàn bộ lịch sử đã được review.

| Thành phần | Vị trí | Trách nhiệm và nguồn mô tả |
|---|---|---|
| Frontend | frontend/src/pages, components/layout, contexts, api/services, utils | Trang/điều hướng, component dùng chung, trạng thái, API client và helper. README gốc, convention-fe.md. |
| Backend | backend/src/main/java/com/english_hub/core/modules | Các module auth, user, classroom, assignment, module, question, submission, grading, report, student_evaluation; các lớp application/domain/infrastructure/presentation. Convention-be.md và ADR-001. Có features/user tồn tại song song, cần chú ý khi bảo trì. |
| AI Service | ai-service/app/api, core, schemas, services, prompts | Endpoint, cấu hình, hợp đồng dữ liệu, xử lý/chấm và prompt. ai-service/README.md, convention-ai.md. |

Diff candidate chỉ có Sidebar.tsx, AdminReports.tsx, Dashboard.tsx và admin-modern.css. Đã kiểm vị trí xử lý: thay đổi điều hướng nằm ở Sidebar, trang báo cáo/dashboard gọi API qua services, helper filter ở utils, style riêng. Không phát hiện trộn Backend/AI vào FE trong diff này. Không coi đây là review tất cả quy tắc nghiệp vụ hoặc toàn bộ codebase.

SonarQube CLI phân tích thành công Java/TS/Python, dùng các metric trong sonar-measures.json để hỗ trợ ưu tiên bảo trì. Có cảnh báo phân tích thiếu coverage Python và môi trường Java/libraries; không dùng các metric làm điều kiện nghiệm thu độc lập. Không dùng Sonar để thay coverage V8 của MAI-05.
'''
(OUT/'module-review.md').write_text(module_review,encoding='utf-8')
(OUT/'git-review.md').write_text('''# MAI-03 — Truy vết Git và review

HEAD ec5f9caed7c86cdba93fd2f7e8e31c2ebace2e3a là merge của [PR323](https://github.com/hotung9108/EnglishHub/pull/323) về develop. PR liên kết FE-86 và Trello https://trello.com/c/7bufAgr7; review commit 941c454 là parent thứ hai của merge. Nguồn: prs-head.json, pr-323-reviews.json và commit-history.txt.

API reviews thu được một APPROVED của hotung9108. Roster ghi hotung9108 là PM/DevOps, Zawn-Tsu là Tester. PR body gọi Zawn-Tsu review nhưng không phải review APPROVED. Chưa có nguồn xác nhận ngoại lệ hoặc review Tester khác. Do đó MAI-03 NOT VERIFIED; không khẳng định toàn bộ lịch sử thiếu QA.

Rulesets đang active được lưu trong rulesets.json; chi tiết PROTECT-develop và IMMUTABLE-CORE-BRANCHES có trong hai file ruleset-*-details.json. Đây là cấu hình đọc ở thời điểm kiểm tra, không phải bằng chứng lịch sử PR323 đã tuân thủ mọi gate.
''',encoding='utf-8')

def esc(value): return html.escape(str(value))
def link(path,label=None): return f'<a href="{esc(path)}">{esc(label or path)}</a>'
def badge(status): return f'<span class="badge {status.lower().replace(" ", "-")}">{esc(status)}</span>'
def table(headers, rows): return '<div class="scroll"><table><thead><tr>'+''.join(f'<th>{esc(h)}</th>' for h in headers)+'</tr></thead><tbody>'+''.join('<tr>'+''.join('<td>'+str(cell)+'</td>' for cell in row)+'</tr>' for row in rows)+'</tbody></table></div>'

counts=Counter(r['verdict'] for r in req_rows)
body=f'''<header><p>ENGLISHHUB · QA HANDOVER</p><h1>Kiểm thử phi chức năng<br>USA &amp; MAI</h1><p>{esc(now)} · Bản khảo sát local + staging</p></header>
<section class="notice"><h2>Chưa đủ điều kiện nghiệm thu release</h2><p>Hồ sơ này bàn giao kết quả kiểm thử và danh sách việc cần xử lý cho PM/giảng viên. Có lỗi được xác nhận, các tình huống chưa đủ minh chứng và chưa xác nhận SHA đang chạy trên staging. Không có chữ ký nghiệm thu được tự tạo.</p></section>
<div class="cards"><div><b>{counts['PASS']}</b> PASS</div><div><b>{counts['FAIL']}</b> FAIL</div><div><b>{counts['NOT VERIFIED']}</b> NOT VERIFIED</div><div><b>{manifest['lighthouseReports']}</b> báo cáo Lighthouse</div></div>
<nav>{link('#requirements','12 yêu cầu')} · {link('#executions','Kết quả chạy')} · {link('#findings','Vấn đề')} · {link('#handover','Bàn giao')}</nav>
<section><h2>Phạm vi và phiên bản</h2><p>Chỉ USA-01..06 và MAI-01..06 theo SRS/TP. Lighthouse chỉ Accessibility; SonarQube chỉ được diễn giải cho khả năng bảo trì. Không dùng điểm công cụ thay điều kiện nghiệm thu.</p><p>Candidate local: <code>{manifest['localHead']}</code>; baseline review: <code>{manifest['reviewBaseline'][:12]}</code>. Mã sản phẩm FE/BE/AI sạch so với HEAD; mã kiểm thử có thay đổi local. Staging chưa xác nhận SHA; không hợp nhất kết quả staging và local thành một release đã đạt.</p><p>{link('manifest.json','Manifest và phiên bản')} · {link('source-hashes.json','SHA-256 nguồn')} · {link('sources/docs/core/01.SRS.md','SRS')} · {link('sources/docs/core/03.TP.md','Test Plan')} · {link('SCOPE.md','Phạm vi đã chốt')}</p></section>
<section id="requirements"><h2>Ma trận truy vết 12 NFR</h2>'''
body+=table(['NFR / tình huống TP','Kết luận bản khảo sát','Actual và giới hạn','Minh chứng'],[(f"<b>{r['id']}</b><br>{esc(r['title'])}<br><small>{esc(r['cases'])}</small>",badge(r['verdict']),esc(r['actual']),link(r['evidence'],'Mở minh chứng')) for r in req_rows])+'</section>'
body+='<section id="executions"><h2>Kết quả thực thi</h2><h3>Selenium và viewport</h3>'
body+=f"<p>Lượt chính: <b>{esc(main.get('counts'))}</b>. Đây là trạng thái assertion gốc, không phải số lỗi sản phẩm. 13 lỗi viewport native của runner đã được tách và kiểm lại. NFR_005_DELETE thiếu mẫu so sánh; NFR_006 cần review ngữ nghĩa thay vì khớp chuỗi tuyệt đối.</p>"
body+=f"<p>Ma trận bố cục mới nhất: <b>{len(layout_rows)} instance</b>, {esc(dict(Counter(r['status'] for r in layout_rows)))}. Sáu form gồm Login, ba bước tạo lớp, tạo bài và chấm bài. Tất cả trường hợp đều lưu viewport CSS thực; không đồng nghĩa mọi tác vụ SRS đã hoàn thành.</p>"
body+=table(['Bộ chạy','Minh chứng'],[(link('selenium-main/index.html','72 ca chính'),'Giữ nguyên cả PASS/FAIL/BLOCKED gốc'),(link('layout-supplement-v3/index.html','28 ca mobile và login desktop'),'Đã sửa helper mở drawer mobile, dùng viewport CSS'),(link('layout-desktop-recheck/index.html','10 ca kiểm lại Edge desktop'),'Giữ một timeout login; lần kiểm lại riêng bên dưới'),(link('layout-desktop-single/index.html','Kiểm lại riêng Edge 1366 grading'),'Không bỏ mất lịch sử timeout'),(link('login-matrix/manifest.json','8 ca login validation và viewport'),'Bỏ trống email, mật khẩu, email sai định dạng; nhãn/controls'),(link('layout-matrix.json','Ma trận 48 instance hợp nhất'),'Mỗi tổ hợp chỉ lấy lần chạy mới nhất, không cộng lặp'),(link('selenium-self-check-final.log','Self-check runner'),'Không phải execution sản phẩm')])
body+='<h3>Lighthouse Accessibility — Snapshot đúng trang và phiên</h3><p>7 màn × 2 viewport (1366×768 và 360×800), Chrome, DPR 1, CSS viewport mô phỏng desktop browser. Snapshot là trạng thái ban đầu sau setup, không đại diện pending/error thoáng qua. Tất cả URL cuối được kiểm tra, không lấy trang Login làm kết quả của trang cần quyền.</p>'
body+=table(['Màn hình','Viewport','Điểm tham khảo','Audit chưa đạt','Report / ảnh'],[(esc(r['id']),f"{r['width']}×{r['height']}",str(r['score']),esc(', '.join(f['id'] for f in r['failures'])),link('lighthouse-v2/'+r['report'],'HTML')+' · '+link('lighthouse-v2/'+r['report'].replace('.html','.json'),'JSON')+' · '+link(f"lighthouse-v2/{r['id']}-{r['width']}.png",'Ảnh')) for r in lighthouse.get('results',[]) if 'score' in r])
body+='<h3>Coverage MAI-05 — tối thiểu 80% từng ô</h3>'
body+=table(['File','Statements','Branches','Functions','Lines'],[(esc(r['file']),*[f"{r[k]}%" for k in ['statements','branches','functions','lines']]) for r in coverage])
body+='<p>'+link('coverage/index.html','Coverage HTML')+' · '+link('frontend-coverage.log','Log Vitest')+' · '+link('frontend-checks-status.json','Unit/lint/typecheck/build')+'</p>'
body+=table(['Suite','Kết quả','Minh chứng'],[('Vitest/React Testing Library','18 file; 1022 PASS, 1 TODO; API mock và jsdom',link('frontend-coverage.log','Log')),('Frontend unit/lint/typecheck/build','Đều exit code 0',link('frontend-checks-status.json','Status')),('JUnit/Mockito/Backend',f"{backend.get('passed')} PASS; {backend.get('skipped')} SKIP; {backend.get('failures')} FAIL; {backend.get('errors')} ERROR",link('backend-tests/index.html','HTML')+' · '+link('backend-counts.json','Danh sách skip')),('Pytest + FFmpeg','194 PASS; provider mock; Python local 3.10.6 khác CI 3.11',link('ai-tests.log','Log')+' · '+link('ai-junit.xml','JUnit XML')),('Flyway/PostgreSQL','V1..V5 success trên DB QA riêng; JPA validate và boot thành công',link('flyway-history.csv','History')+' · '+link('setup-backend.log','Startup')),('SonarQube hỗ trợ MAI','1111 code smells; duplication 8.4%; không đặt thêm gate SRS',link('sonar-measures.json','Metrics')+' · '+link('sonar-maintainability-issues.json','100 issue mẫu / tổng trong JSON'))])
body+='<h3>CI và khả năng thiết lập lại</h3>'
body+=table(['Workflow','SHA','Kết quả','Run'],[(esc(r['name']),esc(r['head_sha'][:12]),badge('PASS' if r['conclusion']=='success' else 'FAIL'),link(r['html_url'],str(r['id']))) for r in ci])
body+='<p>Ba thành phần trả HTTP 200; Backend health UP, AI mockMode=true. Frontend gọi đúng Backend QA. Compose chỉ được kiểm cấu hình, chưa chạy toàn stack Compose từ máy sạch. Không coi khởi chạy với dependencies có sẵn là kiểm tra thành viên khác cài mới hoàn toàn.</p><p>'+link('setup-probes.json','HTTP probes')+' · '+link('setup-browser.json','Browser/API evidence')+' · '+link('setup-browser.png','Ảnh lỗi tài khoản mẫu')+' · '+link('module-review.md','Review module')+' · '+link('git-review.md','Review Git/PR')+'</p></section>'
body+='<section id="findings"><h2>Vấn đề và hướng kiểm tra lại</h2>'
for finding in findings:
    body+=f"<details open><summary><b>{esc(finding['id'])} · {esc(finding['title'])}</b> — {esc(finding['nfr'])}</summary><p><b>{esc(finding['type'])} · {esc(finding['severity'])} · Phụ trách đề xuất: {esc(finding['owner'])}</b></p><p><b>Bước tái hiện:</b> {esc(finding['steps'])}</p><p><b>Actual:</b> {esc(finding['actual'])}</p><p><b>Expected:</b> {esc(finding['expected'])}</p><p><b>Kiểm lại:</b> {esc(finding['retest'])}</p><p>{link(finding['evidence'],'Mở minh chứng')}</p></details>"
body+='</section><section id="handover"><h2>Việc cần hoàn tất trước nghiệm thu</h2><ol><li>PM chốt SHA/build triển khai và xác nhận phạm vi diff/hồi quy cho release. Chạy lại minh chứng bị khác build.</li><li>Frontend xử lý nhãn tiêu đề và tên truy cập nút icon; review các cảnh báo Accessibility theo SRS.</li><li>Hoàn tất các instance còn thiếu của RV-USA01..06 trên UI-8: validation, lỗi/pending, đường đi bốn kỹ năng, tasks trên các màn chưa được cover, rỗng tự nhiên/loading/error và khôi phục dữ liệu.</li><li>Docs/Backend cập nhật cách chuẩn bị account sau thiết lập; một thành viên khác thử lại từ môi trường sạch.</li><li>Chốt manifest hồi quy trọng yếu và xử lý/giải trình 26 Backend skip, 1 Frontend todo theo phạm vi release; không tự tính chúng là đạt.</li><li>Tester xác nhận review hoặc PM ghi ngoại lệ đúng quy trình; CI các thành phần thay đổi phải đạt trên đúng SHA release.</li></ol><p>Không gửi issue/Trello/Qase hay ký duyệt PR trong lượt này. Các finding đã sẵn sàng để PM phân công. Không sửa mã sản phẩm; chỉ điều chỉnh runner/metadata và bổ sung kiểm chứng.</p><h3>Dữ liệu test và dọn môi trường</h3><p>Fixture được cleanup theo cơ chế hiện có; các lớp có bài nộp được ARCHIVED thay vì xóa cứng. Không có purge tự động. '+link('retained-fixtures.json','Danh sách lớp giữ lại theo từng lượt')+'; '+link('local-cleanup.json','Trạng thái dọn các dịch vụ local')+'.</p><p>Thư mục attempts lighthouse và layout-supplement/v2 giữ kết quả lỗi công cụ ban đầu, không được tính là lỗi sản phẩm. Xem '+link('attempts.md','Biên bản phân loại lần chạy')+'.</p></section>'
style='''body{font:16px/1.6 system-ui,sans-serif;color:#19332c;background:#f4f7f5;margin:0}main{max-width:1250px;margin:auto;padding:30px}header{background:#123f35;color:white;padding:35px;border-radius:18px}header p{color:#d5e8e0}h1{font-size:40px;line-height:1.2;margin:12px 0}h2{font-size:24px}h3{margin-top:28px}section{scroll-margin-top:70px;background:white;padding:26px;margin:24px 0;border:1px solid #d6e3dc;border-radius:14px}.notice{border-left:7px solid #a53828;background:#fff7f4}.cards{display:flex;gap:16px;margin:24px 0}.cards>div{background:white;border:1px solid #cdded4;padding:20px;flex:1;border-radius:12px}.cards b{font-size:32px;display:block}nav{position:sticky;top:0;background:#edf5ef;padding:14px;border-bottom:1px solid #b8cfc2;z-index:1}a{color:#075e49;text-underline-offset:3px}table{border-collapse:collapse;width:100%;font-size:14px}th,td{text-align:left;vertical-align:top;padding:13px;border-bottom:1px solid #dbe5df}th{background:#edf4ef}.scroll{overflow:auto}.badge{font-size:12px;font-weight:750;white-space:nowrap;padding:5px 8px;border-radius:5px}.pass{background:#d9f0e4;color:#175438}.fail{background:#ffe3dc;color:#842614}.not-verified{background:#fff0cb;color:#6b4b03}small{color:#536960}details{padding:18px;border:1px solid #d9e5dc;border-radius:9px;margin:14px 0}summary{cursor:pointer}code{overflow-wrap:anywhere}p{overflow-wrap:anywhere}@media(max-width:700px){main{padding:12px}.cards{flex-wrap:wrap}.cards>div{min-width:100px}h1{font-size:30px}section{padding:14px}}@media print{body{background:white}main{padding:0}nav{display:none}header{background:white;color:#123f35;padding:0}header p{color:#19332c}section{border:0;padding:5px;break-inside:auto}.cards>div{padding:8px}a{color:inherit}details{break-inside:avoid}.scroll{overflow:visible}table{font-size:10px}td,th{padding:5px}.badge{font-size:10px}}'''
body=body.replace('<nav>','<nav>'+link('test-cases.html','Danh sách test case')+' · '+link('ci-frontend-failed-step.log','Log CI thất bại')+' · ',1)
if (OUT/'revalidation/review.json').exists():
    body=body.replace('<nav>','<nav>'+link('revalidation/index.html','Rà soát FAIL / SKIP và đính chính')+' · ',1)
    body=body.replace('<section id="executions">','<section><h2>Đính chính sau kiểm chứng lại</h2><p>MAI-04 được đổi từ FAIL sang NOT VERIFIED vì lỗi account demo chưa đủ chứng minh tiêu chí khởi chạy thất bại. 26 Backend SKIP đã chạy riêng đạt26/26; default suite vẫn giữ annotation Disabled. Test CI trượt tái hiện không ổn định và sai điều kiện tiền đề trong lần lỗi; không dùng nó để khẳng định guard sản phẩm hỏng. '+link('revalidation/index.html','Xem rà soát từng case và trace')+'.</p></section><section id="executions">',1)
    body=body.replace('Chốt manifest hồi quy trọng yếu và xử lý/giải trình 26 Backend skip, 1 Frontend todo theo phạm vi release; không tự tính chúng là đạt.','Chốt manifest hồi quy trọng yếu và release; đưa 26 test đã chạy diagnostic đạt vào cấu hình regression phù hợp. Thay TODO chờ chốt bước điểm đã lỗi thời bằng case theo DEC-GRADING-PRECISION có ghi rõ locale.')
(OUT/'index.html').write_text('<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>EnglishHub — Bàn giao kiểm thử USA & MAI</title><style>'+style+'</style><main>'+body+'</main></html>',encoding='utf-8')
readme=f'''# Bàn giao kiểm thử phi chức năng EnglishHub — USA & MAI

Cập nhật {now}. Mở [báo cáo tổng hợp](index.html).

Kết luận: **chưa đủ điều kiện nghiệm thu release**. Chỉ xét USA-01..06 và MAI-01..06; không thêm nhóm NFR khác.

Candidate local `{manifest['localHead']}`; staging chưa xác nhận SHA, không có release được PM phê duyệt trong lượt này. Kết luận từng NFR thuộc bản khảo sát; PASS local không tự trở thành PASS cho staging.

| Kết luận NFR | Số lượng |
|---|---:|
| PASS | {counts['PASS']} |
| FAIL | {counts['FAIL']} |
| NOT VERIFIED | {counts['NOT VERIFIED']} |

- [Ma trận 12 NFR](requirements.csv), [finding và kiểm lại](findings.json), [manifest](manifest.json).
- [Rà soát FAIL/SKIP và đính chính](revalidation/index.html): 26/26 test SKIP đã kiểm chứng riêng đạt; phân loại lỗi runner, oracle, precondition và TODO lỗi thời.
- [Selenium chính](selenium-main/index.html): 72 ca, giữ trạng thái gốc.
- [Ma trận bố cục mới nhất](layout-matrix.json): {len(layout_rows)} instance, {dict(Counter(r['status'] for r in layout_rows))}; chưa thay thế tác vụ đầy đủ của USA-05.
- [Lighthouse manifest](lighthouse-v2/manifest.json): 14 HTML/JSON, đúng trang và trạng thái sau đăng nhập.
- [Coverage](coverage/index.html): 16 chỉ số của 4 trang đều ≥80%; FE 1022 passed/1 todo.
- [Backend](backend-tests/index.html): 1856 passed/26 skipped; [Flyway](flyway-history.csv): V1..V5 success.
- [Pytest](ai-tests.log): 194 passed sau bổ sung FFmpeg; Python local 3.10.6, CI 3.11.
- [SonarQube](sonar-measures.json): phân tích hỗ trợ MAI, không thêm Quality Gate nghiệm thu.
- [Git/PR](git-review.md), [module](module-review.md), [thiết lập lại](setup-probes.json), [CI](ci-summary.json).

Chưa gửi đến dịch vụ ngoài hoặc ký nghiệm thu. Danh sách việc phải làm trước bàn giao release nằm cuối báo cáo HTML. Giữ riêng mọi lần lỗi công cụ, không đổi FAIL lịch sử thành PASS. Thông tin purge fixture xem retained-fixtures.json; không xóa cứng lớp được ARCHIVED.
'''
(OUT/'README.md').write_text(readme,encoding='utf-8')
print(json.dumps({'output':str(OUT/'index.html'),'requirements':dict(counts),'layout':manifest['layoutLatest'],'instances':len(layout_rows),'lighthouse':manifest['lighthouseReports']},ensure_ascii=False))
