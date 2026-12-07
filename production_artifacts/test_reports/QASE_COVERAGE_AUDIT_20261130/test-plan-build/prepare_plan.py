from __future__ import annotations
import csv, hashlib, json, pathlib, re, subprocess
from datetime import datetime, timezone

ROOT=pathlib.Path(__file__).resolve().parents[4]
AUDIT=ROOT/'production_artifacts/test_reports/QASE_COVERAGE_AUDIT_20261130'
OUT=ROOT/'outputs/englishhub-test-plan-20261130'
OUT.mkdir(parents=True,exist_ok=True)
def readj(p): return json.loads(p.read_text(encoding='utf-8-sig'))
def read(p): return p.read_text(encoding='utf-8-sig')
def js(x): return json.dumps(x,ensure_ascii=False)
semantic=readj(AUDIT/'uc-semantic-review.json')
routes=readj(AUDIT/'nfr-route-matrix.json')
metrics=readj(AUDIT/'nfr-metrics.json')
ui=readj(AUDIT/'ui-audit-results.json')['cases']
manual=readj(ROOT/'test/selenium/catalog/ui-audit-manual.json')
qase=readj(AUDIT/'ui-qase-verification.json')
tech=readj(ROOT/'test/selenium/catalog/technique-models.json')
uc_csv={r['uc']:r for r in csv.DictReader(read(AUDIT/'uc-matrix.csv').splitlines())}
reqrows=list(csv.DictReader(read(AUDIT/'nfr-requirement-checklist.csv').splitlines()))
sourcefiles=[AUDIT/'uc-semantic-review.json',AUDIT/'nfr-route-matrix.json',AUDIT/'nfr-metrics.json',AUDIT/'ui-audit-results.json',AUDIT/'ui-qase-verification.json',ROOT/'test/selenium/catalog/ui-audit-manual.json',ROOT/'test/selenium/catalog/technique-models.json',ROOT/'test/requirements/approved.json',ROOT/'test/requirements/sources/final-srs-2026-11-21/SRS-final.pdf',ROOT/'docs/core/03.TP.md',ROOT/'docs/core/04.RP.md',ROOT/'frontend/src/App.tsx']
SRS='test/requirements/sources/final-srs-2026-11-21/SRS-final.pdf'
NEW='NOT_RUN'; REL='NOT_VERIFIED'

master=[
['TP-01','Đối soát yêu cầu','35 UC; USA-01–06; MAI-01–06; quyết định PM','P0','QA; PM xử lý xung đột','Không','SRS cuối; approved.json; báo cáo cũ','Đọc nguồn; so nghĩa mã, ngưỡng và phiên bản; lập crosswalk','Mỗi tiêu chí có nguồn; xung đột được tách, không tự đoán','Review + ma trận','DOI_CHIEU_RP; UC_35; danh sách nguồn','NOT_RUN'],
['TP-02','Chức năng 35 UC','Main / exception / quyền / trạng thái / hậu điều kiện','P0','QA; FE/BE/AI hỗ trợ fixture','TP-01','Release SHA; dữ liệu tổng hợp','Thực thi từng nhánh có yêu cầu; kiểm đúng identity và dữ liệu lưu','Có assertion nghiệp vụ; N/A có lý do; mỗi kết quả có phiên bản','Selenium; API; Vitest; JUnit; Pytest','Case và ma trận 175 facet','NOT_RUN'],
['TP-03','E2E xuyên vai trò','Admin → Teacher → Student; Reading/Listening/Writing/Speaking','P0','QA','TP-01; smoke môi trường','Lớp riêng; giáo viên; học viên trong/ngoài lớp','Nháp→công bố→làm→nộp→chấm→kết quả→retry→hết lượt→đóng','Đúng người/bài/lượt/tệp/điểm, readback và reload; rà #480','Selenium UI; API đối chiếu','4 journey mới, screenshot, network đã che bí mật','NOT_RUN'],
['TP-04','Sáu kỹ thuật','EP / BVA / EP+BVA / DT / ST / CEG','P1','QA','TP-01','Ngưỡng và quyết định có nguồn','Thiết kế mô hình; map quy tắc/biên/chuyển và chạy ca khả thi','Từng hàng có case hoặc GAP; không yêu cầu 6 kỹ thuật cho từng UC','Mô hình; Selenium; unit/API khi phù hợp','KY_THUAT_6','NOT_RUN'],
['TP-05','Usability','SRS desktop + mở rộng toàn trang/trạng thái','P0','QA; FE hỗ trợ','TP-01; inventory; release SHA','Chrome/Edge; 1366×768/1920×1080; zoom100%','Lighthouse + hành vi + kiểm trực quan theo USA_CASES','Không gộp Accessibility thành % Usability; yêu cầu PASS chỉ khi mọi ca bắt buộc PASS','Lighthouse; Selenium; RTL; thủ công','TRANG_TRANG_THAI; USA_CASES; raw HTML/JSON/ảnh','NOT_RUN'],
['TP-06','Maintainability','MAI-01–06; FE/BE/AI; 4 trang FE trọng yếu','P0','QA; DevOps; FE/BE/AI','TP-01; source/release SHA','Sonar; DB cô lập; Docker; FFmpeg; CI; hướng dẫn setup','Review; migration; cài sạch; hồi quy; coverage; CI','Tách rating, coverage, checklist và CI; thiếu dependency là BLOCKED','SonarQube; Vitest; JaCoCo; coverage.py; Flyway; GitHub Actions','MAI_CASES; reports; log; exclusions','NOT_RUN'],
['TP-07','Tích hợp và triển khai','DB/storage/AI; lỗi phụ thuộc; bảo mật/hiệu năng theo nguồn','P1','QA; DevOps','TP-01; môi trường cô lập','Contract API; ngưỡng có nguồn; dữ liệu test','Test tích hợp; timeout/error; đóng gói; smoke; đo có cấu hình','Dữ liệu không mất; đúng quyền; không dùng ngưỡng không có nguồn','Integration; API; CI; công cụ tải theo kế hoạch có nguồn','Log; readback; artifact; GAP tiêu chí chưa chốt','NOT_RUN'],
['TP-08','Hồi quy và bàn giao','Defect; retest; manifest; đối soát Qase','P0','QA; PM duyệt kết luận','TP-02–07','Case/run/evidence cùng phiên bản','Chạy mới sau fix; đối soát ID và nội dung; lập TSR','Giữ lịch sử; công bố FAIL/BLOCKED/NOT_RUN và mẫu số','Qase + Excel + báo cáo','Manifest; TSR; ma trận; đề xuất sửa RP','NOT_RUN']]

# Workbook cases share a stable schema. New rows describe future executions, never historical PASS.
headers=['Case ID','Plan','UC/NFR','Nguồn yêu cầu','Phạm vi','Ưu tiên','Vai trò','Trang / trạng thái','Tiền điều kiện','Dữ liệu','Bước thực hiện','Expected từng bước','Assertion / hậu điều kiện','Công cụ','Qase ID liên quan','Code / procedure tham chiếu','Phiên bản mục tiêu','Actual mục tiêu','Kết quả mục tiêu','Bằng chứng lịch sử / nguồn','Defect / gap','Đã thiết kế','Có code đúng phạm vi','Đã chạy mục tiêu','Đã đạt mục tiêu']
usa=[]; mai=[]
def case(dest,cid,nfr,title,role,pre,data,steps,expected,assertion,tool='Selenium + kiểm tra thủ công',scope='SRS',source='',qids='',code='',history='',gap='',priority='P1'):
    dest.append([cid,'TP-05' if nfr.startswith('USA') else 'TP-06',nfr,source or SRS+' §4.1.2–4.1.3' if nfr.startswith('USA') else source or SRS+' §4.2.2–4.2.3',scope,priority,role,title,pre,data,steps,expected,assertion,tool,qids,code,'Chưa chốt release SHA','Chưa thực hiện',NEW,history,gap,'YES','REFERENCE_ONLY' if code else 'NO','NO','NO'])

# Static inventory: only states tied to concrete source signals. Reachability remains a verification gate.
inventory=[]; groups={}; pages=ROOT/'frontend/src/pages'
for i,r in enumerate(routes,1):
    src=pages/(r['component']+'.tsx'); text=read(src) if src.exists() else ''
    if src.exists() and src not in sourcefiles: sourcefiles.append(src)
    state=[('default','Trang đã tải với fixture hợp lệ','route')]
    if r['kind']=='page':
        tabs=sorted(set(re.findall(r"activeTab\s*===\s*['\"]([^'\"]+)['\"]",text)))
        state += [('tab:'+t,'Bấm tab '+t,'activeTab') for t in tabs]
        stepvals=sorted(set(re.findall(r'currentStep\s*===\s*(\d+)',text)))
        state += [('wizard:'+t,'Điền hợp lệ các bước trước, đi tới bước '+t,'currentStep') for t in stepvals]
        modalnames=sorted(set(re.findall(r'const\s*\[\s*((?:show|is)\w*(?:Modal|Dialog|Open))\s*,',text)))
        state += [('modal:'+t,'Mở control tương ứng '+t+' theo điều kiện trong source; hủy để giữ fixture','state declaration') for t in modalnames]
        # List/dialog names not conforming to showX naming require explicit inspection.
        for name in ['memberToRemove','studentToTransfer']:
            if ('isOpen={Boolean('+name+')') in text:
                state.append(('confirm:'+name,'Chọn hành động của thành viên fixture rồi mở xác nhận; chưa xác nhận xóa/chuyển','isOpen Boolean'))
        if re.search(r'\b(?:isLoading|loading|fetching)\b',text): state.append(('loading','Giữ request đọc chưa hoàn tất bằng network interception trong môi trường test','loading token; cần xác minh nhánh render'))
        if re.search(r'\b(?:error|loadError|fetchError)\b',text): state.append(('error','Gây lỗi request thuộc trang trên môi trường test; không tác động người thật','error token; cần xác minh nhánh render'))
        if re.search(r'length\s*===\s*0|No (?:data|results|assignments|students)|không có|Không có|emptyState',text): state.append(('empty','Dùng lớp/tài khoản không có dữ liệu hoặc filter không khớp','empty-state signal; cần xác minh nhánh render'))
    for st,setup,signal in state:
        inv_id=f'PAGE-{i:03}-{len([x for x in inventory if x[1]==r["route"]])+1:02}'
        inventory.append([inv_id,r['route'],r['canonicalRouteByComponent'],r['role'],r['component'],r['kind'],st,setup,str(src.relative_to(ROOT)) if src.exists() else 'frontend/src/App.tsx',signal,'SOURCE_STATIC; chưa xác minh reachability đầy đủ','Chrome; Edge','1366×768;1920×1080;zoom100%','SUPPORTING' if r.get('freshAuditedSnapshots') and st=='default' else 'NOT_VERIFIED',r.get('freshAuditedSnapshots',''),'Chưa gắn evidence theo đúng state',REL])
    key=(r['role'],r['component'])
    if r['kind']=='page' and key not in groups: groups[key]=(r,state,src)

