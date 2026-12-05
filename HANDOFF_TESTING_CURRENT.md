# Chuyển giao kiểm thử EnglishHub — đọc tài liệu này trước khi tiếp tục

Cập nhật: **04/12/2026, khoảng 14:49, Asia/Saigon**. Đây là bản tổng hợp tiếp quản của đợt kiểm thử và đối soát hiện tại; các file liên kết là bằng chứng chi tiết, không phải các tài liệu agent phải đọc lại toàn bộ từ đầu. Các thống kê dưới đây là ảnh chụp trạng thái tại thời điểm bàn giao, phải kiểm lại khi chạy tiếp.

## 1. Mục tiêu, phạm vi và trạng thái thực tế

Người dùng yêu cầu dùng **Selenium hoặc Playwright thao tác website thật**, kiểm đúng use case, chụp từng bước/trạng thái của **tất cả luồng trong 35 UC**, trên PC, tablet và mobile; đối chiếu issue GitHub, hỏi người dùng khi nghiệp vụ chưa chốt, viết test bằng tiếng Việt và đưa lên Qase để tái kiểm. Ưu tiên E2E xuyên vai trò đủ bốn kỹ năng, sau đó Admin và các nhánh còn thiếu. Công việc hiện tại là kiểm thử, bổ sung procedure và bằng chứng; **chưa được giao sửa sản phẩm**.

**Chưa hoàn thành mọi luồng của 35 UC; chưa nghiệm thu đầy đủ Usability/Maintainability; chưa xác minh SHA triển khai.** Đã có master plan, workbook, đối soát yêu cầu/Qase, kiểm UI khám phá, bộ ảnh ba kích thước, E2E bốn kỹ năng và một số nhánh kiểm sâu. Nhiều case mới tới một phần luồng hoặc FAIL/BLOCKED; không dùng số ảnh hay case để thay độ phủ yêu cầu.

Tình trạng tại lần kiểm gần nhất:

- Không có tiến trình `capture-35uc.mjs` hoặc `resume-uc35-queue.py` đang chạy.
- Hàng đợi **V4 chưa chạy task nào**, kết thúc `DEFERRED_MEMORY`; lúc khởi động còn physical 1411 MiB, commit 3625 MiB. Đây là số đo lúc 11:02 ngày04/12, không phải RAM hiện tại. Đã hỏi người dùng đóng bớt ứng dụng/tab; chưa có trả lời trong ngữ cảnh bàn giao.
- Không tự đóng Chrome/IDE của người dùng để giải phóng RAM. Chrome dùng profile `Chrome_Agy_Ultra` không được xác định là profile thuộc chiến dịch.
- Working tree có nhiều thay đổi từ công việc trước; không reset/clean/ghi đè. Không tự commit hoặc push.

## 2. Bắt đầu tiếp quản theo thứ tự này

1. Đọc `AGENTS.md`, `test/requirements/README.md`; tra quyết định bằng `node test/requirements/find.mjs <UC hoặc topic>` trước khi sửa test/phân loại lỗi. Dùng nguồn cuối và các chốt PM bên dưới, không kế thừa tuyên bố 100% trong handoff cũ.
2. Kiểm PID thật, state V4, RAM/commit và dung lượng ổD. Chỉ chạy **một capture worker tại một thời điểm**. Chỉ tiếp tục sau khi đủ điều kiện môi trường; giữ state V4 cũ, tạo tên state mới để ghi lượt tiếp tục.
3. Tiếp tục đúng `resume-20261204-plan-v4.json`, bắt đầu ca sửa hồ sơ giáo viên PC; kiểm ảnh/actual/cleanup trước khi coi procedure mới đáng tin. Các ca sửa procedure còn lại phải có lượt thực thi mới.
4. Đọc kết quả mới và phân loại product/procedure/environment/requirement. Mỗi PASS phải dựa trên đúng identity/dữ liệu/hậu điều kiện/reload, không chỉ toast, DOM xuất hiện hoặc HTTP2xx.
5. Công bố kết quả mới lên Qase, đọc lại, tải lại attachment kiểm byte/hash. Cập nhật gallery và ma trận nhánh SRS, không chỉ đếm ID.
6. Tiếp tục review những facet còn thiếu trong `SEMANTIC_GAPS.md`, bổ sung UI case phù hợp nguồn rồi chạy ba cấu hình. Chỉ kết thúc khi mọi luồng có bằng chứng hoặc BLOCKED cụ thể, và mọi kết quả được truy vết/publish.

## 3. Môi trường, nguồn yêu cầu và cách ghi bằng chứng

| Mục | Giá trị / quy tắc |
|---|---|
| Workspace / shell | `D:/ki7/prj1`; PowerShell; repo `D:/ki7/prj1/BTL_PRJ1/EnglishHub` |
| Website | `https://staging.hotung9108.me` |
| API | `https://api-staging.hotung9108.me/api/v1` |
| GitHub | `hotung9108/EnglishHub`; dùng `gh` đã đăng nhập khi không có GitHub MCP |
| Qase | Project `EAM`; Qase MCP đọc/ghi được, discovery qua tool list |
| Local HEAD lúc bàn giao | `fb6c719d27aebb1607a098c497bd2de9cf845123`; working tree dirty; không phải SHA staging |
| Deployment | SHA **NOT_VERIFIED**; asset quan sát `/assets/index-0EoMi4FA.js`; ETag trong từng run |
| PC | Chrome CSS viewport1366×768 |
| Tablet | Chrome CSS viewport820×1180 + touch simulation |
| Mobile | Chrome CSS viewport390×844 + touch simulation |
| Qualification | DPR1, CDPmobile=false để tránh autozoom; tablet/mobile không phải thiết bị thật hoặc Safari; không thay nghiệm thu Chrome/Edge desktop của SRS |
| Credentials | Đọc cấu hình `.env`/runtime hiện có; không chép password/token/cookie vào tài liệu hoặc log công khai |

