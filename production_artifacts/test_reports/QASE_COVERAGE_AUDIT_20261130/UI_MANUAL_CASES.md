# Ca thủ công và Selenium bổ sung

Các bước dưới đây có thể thực hiện thủ công; bằng chứng của đợt này do Selenium điều khiển trình duyệt, không phải một lượt nghiệm thu của người kiểm thử thủ công.

Tài khoản thử nghiệm duy nhất theo run; không dùng dữ liệu học viên thật. Đổi vai trò bằng phiên đăng nhập sạch. API chỉ chuẩn bị tài khoản, kiểm tra chéo và cleanup.

## UI_NAV_001 — Dashboard account shortcut reaches account management

Qase: [8017](https://app.qase.io/case/EAM-8017); UC: UC004; quyết định: SRS-UC004.

Tiền điều kiện: Staging; dedicated synthetic users and owned fixtures; Chrome 1366×768.

Dữ liệu: Unique run prefix; credentials supplied by environment and redacted.

Thao tác: Admin dashboard → click Quản lý tài khoản → inspect URL and rendered content → reload.

Expected: Account management renders at a valid account route; no NotFound.

Thực thi: **FAILED**. AssertionError: Expected values to be strictly equal:
+ actual - expected

+ '/admin/users'
- '/admin/accounts'
          ^


| Bước | Thao tác | Expected |
|---|---|---|
| 1 | Từ Dashboard bấm Tạo lớp học mới, Báo cáo thống kê, Kiểm toán bài thi, Xem tất cả lớp và bốn KPI; trở về Dashboard giữa mỗi lần. | Mỗi lối tắt tới đúng nhóm route hợp lệ, không NotFound; lưu tám actual URL. Kiểm đường đi này không tự chứng minh nút Tạo lớp đã mở wizard. |
| 2 | Đăng nhập Admin, mở Dashboard, bấm Quản lý tài khoản. | Đích hợp lệ /admin/accounts, có nội dung quản lý tài khoản. |
| 3 | Reload trang đích. | Không hiển thị NotFound/404. |

[Bằng chứng và các checkpoint](ui-evidence/UI_NAV_001/execution.json). Nguồn: `ui-audit-2026-11-30T14-38-41-226Z`; hash toàn bộ procedure khớp hiện tại: `True`.

- PASSED: Login as dedicated admin fixture
- PASSED: Check other Dashboard shortcuts and KPI cards through real clicks
- FAILED: Click dashboard account shortcut and inspect destination — AssertionError: Expected values to be strictly equal:
+ actual - expected

+ '/admin/users'
- '/admin/accounts'
          ^


## UI_ACC_001 — Role filter counts agree with global paginated totals

Qase: [8018](https://app.qase.io/case/EAM-8018); UC: UC004; quyết định: SRS-UC004.

Tiền điều kiện: Staging; dedicated synthetic users and owned fixtures; Chrome 1366×768.

Dữ liệu: Unique run prefix; credentials supplied by environment and redacted.

Thao tác: Open Accounts with >10 records → read all role badges → compare role-scoped server totals → change role and reset.

Expected: Displayed role totals equal the complete matching dataset, independently of current page.

Thực thi: **FAILED**. AssertionError: Student total must cover all pages

6 !== 56


| Bước | Thao tác | Expected |
|---|---|---|
| 1 | Mở tài khoản với dữ liệu vượt 10 bản ghi; ghi các badge vai trò trước khi lọc. | Mỗi badge biểu diễn tổng cùng phạm vi, không lấy số lượng trang hiện tại làm tổng. |
| 2 | Đối chiếu tổng Student/Teacher/Admin với API phân trang theo vai trò. | Các tổng khớp chính xác; lưu cả request và số liệu UI. |

[Bằng chứng và các checkpoint](ui-evidence/UI_ACC_001/execution.json). Nguồn: `ui-audit-2026-11-30T13-45-40-752Z`; hash toàn bộ procedure khớp hiện tại: `False`.

- PASSED: Login as dedicated admin fixture
- FAILED: Compare visible role counts to independent server totals — AssertionError: Student total must cover all pages

6 !== 56


## UI_ACC_002 — Status filter finds matching records beyond first page

Qase: [8019](https://app.qase.io/case/EAM-8019); UC: UC004; quyết định: SRS-UC004.

Tiền điều kiện: Staging; dedicated synthetic users and owned fixtures; Chrome 1366×768.

Dữ liệu: Unique run prefix; credentials supplied by environment and redacted.

Thao tác: Create >page-size dedicated users, with an older locked user → search unique run prefix → select Locked → inspect rows, totals and network → reload.

Expected: Locked filter includes every matching user in its result pages and reports matching totals.

Thực thi: **FAILED**. AssertionError: Known matching locked account beyond page1 must be reachable in filtered result

| Bước | Thao tác | Expected |
|---|---|---|
| 1 | Chuẩn bị >10 tài khoản riêng; tài khoản LOCKED mục tiêu được chứng minh nằm ngoài trang đầu. | GET trang đầu và UI chưa chứa tài khoản mục tiêu. |
| 2 | Tìm prefix riêng, bấm filter Khóa và quan sát request, hàng, tổng và phân trang. | Tìm được cả tài khoản LOCKED ngoài trang đầu; tổng chỉ tính bản ghi phù hợp, không phải toàn bộ 21 tài khoản. |

[Bằng chứng và các checkpoint](ui-evidence/UI_ACC_002/execution.json). Nguồn: `ui-audit-2026-11-30T13-45-40-752Z`; hash toàn bộ procedure khớp hiện tại: `False`.

- PASSED: Login as dedicated admin fixture
- PASSED: Prepare multi-page dataset with a locked user outside first page
- FAILED: Filter dedicated dataset and verify locked user is reachable — AssertionError: Known matching locked account beyond page1 must be reachable in filtered result

## UI_CLASS_001 — Create class through UI and verify teacher and student visibility

Qase: [8020](https://app.qase.io/case/EAM-8020); UC: UC008; quyết định: SRS-UC008, DEC-CLASS-DATE-ORDER, DEC-CLASS-CODE-POLICY.

Tiền điều kiện: Staging; dedicated synthetic users and owned fixtures; Chrome 1366×768.

Dữ liệu: Unique run prefix; credentials supplied by environment and redacted.

Thao tác: Admin creates unique class using wizard, assigns teacher, adds owned student → teacher and student open own class lists → reload.

Expected: Dates, assigned teacher and membership persist; exact class visible to both roles.

Thực thi: **PASSED**. 

| Bước | Thao tác | Expected |
|---|---|---|
| 1 | Admin tạo lớp bằng wizard: tên duy nhất, ngày bắt đầu/hết thúc, chọn đúng giáo viên. | Lưu duy nhất một lớp; teacherId và hai ngày đọc lại khớp dữ liệu nhập. |
| 2 | Chọn học viên có sẵn, tìm đúng email, tick checkbox và xác nhận thêm. | Roster lưu đúng studentId sau khi request hoàn tất. |
| 3 | Đăng nhập sạch Teacher rồi Student đã thêm; mở danh sách lớp và reload. | Hai vai trò đều thấy đúng tên/ID lớp vừa tạo. |

[Bằng chứng và các checkpoint](ui-evidence/UI_CLASS_001/execution.json). Nguồn: `ui-audit-2026-11-30T13-43-09-432Z`; hash toàn bộ procedure khớp hiện tại: `False`.

- PASSED: Login as dedicated admin fixture
- PASSED: Create class through wizard and verify persisted dates and teacher

## UI_CLASS_002 — Class settings expose editable training dates

Qase: [8021](https://app.qase.io/case/EAM-8021); UC: UC008; quyết định: SRS-UC008, DEC-CLASS-DATE-ORDER.

Tiền điều kiện: Staging; dedicated synthetic users and owned fixtures; Chrome 1366×768.

Dữ liệu: Unique run prefix; credentials supplied by environment and redacted.

Thao tác: Open owned class → settings → inspect date controls → change and save → reload and compare API.

Expected: Training dates can be edited where required and persist; invalid order is rejected.

Thực thi: **FAILED**. AssertionError: Class settings must expose start and end dates for training-period editing

0 !== 2


| Bước | Thao tác | Expected |
|---|---|---|
| 1 | Admin mở lớp sở hữu và tab Cài đặt lớp học. | Có điều khiển sửa thời gian đào tạo theo UC008. |
| 2 | Nếu có điều khiển, thay hai ngày hợp lệ, lưu và reload; thử ngày kết thúc trước bắt đầu. | Dữ liệu hợp lệ giữ đúng sau reload; dữ liệu sai thứ tự bị từ chối. Thiếu control phải báo FAIL/GAP, không bỏ qua. |

[Bằng chứng và các checkpoint](ui-evidence/UI_CLASS_002/execution.json). Nguồn: `ui-audit-2026-11-30T13-45-40-752Z`; hash toàn bộ procedure khớp hiện tại: `False`.

- PASSED: Login as dedicated admin fixture
- FAILED: Inspect settings for training date controls — AssertionError: Class settings must expose start and end dates for training-period editing

0 !== 2


## UI_CLASS_003 — Class archive and lifecycle are assessed against requirements

Qase: [8022](https://app.qase.io/case/EAM-8022); UC: UC008; quyết định: SRS-UC008, DEC-CLASS-LIFECYCLE.

Tiền điều kiện: Staging; dedicated synthetic users and owned fixtures; Chrome 1366×768.

Dữ liệu: Unique run prefix; credentials supplied by environment and redacted.

Thao tác: Inspect class list filters and archive → close owned class → reload → reopen → inspect student visibility.

Expected: Close/reopen persists; archive/cancel removal remains a proposed scope change.

Thực thi: **PASSED**. 

| Bước | Thao tác | Expected |
|---|---|---|
| 1 | Quan sát filter lớp và kho lưu trữ; ghi lại các nhãn. | Phân biệt hoàn thành, hủy, lưu trữ; đề xuất bỏ mục không tự thành yêu cầu. |
| 2 | Đóng lớp sở hữu, reload; mở lại rồi reload. | Trạng thái lưu COMPLETED rồi ACTIVE chính xác; không suy luận lưu trữ là xóa. |

[Bằng chứng và các checkpoint](ui-evidence/UI_CLASS_003/execution.json). Nguồn: `ui-audit-2026-11-30T13-45-40-752Z`; hash toàn bộ procedure khớp hiện tại: `False`.

- PASSED: Login as dedicated admin fixture
- PASSED: Inspect list and archive, then close and reopen owned class

## UI_TCHR_001 — Teacher creation with explicit password supports login

Qase: [8023](https://app.qase.io/case/EAM-8023); UC: UC006; quyết định: SRS-UC006, DEC-PASSWORD-COMPLEXITY.

Tiền điều kiện: Staging; dedicated synthetic users and owned fixtures; Chrome 1366×768.

Dữ liệu: Unique run prefix; credentials supplied by environment and redacted.

Thao tác: Create teacher via wizard with explicit password → verify saved account → login in clean session → reload.

Expected: Exact created teacher can log in; persisted role and email match.

Thực thi: **PASSED**. 

| Bước | Thao tác | Expected |
|---|---|---|
| 1 | Điền AUDIT-GV-CODE vào ô mã giáo viên trước khi tạo; lưu form, request body và GET chi tiết sau tạo. | Ghi chính xác field có được gửi và đọc lại hay không; không tự đặt chính sách teacherCode khi SRS chưa chốt. Phần đăng nhập vẫn phải đạt bằng đúng tài khoản vừa tạo. |
| 2 | Điền tên, email duy nhất và mật khẩu hợp lệ qua wizard tạo giáo viên. | Tạo đúng một tài khoản TEACHER; email và vai trò đọc lại khớp. |
| 3 | Đăng nhập phiên sạch bằng tài khoản mới rồi reload. | Đúng teacher dashboard và danh tính tài khoản vừa tạo, không chỉ kiểm toast. |

[Bằng chứng và các checkpoint](ui-evidence/UI_TCHR_001/execution.json). Nguồn: `ui-audit-2026-11-30T14-38-41-226Z`; hash toàn bộ procedure khớp hiện tại: `True`.

- PASSED: Login as dedicated admin fixture
- PASSED: Create teacher via UI and log in as exact account

## UI_TCHR_002 — Blank teacher password: observe actual provisioning and communication

Qase: [8024](https://app.qase.io/case/EAM-8024); UC: UC006; quyết định: SRS-UC006.

Tiền điều kiện: Staging; dedicated synthetic users and owned fixtures; Chrome 1366×768.

Dữ liệu: Unique run prefix; credentials supplied by environment and redacted.

Thao tác: Leave password blank → inspect hint and confirmation → save → inspect response securely → test documented fallback login.

Expected: Record whether random/default password is used and whether operator is informed; do not invent provisioning policy.

Thực thi: **BLOCKED**. Blocked: Provisioning behavior captured; approval source for blank-password communication/security policy must be resolved before acceptance.

| Bước | Thao tác | Expected |
|---|---|---|
| 1 | Để trống mật khẩu khi tạo giáo viên; ghi hint, xác nhận và response đã che bí mật. | Phân biệt mật khẩu mặc định với ngẫu nhiên bằng dữ liệu quan sát. |
| 2 | Kiểm đăng nhập bằng giá trị được tài liệu/UI công bố. | Xác minh khả năng đăng nhập; kết luận về chính sách thông báo phải có nguồn đã duyệt, nếu thiếu ghi BLOCKED riêng. |

[Bằng chứng và các checkpoint](ui-evidence/UI_TCHR_002/execution.json). Nguồn: `ui-audit-2026-11-30T13-45-40-752Z`; hash toàn bộ procedure khớp hiện tại: `False`.

- PASSED: Login as dedicated admin fixture
- BLOCKED: Observe blank-password creation and login with UI documented default — Blocked: Provisioning behavior captured; approval source for blank-password communication/security policy must be resolved before acceptance.

## UI_STDT_001 — Student code control and UI creation persistence

Qase: [8025](https://app.qase.io/case/EAM-8025); UC: UC007; quyết định: SRS-UC007, DEC-STUDENT-CODE-AUTO.

Tiền điều kiện: Staging; dedicated synthetic users and owned fixtures; Chrome 1366×768.

Dữ liệu: Unique run prefix; credentials supplied by environment and redacted.

Thao tác: Inspect student-code field → create student through UI → verify studentCode/userCode → login and reload.

Expected: Code follows approved read-only/generated policy; recorded API values distinguished from display IDs.

Thực thi: **FAILED**. AssertionError: The input did not match the regular expression /^STD\d{6}$/. Input:

'STU20261128'


| Bước | Thao tác | Expected |
|---|---|---|
| 1 | Tạo học viên qua UI; kiểm form, payload và GET /admin/users/{id}. | studentCode lưu được; mã phải là STD + 6 chữ số theo DEC-STUDENT-CODE-AUTO, không coi DTO list bỏ field là DB thiếu cột. |
| 2 | Đăng nhập Student mới và reload. | Danh tính đúng; giữ bằng chứng dữ liệu mã và sự khác biệt với mã giao diện tự ghép. |

[Bằng chứng và các checkpoint](ui-evidence/UI_STDT_001/execution.json). Nguồn: `ui-audit-2026-11-30T13-47-03-504Z`; hash toàn bộ procedure khớp hiện tại: `False`.

- PASSED: Login as dedicated admin fixture
- FAILED: Create student and inspect persisted code — AssertionError: The input did not match the regular expression /^STD\d{6}$/. Input:

'STU20261128'


## UI_MEMBER_001 — Teacher sees exact member email

Qase: [8026](https://app.qase.io/case/EAM-8026); UC: UC009; quyết định: SRS-UC009.

Tiền điều kiện: Staging; dedicated synthetic users and owned fixtures; Chrome 1366×768.

Dữ liệu: Unique run prefix; credentials supplied by environment and redacted.

Thao tác: Teacher opens owned class → member list → locate dedicated student → compare email with source → reload.

Expected: Dedicated student row displays exact email, not blank or another account.

Thực thi: **FAILED**. AssertionError: Exact member email must be visible

| Bước | Thao tác | Expected |
|---|---|---|
| 1 | Teacher mở lớp sở hữu → Quản lý thành viên → hàng học viên fixture. | Hàng đúng học viên chứa chính xác email của người đó. |
| 2 | Reload và mở lại danh sách. | Email không bị mất; phân biệt phản ánh Usability với yêu cầu trường cụ thể trong SRS. |

[Bằng chứng và các checkpoint](ui-evidence/UI_MEMBER_001/execution.json). Nguồn: `ui-audit-2026-11-30T13-45-40-752Z`; hash toàn bộ procedure khớp hiện tại: `False`.

- PASSED: Login as dedicated teacher fixture
- FAILED: Inspect member row and compare exact email — AssertionError: Exact member email must be visible

## UI_DRAFT_001 — Draft is distinguished from closed in teacher list

Qase: [8027](https://app.qase.io/case/EAM-8027); UC: UC011; quyết định: SRS-UC011, DEC-ASSIGN-DRAFT-HIDDEN.

Tiền điều kiện: Staging; dedicated synthetic users and owned fixtures; Chrome 1366×768.

Dữ liệu: Unique run prefix; credentials supplied by environment and redacted.

Thao tác: Prepare a DRAFT and CLOSED assignment → open exact cards → compare labels to persisted statuses.

Expected: Draft and closed statuses are distinguishable and accurately labelled.

Thực thi: **FAILED**. AssertionError: Exact draft card must have a draft label; filter option labels are not evidence

| Bước | Thao tác | Expected |
|---|---|---|
| 1 | Chuẩn bị bài DRAFT; Teacher mở tab Danh sách Bài tập trong lớp. | Tìm đúng card theo tiêu đề/ID, không lấy chữ Bản nháp của bộ lọc làm kết quả. |
| 2 | Đối chiếu badge card với trạng thái API. | Card DRAFT có nhãn Nháp/Bản nháp/Draft, phân biệt với Đã đóng. |

[Bằng chứng và các checkpoint](ui-evidence/UI_DRAFT_001/execution.json). Nguồn: `ui-audit-2026-11-30T13-45-40-752Z`; hash toàn bộ procedure khớp hiện tại: `False`.

- PASSED: Login as dedicated teacher fixture
- FAILED: Compare exact draft card in class view against persisted status — AssertionError: Exact draft card must have a draft label; filter option labels are not evidence

## UI_IDENT_001 — Inspect class, teacher and student code controls against approved policy

Qase: [8028](https://app.qase.io/case/EAM-8028); UC: UC007; quyết định: DEC-STUDENT-CODE-AUTO, DEC-CLASS-CODE-POLICY, DEC-IDENTITY-EMAIL-USERCODE.

Tiền điều kiện: Staging; dedicated synthetic users and owned fixtures; Chrome 1366×768.

Dữ liệu: Unique run prefix; credentials supplied by environment and redacted.

Thao tác: Open each create wizard without saving → record labels, readonly/disabled/default values → compare DTO, entity and migration → distinguish input from generated display ID.

Expected: Student code is generated and readonly/disabled. Class code remains permitted by PM. Teacher-code removal remains a proposal unless a persistence contract is approved.

Thực thi: **PASSED**. 

| Bước | Thao tác | Expected |
|---|---|---|
| 1 | Mở form tạo lớp, giáo viên, học viên; chưa lưu; ghi điều khiển mã. | Phân biệt mã nhập tay, mã tự sinh và display ID; mã lớp được PM cho phép. |
| 2 | Kiểm mã học viên readonly/disabled; đối chiếu entity/migration và case tạo học viên. | Đúng quy tắc không nhập/sửa tay; quy ước mã thực tế được kiểm riêng ở UI_STDT_001. |

[Bằng chứng và các checkpoint](ui-evidence/UI_IDENT_001/execution.json). Nguồn: `ui-audit-2026-11-30T13-45-40-752Z`; hash toàn bộ procedure khớp hiện tại: `False`.

- PASSED: Login as dedicated admin fixture
- PASSED: Inspect all three identity forms and record controls

## UI_WINDOW_001 — Assignment opening/submission dates are traced to business rules

Qase: [8029](https://app.qase.io/case/EAM-8029); UC: UC012; quyết định: SRS-UC012, SRS-UC022, DEC-ASSIGN-REOPEN.

Tiền điều kiện: Staging; dedicated synthetic users and owned fixtures; Chrome 1366×768.

Dữ liệu: Unique run prefix; credentials supplied by environment and redacted.

Thao tác: Teacher opens create form → inspect open/close controls → compare retake window rule and closed-assignment behavior in E2E.

Expected: Record fields and requirement sources. Removing the window is a proposal, not an approved product defect.

Thực thi: **BLOCKED**. Blocked: Submission window is present and supported by UC022/open-close contract. Removal is a scope proposal, not a confirmed bug.

| Bước | Thao tác | Expected |
|---|---|---|
| 1 | Teacher mở form tạo bài, chọn lớp, ghi hai điều khiển mở/hạn nộp. | Đối chiếu UC012/UC022 và DEC-ASSIGN-REOPEN; yêu cầu bỏ khoảng thời gian là đề xuất. |
| 2 | Dùng checkpoint E2E CLOSED để kiểm hiệu lực cửa sổ nộp. | Không kết luận trường thừa chỉ từ sở thích; chưa có quyết định xóa thì BLOCKED nghiệm thu đề xuất. |

[Bằng chứng và các checkpoint](ui-evidence/UI_WINDOW_001/execution.json). Nguồn: `ui-audit-2026-11-30T13-47-03-504Z`; hash toàn bộ procedure khớp hiện tại: `False`.

- PASSED: Login as dedicated teacher fixture
- BLOCKED: Inspect actual submission window controls — Blocked: Submission window is present and supported by UC022/open-close contract. Removal is a scope proposal, not a confirmed bug.

## UI_E2E_READING — UI journey READING: teacher draft/publish → student submit → teacher grade → student result/retake

Qase: [8030](https://app.qase.io/case/EAM-8030); UC: UC027; quyết định: DEC-ASSIGN-DRAFT-HIDDEN, DEC-ATTEMPT-CONFIG, DEC-ANSWER-CAMELCASE, DEC-GRADING-FEEDBACK.

Tiền điều kiện: Staging; dedicated synthetic users and owned fixtures; Chrome 1366×768.

Dữ liệu: Unique run prefix; credentials supplied by environment and redacted.

Thao tác: Create draft via teacher UI → student list and direct URL denied → publish via UI → correct student sees exact assignment → outsider denied → student completes skill and submits → teacher verifies content and grades where manual → student exact result after reload → next attempt independent → cap prevents additional attempt.

Expected: Each lifecycle transition and exact cross-role data are verified. Answer exposure while retries remain is recorded separately against approved disclosure policy.

Thực thi: **FAILED**. AssertionError: Parent status must agree with completed published grading
+ actual - expected

+ 'SUBMITTED'
- 'GRADED'


| Bước | Thao tác | Expected |
|---|---|---|
| 1 | Teacher tạo bài và nội dung kỹ năng qua UI, chọn maxSubmissions=2, lưu DRAFT. | Bài, module, câu hỏi/audio nguồn được lưu đúng; DRAFT vẫn riêng tư. |
| 2 | Student đúng lớp tìm bài rồi thử URL trực tiếp. | Không thấy bài nháp, API trả 403/404; không hiển thị nội dung. |
| 3 | Teacher công bố qua UI; Student đúng lớp mở bài, Student ngoài lớp thử URL. | Đúng lớp thấy đúng bài và cấu hình; ngoài lớp bị từ chối. |
| 4 | Student bắt đầu lượt 1; quan sát response câu hỏi trước chấm rồi làm/nộp qua UI. | Chưa trả đáp án chuẩn; lưu đúng câu trả lời/tệp và submittedAt của đúng submission. |
| 5 | Teacher mở đúng bài nộp; kiểm đáp án, tải tệp hoặc phát audio; chấm tay nếu Writing/Speaking. | Reading/Listening đáp án banana tự chấm 0; Writing tải đúng bytes, Speaking phát audio thật; điểm chấm tay 7.25/10, feedback chính xác. |
| 6 | Student xem kết quả, lời phê và đáp án sau chấm rồi reload. | Điểm chuẩn hóa 7.3/10 và điểm thô 7.25/10 đối với chấm tay; bài tự chấm 0/10; dữ liệu vẫn đúng. |
| 7 | Student khi còn lượt mở lượt 2; kiểm câu trả lời khởi tạo và nộp đáp án apple/bài khác. | Submission ID mới; không tự sao chép câu trả lời; nội dung/điểm lượt 1 giữ nguyên; ghi việc xem đáp án trước lượt 2 theo UC032/UC022. |
| 8 | Sau hai lượt, kiểm UI và gọi thử tạo lượt 3. | Không có hành động bắt đầu/làm lại hữu hiệu; API từ chối 4xx và không thêm bản ghi. Nút Xem kết quả có thể vẫn bật. |
| 9 | Teacher đóng bài qua UI; học viên khác cùng lớp chưa làm thử bắt đầu. | UI và server chặn do CLOSED, không tạo bản ghi dở. |
| 10 | Đối chiếu trạng thái parent submission, module và grading chính thức. | Grading COMPLETED phải nhất quán với trạng thái đã chấm; parent SUBMITTED còn lại phải FAIL, không che bởi các bước trước đạt. |

[Bằng chứng và các checkpoint](ui-evidence/UI_E2E_READING/execution.json). Nguồn: `ui-audit-2026-11-30T13-47-03-504Z`; hash toàn bộ procedure khớp hiện tại: `False`.

- PASSED: Login as dedicated teacher fixture
- PASSED: Teacher creates READING DRAFT entirely through UI
- PASSED: Mở form, nhập dữ liệu READING
- PASSED: Lưu nháp, kiểm tra danh sách và API
- PASSED: Student cannot list or read draft; check actual denial UI
- PASSED: Teacher publishes draft through UI, student sees it and outsider cannot access
- PASSED: Student completes actual READING controls and submits via UI
- PASSED: Teacher verifies exact submission, publishes manual grade; student reads exact result
- PASSED: Inspect answer exposure and new-attempt isolation while retries remain
- PASSED: Cap reached: UI and server reject third attempt without creating data
- PASSED: Closed assignment prevents another in-class student starting via UI and server
- FAILED: Final consistency: published grading and submission status agree — AssertionError: Parent status must agree with completed published grading
+ actual - expected

+ 'SUBMITTED'
- 'GRADED'


## UI_E2E_LISTENING — UI journey LISTENING: teacher draft/publish → student submit → teacher grade → student result/retake

Qase: [8031](https://app.qase.io/case/EAM-8031); UC: UC028; quyết định: DEC-ASSIGN-DRAFT-HIDDEN, DEC-ATTEMPT-CONFIG, DEC-ANSWER-CAMELCASE, DEC-GRADING-FEEDBACK.

Tiền điều kiện: Staging; dedicated synthetic users and owned fixtures; Chrome 1366×768.

Dữ liệu: Unique run prefix; credentials supplied by environment and redacted.

Thao tác: Create draft via teacher UI → student list and direct URL denied → publish via UI → correct student sees exact assignment → outsider denied → student completes skill and submits → teacher verifies content and grades where manual → student exact result after reload → next attempt independent → cap prevents additional attempt.

Expected: Each lifecycle transition and exact cross-role data are verified. Answer exposure while retries remain is recorded separately against approved disclosure policy.

Thực thi: **FAILED**. AssertionError: Parent status must agree with completed published grading
+ actual - expected

+ 'SUBMITTED'
- 'GRADED'


| Bước | Thao tác | Expected |
|---|---|---|
| 1 | Teacher tạo bài và nội dung kỹ năng qua UI, chọn maxSubmissions=2, lưu DRAFT. | Bài, module, câu hỏi/audio nguồn được lưu đúng; DRAFT vẫn riêng tư. |
| 2 | Student đúng lớp tìm bài rồi thử URL trực tiếp. | Không thấy bài nháp, API trả 403/404; không hiển thị nội dung. |
| 3 | Teacher công bố qua UI; Student đúng lớp mở bài, Student ngoài lớp thử URL. | Đúng lớp thấy đúng bài và cấu hình; ngoài lớp bị từ chối. |
| 4 | Student bắt đầu lượt 1; quan sát response câu hỏi trước chấm rồi làm/nộp qua UI. | Chưa trả đáp án chuẩn; lưu đúng câu trả lời/tệp và submittedAt của đúng submission. |
| 5 | Teacher mở đúng bài nộp; kiểm đáp án, tải tệp hoặc phát audio; chấm tay nếu Writing/Speaking. | Reading/Listening đáp án banana tự chấm 0; Writing tải đúng bytes, Speaking phát audio thật; điểm chấm tay 7.25/10, feedback chính xác. |
| 6 | Student xem kết quả, lời phê và đáp án sau chấm rồi reload. | Điểm chuẩn hóa 7.3/10 và điểm thô 7.25/10 đối với chấm tay; bài tự chấm 0/10; dữ liệu vẫn đúng. |
| 7 | Student khi còn lượt mở lượt 2; kiểm câu trả lời khởi tạo và nộp đáp án apple/bài khác. | Submission ID mới; không tự sao chép câu trả lời; nội dung/điểm lượt 1 giữ nguyên; ghi việc xem đáp án trước lượt 2 theo UC032/UC022. |
| 8 | Sau hai lượt, kiểm UI và gọi thử tạo lượt 3. | Không có hành động bắt đầu/làm lại hữu hiệu; API từ chối 4xx và không thêm bản ghi. Nút Xem kết quả có thể vẫn bật. |
| 9 | Teacher đóng bài qua UI; học viên khác cùng lớp chưa làm thử bắt đầu. | UI và server chặn do CLOSED, không tạo bản ghi dở. |
| 10 | Đối chiếu trạng thái parent submission, module và grading chính thức. | Grading COMPLETED phải nhất quán với trạng thái đã chấm; parent SUBMITTED còn lại phải FAIL, không che bởi các bước trước đạt. |

[Bằng chứng và các checkpoint](ui-evidence/UI_E2E_LISTENING/execution.json). Nguồn: `ui-audit-2026-11-30T13-47-03-504Z`; hash toàn bộ procedure khớp hiện tại: `False`.

- PASSED: Login as dedicated teacher fixture
- PASSED: Teacher creates LISTENING DRAFT entirely through UI
- PASSED: Mở form, nhập dữ liệu LISTENING
- PASSED: Lưu nháp, kiểm tra danh sách và API
- PASSED: Student cannot list or read draft; check actual denial UI
- PASSED: Teacher publishes draft through UI, student sees it and outsider cannot access
- PASSED: Student completes actual LISTENING controls and submits via UI
- PASSED: Teacher verifies exact submission, publishes manual grade; student reads exact result
- PASSED: Inspect answer exposure and new-attempt isolation while retries remain
- PASSED: Cap reached: UI and server reject third attempt without creating data
- PASSED: Closed assignment prevents another in-class student starting via UI and server
- FAILED: Final consistency: published grading and submission status agree — AssertionError: Parent status must agree with completed published grading
+ actual - expected

+ 'SUBMITTED'
- 'GRADED'


## UI_E2E_WRITING — UI journey WRITING: teacher draft/publish → student submit → teacher grade → student result/retake

Qase: [8032](https://app.qase.io/case/EAM-8032); UC: UC024; quyết định: DEC-ASSIGN-DRAFT-HIDDEN, DEC-ATTEMPT-CONFIG, DEC-ANSWER-CAMELCASE, DEC-GRADING-FEEDBACK.

Tiền điều kiện: Staging; dedicated synthetic users and owned fixtures; Chrome 1366×768.

Dữ liệu: Unique run prefix; credentials supplied by environment and redacted.

Thao tác: Create draft via teacher UI → student list and direct URL denied → publish via UI → correct student sees exact assignment → outsider denied → student completes skill and submits → teacher verifies content and grades where manual → student exact result after reload → next attempt independent → cap prevents additional attempt.

Expected: Each lifecycle transition and exact cross-role data are verified. Answer exposure while retries remain is recorded separately against approved disclosure policy.

Thực thi: **FAILED**. AssertionError: Parent status must agree with completed published grading
+ actual - expected

+ 'SUBMITTED'
- 'GRADED'


| Bước | Thao tác | Expected |
|---|---|---|
| 1 | Teacher tạo bài và nội dung kỹ năng qua UI, chọn maxSubmissions=2, lưu DRAFT. | Bài, module, câu hỏi/audio nguồn được lưu đúng; DRAFT vẫn riêng tư. |
| 2 | Student đúng lớp tìm bài rồi thử URL trực tiếp. | Không thấy bài nháp, API trả 403/404; không hiển thị nội dung. |
| 3 | Teacher công bố qua UI; Student đúng lớp mở bài, Student ngoài lớp thử URL. | Đúng lớp thấy đúng bài và cấu hình; ngoài lớp bị từ chối. |
| 4 | Student bắt đầu lượt 1; quan sát response câu hỏi trước chấm rồi làm/nộp qua UI. | Chưa trả đáp án chuẩn; lưu đúng câu trả lời/tệp và submittedAt của đúng submission. |
| 5 | Teacher mở đúng bài nộp; kiểm đáp án, tải tệp hoặc phát audio; chấm tay nếu Writing/Speaking. | Reading/Listening đáp án banana tự chấm 0; Writing tải đúng bytes, Speaking phát audio thật; điểm chấm tay 7.25/10, feedback chính xác. |
| 6 | Student xem kết quả, lời phê và đáp án sau chấm rồi reload. | Điểm chuẩn hóa 7.3/10 và điểm thô 7.25/10 đối với chấm tay; bài tự chấm 0/10; dữ liệu vẫn đúng. |
| 7 | Student khi còn lượt mở lượt 2; kiểm câu trả lời khởi tạo và nộp đáp án apple/bài khác. | Submission ID mới; không tự sao chép câu trả lời; nội dung/điểm lượt 1 giữ nguyên; ghi việc xem đáp án trước lượt 2 theo UC032/UC022. |
| 8 | Sau hai lượt, kiểm UI và gọi thử tạo lượt 3. | Không có hành động bắt đầu/làm lại hữu hiệu; API từ chối 4xx và không thêm bản ghi. Nút Xem kết quả có thể vẫn bật. |
| 9 | Teacher đóng bài qua UI; học viên khác cùng lớp chưa làm thử bắt đầu. | UI và server chặn do CLOSED, không tạo bản ghi dở. |
| 10 | Đối chiếu trạng thái parent submission, module và grading chính thức. | Grading COMPLETED phải nhất quán với trạng thái đã chấm; parent SUBMITTED còn lại phải FAIL, không che bởi các bước trước đạt. |

[Bằng chứng và các checkpoint](ui-evidence/UI_E2E_WRITING/execution.json). Nguồn: `ui-audit-2026-11-30T13-47-03-504Z`; hash toàn bộ procedure khớp hiện tại: `False`.

- PASSED: Login as dedicated teacher fixture
- PASSED: Teacher creates WRITING DRAFT entirely through UI
- PASSED: Mở form, nhập dữ liệu WRITING
- PASSED: Lưu nháp, kiểm tra danh sách và API
- PASSED: Student cannot list or read draft; check actual denial UI
- PASSED: Teacher publishes draft through UI, student sees it and outsider cannot access
- PASSED: Student completes actual WRITING controls and submits via UI
- PASSED: Teacher verifies exact submission, publishes manual grade; student reads exact result
- PASSED: Inspect answer exposure and new-attempt isolation while retries remain
- PASSED: Cap reached: UI and server reject third attempt without creating data
- PASSED: Closed assignment prevents another in-class student starting via UI and server
- FAILED: Final consistency: published grading and submission status agree — AssertionError: Parent status must agree with completed published grading
+ actual - expected

+ 'SUBMITTED'
- 'GRADED'


## UI_E2E_SPEAKING — UI journey SPEAKING: teacher draft/publish → student submit → teacher grade → student result/retake

Qase: [8033](https://app.qase.io/case/EAM-8033); UC: UC024; quyết định: DEC-ASSIGN-DRAFT-HIDDEN, DEC-ATTEMPT-CONFIG, DEC-ANSWER-CAMELCASE, DEC-GRADING-FEEDBACK.

Tiền điều kiện: Staging; dedicated synthetic users and owned fixtures; Chrome 1366×768.

Dữ liệu: Unique run prefix; credentials supplied by environment and redacted.

Thao tác: Create draft via teacher UI → student list and direct URL denied → publish via UI → correct student sees exact assignment → outsider denied → student completes skill and submits → teacher verifies content and grades where manual → student exact result after reload → next attempt independent → cap prevents additional attempt.

Expected: Each lifecycle transition and exact cross-role data are verified. Answer exposure while retries remain is recorded separately against approved disclosure policy.

Thực thi: **FAILED**. AssertionError: Parent status must agree with completed published grading
+ actual - expected

+ 'SUBMITTED'
- 'GRADED'


| Bước | Thao tác | Expected |
|---|---|---|
| 1 | Teacher tạo bài và nội dung kỹ năng qua UI, chọn maxSubmissions=2, lưu DRAFT. | Bài, module, câu hỏi/audio nguồn được lưu đúng; DRAFT vẫn riêng tư. |
| 2 | Student đúng lớp tìm bài rồi thử URL trực tiếp. | Không thấy bài nháp, API trả 403/404; không hiển thị nội dung. |
| 3 | Teacher công bố qua UI; Student đúng lớp mở bài, Student ngoài lớp thử URL. | Đúng lớp thấy đúng bài và cấu hình; ngoài lớp bị từ chối. |
| 4 | Student bắt đầu lượt 1; quan sát response câu hỏi trước chấm rồi làm/nộp qua UI. | Chưa trả đáp án chuẩn; lưu đúng câu trả lời/tệp và submittedAt của đúng submission. |
| 5 | Teacher mở đúng bài nộp; kiểm đáp án, tải tệp hoặc phát audio; chấm tay nếu Writing/Speaking. | Reading/Listening đáp án banana tự chấm 0; Writing tải đúng bytes, Speaking phát audio thật; điểm chấm tay 7.25/10, feedback chính xác. |
| 6 | Student xem kết quả, lời phê và đáp án sau chấm rồi reload. | Điểm chuẩn hóa 7.3/10 và điểm thô 7.25/10 đối với chấm tay; bài tự chấm 0/10; dữ liệu vẫn đúng. |
| 7 | Student khi còn lượt mở lượt 2; kiểm câu trả lời khởi tạo và nộp đáp án apple/bài khác. | Submission ID mới; không tự sao chép câu trả lời; nội dung/điểm lượt 1 giữ nguyên; ghi việc xem đáp án trước lượt 2 theo UC032/UC022. |
| 8 | Sau hai lượt, kiểm UI và gọi thử tạo lượt 3. | Không có hành động bắt đầu/làm lại hữu hiệu; API từ chối 4xx và không thêm bản ghi. Nút Xem kết quả có thể vẫn bật. |
| 9 | Teacher đóng bài qua UI; học viên khác cùng lớp chưa làm thử bắt đầu. | UI và server chặn do CLOSED, không tạo bản ghi dở. |
| 10 | Đối chiếu trạng thái parent submission, module và grading chính thức. | Grading COMPLETED phải nhất quán với trạng thái đã chấm; parent SUBMITTED còn lại phải FAIL, không che bởi các bước trước đạt. |

[Bằng chứng và các checkpoint](ui-evidence/UI_E2E_SPEAKING/execution.json). Nguồn: `ui-audit-2026-11-30T13-47-03-504Z`; hash toàn bộ procedure khớp hiện tại: `False`.

- PASSED: Login as dedicated teacher fixture
- PASSED: Teacher creates SPEAKING DRAFT entirely through UI
- PASSED: Mở form, nhập dữ liệu SPEAKING
- PASSED: Lưu nháp, kiểm tra danh sách và API
- PASSED: Student cannot list or read draft; check actual denial UI
- PASSED: Teacher publishes draft through UI, student sees it and outsider cannot access
- PASSED: Student completes actual SPEAKING controls and submits via UI
- PASSED: Teacher verifies exact submission, publishes manual grade; student reads exact result
- PASSED: Inspect answer exposure and new-attempt isolation while retries remain
- PASSED: Cap reached: UI and server reject third attempt without creating data
- PASSED: Closed assignment prevents another in-class student starting via UI and server
- FAILED: Final consistency: published grading and submission status agree — AssertionError: Parent status must agree with completed published grading
+ actual - expected

+ 'SUBMITTED'
- 'GRADED'