# Navigation covers each explicit alias and redirect separately.
for i,r in enumerate(routes,1):
    role=r['role']; route=r['route']
    case(usa,f'USA03-NAV-{i:03}','USA-03',route+' — điều hướng',role,'Phiên đúng vai trò; ID fixture thật; không dùng ID của người học thật','Route khai báo; fixture theo kiểu ID; với * dùng URL chắc chắn không tồn tại',
         '1. Đăng nhập đúng vai trò hoặc dùng phiên public.\n2. Bấm menu/lối tắt có thật dẫn tới chức năng (nếu có); sau đó mở route/alias trực tiếp.\n3. Đối chiếu trang đích và identity, reload; từ chi tiết bấm Back/Breadcrumb.\n4. Dùng phiên sai vai trò kiểm truy cập bảo vệ.',
         '1. Danh tính/role đúng.\n2. URL và nội dung đúng chức năng; alias/redirect tới đích được router quy định, không kết luận từ URL đơn lẻ.\n3. Reload không mất quyền/dữ liệu; Back tới danh sách/trang liên quan khi chức năng yêu cầu.\n4. Route bảo vệ từ chối sai quyền; public/error route đánh giá theo chính router.',
         'Lưu actual URL, heading, ID fixture, redirect chain và quyền; không đánh FAIL vì route không có menu nếu router chỉ quy định URL trực tiếp.',scope='SRS + mở rộng toàn route',source=SRS+' USA-03; UC phân quyền; frontend/src/App.tsx',code='frontend/src/App.tsx',history=r.get('freshAuditedSnapshots',''),gap='Nếu thiếu menu hợp lệ, ghi N/A riêng bước click; không bỏ bước URL/alias',priority='P0' if route=='/admin/accounts' else 'P1')

for gi,(key,(r,states,src)) in enumerate(groups.items(),1):
    role,component=key; route=r['route']; text=read(src) if src.exists() else ''
    for si,(st,setup,signal) in enumerate(states,1):
        # Audit stable states only; transient loading is measured by behaviour/layout, never a fabricated Lighthouse score.
        for browser in ['Chrome','Edge']:
            for size in ['1366×768','1920×1080']:
                cid=f'USA05-{gi:02}-{si:02}-{browser[0]}-{size.split("×")[0]}'
                case(usa,cid,'USA-05',route+' | '+st+' | '+browser+' '+size,role,'Fixture đúng role; chốt release; zoom100%; '+setup,'Tên dài; nhiều hàng; nội dung dài phù hợp trang; không tạo dữ liệu ngoài hợp đồng',
                     '1. Mở trang bằng UI và thiết lập trạng thái đã nêu.\n2. Đặt cửa sổ, ghi window.innerWidth/innerHeight và zoom thực.\n3. Kiểm toàn bộ trường và nút chính; cuộn bảng ngang/nội dung dọc khi cần.\n4. Thao tác thử control chính bằng dữ liệu fixture, kiểm sau reload nếu có lưu.',
                     '1. Đúng trang/trạng thái; nếu nhánh không truy cập được thì BLOCKED và ghi lý do, không PASS.\n2. Ghi được browser/version/viewport thực, không đồng nhất window-size với CSS viewport.\n3. Không che khuất trường/nút chính; bảng rộng được phép cuộn; overlay không cắt thao tác.\n4. Control thao tác được, không mất dữ liệu do bố cục.',
                     'Screenshot toàn trang và vùng control; bounding box/overlap; không chỉ kiểm body không rỗng.',tool='Selenium + kiểm tra trực quan trên '+browser,scope='SRS desktop + mở rộng toàn trang/state',code=str(src.relative_to(ROOT)) if src.exists() else '',gap='State từ source tĩnh; xác minh nhánh và dữ liệu trước khi freeze mẫu số')
        if st not in ['loading','error']:
            for browser in ['Chrome','Edge']:
                case(usa,f'USA-LH-{gi:02}-{si:02}-{browser[0]}','USA-X-A11Y',route+' | '+st+' | Lighthouse '+browser,role,'State ổn định, dữ liệu tải xong; '+setup,'Desktop audit; browser/version; CSS viewport thực; cấu hình Lighthouse lưu kèm',
                     '1. Thiết lập state qua UI, ghi URL và ID fixture.\n2. Chạy Lighthouse Accessibility trên phiên đã xác thực.\n3. Lưu HTML/JSON và danh sách audit pass/fail/notApplicable.\n4. Đọc thủ công vấn đề và kiểm keyboard/focus/accessible name liên quan.',
                     '1. Audit đúng màn, không bị chuyển login.\n2. Có báo cáo hợp lệ hoặc BLOCKED có nguyên nhân.\n3. Điểm và issues giữ đúng đơn vị 0–100; không tự gán PASS từ điểm.\n4. Vấn đề kiểm thủ công có ảnh/steps; không tuyên bố WCAG đầy đủ từ Lighthouse.',
                     'Ghi score, tool version, config, SHA/build, timestamp và exclusions; chấm tiêu chí mở rộng chỉ khi có tiêu chí được duyệt.',tool='Lighthouse + Selenium + thủ công',scope='Mở rộng Accessibility; không phải % Usability',source=SRS+' phương pháp hỗ trợ; kế hoạch mở rộng',code='test/lighthouse/config.mjs',gap='Không có ngưỡng Lighthouse bắt buộc trong SRS; báo số đo, không tự đặt >=90')
    case(usa,f'USA04-CONS-{gi:02}','USA-04',route+' — nhãn/icon/trạng thái',role,'Có trang liên quan dùng cùng hành động; fixture có trạng thái nghiệp vụ','Nhãn từ UI thực tế; DRAFT/PUBLISHED/CLOSED, ACTIVE/LOCKED hoặc trạng thái của màn',
         '1. Đọc các nút/menu/icon/trạng thái tại trang.\n2. Thực hiện cùng hành động hoặc mở cùng entity tại danh sách và chi tiết.\n3. So tên/icon/ý nghĩa trạng thái; reload; kiểm thông tin vẫn hiểu được khi không phân biệt màu.',
         '1. Hành động có tên rõ.\n2. Đúng entity, đúng trạng thái thật.\n3. Cùng ý nghĩa dùng nhãn/icon nhất quán; trạng thái có chữ, không chỉ màu.',
         'Lưu cặp ảnh cùng entity ID và readback trạng thái; không lấy chữ ở dropdown làm nhãn card.',scope='SRS + mở rộng toàn trang',code=str(src.relative_to(ROOT)) if src.exists() else '')

# Four SRS forms plus additional forms explicitly discovered from the router.
forms=[('LOGIN','/login','Public','UC001','email sai định dạng; rỗng; whitespace đầu/cuối theo DEC-AUTH-EMAIL-SPACE'),('CLASS','/admin/classes/create','Admin','UC008','sĩ số 0/1/150/151; ngày bắt đầu/kết thúc theo DEC-CLASS-DATE-ORDER'),('ASSIGN','/teacher/assignments/create','Teacher','UC011','thiếu tiêu đề/lớp/module; thời gian và số lượt theo rule đã duyệt'),('GRADE','/teacher/assignments/:id/submissions/:studentId','Teacher','UC024;UC030','maxScore=10; -0,1/0/10/10,1; lý do điều chỉnh theo DEC-GRADE-ADJUST-AUDIT'),('TEACHER','/admin/teachers/create','Admin','UC006','email/họ tên/mật khẩu theo approved.json; mật khẩu trống theo #481'),('STUDENT','/admin/students/create','Admin','UC007','email/họ tên; studentCode STD+6 readonly theo #340'),('FORGOT','/forgot-password','Public','UC001 liên quan','email hợp lệ/không hợp lệ; không tự đặt thông báo chống dò tài khoản'),('RESET','/reset-password','Public','UC001 liên quan','token thật hợp lệ/hết hạn/đã dùng; mật khẩu theo rule đã duyệt')]
for name,route,role,uc,data in forms:
    for variant in ['VALID','EMPTY','INVALID']:
        case(usa,f'USA01-{name}-{variant}','USA-01',route+' | '+variant,role,'Fixture và quy tắc '+uc+'; token thật nếu reset; '+('SRS trọng yếu' if name in ['LOGIN','CLASS','ASSIGN','GRADE'] else 'Mở rộng'),'Lớp dữ liệu '+variant+'; '+data,
             '1. Mở form, ghi label nhìn thấy và ký hiệu required.\n2. Nhập bộ dữ liệu '+variant+', submit qua UI.\n3. Đối chiếu lỗi theo field/nguyên nhân hoặc dữ liệu lưu nếu hợp lệ.\n4. Sửa field lỗi, submit lại và reload nếu có persistence.',
             '1. Placeholder không thay label, required nhận biết được.\n2. VALID đi tiếp hợp lệ; EMPTY/INVALID theo đúng quy tắc bị từ chối bằng thông báo chữ xác định field/nguyên nhân.\n3. Không tạo dữ liệu lỗi; field khác giữ theo thiết kế, không lộ bí mật.\n4. Có thể sửa và tiếp tục; dữ liệu hợp lệ đọc lại đúng.',
             'Ảnh field và error; payload/readback đã che bí mật; xác minh side effect theo UC.',scope='SRS' if name in ['LOGIN','CLASS','ASSIGN','GRADE'] else 'Mở rộng',source=SRS+' USA-01; '+uc+'; test/requirements/approved.json',gap='Reset thiếu token thật → BLOCKED; teacher mật khẩu trống cần chính sách #481')
actions=[('LOGIN','/login','Public','UC001'),('CREATE_ASSIGN','/teacher/assignments/create','Teacher','UC011'),('SUBMIT','/student/assignments/:id','Student','UC021'),('SAVE_GRADE','/teacher/assignments/:id/submissions/:studentId','Teacher','UC024')]
for name,route,role,uc in actions:
    for variant in ['SLOW_SUCCESS','SERVER_ERROR','REPEATED_CLICK']:
        case(usa,f'USA02-{name}-{variant}','USA-02',route+' | '+variant,role,'Dữ liệu hợp lệ; network fault chỉ trong phiên test cô lập; lưu baseline trước thao tác',variant+'; với nộp bài lặp theo 4 kỹ năng trong fixture riêng',
             '1. Giữ request nghiệp vụ pending bằng interception có điều khiển.\n2. Bấm gửi; quan sát loading và nút, thử bấm lặp trước khi giải phóng request.\n3. Cho request thành công hoặc lỗi 5xx/timeout theo biến thể.\n4. Đọc lại side effect và reload; kiểm khả năng retry khi thất bại.',
             '1. Có trạng thái đang xử lý nhìn thấy.\n2. Login/nộp bài vô hiệu hóa nút theo SRS; create/lưu điểm không tự áp đặt disabled nếu không có rule nhưng phải tránh hiển thị kết quả sai.\n3. Success có phản hồi nhận biết được; lỗi có thông báo, không báo thành công.\n4. Không nhân bản do click trong luồng được chặn; số bản ghi và dữ liệu khớp thao tác.',
             'Log request count, loading/disabled, response và bản ghi trước/sau; wait theo trạng thái có timeout, không lấy sleep làm chứng cứ.',source=SRS+' USA-02; '+uc,priority='P0')