Nguồn ưu tiên: **SRS cuối21/11/2026 → quyết định PM/người dùng có hiệu lực → router/code/API/evidence để mô tả hiện trạng**. `04.RP.md` làm mẫu trình bày; không kế thừa số lượng, ngưỡng, tên USA/MAI hoặc kết luận khác nguồn cuối. SRS cuối nằm tại `test/requirements/sources/final-srs-2026-11-21/text.txt`; SHA PDF nguồn `7b2b92db8f68632632afa4e59c05ce0b314bf3bbd397812f4ebeb78e6265bdb2`. SHA bản text/extract có thể khác PDF, phải ghi loại nguồn.

API chỉ chuẩn bị/dọn fixture, đọc kiểm tra chéo hoặc kiểm server bổ sung được công bố rõ. Tạo lớp/giao bài/làm/nộp/chấm đang được kiểm phải qua UI. Dùng tài khoản/lớp tổng hợp riêng, journal cleanup theo đúng ID và ownership. Thời gian chờ dựa trạng thái nghiệp vụ có timeout; không dùng sleep cố định để chứng minh đồng bộ.

## 4. Các quyết định đã chốt và điểm đang chờ

| Chủ đề | Expected có hiệu lực / giới hạn |
|---|---|
| Thứ tự | E2E trước, rồi Admin; mục tiêu cuối vẫn toàn bộ luồng35 UC và ba kích thước |
| Đáp án và làm lại | Chấp nhận giải pháp FE ẩn đáp án chuẩn khi còn được làm lại; API còn đáp án là giới hạn chấp nhận. Điểm/lời phê vẫn hiển thị; chỉ hiện đáp án khi hết lượt/CLOSED/hết hạn theo chính sách đã ghi issue481 |
| Tạo giáo viên để trống mật khẩu | Được dùng mật khẩu mặc định, phải thông báo rõ; sau tạo cần hộp thoại email+mật khẩu đã cấp và nút sao chép. Placeholder đơn lẻ chưa đủ |
| Mã giáo viên | Bỏ trường nhập teacherCode khỏi form; giữ ID tài khoản nội bộ |
| Kho lớp | Gộp vào Quản lý lớp bằng filter; giữ dữ liệu và thao tác vòng đời đã duyệt |
| Mã học viên | Có `student_profiles.student_code`; không được gọi là không có trongDB. Chốt mới STD+6chữ số, tự sinh/chỉ đọc; STU+năm là lịch sử cũ. Kiểm format riêng tính chỉ đọc |
| Mã lớp | Cho nhập tùy chỉnh hoặc tự sinh duy nhất; không tự xóa do phản ánh ban đầu |
| Vòng đời lớp | Đóng→COMPLETED, mở lại→ACTIVE; mục hủy/kho phải đối chiếu nguồn từng mục |
| Chọn điểm | Lượt có điểm chuẩn hóa cao nhất, hòa chọn mới nhất; tổng bốn kỹ năng trọng số bằng nhau, HALF_UP1chữ số theo chốt có nguồn |
| **Q8 — nháp rỗng** | **Chỉ UI phải chặn xuất bản và giữDRAFT sau reload. API cho phépPUBLISHED được ghi rõ là giới hạn chấp nhận; không yêu cầu sửaBE/không tạoFAIL mới chỉ vì API cho phép.** Đã đăng ký `DEC-EMPTY-DRAFT-UI-ONLY`; giữ FAIL cũ và retest procedure mới |
| **Q9 — parent GRADED** | Chưa nhận câu trả lời: đề xuất dựa gradingCOMPLETED + đúng điểm/feedback/UI sau reload, parent chỉ quan sát. **Chưa được tự coi đã duyệt**; #480 vẫn BLOCKED/oracle review theo phạm vi. Giữ lịch sử |
| **Q7 — Listening toàn bộ bỏ trống** | Worklist còn ghi pending. Hai case bỏ trống1/3câu đã kiểm cảnh báo không tự chốt chính sách toàn bộ bỏ trống. Kiểm nguồn/câu trả lời mới trước khi đặt expected |

Nguồn Q8 đã comment và đọc lại: [issue481 — quyết định Q8](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7399880481). Sổ máy đọc `test/requirements/approved.json`: rule.sources là mảng ID tham chiếu bảng sources, không tự đổi thành object. Bản `AI_AGENT_HANDOFF.md` cũ có số4488/100%sync và kết luận cần kiểm lại; đây không phải ground truth mới.

## 5. Tài liệu, kế hoạch và đối soát đã bàn giao

