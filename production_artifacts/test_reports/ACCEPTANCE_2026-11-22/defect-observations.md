# Các kết quả cần triage

Mỗi mục dưới đây là quan sát thực thi; FAILED chưa tự xác nhận lỗi sản phẩm. Các lần retest giữ riêng, không ghi đè lần đầu.

## acceptance-20261122-regression / LOGOUT_004 — Phiên hết hạn tự chuyển về đăng nhập

- Trạng thái: BLOCKED; loại runner: PREREQUISITE_OR_ORACLE.
- Thời điểm: 2026-11-22T12:12:17.634Z; procedure SHA: b95be6fbf5445fb1ae4e5bed08730e3304460e6a2b10619f434dcf380574d1a5.
- Tiền điều kiện: Phiên do server cấp đã hết hạn thật; trạng thái refresh xác định, không dùng token giả hoặc chỉ xóa localStorage.
- Tái hiện: Chuẩn bị phiên hết hạn thật và thực hiện thao tác cần xác thực. Hiện chưa có fixture này; dừng BLOCKED, không xóa token để thay thế mục tiêu.
- Expected: Chuyển về đăng nhập và từ chối phiên hết hạn. Không dùng xóa localStorage để chứng minh hết hạn.
- Actual: Blocked: UC002 yêu cầu phiên hết hạn. Chưa có fixture phiên hết hạn thật và refresh đã vô hiệu; xóa localStorage chỉ kiểm tra mất token, không chứng minh luồng hết hạn.
- Nguồn yêu cầu: UC002; quyết định: [].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-regression\LOGOUT_004\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-regression / PROF_012 — Mật khẩu mới trùng mật khẩu cũ