lists=[r for r in routes if r['kind']=='page' and r['component'] in ['Accounts','Classes','Teachers','Students','AdminClassArchive','TeacherClasses','TeacherAssignments','StudentClasses','StudentAssignments','AdminGradingAuditLogs']]
seen=set()
for r in lists:
    k=(r['role'],r['component'])
    if k in seen: continue
    seen.add(k)
    for variant in ['NO_DATA','NO_MATCH','RESET_PAGINATION']:
        case(usa,f'USA06-{len(seen):02}-{variant}','USA-06',r['route']+' | '+variant,r['role'],'Có baseline fixture riêng >1 trang nếu có phân trang; biết ID mục tiêu ngoài trang đầu',variant+'; keyword duy nhất không khớp; filter vai trò/trạng thái có thật',
             '1. Ghi danh sách/tổng baseline toàn bộ trang.\n2. Tạo tình huống '+variant+' bằng UI: tài khoản/lớp rỗng hoặc tìm/filter không khớp.\n3. Kiểm thông báo và phân biệt rỗng với lỗi tải.\n4. Xóa điều kiện bằng control có thật, kiểm list/tổng/phân trang và bản ghi mục tiêu.',
             '1. Baseline đối chiếu đủ trang, khử trùng ID.\n2. Tình huống đúng fixture.\n3. Có thông báo không kết quả; không coi network error là rỗng hợp lệ.\n4. Danh sách không lọc được khôi phục; mục tiêu ngoài trang đầu vẫn tìm thấy; total/badge cùng phạm vi.',
             'So tập ID và total, không chỉ row đầu hoặc thiếu request; nơi không có filter ghi N/A bước filter riêng.',scope='SRS danh sách + mở rộng',code='test/selenium/cases/08-nfr-usability' if False else '')

# Retest definitions are explicitly linked to existing Qase cases without copying their historical verdict.
for m in manual:
    id=m['localId']; old=next(x for x in ui if x['id']==id)
    nfr=('USA-03' if 'NAV' in id else 'USA-04' if 'DRAFT' in id or 'IDENT' in id else 'USA-06' if 'ACC' in id else 'USA-01' if 'TCHR' in id or 'STDT' in id else 'USA-05')
    if 'E2E' in id: continue
    retest_role='Teacher' if id in ['UI_MEMBER_001','UI_DRAFT_001','UI_WINDOW_001'] else 'Admin'
    case(usa,'RETEST-'+id,nfr,'Kiểm tra lại '+id+' — '+m['title'],retest_role,m['preconditions'],str(old.get('testData','Theo fixture case gốc')),
         '\n'.join(f'{i}. {s["action"]}' for i,s in enumerate(m['steps'],1)), '\n'.join(f'{i}. {s["expected_result"]}' for i,s in enumerate(m['steps'],1)),
         'Theo từng bước; đọc lại dữ liệu sau reload/phiên độc lập, không PASS từ toast.',scope='Hồi quy phản ánh UI; giữ phạm vi case gốc',source='Case gốc '+id+'; '+SRS,qids='EAM-'+str(m['id']),code='test/selenium/common/flows/ui-audit.js',history=old['evidence'],gap='#480 áp dụng E2E; đề xuất chưa chốt theo #481',priority='P0')

mai_specs=[
('01','ARCH-FE','FE','Tách UI/state/service; đối chiếu quy ước FE và tài liệu module','Đọc route→page→hook→API client cho mọi module; lập danh sách trách nhiệm và import cross-boundary; review diff release','Không bỏ module chưa review; vi phạm có file/line và rule; Sonar không thay review','Code review + tài liệu; SonarQube hỗ trợ'),
('01','ARCH-BE','BE','Tách domain/application/infrastructure/presentation theo quy ước BE','Lập map toàn bộ bounded context; lần theo use case tới repository; kiểm trách nhiệm và phụ thuộc','Phạm vi review bao hết module tự phát triển; ghi ngoại lệ, không suy từ folder','Code review + dependency graph'),
('01','ARCH-AI','AI','Tách API/schema/prompt/service/pipeline và I/O','Đọc các module AI; so quy ước; review xử lý external dependency và validation kết quả','Có map trách nhiệm và findings có nguồn; không khẳng định accuracy học thuật từ structure','Code review + tài liệu'),
('01','SONAR-SCAN','FE/BE/AI','SonarQube khả dụng; scanner phù hợp; credentials qua env','Ghi server/scanner version; scan source tự phát triển, khai báo exclusions; import coverage đúng format; lưu measures và Quality Gate','Có raw report/dashboard cùng SHA; thiếu support ngôn ngữ/metric ghi rõ; không tự điền rating','SonarQube + scanner'),
('02','MIGRATION-REVIEW','BE/DB','Danh sách migration và lịch sử schema trong release','So thay đổi schema với tệp Flyway có version; kiểm duplicate/out-of-order/checksum và hướng dẫn phục hồi','Mọi schema change có version và liên kết commit; không sửa migration đã áp dụng để che checksum','Git + Flyway validate'),
('02','DB-CLEAN','BE/DB','PostgreSQL cô lập sạch; đúng version; không dùng staging','Khởi tạo DB rỗng; migrate; validate; đọc schema_history; chạy smoke repository/API','Migration thành công; schema đúng release; log và kết quả đủ; không sửa thủ công schema','Flyway + JUnit integration'),
('02','DB-UPGRADE','BE/DB','DB cô lập tại phiên bản trước được xác định; dữ liệu tổng hợp có checksum','Ghi row/constraint trước; migrate tới release; validate; so dữ liệu và smoke; thử chạy lại không có migration mới','Giữ dữ liệu theo contract; không apply lặp; thiếu phiên bản trước thật ghi BLOCKED','Flyway + integration + readback'),
('02','RECOVERY-PROCEDURE','BE/DB','Tài liệu backup/restore; DB test và snapshot riêng','Làm theo quy trình phục hồi trên DB test sau lỗi migration mô phỏng; ghi trạng thái và dữ liệu phục hồi','Thực hiện được quy trình đã có nguồn; không tự yêu cầu Flyway undo nếu dự án không dùng','Backup/restore + Flyway + thủ công'),
('03','RELEASE-TRACE','FE/BE/AI','Chốt release SHA/build ID từng dịch vụ','Đối chiếu manifest→commit→PR/task→review và CI; kiểm danh tính tác giả/mô tả và thay đổi trong release','Truy vết được thay đổi; source dirty/deploy unknown phải công bố; không suy từ PR count','Git/GitHub read-only'),
('03','REVIEW-HISTORY','FE/BE/AI','Danh sách commit/PR trong diff release xác định','Review toàn bộ thay đổi thuộc phạm vi release; kiểm phê duyệt/check và ngoại lệ theo quy định repo','Mỗi PR có nguồn quyết định; không yêu cầu luật ngoài repo; ghi ngoại lệ thay vì che','Git log + GitHub PR checks'),
('04','SETUP-CLEAN','FE/BE/AI','VM/container/worktree sạch; thành viên khác hoặc người thực hiện theo tài liệu; không chạm file người dùng','Làm README từng bước: dependency→config mẫu→DB/storage→BE→AI→FE; ghi mọi bước thiếu; không sửa mã nghiệp vụ để chạy','Khởi chạy được theo tài liệu; mọi can thiệp ngoài hướng dẫn là finding; không PASS vì README tồn tại','Thủ công có log; Docker Compose'),
('04','CONFIG-SMOKE','FE/BE/AI','Hệ thống vừa setup; tài khoản test qua kênh riêng','Kiểm health/OpenAPI theo route thực trong cấu hình, login, tạo dữ liệu, upload và request AI có kiểm soát; restart rồi đọc lại','Endpoint đúng source; không bịa /api/docs; secret không xuất ra report; dữ liệu test còn sau restart theo thiết kế','Smoke UI/API + log'),
('05','REGRESSION-AUTH','FE/BE','Bộ hồi quy xác thực có nguồn; DB test hoạt động','Chạy login/logout/khóa/refresh và quyền liên quan; đọc từng failure và skip','Ca bắt buộc đã chạy đạt; không tính TODO/SKIP thành PASS','Vitest; JUnit; Selenium'),
('05','REGRESSION-ASSIGN','FE/BE','Fixture Teacher đúng lớp; bộ assignment regression','Chạy tạo/sửa/nháp/công bố/đóng; kiểm persistence và quyền Student','Không mất cấu hình; nháp không đọc ngoài quyền; trạng thái đúng contract','Vitest; JUnit; Selenium'),
('05','REGRESSION-SUBMIT','FE/BE/AI','Fixture 4 kỹ năng; FFmpeg/FFprobe; storage','Chạy làm/nộp/retry/hết lượt; đối chiếu answer/file/hash/audio/identity sau reload','Không mất/nhân bản bài; không ghi đè lượt cũ; ghi #480 nếu oracle cha chưa chốt','Selenium; JUnit; Pytest'),
('05','REGRESSION-GRADE','FE/BE/AI','Bài nộp hợp lệ; thang điểm snapshot; chấm tay/tự động/AI đúng scope','Chạy chấm/công bố/điều chỉnh; kiểm điểm raw, lời phê, file, audit và quyền','Đúng điểm/thang/lượt; không chỉ status2xx; parent enum theo #480','JUnit; Pytest; Selenium'),
('05','COVERAGE-FE-CORE','FE','Bốn file SRS trọng yếu; config baseline','Chạy npm run test:ui theo script hiện có; lưu summary và coverage; đối chiếu statements/branches/functions/lines từng file','Login.tsx,TeacherCreateAssignment.tsx,StudentAssignmentWriting.tsx,TeacherSubmissionDetails.tsx mỗi metric>=80%; không lấy trung bình bù file thấp','Vitest + React Testing Library'),
('05','COVERAGE-FE-ALL','FE','Profile toàn src, công bố include/exclude','Chạy npx vitest run --coverage --config vitest.full-coverage.config.ts; lưu summary/file uncovered','Báo 4 metric và mẫu số; ngưỡng80% không tự áp cho toàn FE; không import report cũ cùng thư mục','Vitest coverage'),
('05','COVERAGE-BE','BE','DB/Docker đủ; sạch report của đúng run trong workspace riêng','Chạy gradlew.bat test jacocoTestReport; đối chiếu XML/stdout của run; phân loại failures','Line/branch có counts; partial phải ghi rõ; không gọi context-threshold là product failure đã xác nhận','JUnit + JaCoCo'),
('05','COVERAGE-AI','AI','Dependencies đúng requirements; FFmpeg/FFprobe trong PATH','Chạy coverage run --branch --source=app -m pytest; xuất JSON và JUnit; phân loại skip','Statement/branch giữ đúng tên metric; không gộp percent_covered thành line% khi report không định nghĩa như vậy','Pytest + coverage.py'),
('06','CI-FE','FE','GitHub Actions run đúng release SHA','Đọc workflow và run; đối chiếu lint/typecheck/test/build và artifacts, các job có thực chạy','Bốn bước thành công theo workflow; skipped/missing không PASS; không dùng green run SHA khác','GitHub Actions read-only'),
('06','CI-BE','BE','Workflow BE; dependency service theo config','Đối chiếu test và packaging job, artifact build và SHA; xem migration nếu workflow có yêu cầu','Test và đóng gói thành công cùng SHA; môi trường thiếu ghi BLOCKED','GitHub Actions + Gradle'),
('06','CI-AI','AI','Workflow AI; dependency/FFmpeg theo config','Đối chiếu pytest, lint/packaging theo workflow thật; kiểm output package/container','Test và đóng gói theo hợp đồng CI thành công; không bắt lint nếu SRS/workflow không quy định','GitHub Actions + Pytest + build')]
for n,name,role,pre,steps,expected,tool in mai_specs:
    case(mai,'MAI'+n+'-'+name,'MAI-'+n,name,role,pre,'Source release đã chốt; fixture tổng hợp; môi trường cô lập',
         '1. Xác nhận điều kiện và lưu version/config.\n2. '+steps+'.\n3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn.',
         '1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.\n2. '+expected+'.\n3. Có artifact kiểm chứng và phạm vi loại trừ rõ.',
         expected,tool=tool,scope='Mở rộng toàn dự án' if name in ['COVERAGE-FE-ALL','COVERAGE-BE','COVERAGE-AI'] else 'SRS; Sonar hỗ trợ',source=SRS+' §4.2; test/requirements/approved.json',code='test/scripts/collect-sonar-metrics.py' if name=='SONAR-SCAN' else '',history='nfr-metrics.json; NFR.md',gap='Chưa có release SHA; Sonar/DB/Docker/FFmpeg/CI phải xác minh trước chạy',priority='P0')