| Kết quả đã có | Vị trí / nội dung |
|---|---|
| Master plan Markdown | [TEST_PLAN_TOAN_DU_AN.md](production_artifacts/test_reports/QASE_COVERAGE_AUDIT_20261130/TEST_PLAN_TOAN_DU_AN.md): TP01đối soát;02chức năng35 UC;03E2E;04sáu kỹ thuật;05USA;06MAI;07tích hợp/triển khai;08hồi quy/bàn giao |
| Excel | [EnglishHub_Test_Plan.xlsx](outputs/englishhub-test-plan-20261130/EnglishHub_Test_Plan.xlsx), 11sheet: TONG_QUAN, MASTER_PLAN, UC_35, TRANG_TRANG_THAI, USA_CASES, MAI_CASES, KY_THUAT_6, SO_DO_CONG_CU, KET_QUA_BANG_CHUNG, GAP_DEFECT, DOI_CHIEU_RP. Payload/build/formula/render verification cùng thư mục. Kế hoạch không phải releasePASS |
| Audit nguồn/Qase | `production_artifacts/test_reports/QASE_COVERAGE_AUDIT_20261130/`: README, EXECUTION, UC_SEMANTIC_REVIEW, UI_MANUAL_CASES, TECHNIQUES/UI_TECHNIQUES, NFR, DEFINITION_DRIFT, VALIDATION; CSV/JSON sync, UCmatrix, routes, checklist, run/evidence |
| Kiểm UI khám phá | `production_artifacts/test_reports/UI_EXPLORATORY_20261203/EXECUTION_REVIEW.md` và QASE_PUBLICATION.md: thao tác UI, ảnh/network, lỗi đã tái hiện và giới hạn |
| Chiến dịch ảnh/current | `production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203/`, gọi tắt **VROOT** từ đây |
| Gallery | VROOT/index.html; compare.html so checkpoint theo ý nghĩa, không ghép chỉ theo số ảnh |
| Độ phủ nhánh | VROOT/SEMANTIC_GAPS.md, semantic-gap-worklist.json, UC001_BRANCH_EVIDENCE.md/json, UC002_EXPIRY_BRANCH_EVIDENCE.md/json |

## 6. Những gì đã thực thi và công bố Qase

### 6.1 Kiểm khám phá ban đầu

17procedure UI:4 PASS/7 FAIL/6 BLOCKED lịch sử. Sau publish có **32case và plan11**; **run39** có19case duy nhất (17procedure+2kiểm bổ sung),6 PASS/7 FAIL/6 BLOCKED. Giữ số theo phạm vi, không cộng nhầm hai bộ. Các lời “chưa cập nhậtQase” trong nội dung cũ là trạng thái trước publication, có ghi đính chính đầu file.

Đã kiểm Reading/Listening hai lượt độc lập, chấm/tệp Writing, audio Speaking, cap/CLOSED; tạo lớp/gán thành viên quaUI, Teacher/Student nhìn thấy; Admin navigation/filter/account/class/teacher/student và Teacher roster/status. Những kết luận cần chốt chính sách hoặc procedure vẫn được giữ BLOCKED/FAIL.

### 6.2 Kiểm kê catalog mới nhất, cập nhật lúc bàn giao

Đã chạy lại `inventory-uc35-capture-executions.py`. Catalog capture **448ID** (base functional selected +9visual additions); khác catalogbase561 và tổngcasecloud. Lấy kết quả kết thúc mới nhất theo ID×device, không cộng các lần chạy lại.

| Cấu hình | ID có kết quả /448 | ID có ảnh | RawPASS | RawFAIL | RawBLOCKED | Chưa chạy |
|---|---:|---:|---:|---:|---:|---:|
| PC |447|447|390|42|15|1|
| Tablet |341|341|297|37|7|107|
| Mobile |215|215|184|24|7|233|

**Đây không phải tỷ lệ35 UC đạt hoặc đủ luồng.** Có ảnh có thể chỉ tới login; rawFAIL còn phải triage; cloud publication không được inventory này xác nhận. Nguồn từngID: VROOT/CATALOG_EXECUTION_INVENTORY.json/md. Các bảng cũ447ID hoặc tablet253 đã lỗi thời tại thời điểm này.

Đã trích265bước/nhánh/hậu điều kiện SRS trong runPCđầu để review. Candidate cùngUC không chứng minh semantic coverage. Worklist60facet partial/gap lịch sử; đã bổ sung scoped evidence cho Teacher/Student không tạo/sửa/đóng lớp và Listening cảnh báo1/3câu bỏ trống trên ba cấu hình. UC001 có review riêng27item×device, một phần chưa xác minh. Chưa được suy mọiUCđủ từ việc đã có nhóm ảnh105UC-device.

### 6.3 Publication và bằng chứng quan trọng

| Qase run | Nội dung / lưu ý |
|---|---|
|40|PC35 UCkhởi đầu;32 PASS/1 FAIL/2 BLOCKED theo phân loạipublication;167 attachment đã kiểm |
|41|PC retest2 case PASS,20 ảnh;22 attachment đã kiểm |
|42/43|Run kỹ thuật tạo nhầm biến thể parameter; giữ lịch sử, không tính thêm execution/coverage |
|44/45/46|8 case visual8049–8056 trên PC/tablet/mobile,8 kết quả mỗi run;98 ảnh+8 gói mỗi cấu hình;318 attachment tải lại kiểm.44là publication cùng lượtPC, không thêm8lượt chạy |
|47/48/49|E2E bốn kỹ năng mỗi cấu hình;12 ZIP/796 ảnh kiểm hash. Run47 có8raw cloud row cho4 executiondo v1 ack async bị replay qua v2; giữ và loại trùng khi thống kê. Run48/49mỗi run4 execution |
|50|Mobile E2Eretest mới nhất4BLOCKED#480;4 ZIP/342 ảnh, kiểm hash. Listening dùng lượt riêng thay blankpageprocedurefail, không sửa run49 |
|51|3 case PCkiểm sâu:Speaking8001BLOCKED, Adminaudit8004FAILprocedure, nháp rỗng5623FAILexpectedAPIcũ;3 ZIP42 ảnh kiểm hash; xem phân tích dưới |
|52|LOGOUT_004/EAM4847PCPASS: access hết hạn thực tế,25 ảnh+1 ZIP kiểm hash; không sửa token/clock để giả hết hạn |