- Trạng thái: FAILED; loại runner: UI_WAIT_MISMATCH.
- Thời điểm: 2026-11-22T12:13:37.717Z; procedure SHA: b95be6fbf5445fb1ae4e5bed08730e3304460e6a2b10619f434dcf380574d1a5.
- Tiền điều kiện: Đã đăng nhập, mở Hồ sơ cá nhân
- Tái hiện: Nhập mới = cũ
- Expected: Từ chối mật khẩu mới trùng mật khẩu cũ; giữ mật khẩu cũ sử dụng được.
- Actual: TimeoutError: Missing validation error /mật khẩu|password|trùng|different|same|reuse/i
Wait timed out after 10089ms
- Nguồn yêu cầu: UC003; quyết định: ["DEC-PASSWORD-NO-REUSE"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-regression\PROF_012\execution.json
- Issue lịch sử cần đối soát: [{"url": "https://github.com/hotung9108/EnglishHub/issues/406", "relation": "explicit_case_reference", "state": "OPEN", "githubState": "OPEN"}]
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-regression / STDT_003 — Sửa thông tin học viên

- Trạng thái: FAILED; loại runner: UI_WAIT_MISMATCH.
- Thời điểm: 2026-11-22T12:16:55.072Z; procedure SHA: b95be6fbf5445fb1ae4e5bed08730e3304460e6a2b10619f434dcf380574d1a5.
- Tiền điều kiện: Đăng nhập Quản lý
- Tái hiện: Chọn HV, sửa, lưu
- Expected: Cập nhật thành công
- Actual: TimeoutError: Missing action /^(Chỉnh sửa|Sửa thông tin|Edit Profile|Edit)$/i
Wait timed out after 10070ms
- Nguồn yêu cầu: UC007; quyết định: [].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-regression\STDT_003\execution.json
- Issue lịch sử cần đối soát: [{"url": "https://github.com/hotung9108/EnglishHub/issues/338", "relation": "existing_issue_scope", "githubState": "OPEN"}]
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-regression / MEM_004_ABOVE — Sĩ số 151 theo max đã chốt 150

- Trạng thái: FAILED; loại runner: ASSERTION_MISMATCH.
- Thời điểm: 2026-11-22T12:22:58.819Z; procedure SHA: b95be6fbf5445fb1ae4e5bed08730e3304460e6a2b10619f434dcf380574d1a5.
- Tiền điều kiện: Đăng nhập Quản lý
- Tái hiện: 1. Chuẩn bị dữ liệu và phiên riêng.
2. Sĩ số 151 theo max đã chốt 150.
3. Kiểm tra kết quả, lưu bằng chứng và cleanup.
- Expected: Sĩ số tối đa 150. Thêm thành149/150 thành công; thành151 bị từ chối và roster giữ150.
- Actual: AssertionError: The expression evaluated to a falsy value:

  assert.ok(result.status>=400&&result.status<500)

- Nguồn yêu cầu: UC009; quyết định: [].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-regression\MEM_004_ABOVE\execution.json
- Issue lịch sử cần đối soát: [{"url": "https://github.com/hotung9108/EnglishHub/issues/348", "relation": "historical_capacity_evidence_closure_covers_transfer_only", "note": "Issue #348 có minh chứng sức chứa 151; closure PASS kiểm chuyển lớp, chưa chứng minh giới hạn 150 đã sửa.", "githubState": "CLOSED"}]
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-regression / CLV_002 — Giáo viên chỉ thấy lớp mình phụ trách

- Trạng thái: FAILED; loại runner: UI_WAIT_MISMATCH.
- Thời điểm: 2026-11-22T12:25:17.132Z; procedure SHA: b95be6fbf5445fb1ae4e5bed08730e3304460e6a2b10619f434dcf380574d1a5.
- Tiền điều kiện: Đăng nhập Giáo viên
- Tái hiện: Mở Danh sách lớp học
- Expected: Đúng lớp phụ trách
- Actual: TimeoutError: Expected visible text /SEL1795349455467c91cc3-Main-6c5349/
Wait timed out after 10125ms
- Nguồn yêu cầu: UC010; quyết định: [].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-regression\CLV_002\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-regression / CLV_003 — Chưa thuộc lớp nào

- Trạng thái: FAILED; loại runner: UI_WAIT_MISMATCH.
- Thời điểm: 2026-11-22T12:25:32.012Z; procedure SHA: b95be6fbf5445fb1ae4e5bed08730e3304460e6a2b10619f434dcf380574d1a5.
- Tiền điều kiện: Đăng nhập Học viên (HV chưa có lớp)
- Tái hiện: Mở Danh sách lớp học
- Expected: Thông báo chưa có lớp + gợi ý liên hệ
- Actual: TimeoutError: Expected visible text /liên hệ|contact/i
Wait timed out after 10068ms
- Nguồn yêu cầu: UC010; quyết định: [].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-regression\CLV_003\execution.json
- Issue lịch sử cần đối soát: [{"url": "https://github.com/hotung9108/EnglishHub/issues/368", "relation": "existing_issue_scope", "githubState": "OPEN"}]
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-regression / ASG_002 — Lọc theo trạng thái mở/đóng + tìm từ khóa

- Trạng thái: FAILED; loại runner: UI_WAIT_MISMATCH.
- Thời điểm: 2026-11-22T12:26:30.917Z; procedure SHA: b95be6fbf5445fb1ae4e5bed08730e3304460e6a2b10619f434dcf380574d1a5.
- Tiền điều kiện: Đăng nhập Giáo viên; vào lớp phụ trách
- Tái hiện: Áp dụng lọc/tìm kiếm
- Expected: Kết quả đúng; xóa lọc trả danh sách đầy đủ (USA06)
- Actual: TimeoutError: Missing action /^(Đang mở|Open)(\s*\(?\d*\)?)?$/i
Wait timed out after 10281ms
- Nguồn yêu cầu: UC011; quyết định: [].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-regression\ASG_002\execution.json
- Issue lịch sử cần đối soát: [{"url": "https://github.com/hotung9108/EnglishHub/issues/369", "relation": "existing_issue_scope", "githubState": "OPEN"}]
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-regression / ASG_003_CANCEL — Xóa bài có bài nộp: cancel

- Trạng thái: FAILED; loại runner: UI_WAIT_MISMATCH.
- Thời điểm: 2026-11-22T12:26:45.989Z; procedure SHA: b95be6fbf5445fb1ae4e5bed08730e3304460e6a2b10619f434dcf380574d1a5.
- Tiền điều kiện: Đăng nhập Giáo viên; vào lớp phụ trách
- Tái hiện: 1. Chuẩn bị dữ liệu và phiên riêng.
2. Xóa bài có bài nộp: cancel.
3. Kiểm tra kết quả, lưu bằng chứng và cleanup.
- Expected: Có cảnh báo dữ liệu bài nộp; Hủy giữ nguyên bài.
- Actual: TimeoutError: Missing action /^(Xóa bài tập|Xóa|Delete Assignment|Delete)$/i
Wait timed out after 10202ms
- Nguồn yêu cầu: UC011; quyết định: ["DEC-ASSIGNMENT-SOFT-DELETE"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-regression\ASG_003_CANCEL\execution.json
- Issue lịch sử cần đối soát: [{"url": "https://github.com/hotung9108/EnglishHub/issues/351", "relation": "existing_issue_scope", "githubState": "OPEN"}]
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-regression / ASG_003_CONFIRM — Xóa bài có bài nộp: confirm

- Trạng thái: FAILED; loại runner: UI_WAIT_MISMATCH.
- Thời điểm: 2026-11-22T12:27:04.240Z; procedure SHA: b95be6fbf5445fb1ae4e5bed08730e3304460e6a2b10619f434dcf380574d1a5.
- Tiền điều kiện: Đăng nhập Giáo viên; vào lớp phụ trách
- Tái hiện: 1. Chuẩn bị dữ liệu và phiên riêng.
2. Xóa bài có bài nộp: confirm.
3. Kiểm tra kết quả, lưu bằng chứng và cleanup.
- Expected: Xác nhận xóa mềm thành công; bài không còn trong danh sách lớp. Không bắt buộc GET chi tiết phải 404; kiểm bảo lưu kết quả riêng trong ASG_027_DELETE_HISTORY.
- Actual: TimeoutError: Missing action /^(Xóa bài tập|Xóa|Delete Assignment|Delete)$/i
Wait timed out after 10274ms
- Nguồn yêu cầu: UC011; quyết định: ["DEC-ASSIGNMENT-SOFT-DELETE"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-regression\ASG_003_CONFIRM\execution.json
- Issue lịch sử cần đối soát: [{"url": "https://github.com/hotung9108/EnglishHub/issues/351", "relation": "existing_issue_scope", "githubState": "OPEN"}]
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-regression / ASG_008_ABOVE — Biên ASG_008: max+1

- Trạng thái: FAILED; loại runner: ASSERTION_MISMATCH.
- Thời điểm: 2026-11-22T12:28:50.381Z; procedure SHA: b95be6fbf5445fb1ae4e5bed08730e3304460e6a2b10619f434dcf380574d1a5.
- Tiền điều kiện: Đăng nhập Giáo viên; vào lớp phụ trách
- Tái hiện: 1. Chuẩn bị dữ liệu và phiên riêng.
2. Biên ASG_008: max+1.
3. Kiểm tra kết quả, lưu bằng chứng và cleanup.
- Expected: Từ chối; không yêu cầu URL upload.
- Actual: AssertionError: Oversized audio must not be saved as an assignment
- Nguồn yêu cầu: UC012; quyết định: ["DEC-TEACHER-LISTENING-FILE-CAP"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-regression\ASG_008_ABOVE\execution.json
- Issue lịch sử cần đối soát: [{"url": "https://github.com/hotung9108/EnglishHub/issues/354", "relation": "related_validation_scope_not_confirmed_size_bug", "note": "Bình luận 21/11 loại hai ca dung lượng khỏi kết luận bug nội dung; cần xác minh MB/1024 trước.", "githubState": "OPEN"}]
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm / PM_MAN_001 — Lưu và sửa mã lớp Admin

- Trạng thái: FAILED; loại runner: ASSERTION_MISMATCH.
- Thời điểm: 2026-11-22T12:15:46.430Z; procedure SHA: 1bf596310b4057f2b5afe85a9289705a9e814db455a931fd75400ef064e945da.
- Tiền điều kiện: Admin; lớp riêng chưa có dữ liệu thật
- Tái hiện: Tạo lớp với mã tùy chỉnh riêng; tải lại; sửa sang mã mới; tải lại.
- Expected: Mã đã lưu và mã sửa được đọc lại đúng; không đổi dữ liệu lớp khác.
- Actual: AssertionError: Class creation must expose editable class code
- Nguồn yêu cầu: ; quyết định: ["DEC-CLASS-CODE-POLICY"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm\PM_MAN_001\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm / PM_MAN_002 — Giáo viên tùy chỉnh mã lớp

- Trạng thái: FAILED; loại runner: ASSERTION_MISMATCH.
- Thời điểm: 2026-11-22T12:15:53.140Z; procedure SHA: 1bf596310b4057f2b5afe85a9289705a9e814db455a931fd75400ef064e945da.
- Tiền điều kiện: Giáo viên được cấp quyền quản lý lớp riêng theo contract hiện hành
- Tái hiện: Mở thao tác tạo/sửa mã lớp được phép của giáo viên; lưu và tải lại.
- Expected: Mã được sửa trong đúng phạm vi quyền; không tự mở rộng quyền tạo lớp ngoài contract.
- Actual: AssertionError: Teacher must have an authorized class-code editing action
- Nguồn yêu cầu: ; quyết định: ["DEC-CLASS-CODE-POLICY"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm\PM_MAN_002\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm / PM_MAN_003 — Chặn mã lớp trùng toàn trường khi tạo

- Trạng thái: BLOCKED; loại runner: PREREQUISITE_OR_ORACLE.
- Thời điểm: 2026-11-22T12:15:58.204Z; procedure SHA: 1bf596310b4057f2b5afe85a9289705a9e814db455a931fd75400ef064e945da.
- Tiền điều kiện: Hai lớp riêng thuộc hai giáo viên; mã đầu đã tồn tại
- Tái hiện: Tạo lớp thứ hai khác tên nhưng cùng mã; ghi request/response; đọc lại danh sách.
- Expected: Báo trùng mã rõ; không tạo lớp trùng mã, không dùng trùng tên thay cho trùng mã.
- Actual: Blocked: Create/readback does not persist the custom classCode; uniqueness branch cannot be established with an unrecognized field
- Nguồn yêu cầu: ; quyết định: ["DEC-CLASS-CODE-POLICY"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm\PM_MAN_003\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm / PM_MAN_004 — Chặn mã lớp trùng khi sửa

- Trạng thái: BLOCKED; loại runner: PREREQUISITE_OR_ORACLE.
- Thời điểm: 2026-11-22T12:16:01.442Z; procedure SHA: 1bf596310b4057f2b5afe85a9289705a9e814db455a931fd75400ef064e945da.
- Tiền điều kiện: Hai lớp riêng có hai mã khác nhau
- Tái hiện: Sửa lớp B thành mã lớp A; lưu; tải lại cả hai.
- Expected: Báo lỗi trùng mã; hai lớp giữ dữ liệu trước thao tác.
- Actual: Blocked: Class API readback does not expose persisted class codes
- Nguồn yêu cầu: ; quyết định: ["DEC-CLASS-CODE-POLICY"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm\PM_MAN_004\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm / PM_MAN_005 — Bảo vệ mã học viên khỏi sửa payload

- Trạng thái: BLOCKED; loại runner: PREREQUISITE_OR_ORACLE.
- Thời điểm: 2026-11-22T12:16:04.407Z; procedure SHA: 1bf596310b4057f2b5afe85a9289705a9e814db455a931fd75400ef064e945da.
- Tiền điều kiện: Hai học viên riêng đã có mã STU
- Tái hiện: Ghi mã và ID trước; dùng đúng endpoint cập nhật hồ sơ, gửi mã của học viên khác; đọc lại.
- Expected: Không thay đổi mã do người dùng gửi; không gây trùng mã. Không tự bắt một HTTP cụ thể khi PM chưa chốt.
- Actual: Blocked: Dedicated accounts have no generated student code; cannot claim verification of immutable STU code
- Nguồn yêu cầu: ; quyết định: ["DEC-STUDENT-CODE-AUTO"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm\PM_MAN_005\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm / PM_MAN_006 — Tìm học viên ngoài 100 bản ghi theo tên

- Trạng thái: FAILED; loại runner: UI_WAIT_MISMATCH.
- Thời điểm: 2026-11-22T12:16:06.816Z; procedure SHA: 1bf596310b4057f2b5afe85a9289705a9e814db455a931fd75400ef064e945da.
- Tiền điều kiện: Tập dữ liệu riêng >100; biết thứ tự API và học viên mục tiêu ngoài trang đầu
- Tái hiện: Mở picker; tìm theo tên; lưu network; chọn đúng mục tiêu và đọc roster.
- Expected: Request tìm server với tên; tìm được đúng ID ngoài trang đầu; thêm đúng người.
- Actual: TimeoutError: Picker must issue server search for the exact keyword
Wait timed out after 8212ms
- Nguồn yêu cầu: ; quyết định: ["DEC-STUDENT-PICKER-PM"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm\PM_MAN_006\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm / PM_MAN_008 — Tìm học viên ngoài 100 bản ghi theo mã STU

- Trạng thái: BLOCKED; loại runner: PREREQUISITE_OR_ORACLE.
- Thời điểm: 2026-11-22T12:17:15.995Z; procedure SHA: 1bf596310b4057f2b5afe85a9289705a9e814db455a931fd75400ef064e945da.
- Tiền điều kiện: Tập dữ liệu riêng >100; có mã thật hệ thống sinh
- Tái hiện: Tìm mã STU; kiểm request server và kết quả đúng ID.
- Expected: Tìm server theo mã, không chỉ lọc danh sách 100 đã tải.
- Actual: Blocked: Generated STU code unavailable in user readback
- Nguồn yêu cầu: ; quyết định: ["DEC-STUDENT-PICKER-PM"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm\PM_MAN_008\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm / PM_MAN_009 — Debounce 300ms của picker

- Trạng thái: BLOCKED; loại runner: PREREQUISITE_OR_ORACLE.
- Thời điểm: 2026-11-22T12:17:18.211Z; procedure SHA: 1bf596310b4057f2b5afe85a9289705a9e814db455a931fd75400ef064e945da.
- Tiền điều kiện: DevTools network ghi thời điểm gõ và request; giữ nguyên cấu hình client
- Tái hiện: Gõ nhanh nhiều ký tự; dừng; đối chiếu chuỗi nhập và thời điểm request. Lặp vài lần để tách độ trễ mạng.
- Expected: Debounce cấu hình 300ms; không gửi mỗi phím. Không ép thời gian mạng đúng tuyệt đối 300ms.
- Actual: Blocked: Observed debouncing; exact 300ms configuration still requires confirmation from deployed source
- Nguồn yêu cầu: ; quyết định: ["DEC-STUDENT-PICKER-PM"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm\PM_MAN_009\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm / PM_MAN_010 — Pagination hoặc infinite scroll của picker

- Trạng thái: FAILED; loại runner: ASSERTION_MISMATCH.
- Thời điểm: 2026-11-22T12:17:23.756Z; procedure SHA: 1bf596310b4057f2b5afe85a9289705a9e814db455a931fd75400ef064e945da.
- Tiền điều kiện: Danh sách >100 bản ghi riêng
- Tái hiện: Đi qua trang/cuộn đến các mục sau100; kiểm network, ID và chọn học viên cuối.
- Expected: Có một trong hai cách; không cắt mất dữ liệu hoặc tải payload không giới hạn.
- Actual: AssertionError: Picker must reach a dedicated student outside the initial 100 via paging or infinite scroll
- Nguồn yêu cầu: ; quyết định: ["DEC-STUDENT-PICKER-PM"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm\PM_MAN_010\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm / PM_MAN_011 — Lịch sử điểm còn trong sổ điểm sau xóa mềm

- Trạng thái: FAILED; loại runner: UI_WAIT_MISMATCH.
- Thời điểm: 2026-11-22T12:17:28.786Z; procedure SHA: 1bf596310b4057f2b5afe85a9289705a9e814db455a931fd75400ef064e945da.
- Tiền điều kiện: Bài riêng đã chấm7/10; lưu ID bài nộp và ảnh điểm trước xóa
- Tái hiện: Xóa mềm; mở sổ điểm giáo viên, lịch sử học viên và báo cáo có hỗ trợ; đối chiếu ID/điểm.
- Expected: Điểm và kết quả cũ được bảo lưu; không chỉ dựa trên GET grading còn200.
- Actual: TimeoutError: Expected visible text /SEL1795349738101d97e33-WRITING-ee618bf00a/
Wait timed out after 10011ms
- Nguồn yêu cầu: ; quyết định: ["DEC-ASSIGNMENT-SOFT-DELETE"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm\PM_MAN_011\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm / PM_MAN_012 — Điểm chính thang10 trên sổ điểm giáo viên

- Trạng thái: FAILED; loại runner: ASSERTION_MISMATCH.
- Thời điểm: 2026-11-22T12:18:01.948Z; procedure SHA: 1bf596310b4057f2b5afe85a9289705a9e814db455a931fd75400ef064e945da.
- Tiền điều kiện: Bài Reading thô17/20, điểm chuẩn8.5/10
- Tái hiện: Mở sổ điểm, đối chiếu điểm chính và phần điểm thô; chụp giao diện.
- Expected: 8.5/10 là điểm chính nổi bật; điểm thô chỉ phụ theo một cách PM cho phép.
- Actual: AssertionError: Expected normalized 8.5/10 score must be visible for this dedicated 17/20 fixture
- Nguồn yêu cầu: ; quyết định: ["DEC-SCORE-DISPLAY-TEN"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm\PM_MAN_012\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm / PM_MAN_013 — Điểm chính thang10 trên bảng điểm học viên

- Trạng thái: BLOCKED; loại runner: PREREQUISITE_OR_ORACLE.
- Thời điểm: 2026-11-22T12:18:26.008Z; procedure SHA: 1bf596310b4057f2b5afe85a9289705a9e814db455a931fd75400ef064e945da.
- Tiền điều kiện: Cùng bài thô17/20 và chuẩn8.5/10
- Tái hiện: Học viên mở bảng điểm; đối chiếu ID bài, điểm và cách hiển thị.
- Expected: Điểm chính8.5/10, điểm thô phụ hoặc trong chi tiết.
- Actual: Blocked: Normalized value visible; visual prominence and raw-score hierarchy require screenshot review before acceptance
- Nguồn yêu cầu: ; quyết định: ["DEC-SCORE-DISPLAY-TEN"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm\PM_MAN_013\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm / PM_MAN_014 — Điểm chính thang10 trên báo cáo Admin

- Trạng thái: BLOCKED; loại runner: PREREQUISITE_OR_ORACLE.
- Thời điểm: 2026-11-22T12:18:29.213Z; procedure SHA: 1bf596310b4057f2b5afe85a9289705a9e814db455a931fd75400ef064e945da.
- Tiền điều kiện: Admin xem báo cáo lớp riêng có bài thô17/20
- Tái hiện: Mở báo cáo; đối chiếu điểm chuẩn và điểm thô.
- Expected: Điểm chính8.5/10; không tự cấm điểm thô trong trang chi tiết.
- Actual: Blocked: Cannot isolate this class in admin report; global average is not a 17/20 fixture oracle
- Nguồn yêu cầu: ; quyết định: ["DEC-SCORE-DISPLAY-TEN"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm\PM_MAN_014\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm / PM_MAN_015 — Điểm chính thang10 trên kết quả bài nộp

- Trạng thái: FAILED; loại runner: ASSERTION_MISMATCH.
- Thời điểm: 2026-11-22T12:18:31.931Z; procedure SHA: 1bf596310b4057f2b5afe85a9289705a9e814db455a931fd75400ef064e945da.
- Tiền điều kiện: Học viên đã có bài thô17/20
- Tái hiện: Mở đúng trang kết quả bài nộp, đối chiếu với phép tính17/20*10.
- Expected: Hiển thị điểm chuẩn8.5/10 nổi bật; raw score chỉ phụ.
- Actual: AssertionError: Expected normalized 8.5/10 score must be visible for this dedicated 17/20 fixture
- Nguồn yêu cầu: ; quyết định: ["DEC-SCORE-DISPLAY-TEN"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm\PM_MAN_015\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm / PM_MAN_016 — Lọc ngày thực sự thay đổi đúng tập bài/điểm

- Trạng thái: FAILED; loại runner: ASSERTION_MISMATCH.
- Thời điểm: 2026-11-22T12:18:34.954Z; procedure SHA: 1bf596310b4057f2b5afe85a9289705a9e814db455a931fd75400ef064e945da.
- Tiền điều kiện: Lớp riêng có bài trong và ngoài khoảng; lưu rõ ngày trường API dùng để lọc
- Tái hiện: Mở sổ điểm; ghi mặc định; chọn khoảng; đối chiếu ID hiển thị; Reset.
- Expected: Lọc đúng khoảng và Reset trả toàn bộ. Mặc định toàn bộ hoặc30ngày khi lớp nhiều bài đều được PM cho phép. Nếu chưa rõ dùng ngày giao/nộp/chấm, ghi mapping đã xác minh từ API/UI, không đoán. Không ghi PASS chỉ vì thấy2input.
- Actual: AssertionError: Date-range controls required

0 !== 2

- Nguồn yêu cầu: ; quyết định: ["DEC-GRADEBOOK-DATE-RANGE"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm\PM_MAN_016\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm-retest / PM_MAN_001 — Lưu và sửa mã lớp Admin

- Trạng thái: FAILED; loại runner: ASSERTION_MISMATCH.
- Thời điểm: 2026-11-22T12:21:49.402Z; procedure SHA: b581baf414a4998a3f622ce602890e3b3fcf4f8d6a6e33c80a42713e720a8f3a.
- Tiền điều kiện: Admin; lớp riêng chưa có dữ liệu thật
- Tái hiện: Tạo lớp với mã tùy chỉnh riêng; tải lại; sửa sang mã mới; tải lại.
- Expected: Mã đã lưu và mã sửa được đọc lại đúng; không đổi dữ liệu lớp khác.
- Actual: AssertionError: Expected values to be strictly equal:
+ actual - expected

+ undefined
- 'SEL1795350099729c06519-A'

- Nguồn yêu cầu: ; quyết định: ["DEC-CLASS-CODE-POLICY"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm-retest\PM_MAN_001\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm-retest / PM_MAN_010 — Pagination hoặc infinite scroll của picker

- Trạng thái: FAILED; loại runner: ASSERTION_MISMATCH.
- Thời điểm: 2026-11-22T12:23:07.580Z; procedure SHA: b581baf414a4998a3f622ce602890e3b3fcf4f8d6a6e33c80a42713e720a8f3a.
- Tiền điều kiện: Danh sách >100 bản ghi riêng
- Tái hiện: Đi qua trang/cuộn đến các mục sau100; kiểm network, ID và chọn học viên cuối.
- Expected: Có một trong hai cách; không cắt mất dữ liệu hoặc tải payload không giới hạn.
- Actual: AssertionError: Picker must reach a dedicated student outside the initial 100 via paging or infinite scroll
- Nguồn yêu cầu: ; quyết định: ["DEC-STUDENT-PICKER-PM"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm-retest\PM_MAN_010\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm-retest / PM_MAN_011 — Lịch sử điểm còn trong sổ điểm sau xóa mềm

- Trạng thái: FAILED; loại runner: ASSERTION_MISMATCH.
- Thời điểm: 2026-11-22T12:23:12.087Z; procedure SHA: b581baf414a4998a3f622ce602890e3b3fcf4f8d6a6e33c80a42713e720a8f3a.
- Tiền điều kiện: Bài riêng đã chấm7/10; lưu ID bài nộp và ảnh điểm trước xóa
- Tái hiện: Xóa mềm; mở sổ điểm giáo viên, lịch sử học viên và báo cáo có hỗ trợ; đối chiếu ID/điểm.
- Expected: Điểm và kết quả cũ được bảo lưu; không chỉ dựa trên GET grading còn200.
- Actual: AssertionError: Teacher gradebook must retain the original 7/10 result
- Nguồn yêu cầu: ; quyết định: ["DEC-ASSIGNMENT-SOFT-DELETE"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm-retest\PM_MAN_011\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm-retest / PM_MAN_012 — Điểm chính thang10 trên sổ điểm giáo viên

- Trạng thái: FAILED; loại runner: ASSERTION_MISMATCH.
- Thời điểm: 2026-11-22T12:23:40.859Z; procedure SHA: b581baf414a4998a3f622ce602890e3b3fcf4f8d6a6e33c80a42713e720a8f3a.
- Tiền điều kiện: Bài Reading thô17/20, điểm chuẩn8.5/10
- Tái hiện: Mở sổ điểm, đối chiếu điểm chính và phần điểm thô; chụp giao diện.
- Expected: 8.5/10 là điểm chính nổi bật; điểm thô chỉ phụ theo một cách PM cho phép.
- Actual: AssertionError: Dedicated 17/20 result row must show normalized 8.5/10; a matching dashboard average is insufficient
- Nguồn yêu cầu: ; quyết định: ["DEC-SCORE-DISPLAY-TEN"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm-retest\PM_MAN_012\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm-retest / PM_MAN_013 — Điểm chính thang10 trên bảng điểm học viên

- Trạng thái: FAILED; loại runner: ASSERTION_MISMATCH.
- Thời điểm: 2026-11-22T12:24:03.843Z; procedure SHA: b581baf414a4998a3f622ce602890e3b3fcf4f8d6a6e33c80a42713e720a8f3a.
- Tiền điều kiện: Cùng bài thô17/20 và chuẩn8.5/10
- Tái hiện: Học viên mở bảng điểm; đối chiếu ID bài, điểm và cách hiển thị.
- Expected: Điểm chính8.5/10, điểm thô phụ hoặc trong chi tiết.
- Actual: AssertionError: Dedicated 17/20 result row must show normalized 8.5/10; a matching dashboard average is insufficient
- Nguồn yêu cầu: ; quyết định: ["DEC-SCORE-DISPLAY-TEN"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm-retest\PM_MAN_013\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm-retest / PM_MAN_014 — Điểm chính thang10 trên báo cáo Admin

- Trạng thái: FAILED; loại runner: ASSERTION_MISMATCH.
- Thời điểm: 2026-11-22T12:24:07.597Z; procedure SHA: b581baf414a4998a3f622ce602890e3b3fcf4f8d6a6e33c80a42713e720a8f3a.
- Tiền điều kiện: Admin xem báo cáo lớp riêng có bài thô17/20
- Tái hiện: Mở báo cáo; đối chiếu điểm chuẩn và điểm thô.
- Expected: Điểm chính8.5/10; không tự cấm điểm thô trong trang chi tiết.
- Actual: AssertionError: Dedicated 17/20 result row must show normalized 8.5/10; a matching dashboard average is insufficient
- Nguồn yêu cầu: ; quyết định: ["DEC-SCORE-DISPLAY-TEN"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm-retest\PM_MAN_014\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.

## acceptance-20261122-pm-retest / PM_MAN_015 — Điểm chính thang10 trên kết quả bài nộp

- Trạng thái: FAILED; loại runner: ASSERTION_MISMATCH.
- Thời điểm: 2026-11-22T12:24:10.775Z; procedure SHA: b581baf414a4998a3f622ce602890e3b3fcf4f8d6a6e33c80a42713e720a8f3a.
- Tiền điều kiện: Học viên đã có bài thô17/20
- Tái hiện: Mở đúng trang kết quả bài nộp, đối chiếu với phép tính17/20*10.
- Expected: Hiển thị điểm chuẩn8.5/10 nổi bật; raw score chỉ phụ.
- Actual: AssertionError: Dedicated 17/20 result row must show normalized 8.5/10; a matching dashboard average is insufficient
- Nguồn yêu cầu: ; quyết định: ["DEC-SCORE-DISPLAY-TEN"].
- Bằng chứng: D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\acceptance-20261122-pm-retest\PM_MAN_015\execution.json
- Issue lịch sử cần đối soát: []
- Mức độ lỗi và người xử lý: chờ triage theo ảnh/network; không suy từ priority của case.