# Flatten the five semantic facets without upgrading static assertion coverage into execution evidence.
ucrows=[]
facet_names={'main':'Luồng chính','exception':'Ngoại lệ','alternative':'Ngoại lệ','authorization':'Phân quyền','permission':'Phân quyền','state':'Trạng thái','postcondition':'Hậu điều kiện'}
for u in semantic['useCases']:
    for f in u['facets']:
        evidence=f.get('evidence',[]); ids=[e.get('caseId','') for e in evidence]
        qids=sorted({str(n) for e in evidence for n in e.get('qaseIds',[])})
        code='; '.join(sorted({e.get('source',{}).get('path','') for e in evidence if e.get('source',{}).get('path')}))
        ucrows.append([u['uc'],u['title'],facet_names.get(f['facet'],f['facet']),f['status'],f['reason'],'; '.join(u['requirementDecisionIds']),f'SRS PDF trang {u["srsPdfPage"]}', '; '.join(ids),'; '.join('EAM-'+n for n in qids),code,'N/A' if f['status']=='not_applicable' else 'YES' if evidence else 'GAP','N/A' if f['status']=='not_applicable' else 'BOUNDED_SOURCE_PRESENT' if evidence else 'NO',REL,REL,'Chưa xác minh release SHA; không lấy covered làm PASS', 'uc-semantic-review.json'])

techrows=[]
def tr(kind,model,rule,cases,expected,source,status='NOT_RUN'):
    techrows.append([f'TECH-{len(techrows)+1:03}',kind,model,rule,'; '.join(cases),expected,source,status,'Không kế thừa PASS; #480 cho expected GRADED của parent','test/selenium/catalog/technique-models.json'])
for domain in tech['equivalencePartitions']:
    for c in domain['classes']: tr('EP',domain['domain'],str(c.get('partition'))+'; dữ liệu '+js(c.get('representatives',[])),c.get('cases',[]),c.get('expected','Theo quy tắc điểm trong miền'),domain['requirement'])
for b in tech['boundaryValues']: tr('BVA',b.get('domain',''),js(b),b.get('cases',[]),'Đối chiếu từng giá trị tại/sát biên, không chỉ title',b.get('requirement','Theo domain/approved.json'))
for b in tech['combinedEpBva']: tr('EP+BVA',b.get('domain',''),js(b),b.get('cases',[]),'Liên kết lớp hợp lệ/không hợp lệ với biên và assertion',b.get('requirement','Theo domain/approved.json'))
for dt in tech['decisionTables']:
    for rule in dt['rules']: tr('DT',dt['id'],js({k:v for k,v in rule.items() if k not in ['cases','expected']}),rule.get('cases',[]),rule.get('expected',''),dt['requirement'],'GAP' if not rule.get('cases') else 'NOT_RUN')
st=tech['stateTransitions']
for transition in st['transitions']: tr('ST','Submission/module/grading',js(transition),st['cases'],'Rà contract parent theo #480 trước khi áp expected enum',st['requirement'])
ceg=tech['causeEffectGraph']
for row in ceg.get('truthTable',[]): tr('CEG','Chấm bài và sử dụng tệp',js(row),row.get('cases',[]),'Theo quan hệ: '+ '; '.join(ceg['relations']),ceg['requirement'],'GAP' if not row.get('cases') else 'NOT_RUN')

# Source measurements retain raw names, denominator, run identity and release limitations.
measure=[]
def metric(tool,scope,name,value,unit,denominator,source,note): measure.append([f'MET-{len(measure)+1:03}',tool,scope,name,value,unit,denominator,'2026-11-30; xem timestamp nguồn','NOT_VERIFIED',source,note])
for k,v in metrics['frontendFull'].items():
    if k=='branchesTrue': continue
    metric('Vitest','Toàn frontend src',k,v['pct'],'%',f'{v["covered"]}/{v["total"]}', 'nfr-metrics.json frontendFull','Chẩn đoán toàn src; không tự áp ngưỡng80%')
for fn,m in metrics['designatedFrontendFilesFromFullRun'].items():
    for k,v in m.items(): metric('Vitest',fn,k,v,'%', 'Đọc counts trong coverage report', 'nfr-metrics.json designatedFrontendFilesFromFullRun','SRS MAI-05 >=80 từng metric; regression/release chưa xác minh')
for k,v in metrics['backendJacoco'].items(): metric('JaCoCo','Backend partial',k,v['pct'],'%',f'{v["covered"]}/{v["covered"]+v["missed"]}', 'nfr-metrics.json backendJacoco','1730 total,113 failed,40 skipped; có lỗi dependency')
for k in ['percent_statements_covered','percent_branches_covered','percent_covered']:
    metric('coverage.py','AI app',k,metrics['aiFull'][k],'%', 'Xem counts và định nghĩa metric gốc','nfr-metrics.json aiFull','Không đổi percent_covered thành line%; không đồng nhất statement với branch')
lhpath=ROOT/'test/reports/lighthouse/runs/coverage-audit-20261130/summary.json'
lh=readj(lhpath) if lhpath.exists() else {}
metric('Lighthouse','68 target × Chrome/Edge','Số audit',136,'audit','68 target; không phải tổng state toàn dự án','nfr-metrics.json freshLighthouse','AUDITED khác USA PASS')
# Exact accessibility statistics were verified in the audit; keep their source visible.
for name,value in [('Accessibility mean',94.02),('Accessibility minimum',79),('Accessibility maximum',100)]: metric('Lighthouse','136 audit',name,value,'điểm /100','136 audit','NFR.md; raw Lighthouse summary','Không phải % Usability; không tự đặt ngưỡng nghiệm thu')
metric('SonarQube','FE/BE/AI dự kiến','Availability','UNAVAILABLE','trạng thái','localhost:9000','nfr-metrics.json sonar','Chưa có rating hoặc Quality Gate')
for name,unit in [('sqale_rating / software_quality_maintainability_rating','rating theo phiên bản'),('code_smells / violations','số issues'),('duplicated_lines_density','%'),('complexity','complexity'),('cognitive_complexity','complexity'),('sqale_index / sqale_debt_ratio','phút / % theo metric'),('quality_gate','trạng thái')]:
    metric('SonarQube','FE/BE/AI sau khi scan đúng SHA',name,REL,unit,'Theo ncloc và scope/exclusion được scanner công bố','test/scripts/collect-sonar-metrics.py','Chưa đo; discover metric hỗ trợ theo version, không hỗ trợ ghi NOT_SUPPORTED; không tự suy số/rating')
metric('GitHub Actions','Release chưa xác định','CI release',REL,'trạng thái','Chưa chốt SHA','NFR.md; #415; #416','Green trên SHA khác không đủ')

results=[]
for x in ui:
    qr=next(r for r in qase['results'] if r['id']==x['id'])
    results.append([x['id'],'EAM-'+str(x['qaseId']),x['requirement'],x['executionStatus'],x.get('reason') or 'Checkpoint trong phạm vi ca đã đạt',x['sourceRun'],x['procedureSha256'],'NOT_VERIFIED',x['evidence'],qr['attachment']['url'],qr['attachment']['localSha256'],'NEEDS_ORACLE_REVIEW #480' if 'E2E' in x['id'] else 'Giữ phân loại phạm vi UI_REVIEW.md',NEW,REL])
for ex in sorted((AUDIT/'evidence').glob('*/execution.json')):
    x=readj(ex);results.append([x['id'],'EAM-'+str(x.get('qaseCaseId','')),x.get('requirement',''),x.get('status',''),x.get('reason') or 'Đạt trong phạm vi assertion đã chạy',x.get('startedAt',''),'Xem provenance run gốc','NOT_VERIFIED',str(ex.relative_to(AUDIT)),'','','NEEDS_ORACLE_REVIEW #480' if x['id'] in ['BVA_GRD_001','CEG_JRN_001','CEG_JRN_002','DT_GRD_001','JOURNEY_004','ST_SUB_001'] else 'Xem EXECUTION.md',NEW,REL])