Mapping chuẩn: `test/selenium/integrations/qase/mapping.json` và VROOT/visual-additions-qase.json. Visual9case:8049–8054sáu quyền class,8055–8056Listening blank warning, **31tái sử dụng** sửa hồ sơTeacher (giữ suite198; tám caseđầu suite323). Không tạo8057trùngpurpose.

Riêng quan sát đáp án Readingcase8034: VROOT/answer-policy-reading-observation có3file đã kiểmhash; [comment481](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7384695277). Không đại diện tất cảkỹ năng/API security.

## 7. Phát hiện sản phẩm, GitHub và điểm cần retest

Các issue dưới là liên kết đã dùng trong đợt này; phải đọc trạng thái/comment mới bằng `gh` trước khi tiếp tục, không mặc định vẫnopen hoặc đãdeployfix.

| Issue / nhóm | Bằng chứng hiện có / phần tiếp theo |
|---|---|
|#472|DashboardlinkQuản lý tài khoản→/admin/users404 thay vì /admin/accounts; kiểm từngshortcut và nội dung đích |
|#473|Rolebadge đếm trang đầu, lệch tổngAPI; số lịch sử theo run, không dùng làmexpectedhôm nay |
|#474|Statusfilterbỏ tài khoảnLOCKEDngoài trang1 khi dữ liệu vượt trang; lỗi do thiếu dữ liệu, không chỉ vì khôngrequest |
|#475|Form sửa lớp thiếu start/enddate; tạo ngày được không thay việc sửa/persistence |
|#476|Teacherxem thành viên đúng người nhưngemail— |
|#477|DRAFThiển thịđóng; đối chiếu state thực tế và labels |
|#478/#479|Validationcapacity và151member; giữ nguồn boundary1–150 và phân biệtUI/server |
|#480|ParentSUBMITTEDtrong khi gradingCOMPLETEDvàUI/điểm đúng; expectedparentGRADEDchưa chốt. [Comment kiểm sâu](https://github.com/hotung9108/EnglishHub/issues/480#issuecomment-7400009924); chờQ9 |
|#481|Các chốtFE/UX/answerpolicy/Q8ở trên; không biến giới hạnAPIđã chấp nhận thành yêu cầuBE |
|#482|Audit/history chỉnhđiểm; case8004 đã tớiAdmin nhưng procedurecũ chưa mở drawer |
|#340|StudentcodechốtSTD+6readonly; actualSTU+nămtrongruntrước làformatdefect, không đồng nghĩa DBkhông cócode |
|#441|Mã lớptùy chỉnh/persistence; không kết luận đạt chỉ vì tạo lớp được |
|PR484|Lúc review trước OPEN/unmerged; không coi giao diện trongPRđã đượcdeploy hoặc thay chính sách PM |

Các phản ánh “thừa” cần đối chiếu riêng: teacherCodeđã chốt bỏ; studentCode/classCodekhông tự bỏ; Khođã chốt gộp; canceled/completed/deadlinecần nguồn và ảnh hưởngtoStudent. Mật khẩuTeachertrống đăng nhập được bằngdefault nhưng chưa chứng minh hộp thoại sau tạo đã đạt chốtQ6.

## 8. Kiểm sâu mới và procedure đã sửa — cần lượt chạy mới

### Kết quả đã thực thi

- Run PC `pc-2026-12-04T03-08-35-302Z`, case8001: Teacher và Student bấm Play bằng control native, đúng identity/điểm8.5/feedback sau reload; cuối ca vẫn BLOCKED #480. Một tham chiếu stateJSON Teacher cũ bị alias, giữ flag integrity.
- Cùng run, case8004: API lưu điểm6→7.5 và lý do; UI có nút lịch sử nhưng procedure chưa mở drawer. Đã sửa mở đúng GR-id, kiểm Teacher/điểm cũ/điểm mới/lý do, reload rồi mở lại. Chưa có retest xác nhận bản sửa.
- Cùng run, case5623: UI chặn và giữ DRAFT sau reload; API riêng cho PUBLISHED. Giữ raw FAIL do expected400/422 cũ; Q8 đã đổi acceptance về UI-only, cần run mới.
- Run PC `pc-2026-12-04T03-10-32-802Z`, LOGOUT_004: access token server cấp hết hạn03:25:48UTC; request cùng token GET users/me trả401 lúc03:25:48.388UTC; UI protected route chuyển về login. Chờ thực khoảng907.654giây. Refresh bị thu hồi bằng API để không gia hạn; không kiểm refresh tự hết hạn7ngày. Tablet/mobile còn thiếu.

### Sửa framework và kiểm tra nội bộ