gaps=[]
for n,title,kind,expect in [(472,'Dashboard /admin/users 404','PRODUCT_UI','Đúng route/nội dung, reload'),(473,'Badge đếm trang hiện tại','PRODUCT_UI','Tổng cùng phạm vi toàn bộ trang'),(474,'Filter bỏ sót ngoài trang1','PRODUCT_UI','Tập ID/tổng/phân trang đúng'),(475,'Không sửa ngày đào tạo','PRODUCT_GAP','Theo UC008 và quyền'),(476,'Email thành viên là —','USABILITY_FINDING','Theo chính sách cột được chốt'),(477,'DRAFT hiển thị đóng','PRODUCT_UI','Nhãn đúng actual DRAFT'),(478,'Thiếu inline sĩ số0/151','PRODUCT_UI','Thông báo trường theo rule'),(479,'Thành viên151 được lưu','PRODUCT_API','Không vượt global150'),(480,'Expected parent GRADED cần rà','PROCEDURE_ORACLE','Chốt contract trước sửa assertion'),(481,'Mã/mật khẩu/kho lớp/đáp án retry','REQUIREMENT_PROPOSAL','Không tự đổi expected khi chưa duyệt'),(340,'studentCode sai STD+6','PRODUCT_RUNTIME_VS_PM','Theo PM24/11; issue cũ vẫn closed'),(441,'classCode persistence; có PR446','RETEST_REQUIRED','Không coi evidence cũ là bản sau PR446'),(415,'Thiếu SHA release','EVIDENCE_GAP','FE/BE/AI build manifest'),(416,'CI candidate chưa chứng minh','EVIDENCE_GAP','Đúng SHA; dependency đủ')]:
    gaps.append([f'GAP-{len(gaps)+1:03}',kind,title,expect,'https://github.com/hotung9108/EnglishHub/issues/'+str(n),'QA' if kind!='REQUIREMENT_PROPOSAL' else 'PM','NOT_VERIFIED','Giữ trạng thái GitHub hiện có; không mutation đợt này'])
for u in semantic['useCases']:
    for f in u['facets']:
        if f['status'] in ['gap','partial']:
            gaps.append([f'GAP-{len(gaps)+1:03}','SEMANTIC_'+f['status'].upper(),u['uc']+' / '+f['facet'],f['reason'],'uc-semantic-review.json','QA',NEW,'Có code một phần không đồng nghĩa PASS'])

rp=[]
oldusa=['Dễ thao tác; <=3 click','Nhất quán + Lighthouse96','Loading/toast/chống lặp','Nhãn/validation','Responsive cả mobile;46/48 vẫn PASS','Điều hướng Back']
oldmai=['Cấu trúc + SonarQube Scanner8.1','SRP / module độc lập','Git/PR count469','Có README/Swagger','CI regression','Coverage>=80 và duplication<3%']
for i,row in enumerate(reqrows):
    n=row['requirement']; old=(oldusa if n.startswith('USA') else oldmai)[int(n[-2:])-1]
    rp.append([n,'04.RP.md §4.1' if n.startswith('USA') else '04.RP.md §4.2',old,row['acceptanceCriterion'],'NFR.md; nfr-requirement-checklist.csv',REL,'Sửa ý nghĩa mã theo SRS cuối; thay PASS cũ bằng trạng thái có evidence; không sao chép ngưỡng chưa duyệt',SRS+' §4.1/4.2'])
rp += [['DOC-UC','03.TP.md Validation Testing','36 use case','35 UC001–UC035','UC_SEMANTIC_REVIEW.md','CONFIRMED_DOCUMENT_DRIFT','Đề xuất sửa36→35; không sửa file core trong đợt này',SRS],['DOC-METRICS','04.RP.md §4.4','Usability91,6%;Maintainability95,1% coverage','Tách tỷ lệ case/criteria/coverage và phiên bản','NFR.md',REL,'Không coi coverage95,1% là %Maintainability; kiểm mẫu số và thời điểm trước khi dùng',SRS+' §4.1.3/4.2.3']]

summary=[['Căn cứ','SRS cuối21/11 + quyết định PM; 04.RP là mẫu trình bày'],['Kết luận hiện tại','Chưa có bằng chứng nghiệm thu toàn vẹn Usability/Maintainability'],['Release SHA','NOT_VERIFIED; dữ liệu nguồn là lịch sử30/11'],['Phạm vi đợt bàn giao','Chỉ tài liệu + đối soát; không chạy lại sản phẩm; không ghi Qase/GitHub'],['Nguồn chính',SRS+'; test/requirements/approved.json; NFR.md; UC_SEMANTIC_REVIEW.md'],['Nguyên tắc PASS','Mọi ca bắt buộc của yêu cầu đã chạy đạt trên target version'],['Nguyên tắc FAIL','Có ca bắt buộc FAIL hợp lệ → FAIL, đồng thời ghi phần chưa kiểm'],['Nguyên tắc NOT_VERIFIED','Chưa có FAIL hợp lệ nhưng thiếu run/evidence/version; không coi là0% chất lượng'],['Ngoài mặc định','Mobile; xóa chức năng theo kiến nghị; ngưỡng Sonar/Lighthouse tự đặt'],['Lưu ý #480','4 UI E2E +6 deep giữ FAIL; expected parent enum cần rà'],['Độ phủ code','covered trong semantic là assertion có giới hạn, không phải execution PASS'],['Cập nhật workbook','Chọn target SHA trước; ghi kết quả mới ở cột mục tiêu; không ghi đè lịch sử'],['Mẫu số USA/MAI','Số tiêu chí áp dụng; N/A có nguồn; chưa kiểm vẫn công bố trong mẫu số'],['Tỷ lệ thực thi','(PASS+FAIL+BLOCKED đã thực sự thử chạy)/case áp dụng; NOT_RUN riêng'],['Tỷ lệ case đạt','PASS/(PASS+FAIL) đã có verdict; kèm số BLOCKED/NOT_RUN; không là nghiệm thu'],['Tỷ lệ tiêu chí đạt','Số tiêu chí PASS/số tiêu chí áp dụng; chưa xác minh công bố riêng'],['Lighthouse','Điểm /100 + mean/min/distribution; tỷ lệ audit trên state có thể audit'],['Maintainability','Rating, coverage, CI và MAI checklist báo riêng, không quy đổi tùy ý']]
sheetdefs=[
('TONG_QUAN',['Mục','Nội dung'],summary),
('MASTER_PLAN',['Plan ID','Nhóm','Phạm vi','Ưu tiên','Phụ trách','Phụ thuộc','Đầu vào','Quy trình','Điều kiện kết luận','Công cụ','Đầu ra','Trạng thái'],master),
('UC_35',['UC','Tên UC','Khía cạnh','Độ phủ ngữ nghĩa lịch sử','Phạm vi assertion / gap','Decision IDs','Nguồn SRS','Case IDs','Qase IDs','Code tham chiếu','Đã thiết kế','Có code','Đã chạy release','Đã đạt release','Giới hạn','Nguồn dữ liệu'],ucrows),
('TRANG_TRANG_THAI',['State ID','Route','Canonical','Role','Component','Kind','Trạng thái','Thiết lập state','Code','Dấu hiệu source','Xác minh reachability','Browser','Viewport','Snapshot hỗ trợ','Snapshot IDs','Liên kết evidence mục tiêu','Verdict release'],inventory),
('USA_CASES',headers,usa),('MAI_CASES',headers,mai),
('KY_THUAT_6',['Model row ID','Kỹ thuật','Miền / mô hình','Lớp / biên / quy tắc','Case IDs','Expected / logic','Nguồn yêu cầu','Trạng thái mục tiêu','Giới hạn','Nguồn mô hình'],techrows),
('SO_DO_CONG_CU',['Metric ID','Tool','Phạm vi','Metric gốc','Giá trị','Đơn vị','Mẫu số','Thời điểm','Release binding','Nguồn','Giới hạn'],measure),
('KET_QUA_BANG_CHUNG',['Case ID','Qase ID','UC','Kết quả lịch sử','Actual lịch sử','Run / timestamp','Procedure hash','Deployed SHA','Artifact local','Attachment URL','Attachment SHA256','Phân loại hiện tại','Run mới mục tiêu','Verdict release'],results),
('GAP_DEFECT',['Gap ID','Loại','Phát hiện','Việc cần làm / retest','Nguồn / issue','Phụ trách','Trạng thái','Giới hạn'],gaps),
('DOI_CHIEU_RP',['ID','Vị trí RP/TP','Nội dung cũ','Tiêu chí SRS cuối','Bằng chứng hiện có','Release verdict','Đề xuất thay đổi','Nguồn chuẩn'],rp)]
payload={'createdAt':datetime.now(timezone.utc).isoformat(),'root':str(ROOT),'output':str(OUT),'sheets':[{'name':n,'headers':h,'rows':r} for n,h,r in sheetdefs],'requirements':reqrows,'counts':{'uc':35,'facets':len(ucrows),'routes':len(routes),'pageRoleGroups':len(groups),'states':len(inventory),'usaCases':len(usa),'maiCases':len(mai),'techniqueRows':len(techrows),'historicalResults':len(results)},'sources':[{'path':str(p.relative_to(ROOT)),'sha256':hashlib.sha256(p.read_bytes()).hexdigest()} for p in sourcefiles]}
(OUT/'plan-data.json').write_text(js(payload),encoding='utf-8')

def table(h,rows):
    def cell(x): return str(x).replace('|',' / ').replace('\n','<br>')
    return '| '+' | '.join(h)+' |\n| '+' | '.join(['---']*len(h))+' |\n'+'\n'.join('| '+' | '.join(cell(v) for v in row)+' |' for row in rows)+'\n'
doc=[]
def section(s): doc.append(s)
section('# Bộ test plan EnglishHub — toàn dự án, Usability và Maintainability\n\nNgày lập: 30/11/2026. Đợt bàn giao là kế hoạch và đối soát bằng chứng hiện có, không phải báo cáo một lượt chạy mới.\n\n[Workbook Excel](../../../outputs/englishhub-test-plan-20261130/EnglishHub_Test_Plan.xlsx) · [Đối soát GitHub đã bàn giao](GITHUB_PUBLICATION.md) · [Bằng chứng NFR](NFR.md).\n')
section('## 1. Kết luận hiện trạng và nguồn chuẩn\n\n**Chưa kiểm thử toàn vẹn Usability và Maintainability trên release xác định.** Có 136 audit Lighthouse/68 target; layout mẫu48 ca/12 trạng thái; FE/BE/AI coverage và17 case UI bổ sung. Chưa đủ toàn bộ state, SonarQube, migration, setup sạch và CI cùng SHA. Chưa kiểm không có nghĩa chất lượng0%; số điểm công cụ không thay tiêu chí SRS.\n\nThứ tự: SRS cuối21/11 (SHA256 `'+semantic['baselineSha256']+'`) → PM bổ sung có hiệu lực → code/router/contract/bằng chứng → 04.RP làm mẫu trình bày. 03.TP còn ghi36UC và04.RP gán nghĩa một số mã khác SRS; không sao chép kết luận PASS cũ.\n\nSource manifest nằm trong workbook payload và biên bản kiểm; không xuất secrets. Local source hash không chứng minh SHA triển khai.\n')
section('## 2. Master test plan\n\n'+table(['Plan','Phạm vi','Đầu vào/phụ thuộc','Phương pháp','Điều kiện đánh giá','Đầu ra'],[[x[0]+' '+x[1],x[2],x[5]+'; '+x[6],x[7]+'; '+x[9],x[8],x[10]] for x in master]))
section('### 2.1. Giai đoạn, vai trò và điều kiện vào/ra\n\n| Giai đoạn | Điều kiện vào | Công việc | Điều kiện ra | Phụ trách |\n|---|---|---|---|---|\n| G0: chốt baseline | SRS/PM/code/report hiện có | Crosswalk, inventory, chốt target SHA và fixtures | Không còn expected trọng yếu tự đặt; điểm chưa chốt thành BLOCKED | QA + PM + DevOps |\n| G1: thiết kế và review | G0; contract từng tính năng | Case theo35UC/USA/MAI/6kỹ thuật; review khả năng thực thi | ID duy nhất, đủ bước/expected/nguồn/mẫu số; N/A có lý do | QA; FE/BE/AI review |\n| G2: chạy xác nhận | Release định danh; browser/tools/DB/CI đủ; chỉ trong đợt thực thi sau | Chạy từng plan; lưu artifact theo case/version | Kết quả phân loại đúng; không thay UI bằng API | QA + DevOps |\n| G3: retest và bàn giao | Có thay đổi/fix và run mới | Retest phạm vi ảnh hưởng; cập nhật ma trận/TSR | Đạt/không đạt/chưa xác minh có nguồn; lỗi mở được công bố | QA; PM quyết định nghiệm thu |\n\nĐợt này hoàn tất G1 và đối soát dữ liệu lịch sử; không giả hoàn thành G2/G3. Không đặt ngày hoàn tất chạy khi dependency và release chưa chốt. P0 ưu tiên mất dữ liệu, quyền, nộp/chấm, filter sai và oracle; P1 các phạm vi còn lại.\n')
section('### 2.2. Quy cách case, dữ liệu và môi trường\n\nMỗi case theo schema25 cột của USA_CASES/MAI_CASES: ID, plan, UC/NFR, nguồn, scope, ưu tiên, role, trang/state, precondition, data, steps, expected từng bước, assertion, tool, QaseID, code, version, actual, verdict, evidence, defect, thiết kế/code/chạy/đạt.\n\nPhiên độc lập Admin/Teacher/Student trong lớp và ngoài lớp; dữ liệu tổng hợp có prefix/runID. API chỉ setup/cleanup và đối chiếu trong bài kiểm UI; các test API được ghi cấp độ API. Tệp Writing đối chiếu bytes/hash; Speaking phát audio có tiến triển và dữ liệu đặc trưng, không suy chất lượng phát âm từ WAV tổng hợp. Chờ theo trạng thái nghiệp vụ có timeout; không lấy sleep cố định làm bằng chứng.\n\nBrowser Chrome/Edge, zoom100%,1366×768 và1920×1080; ghi CSS viewport thật. Desktop là baseline, mobile ngoài mặc định. DB migration và fault injection chỉ môi trường cô lập. Không purge lớp ARCHIVED, không xóa dữ liệu người thật. Bí mật cấp ngoài báo cáo, request/response phải che token/password/PII không cần thiết.\n')
section('## 3. Ma trận35 use case\n\nMỗi UC có5facet trong Excel; bảng dưới là chỉ mục, không gộp covered thành PASS. Các trạng thái release ban đầu đều NOT_VERIFIED.\n\n'+table(['UC','Tên','Main/ngoại lệ/quyền/trạng thái/hậu điều kiện — độ phủ tĩnh','Case/Qase hiện có','Ưu tiên hoàn thiện'],[[u['uc'],u['title'],'; '.join(f["facet"]+':'+f["status"] for f in u['facets']),str(u['catalogCaseCount'])+' case catalog; chi tiết UC_35','; '.join(f['reason'] for f in u['facets'] if f['status'] in ['gap','partial']) or 'Chạy xác nhận đúng release và các dữ liệu ngoài assertion mẫu'] for u in semantic['useCases']]))
section('### 3.1. Luồng E2E bốn kỹ năng\n\n| Bước | Thao tác UI | Assertion bắt buộc | Biến thể / ngoại lệ |\n|---|---|---|---|\n| 1 | Admin tạo lớp, gán Teacher/Student | ID, dates, membership đúng sau reload; hai role nhìn thấy đúng lớp | Ngoài lớp/khác quyền bị từ chối |\n| 2 | Teacher tạo DRAFT | Nội dung/cấu hình lưu đúng; Student không list/không đọc URL trực tiếp | Nhãn Draft khác Closed ở cả hai danh sách |\n| 3 | Công bố bài | Student đúng lớp thấy đúng bài, số lượt và window; ngoài lớp bị chặn | Chưa mở/đóng; cancel-confirm theo policy |\n| 4 | Student làm và nộp | Đúng answer/file/audio thuộc đúng lượt; Teacher đọc đúng người/lượt | Upload lỗi, câu bỏ trống, submit lặp theo UC |\n| 5 | Chấm/công bố | Đúng điểm/thang/lời phê, official score sau reload | Tự chấm Reading/Listening; chấm tay/AI theo contract Writing/Speaking |\n| 6 | Làm lại còn lượt | ID mới, câu trả lời không tự sao; bài cũ và file giữ nguyên | Xem đáp án theo UC032; thay policy cần PM |\n| 7 | Hết lượt/đóng bài | UI và server từ chối lượt mới; không tạo bản ghi dư | Không suy thành trạng thái parent phải GRADED khi #480 chưa chốt |\n\nBốn E2E lịch sử8017–8033 liên quan được tra trong KET_QUA_BANG_CHUNG; bốn ca E2E8030–8033 vẫn FAIL cuối do oracle parent. Chưa tự chuyển PASS hoặc gọi đó là4bug sản phẩm.\n')
section('## 4. Test plan Usability\n\n'+table(['NFR','Tiêu chí chuẩn','Bằng chứng còn thiếu'],[[r['requirement'],r['acceptanceCriterion'],r['evidenceLimit']] for r in reqrows if r['requirement'].startswith('USA')]))
section('### 4.1. Inventory và mẫu số\n\nĐã nhập65route khai báo,45nhóm role–component, **'+str(len(inventory))+' state entry kế hoạch**. State entry là kết quả phân tích source tĩnh, gồm route alias và tín hiệu tab/modal/wizard/loading/error/empty; **không phải số state đã chạy hoặc đã xác minh hoàn chỉnh**. Mỗi entry có source, cách thiết lập và reachability gate trong TRANG_TRANG_THAI.\n\nFreeze mẫu số sau khi walk-through từng component: mở trang thực, mở từng tab/modal/wizard, kiểm children/component dùng chung và các nhánh trạng thái dữ liệu. Nhánh từ token tĩnh không tồn tại ở UI phải loại với lý do; nhánh phát hiện mới phải thêm ID và case trước khi báo phủ toàn trang. Alias kiểm điều hướng riêng, không lặp layout vô ích trên cùng role/component.\n\nUSA05 có4biến thể browser×size cho mỗi state đã liệt kê theo component; Lighthouse2browser cho state ổn định. Loading/error kiểm hành vi/layout, không mặc định có score Lighthouse. Không có ngưỡng>=90hay mobile bắt buộc nếu SRS không quy định.\n')
section('### 4.2. Thủ tục case chi tiết\n\nCác case đầy đủ nằm trong USA_CASES: **'+str(len(usa))+' dòng kế hoạch**, chưa chạy mục tiêu. Không dùng số lượng này làm độ phủ đạt.\n\n'+table(['Nhóm ID','Phạm vi','Dữ liệu / thao tác','Oracle và bằng chứng'],[
['USA01-*','4formSRS +4form mở rộng','VALID/EMPTY/INVALID; tên/email/password/sĩ số/ngày/điểm theo nguồn','Nhãn thấy được; required; lỗi chữ đúng field; không lưu sai; sửa rồi submit được'],
['USA02-*','Login/tạo bài/nộp/lưu điểm','Pending có điều khiển; success;5xx/timeout; click lặp','Loading, disable theo SRS, không báo thành công giả, side effect chính xác'],
['USA03-NAV-*','65route/alias/redirect','Menu thực nếu có; URL trực tiếp; reload; Back; sai role','Đúng URL+nội dung+identity; redirect theo router; không tự đòi menu mọi route'],
['USA04-CONS-*','45nhóm role/component','So cùng action và entity ở list/detail, cả Draft/Closed/Locked','Tên/icon/nhãn có chữ nhất quán; không lấy filter label làm card status'],
['USA05-*','State và4môi trường desktop','Control chính, bảng rộng, nội dung dài, overlay, cuộn và thao tác','Bounding box + ảnh trực quan + hoạt động thực; window-size khác CSSviewport'],
['USA06-*','Danh sách tài khoản/lớp/bài và mở rộng','Rỗng/khôngkhớp/reset; dữ liệu>1trang; target ngoài trang1','Thông báo đúng, tậpID/tổng/phân trang khôi phục; không fail chỉ vì khôngrequest'],
['USA-LH-*','State ổn định trênChrome/Edge','Audit phiên đã auth, kiểm không chuyển login, lưu HTML/JSON','Score/100 và issues; keyboard/focus bổ sung; không suy WCAGtoàn vẹn'],
['RETEST-UI_*','13case phản ánhUI ngoài4E2E','Giữ IDQase8017–8029 và procedure tham chiếu','Run mới riêng; historicalPASS/FAIL/BLOCKED không ghi vào target verdict']]))
section('### 4.3. Minh chứng khả dụng phải báo riêng\n\n1. Accessibility: mean/min/max/phân bố, N audit, tool/browser/config/version; không gọi là%Usability.\n2. Audit coverage: số state đủ điều kiện đã audit/tổng state có thể audit đã freeze, có browser dimension rõ. State không audit được liệt kê riêng với phương pháp thay thế.\n3. Behaviour/layout coverage: case đã thử chạy/case áp dụng, giữ BLOCKED/NOT_RUN.\n4. USA checklist: tiêu chí PASS/tổng tiêu chí áp dụng; đủ điều kiện mới kết luận từngUSA. Lỗi đã xác minh trên snapshot có giá trị cho snapshot đó, không đồng nhất deployment mới.\n')
section('## 5. Test plan Maintainability\n\n'+table(['NFR','Tiêu chí chuẩn','Bằng chứng còn thiếu'],[[r['requirement'],r['acceptanceCriterion'],r['evidenceLimit']] for r in reqrows if r['requirement'].startswith('MAI')]))
section('### 5.1. Các thủ tục có thể thực hiện lại\n\n'+table(['Case','Phạm vi / công cụ','Tiền điều kiện','Thực hiện','Expected'],[[r[0],r[7]+'; '+r[13],r[8],r[10],r[11]] for r in mai]))
section('### 5.2. Phạm vi đo và số liệu lịch sử\n\n'+table(['Công cụ','Phạm vi','Kết quả hiện có','Giới hạn'],[
['Lighthouse','136audit/68target,2browser','Accessibility mean94,02;min79;max100','Không phải coverage tất cả trạng thái hoặc %Usability'],
['Vitest','178fileFE toànsrc','Statements56,29%;branches50,33%;functions47,98%;lines57,50%','29file dòng thực thi chưa phủ; không áp80% toànFE từ SRS'],
['Vitest','4fileFE trọngyếuSRS','16/16cặpfile×metric>=80%','Không thay hồi quy/CI đúngrelease'],
['JaCoCo','BE partial','Line54,70%;branch50,78%;1730test/113FAIL/40SKIP','27Dockerthiếu;2DBrefused;84contextthreshold chưa tới assertion'],
['coverage.py','AI app','Statement74,72%;branch62,70%;181PASS/13SKIP','Không đổi percent_covered72,14 thành line%; thiếu FFmpeg/FFprobe ở skip liên quan'],
['SonarQube','FE/BE/AI dự kiến','UNAVAILABLE localhost9000','Không có rating/duplication/QualityGate hợp lệ'],
['CI/setup/migration','Release','NOT_VERIFIED','Thiếu SHA và bộ evidence đủ điều kiện']]))
section('Sonar phải lưu version server/scanner, project và branch, SHA, include/exclude/test/generated code, report coverage import và raw measures. Chỉ báo metric ngôn ngữ/edition hỗ trợ; nếu không hỗ trợ thì ghi NOT_SUPPORTED, không ghi0. Rating không chuyển thành phần trăm. QualityGate và checklistMAI báo riêng.\n')
section('## 6. Sáu kỹ thuật và mô hình\n\n'+table(['ID','Kỹ thuật','Mô hình / lớp / quy tắc','Case liên quan','Expected'],[[r[0],r[1],r[2]+'; '+r[3],r[4] or 'GAP chưa có case',r[5]] for r in techrows]))
section('### 6.1. Bổ sung DT/ST/CEG xuyên vai trò\n\n- DT: đúng lớp × đã công bố × đang mở × còn lượt; giữ phân quyền server, quyết định xem đáp án theoUC032 và policyretry. Với mỗi quy tắc khả thi ghi điều kiện, hành động và case; quy tắc bất khả thi có lý do.\n- ST: DRAFT→PUBLISHED→CLOSED→reopen theoDEC-ASSIGN-REOPEN; noattempt→inprogress→submitted; module/grading/statuscha là ba tầng riêng. Chuyển sửa sau nộp và bắt đầu khi hết lượt phải bị chặn. Nhánh GRADEDcha tạmNEEDS_ORACLE_REVIEW #480.\n- CEG: C1bài hợp lệ ∧ C2đúng quyền ∧ C3điểm hợp lệ ∧ C4lýdo khi điều chỉnh → lưu; công bố/readback → Studentthấy đúng; quyềnđọc ∧ tệplưutồn tại → tải/phát. Lầnchấmđầu C4N/A; thêmca từng nguyên nhân sai và positive, không tuyên bố exhaustive từ1journey.\n- EP/BVA: capacity<1/1..150/>150 và0/1/150/151; score<0/[0,max]/>max; file10MiB/+1byte theo contractpresign. Không tự áp bướcđiểm0,1 hoặc giới hạnwordcountngoàiyêucầu.\n')
section('## 7. Hiệu năng, bảo mật và tích hợp\n\n| Nhóm | Thủ tục kế hoạch | Điều kiện kết luận |\n|---|---|---|\n| Phân quyền | Phiên không auth/sai role/ngoài lớp, URLtrực tiếp vàAPI, đọc/ghi entity khác | TheoUC vàDEC; kiểm không mutation/không dữ liệu lộ, không chỉstatus |\n| AI lỗi/timeout | Integrationmockdeterministic và lần gọi thật có kiểm soát theo contract | Phân biệt mockvslive; thôngbáo/giữ bài/chấm tay theo yêu cầu; không suy độ chính xác học thuật tuyệt đối |\n| Storage | Upload/download/audio, MIME/size có nguồn, quyền truy cập, dữ liệu sau reload | Bytes/hash hoặc playbacktiếntriển; presignkhôngthayuploadhoàn tất |\n| Hiệu năng | Thu thập nguồn ngưỡng, workload,data, môi trường, toolversion trước lượt đo | Nếu không có ngưỡngđượcduyệt chỉreportmeasure; không kếthừa API300ms/100users từRP như SRS |\n| Đóng gói | Build/package/restart và health theo cấu hìnhthực | Đúngrelease; dependency/configđủ; logkhôngsecret; không giả routeSwagger |\n\nCác mục này là phần masterplan, không tự bổ sung yêu cầuNFRmới vàoSRS.\n')
section('## 8. Đối chiếu04.RP và03.TP\n\n'+table(['Mã','Nội dung báo cáo cũ','Tiêu chí đúng / cần đối chiếu','Đề xuất'],[[r[0],r[2],r[3],r[6]] for r in rp]))
section('## 9. Kết quả, công thức và quy tắc nghiệm thu\n\n- KET_QUA_BANG_CHUNG giữ29kếtquảlịch sử:17UI +12deep. Run38 có4PASS/11FAIL/2BLOCKED. Deep3PASS/9FAIL. Không phải runmới. #480 rà4UIE2E+6deep về expectedparent; không xóaFAIL, không đổiPASS.\n- Đã thiết kế/cócode/đãchạy/đãđạt là4trường riêng. SOURCE_PRESENT/covered không đồng nghĩa execution; referenceprocedure không chứng minhcase mới đã cóautomationđúngphạmvi.\n- MỗiNFR PASS khi tấtcảcasebắtbuộcápdụngđãchạyđạt cùngrelease. CóFAILhợplệ thìFAILđồngthờighiphầnchưakiểm. CònNOT_RUN/BLOCKED mà khôngFAIL thìNOT_VERIFIED. N/A cầnlýdo vànguồn.\n- Thực thi(%)=(PASS+FAIL+BLOCKEDđãthửchạy)/caseápdụng; tỷlệcaseđạt=PASS/(PASS+FAIL), luônkèmBLOCKED/NOT_RUN. Không đếm preflight chưa chạy như đã thửchạy.\n- Tiêuchíđạt(%)=sốtiêuchíPASS/sốtiêuchíápdụng, côngbốNOT_VERIFIEDriêng. Không dùngngưỡngchung80/85%đểthaytiêuchítừngyêucầu. Nếu chưachốtSHAhiểnthịNOT_VERIFIEDthayvìphầntrămchấtlượng.\n- WorkbookTONG_QUAN dùngCOUNTIFS/SUMliênkếtbảngchi tiết; sốhistoricalkhôngnuôiverdictrelease. Freezeinventorytrước báođộphủtoàntrang.\n\n### 9.1. Chuẩn artifact\n\nMỗi run: runID,timeUTC+timezone,sourcecommit/dirtyfingerprint,deploybuildIDtừngdịchvụ,OS/browser/version/viewport/config,fixtureID vàretention,caseID/Qase,procedurehash,rawlog/report/ảnh/requestresponseđãche. Tệpđínhkèmthêmsize/SHA256. Nếu thiếudeploySHAghiNOT_VERIFIED; asset/ETagchỉhỗtrợnhậndiện. Không gắnblobGitHubgiả cho filechưacommit.\n\n### 9.2. Quản lý lỗi và dừng/chạy lại\n\nPhânloạiPRODUCT / PROCEDURE / ENVIRONMENT / REQUIREMENT_PROPOSAL / EVIDENCE_GAP. FAILcầnsteps,data,expectedsource,actual,artifact,version vàretestchecklist. BLOCKEDnêuđiềukiệnthiếu,phụtrách,ảnhhưởng. Dừngluồngkhicónguycơtácđộngdữliệungườithật,fixturekhôngcôlậphoặcreleaseđổigiữarun; chạy mới sau khi khôi phục,giữlịch sửcũ.\n')
section('## 10. Sản phẩm bàn giao và kiểm chứng\n\n- MộtMarkdownnày vàmộtworkbook11sheet; JSONnguồn/chươngtrìnhtạovàbiênbảnkiểmlàsupportkhôngphảibáocáothứhai.\n- Kiểm35UC/175facet,12NFR,8plan,6kỹthuật,caseIDduynhất,expectedtheobước,mappingnguồn/Qasehiệncókhôngbịa.\n- Kiểmcôngthứcvớidữliệugiảtrongbảnsao:PASS/FAIL/BLOCKED/NOT_RUN/N/A,đổitargetSHA;khôiphụctrướcexport. KhôngerrorExcel/đếmtrùng; kiểmfreeze/filter/validationvàxemtrựcquan11sheet.\n- Bàngiaobảngcrosswalkchỉđềxuấtsửa03.TP/04.RP;khôngviếtlạikếtluậncore,Qase/GitHubhayrawreport.\n')
# Improve accidental compact Vietnamese in authored prose without touching original source strings/data.
document='\n'.join(doc)
# Replace compact drafting paragraphs with readable Vietnamese; keep raw imported models intact.
start=document.index('### 6.1. Bổ sung')
end=document.index('## 8. Đối chiếu')
document=document[:start]+'''### 6.1. Bổ sung DT/ST/CEG xuyên vai trò

- **DT:** đúng lớp × đã công bố × đang mở × còn lượt. Ghi điều kiện, hành động, quy tắc khả thi và case tương ứng. Quyền xem đáp án theo UC032; chính sách retry thay đổi cần quyết định PM.
- **ST:** DRAFT → PUBLISHED → CLOSED → mở lại theo DEC-ASSIGN-REOPEN; chưa có lượt → đang làm → đã nộp. Phân biệt trạng thái submission cha, module và grading. Chặn sửa sau nộp và bắt đầu khi hết lượt; expected GRADED của cha cần rà tại #480.
- **CEG:** bài hợp lệ ∧ đúng quyền ∧ điểm hợp lệ ∧ lý do khi điều chỉnh → được lưu. Công bố và đọc lại thành công → Student thấy đúng kết quả. Quyền đọc ∧ tệp tồn tại → tải/phát được. Lần chấm đầu không áp dụng lý do điều chỉnh; cần cả ca mỗi nguyên nhân sai và ca thành công.
- **EP/BVA:** sĩ số <1 / 1..150 / >150 và các điểm 0/1/150/151; điểm <0 / [0,max] / >max; presign tệp 10MiB / 10MiB+1byte theo contract. Không tự đặt bước điểm 0,1 hoặc giới hạn số từ không có yêu cầu.

## 7. Hiệu năng, bảo mật và tích hợp

| Nhóm | Thủ tục kế hoạch | Điều kiện kết luận |
|---|---|---|
| Phân quyền | Phiên không đăng nhập, sai vai trò, ngoài lớp; URL trực tiếp và API; đọc/ghi entity khác | Theo UC và quyết định PM; kiểm không thay đổi hoặc lộ dữ liệu, không chỉ HTTP status |
| AI lỗi/timeout | Integration mock có kết quả cố định; lần gọi thật có kiểm soát theo contract | Phân biệt mock và live; giữ bài, thông báo hoặc chấm tay theo yêu cầu; không suy độ chính xác học thuật tuyệt đối |
| Storage | Upload, download, audio; MIME/size có nguồn; quyền truy cập; reload | Bytes/hash hoặc playback có tiến triển; presign không thay việc upload hoàn tất |
| Hiệu năng | Thu thập nguồn ngưỡng, workload, dữ liệu, môi trường và phiên bản công cụ trước khi đo | Nếu chưa có ngưỡng được duyệt chỉ báo số đo; không kế thừa API300ms/100users trong RP thành SRS |
| Đóng gói | Build/package/restart và health theo cấu hình thực | Đúng release, dependency/config đủ, log không lộ bí mật; không tự đoán route Swagger |

Các mục này thuộc master test plan; không tự bổ sung yêu cầu NFR mới vào SRS.

'''+document[end:]
start=document.index('## 9. Kết quả')
document=document[:start]+'''## 9. Kết quả, công thức và quy tắc nghiệm thu

- KET_QUA_BANG_CHUNG giữ **29 kết quả lịch sử: 17 UI + 12 deep**. Run38 có 4 PASS / 11 FAIL / 2 BLOCKED; deep có 3 PASS / 9 FAIL. Đây không phải lượt chạy mới. #480 rà expected parent của 4 UI E2E và 6 deep; giữ FAIL cũ, chưa chuyển PASS.
- Đã thiết kế / có code / đã chạy / đã đạt là bốn trường riêng. SOURCE_PRESENT hoặc covered không đồng nghĩa đã chạy; code tham chiếu không chứng minh toàn bộ procedure mới đã có automation.
- Mỗi yêu cầu PASS khi mọi tình huống bắt buộc, áp dụng trong phạm vi yêu cầu đã chạy đạt trên cùng release. Có FAIL hợp lệ thì FAIL, đồng thời ghi phần chưa kiểm. Còn NOT_RUN hoặc BLOCKED mà không FAIL thì NOT_VERIFIED. N/A phải có nguồn và lý do.
- Tỷ lệ thực thi = (PASS + FAIL + BLOCKED đã thực sự thử chạy) / số case áp dụng. Preflight chưa thực hiện hành động kiểm không tính là đã chạy.
- Tỷ lệ case đạt = PASS / (PASS + FAIL), luôn hiển thị kèm BLOCKED và NOT_RUN; không thay kết luận nghiệm thu yêu cầu.
- Tỷ lệ tiêu chí đạt = số tiêu chí PASS / số tiêu chí áp dụng; công bố riêng phần NOT_VERIFIED. Không dùng ngưỡng chung 80% hoặc 85% thay tiêu chí từng yêu cầu. Chưa có target SHA thì không hiển thị phần trăm như chất lượng release.
- TONG_QUAN tổng hợp bằng công thức từ các bảng chi tiết. Tổng hợp case của kế hoạch mở rộng được ghi riêng; verdict SRS cần kiểm đúng phạm vi bắt buộc của SRS. Kết quả lịch sử không đi vào verdict release mới.
- Trước khi báo phủ toàn trang, phải kiểm chứng reachability, bổ sung nhánh trong component con và chốt inventory. Các state suy ra từ source là danh sách để kiểm tra, không phải tuyên bố đã liệt kê hết mọi state.

### 9.1. Chuẩn artifact

Mỗi run ghi: ID, thời gian UTC và múi giờ, source commit hoặc dirty fingerprint, build ID từng dịch vụ, OS, browser/version, viewport/config, fixture và retention, case/Qase ID, procedure hash, raw log/report/ảnh/request-response đã che bí mật. Tệp đính kèm thêm size và SHA256.

Thiếu SHA triển khai phải ghi NOT_VERIFIED; asset/ETag chỉ hỗ trợ nhận diện. Không tạo link blob GitHub giả cho file chưa commit. Nguồn gốc các file đầu vào có SHA256 trong plan-data.json.

### 9.2. Quản lý lỗi và điều kiện dừng/chạy lại

Phân loại PRODUCT / PROCEDURE / ENVIRONMENT / REQUIREMENT_PROPOSAL / EVIDENCE_GAP. FAIL cần bước tái hiện, dữ liệu, expected có nguồn, actual, artifact, phiên bản và checklist retest. BLOCKED ghi điều kiện thiếu, người phụ trách và phạm vi bị ảnh hưởng.

Dừng luồng khi fixture không cô lập, có nguy cơ ảnh hưởng dữ liệu người thật hoặc release thay đổi giữa run. Khôi phục điều kiện rồi tạo lượt chạy mới; giữ toàn bộ lịch sử trước đó. Không tự purge DB hoặc lớp ARCHIVED.

## 10. Sản phẩm bàn giao và kiểm chứng

- Một tài liệu Markdown và một workbook Excel 11 sheet. JSON, builder, ảnh xem trước và biên bản kiểm là file hỗ trợ.
- Kiểm đủ 35 UC / 175 facet, 12 NFR, 8 plan, 6 kỹ thuật; ID không trùng; case có bước, expected, nguồn và phương pháp kiểm. Qase ID chỉ điền khi đã có liên kết thực.
- Kiểm công thức bằng dữ liệu giả rồi khôi phục: PASS, FAIL, BLOCKED, NOT_RUN, N/A và target SHA. Xác minh không có lỗi công thức, đếm trùng hoặc tham chiếu sai; kiểm filter, freeze, dropdown và ảnh xem trước của 11 sheet.
- Tài liệu core, Qase/GitHub và kết quả raw giữ nguyên. DOI_CHIEU_RP chỉ đề xuất sửa 03.TP/04.RP; không tự sửa các kết luận đã công bố.
'''
replacements={'35UC':'35 UC','36UC':'36 UC','12NFR':'12 NFR','6kỹ':'6 kỹ','6 kỹthuật':'6 kỹ thuật','4form':'4 form','8form':'8 form','48ca':'48 ca','48 ca/12':'48 ca / 12','48ca/':'48 ca / ','12trạng':'12 trạng','12 trạngthái':'12 trạng thái','65route':'65 route','45nhóm':'45 nhóm','4biến':'4 biến','2browser':'2 browser','4file':'4 file','4metric':'4 metric','16/16cặpfile':'16/16 cặp file','29file':'29 file','1730test':'1730 test','113FAIL':'113 FAIL','40SKIP':'40 SKIP','27Dockerthiếu':'27 Docker thiếu','2DBrefused':'2 DB refused','84contextthreshold':'84 context threshold','181PASS/13SKIP':'181 PASS / 13 SKIP','136audit':'136 audit','68target':'68 target','17case':'17 case','17UI':'17 UI','12deep':'12 deep','4UIE2E':'4 UI E2E','6deep':'6 deep','đãchạy':'đã chạy','đãđạt':'đã đạt','cócode':'có code','chưachốt':'chưa chốt','toànsrc':'toàn src','toànFE':'toàn FE','trọngyếu':'trọng yếu','chấtlượng':'chất lượng','bằngchứng':'bằng chứng','kếtquả':'kết quả','kếtluận':'kết luận','phạmvi':'phạm vi','nghiệmthu':'nghiệm thu','nguồnchuẩn':'nguồn chuẩn','thủcông':'thủ công','nhãnthấy':'nhãn thấy','cùngrelease':'cùng release','từngyêucầu':'từng yêu cầu','theobước':'theo bước','khôngbịa':'không bịa','caseIDduynhất':'case ID duy nhất','thiếudependency':'thiếu dependency'}
replacements.update({'cuối21/11':'cuối 21/11','layout mẫu48':'layout mẫu 48','và17 ':'và 17 ','chất lượng0%':'chất lượng 0%','ghi36 ':'ghi 36 ','và04.RP':'và 04.RP','Đối chiếu04.RP và03.TP':'Đối chiếu 04.RP và 03.TP','chỉ mục35':'chỉ mục 35','20trang':'20 trang','4kỹ':'4 kỹ','4 kỹnăng':'4 kỹ năng','4E2E':'4 E2E','4 UIE2E':'4 UI E2E','code/router/contract/bằng chứng':'code/router/contract/bằng chứng','caseQase':'case Qase','source tĩnh, gồm route alias':'source tĩnh, gồm route alias','4biến thể':'4 biến thể','2browser':'2 browser','4môi trường':'4 môi trường','4formSRS':'4 form SRS','8form mở':'8 form mở','2biến':'2 biến','SRS>=80':'SRS >=80','thresholdsourc':'threshold source'})
replacements.update({'Đã nhập65 route khai báo,45 nhóm':'Đã nhập 65 route khai báo, 45 nhóm','USA05 có4 biến thể':'USA05 có 4 biến thể','Lighthouse2 browser':'Lighthouse trên 2 browser','ngưỡng>=90hay':'ngưỡng >=90 hay','4 formSRS +4 form':'4 form SRS + 4 form','success;5xx':'success; 5xx','và4 môi trường':'và 4 môi trường','CSSviewport':'CSS viewport','khôngkhớp':'không khớp','dữ liệu>1trang':'dữ liệu >1 trang','trang1':'trang 1','tậpID':'tập ID','khôngrequest':'không có request','trênChrome/Edge':'trên Chrome/Edge','WCAGtoàn':'WCAG toàn','13case':'13 case','phản ánhUI':'phản ánh UI','ngoài4 E2E':'ngoài 4 E2E','IDQase8017':'ID Qase 8017','historicalPASS':'historical PASS','là%Usability':'là % Usability','từngUSA':'từng USA','localhost9000':'localhost:9000','16/16 cặp file×metric':'16/16 cặp file × metric','80% toànFE':'80% toàn FE','4 fileFE':'4 file FE','source dirty/deploy unknown':'source dirty/deploy unknown'})
for a,b in replacements.items(): document=document.replace(a,b)
document+='\nBiên bản kiểm file và công thức: [verification.json](../../../outputs/englishhub-test-plan-20261130/verification.json). Công thức được thử với thay đổi đầu vào trong Artifact Tool và kiểm cached values sau export; chưa chạy lại tính toán trong ứng dụng Microsoft Excel.\n'
(AUDIT/'TEST_PLAN_TOAN_DU_AN.md').write_text(document,encoding='utf-8')
print(js({'root':str(ROOT),'output':str(OUT),'counts':payload['counts'],'markdownBytes':len(document.encode())}))