- `deep-evidence.js::exactStudentResult`: kiểm Student/assignment/submission/module, grading COMPLETED, điểm và feedback chính xác sau readback/reload. Ghi parent enum vào oracle review, cho checkpoint sau tiếp tục. Cuối case runner vẫn BLOCKED nếu oracle chưa chốt; assertion nghiệp vụ FAIL về sau được ưu tiên FAIL.
- `playableAudio`: pointer click control native Chrome, kiểm currentTime>0; không dùng JS.play() làm bằng chứng native. Audio fixture là WindowsTTS, không nghiệm thu chất lượng AI/phát âm.
- `snapshot()`: file state JSON bất biến theo sequence; giữ legacy label JSON. Historical alias1/224 named-state vẫn được công bố.
- `capture-35uc.mjs`: lưu bản nguồn JS/MJS/JSON của procedure và hash khi start, runner lưu riêng. Run cũ chỉ có hash không được tuyên bố đã lưu full source.
- Metadata catalog phải sửa tại **parent-cases.json/additional-cases.json**, rồi sinh lại cases.json bằng `build-split-catalog.js`. Lỗi từng sửa generated-only đã được khắc phục; giữ kiểm deepEqual.
- Check mới nhất **59/59 internal test PASS**, bằng chứng `framework-check-tablet-fixes.tap`; trước đó57/57 trong `framework-check-20261204.tap`. Đây là kiểm framework, không phải59 UI case đạt.

### Procedure chờ targeted retest V4

| Case/helper | Thay đổi / điểm cần kiểm |
|---|---|
| VIS_UC006_PROFILE_EDIT / EAM31 | Case mới: Admin đúng identity tìm Teacher fixture, sửa fullName/phone/specialization qua UI, save/readback/reload drawer/list, kiểm Teacher đối chứng không đổi. Code `cases/02-users-permissions/uc006/visual-review.cases.js`; chưa chạy trên cả ba viewport |
| CLS_008 | Rename đã persist nhưng toast ngoài main làm timeout, journal cũ khiến cleanup từ chối. Nay readback và cập nhật tên trong journal trước khi kiểm feedback toàn trang; kiểm tiếp persistence/reload |
| MEM_009_DUPLICATE_ADD_GUARD / EAM5619 | Thêm UI picker và chờ request candidates đúng query; học viên đã ghi danh không thể chọn, nút thêm0 bị khóa; probe API duplicate400/409; roster đếm studentId thay memberId. Checkbox được kiểm trong modal |
| STDT_007_CODE_EDIT / EAM5207 | Mở đúng Student profile→Sửa, thay vì drawer tài khoản chung; chấp nhận input readonly/disabled hoặc dt/dd văn bản không editable. Format code được kiểm riêng |
| STDT_003 | Regex chấp nhận nút Sửa một từ thực tế |
| customAssignment CLOSED fixture | Đi DRAFT→PUBLISHED→CLOSED rồi GET verify; trước đó fixture DRAFT→CLOSED400 gây BLOCKED trước bước UI. Hai unit test lifecycle mới đã PASS |
| attemptLimit / ASG_010 | Ghi geometry/hit test; nếu cuộn ngang thì scroll về0 trước native click/key. Giữ assertion clamp1 cho số âm; không nới expected chỉ để qua FAIL. Retest phân biệt procedure với lỗi layout |
| Hai case UC014 CLOSED | Chạy lại UC014_EXT_CLOSED_ASSIGNMENT_BLOCKS_SUBMIT_API và UC014_EXT_CLOSED_LIST_BADGE_SYNC sau khi fixture có lifecycle đúng |

EAM31 đã cập nhật tiếng Việt6bước, readback tại `teacher-profile-qase31-before.json` và `teacher-profile-qase31-after.json`. **EAM5207 và5619 đã cập nhật/đọc lại ngày04/12**, lần lượt3và4bước; giữ ID/lịch sử. Bản trước/sau tại `targeted-procedure-qase-before.json` và `targeted-procedure-qase-after.json`. Đây là cập nhật định nghĩa, chưa có kết quả chạy procedure mới.

## 9. Hàng đợi chạy tiếp chính xác

Plan: VROOT/**resume-20261204-plan-v4.json**. State: **resume-20261204-state-v4.json** = DEFERRED_MEMORY, tasks[]. StateV3 không còn là hàng đợi đang chạy.

| Thứ tự | Task | Phạm vi |
|---|---|---|
| 1 | pc-teacher-profile-edit | EAM31 mới |
| 2 | tablet-verified-procedure-fixes | 8case: Teacher profile, STDT003, STDT007, CLS008, MEM009, ASG010 và hai UC014 CLOSED |
| 3 | mobile-teacher-profile-edit | EAM31 mới |
| 4 | tablet-unexecuted-after-partial-run | 106case chưa chạy trong batch217; giữ111kết quả cũ |
| 5 | tablet-planned-retest-remaining | 22case, đã loại case trùng batch8 |
| 6 | mobile-remaining | 232case thiếu ảnh theo selection cũ; thêm Teacher profile thành233case chưa chạy hiện tại |
| 7 | mobile-retest | 23case retest |
| 8/9 | natural-expiry-tablet/mobile | LOGOUT004, chờ exp thật khoảng15phút mỗi cấu hình |

Selection JSON đã có sẵn; planV4 đã kiểm giữ đầy đủ các ca chưa chạy. Không khởi động lại first-pass thay cho queue này.

Lịch sử cleanup cần giữ:

- Tablet partial `tablet-2026-12-04T03-26-02-529Z`:111/217case; đã recovery rename, file `verified-rename-recovery.json`,0lỗi. Giữ kết quả partial.
- PC29case `pc-2026-12-04T02-53-22-575Z`:11PASS/18FAIL. Assignment3030 thiếu title trong journal được khôi phục từ POST201 gốc, recovery0lỗi; giữ original cleanupError và biên bản.

Controller `test/selenium/tools/resume-uc35-queue.py` cần physical≥2048MiB, commit≥3072MiB và disk≥1GiB trước batch; capture có guard riêng. ỔC đầy, TMP/TEMP profile Chrome đã chuyển vào thư mục run trên D. D gần đây chỉ khoảng2GiB trống, phải đo lại. Giữ guard và một worker; không xóa artifact của người dùng. Controller yêu cầu tên state mới để bảo toàn lịch sử.

Sau khi xác minh không có worker và đủ tài nguyên:

```powershell
Set-Location D:/ki7/prj1/BTL_PRJ1/EnglishHub
python test/selenium/tools/resume-uc35-queue.py --plan resume-20261204-plan-v4.json --state resume-20261204-state-v4-next.json
```

Nếu chạy nền với Start-Process, dùng `-WindowStyle Hidden`, ghi stdout/stderr trong VROOT/jobs và kiểm PID thực. Timeout quan sát không có nghĩa worker chết. Khi cần nạp procedure mới: đọc cơ chế stop của runner, dừng ở ranh giới case, giữ partial, kiểm/recovery fixture, lập queue phần chưa chạy mới.

## 10. Công cụ publication, gallery và lỗi dễ lặp lại

| Công cụ trong test/selenium/tools | Cách dùng / giới hạn |
|---|---|
| capture-35uc.mjs --list | Liệt kê catalog theo UC; --case hoặc --cases-from chọn subset; --journeys chọn4E2E; --first-pass chỉ khởi đầu |
| build-uc35-gallery.py | Dựng index/compare từ run, ghi atomic; chạy được giữa batch |
| inventory-uc35-capture-executions.py | Đếm terminal ID/device mới nhất, không chứng minh full SRS hoặc publication |
| build-uc35-semantic-worklist.py / build-uc35-branch-index.py | Gợi ý mapping nguồn; cần review semantic assertion thực, không PASS từ candidate cùng UC |
| verify-uc35-state-integrity.py | Kiểm file/identity/URL/geometry metadata; giữ flag alias lịch sử |
| verify-uc35-gallery.mjs | Kiểm gallery bằng browser khi capture không chạy vì RAM; giữ flag7ảnh LOGOUT005 sai size lịch sử |
| prepare-uc35-publication.py | Đóng gói completed run và source/evidence; output mới, tùy chọn --cloud-readback và --archives-only; đọc help/source trước dùng |
| verify-uc35-qase.mjs | So ID/status/comment/attachment, tải lại bytes và SHA; cần readback.json, results-uploaded-payload.json, upload-001.json đúng schema |
| package-uc35-terminal-journeys.py | Output default và latest-mobile đã tồn tại; cần output mới khi mở rộng |

Qase có các điểm cần xử lý:

- Đọc tool help trước lần dùng mới; dùng qql_search cho nhiều case, qase_get khi biết một ID. QQL search result từng trả0 không đúng; dùng qase_list entity=result/filter run để readback.
- File upload xong phải gắn hash vào result/case. Upload riêng không chứng minh đã attach. Upload local Windows đã hoạt động; giới hạn20file/32MiB mỗi file/128MiB mỗi request.
- Record bulk/v2 là **async**: ack chưa có nghĩa đã ghi hết; poll readback trước retry. Run47 có duplicate vì v1 chưa readback đã replay v2; idempotency của v2 không dedup request v1.
- Có thể bị giới hạn khi2run mở: verify rồi complete run đã xong; giữ history, không xóa để lấy chỗ.
- Update steps thay toàn bộ list: đọc và lưu before, giữ attachment/parameter không liên quan. So comment với trimEnd vì Qase có thể bỏ newline cuối.
- Nhiều ảnh catalog chưa được publish. Chỉ kết luận đã đưa lên Qase khi có readback/verification, không từ link case trong gallery.

## 11. Usability, Maintainability và sáu kỹ thuật

### Usability

Kế hoạch USA01 nhãn/validation;02 phản hồi/loading/chống gửi lặp;03 điều hướng/quyền;04 nhất quán;05 desktop layout;06 empty/filter/reset. Inventory lấy từ router, gồm canonical route và tab/modal/wizard/loading/error/empty phù hợp, gộp alias có lý do. Lighthouse hỗ trợ Accessibility; hành vi và dữ liệu phải kiểm bằng UI/readback.

Audit30/11 có136lượt Lighthouse/68target, layout mẫu48case/12state;45nhóm route/component theo manifest lúc đó. Đây không phải toàn bộ trạng thái trang. Chưa đủ Edge và Chrome ×1366×768/1920×1080 trên toàn phạm vi. Bộ ảnh tablet/mobile là phạm vi mở rộng người dùng yêu cầu, không thay desktop SRS.

Báo cáo riêng: Accessibility trung bình/min/phân bố; page-state đã audit/tổng áp dụng; tiêu chí USA đạt/tổng áp dụng, N/A và chưa kiểm. Không gọi Accessibility94/100 là94% Usability.

### Maintainability

MAI01 review trách nhiệm/module FE/BE/AI;02 Flyway DB sạch/nâng cấp/integrity;03 truy vết commit/PR/task/review;04 setup sạch theo docs;05 hồi quy/coverage;06 CI kiểm mã/test/build/package cùng release.

Đã có Vitest Coverage FE, JaCoCo BE, pytest coverage AI và log môi trường tại audit30/11. Đọc NFR.md/nfr-metrics.json và exclusions để lấy đúng phạm vi; không dùng số cũ cho SHA khác. Bốn trang FE trọng yếu theo SRS cần≥80% từng chỉ số quy định, coverage toàn dự án báo riêng.

**SonarQube chưa có kết quả đo hợp lệ:** sonar-metrics.json30/11 ghi UNAVAILABLE, localhost9000 connection refused. Chưa được ghi rating/Quality Gate PASS. Còn thiếu phân tích Sonar gắn SHA với version/scanner/scope/exclusions, migration môi trường cô lập, clean install và CI cùng release. Không thử migration phá hủy DB staging.

### Sáu kỹ thuật

| Kỹ thuật | Minh chứng phải có |
|---|---|
| EP | Lớp hợp lệ/không hợp lệ và dữ liệu đại diện |
| BVA | Ngưỡng có nguồn, giá trị tại biên và sát biên |
| EP+BVA | Liên kết lớp dữ liệu với các điểm biên |
| DT | Điều kiện, hành động, quy tắc khả thi và case từng quy tắc |
| ST | Chuyển hợp lệ/bị cấm và hậu điều kiện |
| CEG | Nguyên nhân, kết quả, quan hệ logic và case suy ra |

Áp dụng theo nghiệp vụ phù hợp, không gượng sáu kỹ thuật cho mỗi UC. DT/ST/CEG còn cần review sâu quyền, trạng thái, dữ liệu lưu, điểm và tệp; tên case có DT/ST/CEG không thay mô hình và assertion.

## 12. Tiêu chí nghiệm thu và cách bàn giao tiếp

Mỗi case có ID/plan/UC-NFR/nguồn/priority/role/page-state/precondition/data/steps/expected từng bước/assertion hậu điều kiện/tool/QaseID/code/version/actual/status/artifact/defect. Giữ riêng **đã thiết kế / có code / đã chạy / đã đạt**. Mỗi kết luận trả lời: đạt bao nhiêu, đo bằng gì, phạm vi nào, tiêu chí nào, bằng chứng ở đâu.

Requirement PASS khi mọi tình huống bắt buộc đã chạy đạt. Có tình huống bắt buộc FAIL thì kết luận FAIL và công bố phần chưa kiểm. Chưa đủ bằng chứng ghi NOT_VERIFIED; BLOCKED phải nêu điều kiện thiếu. Phân biệt lỗi sản phẩm, procedure, môi trường, xung đột yêu cầu và đề xuất nghiệp vụ.

Giữ lịch sử FAIL/BLOCKED và defects; chốt mới cần run mới. Công bố riêng tỷ lệ thực thi, tỷ lệ case đạt, tỷ lệ tiêu chí USA/MAI với tử số/mẫu số/N/A/chưa kiểm. Không gộp bằng chứng khác SHA thành release PASS. Cập nhật issue bằng tiếng Việt khi thuộc phạm vi được giao; PR/toast/HTTP2xx không đủ để đóng issue hoặc coi fixed.

**Điểm tiếp quản:** kiểm tài nguyên → chạy V4 với tên state mới → review Teacher profile EAM31 trên PC →8case tablet→Teacher mobile→các selection còn thiếu →publish/readback/hash→review semantic gap và bổ sung nhánh. Q9 và Q7 còn cần chốt nguồn; tiếp tục công việc độc lập với hai câu hỏi đó. Tài liệu này đủ để bắt đầu; chỉ mở bằng chứng chi tiết của nhánh đang xử lý khi cần.

## 13. Cập nhật chiến dịch V5 ngày 05/12/2026 (Hoàn tất Phương án A)

### Chốt nghiệp vụ Q9 & Q7
- **Q9 (`DEC-PARENT-SUBMISSION-STATUS-OBSERVATIONAL`, GitHub `#480#issuecomment-7405796391`)**: Không bắt buộc `submission.status === 'GRADED'` ở tầng cha khi `module.grading.status === 'COMPLETED'` và điểm/lời phê giữ nguyên sau reload; ghi nhận `submission.status` dạng quan sát (`parent-status-observation-480`), giữ nguyên lịch sử FAIL/BLOCKED cũ.
- **Q7 (`DEC-LISTENING-ALL-BLANK-NO-SUBMIT`, GitHub `#481#issuecomment-7405796929`)**: Bài Nghe bỏ trống toàn bộ (`0/N` câu) chỉ hiện cảnh báo và không cho nộp (`IN_PROGRESS`, `submittedAt = null`). Đã tạo case Qase `EAM-8057` (`VIS_UC019_ALL_BLANK_BLOCKED`, suite `323`) và cập nhật `test/requirements/approved.json`, `test/requirements/README.md`.

### Kết quả thực thi V5 trên Staging (`/assets/index-QPrIUpo4.js`, PR `#490` / SHA `2d9ce2d`)
- **Inventory catalog hiện hành**: **PC 449/449** (404 PASS / 34 FAIL / 11 BLOCKED), **Tablet 449/449** (406 PASS / 39 FAIL / 4 BLOCKED), **Mobile 449/449** (395 PASS / 47 FAIL / 7 BLOCKED) — **0 NOT_EXECUTED**, **0 noImages**, **0 cleanupErrors** trên tất cả batch V5.
- **E2E 4 luồng (`UI_E2E_READING`, `UI_E2E_LISTENING`, `UI_E2E_WRITING`, `UI_E2E_SPEAKING`)**: PC **4/4 PASSED** (`pc-2026-12-05T02-21-22-631Z`), Tablet **4/4 PASSED** (`tablet-2026-12-05T02-38-47-455Z`), Mobile **2 PASSED / 2 FAILED** (`mobile-2026-12-05T02-55-01-976Z`, `WRITING` & `SPEAKING` timeout).
- **Hết hạn access token thật (`LOGOUT_004` / UC002)**: Tablet (`tablet-2026-12-05T05-53-20-772Z`) **1/1 PASSED**, Mobile (`mobile-2026-12-05T06-09-02-816Z`) **1/1 PASSED** (cùng PC Run 52).
- **Hồi quy `PR #490` (`ui-audit` + cap)**: Đã sửa/PASS trên Staging: `UI_ACC_001` (`#473`), `UI_ACC_002` (`#474`), `UI_DRAFT_001` (`#477`), `BVA_CLS_001` (`#478`). Vẫn FAIL trên cả 3 cấu hình: `UI_NAV_001`, `UI_CLASS_002` (`Lưu thay đổi lớp học`), `UI_MEMBER_001` (`#476`), `MEM_004_ABOVE` (`#479`), `VIS_UC006_PROFILE_EDIT` (thiếu toast lưu), `ASG_010` (stepper `-1` → `11`).

### Qase Runs đã công bố và kiểm byte/SHA-256 (`verify-uc35-qase.mjs`)
- **Run 53** (`pc-2026-12-04T08-54-55-386Z`): 3/3 PASSED (`CLS_008`, `MEM_009_DUPLICATE_ADD_GUARD`, `VIS_UC019_ALL_BLANK_BLOCKED`).
- **Run 54** (`tablet-2026-12-05T05-53-20-772Z`): 1/1 PASSED (`LOGOUT_004` Tablet).
- **Run 55** (`mobile-2026-12-05T06-09-02-816Z`): 1/1 PASSED (`LOGOUT_004` Mobile).
- **Run 56** (`pc-2026-12-05T02-21-22-631Z`): 4/4 PASSED (4 luồng E2E PC).
- **Run 57** (`tablet-2026-12-05T02-38-47-455Z`): 4/4 PASSED (4 luồng E2E Tablet).
- **Run 58** (`mobile-2026-12-05T02-55-01-976Z`): 2 PASSED / 2 FAILED (4 luồng E2E Mobile).
- **Run 59** (`tablet-2026-12-04T08-59-28-949Z`): 7 PASSED / 2 FAILED (9 ca sửa procedure + Q7 Tablet).
- **Run 60** (`mobile-2026-12-05T02-16-03-104Z`): 8 PASSED / 2 FAILED (10 ca sửa procedure + Q7 + Q8 Mobile).
- **Run 61** (`pc-2026-12-05T03-05-09-663Z`): 3 PASSED / 3 FAILED (6 ca hồi quy `PR #490` ui-audit PC).

### Thư viện ảnh và tồn đọng ngữ nghĩa
- `build-uc35-gallery.py` gắn badge build (`PR#490 (2d9ce2d) · index-QPrIUpo4.js` vs `Pre-PR#490 · index-0EoMi4FA.js`), `compare.html` hỗ trợ lọc `#uc`, `#cmpStatus`, `#imgKind` (`settled`/`fullpage`), `#caseQuery`.
- Đợt làm sạch script ngày `05/12/2026` (sau PR #490): đã sửa 3 ca nghi lỗi script (`UI_NAV_001` chuyển `PASSED` 3/3 thiết bị; `UI_CLASS_002` & `UC020_EXT_RETURN_FROM_OVERVIEW_TO_WORKSPACE` bóc trần lỗi sản phẩm thật), kiểm chứng `npm --prefix test/selenium run check` (`59/59 PASS`), rebuild gallery (`72` runs, `2.071` caseExecutions, `17.364` ảnh, `35/35` UCs), inventory `449/449` × 3 thiết bị (`PC 404P/34F/11B`, `Tablet 406P/39F/4B`, `Mobile 395P/47F/7B`, `0 NOT_EXECUTED`, `0 noImages`, `384/449` PASSED đồng thời 3 thiết bị, `65/449` ca có ít nhất 1 thiết bị chưa PASSED) và xác thực byte/SHA-256 Qase **Runs `53–65`**.
- Kiểm chứng NFR live ngày `05/12/2026` tại [NFR_LIVE_VERIFICATION_20261205](production_artifacts/test_reports/NFR_LIVE_VERIFICATION_20261205/): Selenium `08-nfr` đạt `108 PASSED / 8 FAILED / 2 BLOCKED / 0 SKIPPED` (`48/48` `NFR_008` desktop PASSED); Lighthouse `/login` Chrome & Edge `95/100`; `tsc --noEmit` `0` lỗi; `vitest --coverage` `1.664/1.666` tests PASS với **16/16 chỉ số của 4 file SRS lõi `>= 80%`**.
- Bộ tài liệu chuyên đề bảo vệ (6 kỹ thuật hộp đen + E2E + NFR + giải thích `SEMANTIC_GAPS.md` + 65 ca non-PASSED):
  - [BAI_TAP_HOP_DEN_6_KY_THUAT_E2E_VA_NFR.md](production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203/BAI_TAP_HOP_DEN_6_KY_THUAT_E2E_VA_NFR.md)
  - [KIEM_CHUNG_TOAN_DIEN_35UC_6KY_THUAT_E2E_VA_NFR.md](production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203/KIEM_CHUNG_TOAN_DIEN_35UC_6KY_THUAT_E2E_VA_NFR.md)
- Các FAIL sản phẩm thực tế và phần review ngữ nghĩa sâu (`SEMANTIC_GAPS`, SonarQube chưa đo live vì WSL2 ngắt dưới RAM thấp) vẫn giữ tách bạch; không gộp bằng chứng khác SHA thành release PASS.
