# Kiểm toán ngữ nghĩa 35 use case — EnglishHub

Ngày: 30/11/2026. HEAD: `fb6c719d27aebb1607a098c497bd2de9cf845123`. Qase snapshot: `2026-11-30T12:50:56.511Z`.

## Phương pháp và giới hạn

Đọc SRS cuối21/11, sổ quyết định approved.json, mã Selenium và helper. Đánh giá assertion thực tế, không dùng số lượng ca để suy độ phủ. JSON kèm SRS nguyên văn, decisions, case/Qase IDs, nguồn dòng và trích assertion.

**covered**: có assertion cho phạm vi nêu trong ô; **partial**: thiếu nhánh hoặc oracle; **gap**: chưa thấy assertion trong Selenium hiện hành; **not_applicable**: SRS không có hành vi riêng. Covered không đồng nghĩa phủ mọi dữ liệu hoặc runtime PASS. Không chuyển số facet thành phần trăm hoàn thành sản phẩm.

Tổng175 facet: {'covered': 110, 'partial': 58, 'not_applicable': 5, 'gap': 2}. Đây là phân loại thiết kế; execution trong nghiên cứu này đều NOT_REEXECUTED.

## Ma trận 35 UC

| UC | Tên | Chính | Phụ | Quyền | Trạng thái | Hậu điều kiện |
|---|---|---|---|---|---|---|
| UC001 | Đăng nhập | covered | covered | partial | covered | covered |
| UC002 | Đăng xuất | covered | covered | partial | covered | covered |
| UC003 | Quản lý tài khoản cá nhân | covered | partial | partial | covered | covered |
| UC004 | Quản lý tài khoản người dùng | partial | covered | partial | covered | covered |
| UC005 | Phân quyền người dùng | covered | partial | partial | covered | covered |
| UC006 | Quản lý giáo viên | partial | covered | partial | covered | partial |
| UC007 | Quản lý học viên | covered | partial | partial | not_applicable | covered |
| UC008 | Quản lý lớp học | partial | partial | gap | covered | covered |
| UC009 | Quản lý thành viên lớp học | covered | covered | partial | covered | covered |
| UC010 | Xem danh sách lớp học | covered | covered | covered | not_applicable | covered |
| UC011 | Quản lý bài tập | partial | covered | partial | covered | covered |
| UC012 | Tạo bài tập | partial | covered | partial | covered | partial |
| UC013 | Mởbài tập | covered | covered | covered | covered | covered |
| UC014 | Khóa bài tập | covered | covered | covered | covered | covered |
| UC015 | Xem bài tập | covered | partial | covered | covered | covered |
| UC016 | Làm bài tập viết | partial | covered | partial | partial | covered |
| UC017 | Làm bài tập nói | covered | covered | partial | covered | covered |
| UC018 | Làm bài tập đọc | covered | covered | partial | covered | covered |
| UC019 | Làm bài tập nghe | covered | gap | partial | covered | covered |
| UC020 | Xem lại bài làm | partial | covered | partial | covered | covered |
| UC021 | Nộp bài tập | partial | covered | covered | covered | covered |
| UC022 | Quản lý lần làm và làm lại bài | partial | covered | partial | covered | covered |
| UC023 | Xem trạng thái bài làm | covered | covered | partial | covered | covered |
| UC024 | Chấm bài thủcông | partial | covered | covered | covered | covered |
| UC025 | Hỗtrợchấm chữa bài viết bằng AI | partial | covered | partial | covered | covered |
| UC026 | Hỗtrợchấm chữa bài nói bằng AI | partial | covered | partial | covered | covered |
| UC027 | Chấm bài đọc | partial | not_applicable | partial | covered | covered |
| UC028 | Chấm bài nghe | partial | not_applicable | partial | partial | covered |
| UC029 | Xem điểm số | partial | covered | partial | covered | partial |
| UC030 | Quản lý điểm số | covered | covered | covered | covered | covered |
| UC031 | Xem kết quảhọc tập | partial | covered | covered | covered | partial |
| UC032 | Xem bài chữa | partial | covered | covered | covered | covered |
| UC033 | Xem và đánh giá kết quảhọc viên | partial | covered | covered | covered | covered |
| UC034 | Theo dõi tiến độhọc tập | partial | partial | partial | covered | partial |
| UC035 | Xem báo cáo và thống kê học tập | partial | covered | partial | not_applicable | partial |

## UC001 — Đăng nhập

Căn cứ: SRS PDF trang 19; quyết định: DEC-AUTH-EMAIL-SPACE, DEC-AUTH-CONTENT-TYPE, DEC-LOCKED-LOGIN, SRS-UC001, DEC-IDENTITY-EMAIL-USERCODE.

- **main: covered.** Đăng nhập ba vai trò, dashboard và danh tính API qua successful/identity. Nguồn: `LOGIN_001` (EAM-4819) — `test/selenium/cases/01-auth-profile/uc001/auth.cases.js:56`; `LOGIN_023` (EAM-4841) — `test/selenium/cases/01-auth-profile/uc001/auth.cases.js:186`; `LOGIN_024` (EAM-4842) — `test/selenium/cases/01-auth-profile/uc001/auth.cases.js:187`.
- **alternative: covered.** Sai thông tin, tài khoản khóa và nhập lại có kiểm lỗi/không token; sửa đúng cùng form kiểm Student. Nguồn: `LOGIN_002` (EAM-4820) — `test/selenium/cases/01-auth-profile/uc001/auth.cases.js:57`; `LOGIN_004` (EAM-4822) — `test/selenium/cases/01-auth-profile/uc001/auth.cases.js:81`; `LOGIN_026_STUDENT` (EAM-5145) — `test/selenium/cases/01-auth-profile/uc001/auth.cases.js:53`; `LOGIN_028_LOCKED_TEACHER` (EAM-5146) — `test/selenium/cases/01-auth-profile/uc001/auth.cases.js:54`; `LOGIN_028_LOCKED_ADMIN` (EAM-5147) — `test/selenium/cases/01-auth-profile/uc001/auth.cases.js:55`.
- **permission: partial.** Có chặn admin API và IDOR; chưa là ma trận tất cả tài nguyên sau login. Nguồn: `RBAC_008_TEACHER` (EAM-5169) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:42`; `RBAC_008_STUDENT` (EAM-5170) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:43`; `RBAC_005` (EAM-4878) — `test/selenium/cases/02-users-permissions/uc005/student-attempts.cases.js:16`.
- **state: covered.** ACTIVE giữ phiên sau reload, LOCKED bị từ chối. Nguồn: `LOGIN_022` (EAM-4840) — `test/selenium/cases/01-auth-profile/uc001/auth.cases.js:185`; `LOGIN_004` (EAM-4822) — `test/selenium/cases/01-auth-profile/uc001/auth.cases.js:81`.
- **postcondition: covered.** identity đọc /users/me, assert đúng email/id/role. Nguồn: `LOGIN_001` (EAM-4819) — `test/selenium/cases/01-auth-profile/uc001/auth.cases.js:56`.

## UC002 — Đăng xuất

Căn cứ: SRS PDF trang 22; quyết định: DEC-LOGOUT-REFRESH, DEC-LOGOUT-NO-TOAST, SRS-UC002.

- **main: covered.** Logout ba vai trò về login và xóa token. Nguồn: `LOGOUT_001` (EAM-4844) — `test/selenium/cases/01-auth-profile/uc002/auth.cases.js:45`; `LOGOUT_006_TEACHER` (EAM-5148) — `test/selenium/cases/01-auth-profile/uc002/auth.cases.js:39`; `LOGOUT_006_STUDENT` (EAM-5149) — `test/selenium/cases/01-auth-profile/uc002/auth.cases.js:40`.
- **alternative: covered.** Phiên hết hạn được chuyển login. Nguồn: `LOGOUT_004` (EAM-4847) — `test/selenium/cases/01-auth-profile/uc002/auth.cases.js:75`.
- **permission: partial.** Tab khác bị 401/403, refresh admin bị thu hồi; chưa đủ mọi endpoint/role. Nguồn: `LOGOUT_005` (EAM-4848) — `test/selenium/cases/01-auth-profile/uc002/auth.cases.js:94`; `LOGOUT_007_ADMIN` (EAM-5150) — `test/selenium/cases/01-auth-profile/uc002/auth.cases.js:41`.
- **state: covered.** Back không khôi phục phiên, refresh cũ không tạo token. Nguồn: `LOGOUT_003` (EAM-4846) — `test/selenium/cases/01-auth-profile/uc002/auth.cases.js:66`; `LOGOUT_007_ADMIN` (EAM-5150) — `test/selenium/cases/01-auth-profile/uc002/auth.cases.js:41`.
- **postcondition: covered.** Storage/cookie sạch, refresh cũ không tạo phiên mới. Nguồn: `LOGOUT_002` (EAM-4845) — `test/selenium/cases/01-auth-profile/uc002/auth.cases.js:58`; `LOGOUT_007_ADMIN` (EAM-5150) — `test/selenium/cases/01-auth-profile/uc002/auth.cases.js:41`.

## UC003 — Quản lý tài khoản cá nhân

Căn cứ: SRS PDF trang 24; quyết định: DEC-NAME-LENGTH, DEC-PASSWORD-COMPLEXITY, DEC-PHONE-VALIDATION, DEC-PHONE-MAX20, SRS-UC003, DEC-PASSWORD-NO-REUSE.

- **main: covered.** Sửa tên/đổi mật khẩu có readback; hồ sơ các role có kiểm. Nguồn: `PROF_002` (EAM-4850) — `test/selenium/cases/01-auth-profile/uc003/profile.cases.js:86`; `PROF_007` (EAM-4855) — `test/selenium/cases/01-auth-profile/uc003/profile.cases.js:122`; `PROF_015_TEACHER` (EAM-5158) — `test/selenium/cases/01-auth-profile/uc003/profile.cases.js:72`; `PROF_015_STUDENT` (EAM-5159) — `test/selenium/cases/01-auth-profile/uc003/profile.cases.js:73`.
- **alternative: partial.** Lỗi mật khẩu giữ form/đăng nhập cũ; chưa so nguyên giá trị mọi ô form lỗi. Nguồn: `PROF_008` (EAM-4856) — `test/selenium/cases/01-auth-profile/uc003/profile.cases.js:133`; `PROF_009` (EAM-4857) — `test/selenium/cases/01-auth-profile/uc003/profile.cases.js:136`; `PROF_011` (EAM-4859) — `test/selenium/cases/01-auth-profile/uc003/profile.cases.js:144`; `PROF_012` (EAM-4860) — `test/selenium/cases/01-auth-profile/uc003/profile.cases.js:153`.
- **permission: partial.** Kiểm hồ sơ chính chủ; chưa thử sửa hồ sơ người khác qua API. Nguồn: `PROF_015_TEACHER` (EAM-5158) — `test/selenium/cases/01-auth-profile/uc003/profile.cases.js:72`; `PROF_015_STUDENT` (EAM-5159) — `test/selenium/cases/01-auth-profile/uc003/profile.cases.js:73`.
- **state: covered.** Mật khẩu mới hoạt động, mật khẩu cũ bị từ chối; reuse không đổi mật khẩu. Nguồn: `PROF_007` (EAM-4855) — `test/selenium/cases/01-auth-profile/uc003/profile.cases.js:122`; `PROF_012` (EAM-4860) — `test/selenium/cases/01-auth-profile/uc003/profile.cases.js:153`.
- **postcondition: covered.** Tên lưu đúng API, phone sai không ghi đè dữ liệu hợp lệ. Nguồn: `PROF_002` (EAM-4850) — `test/selenium/cases/01-auth-profile/uc003/profile.cases.js:86`; `PROF_005` (EAM-4853) — `test/selenium/cases/01-auth-profile/uc003/profile.cases.js:107`.

## UC004 — Quản lý tài khoản người dùng

Căn cứ: SRS PDF trang 27; quyết định: DEC-NAME-LENGTH, DEC-PASSWORD-COMPLEXITY, DEC-ADMIN-RESET, DEC-ADMIN-ROLE, DEC-ACCOUNT-SEARCH, SRS-UC004, DEC-IDENTITY-EMAIL-USERCODE, DEC-STUDENT-CODE-AUTO.

- **main: partial.** Có tạo/sửa/khóa/mở; reset theo DEC-ADMIN-RESET chưa có Selenium riêng. Nguồn: `USER_005` (EAM-4865) — `test/selenium/cases/02-users-permissions/uc004/admin-accounts.cases.js:70`; `USER_009` (EAM-4869) — `test/selenium/cases/02-users-permissions/uc004/admin-accounts.cases.js:102`; `USER_011` (EAM-4871) — `test/selenium/cases/02-users-permissions/uc004/admin-accounts.cases.js:119`; `USER_012` (EAM-4872) — `test/selenium/cases/02-users-permissions/uc004/admin-accounts.cases.js:128`.
- **alternative: covered.** Trùng email và Hủy giữ dữ liệu cũ hoặc không tạo mới. Nguồn: `USER_006` (EAM-4866) — `test/selenium/cases/02-users-permissions/uc004/admin-accounts.cases.js:79`; `USER_010_CREATE` (EAM-5009) — `test/selenium/cases/02-users-permissions/uc004/admin-accounts.cases.js:110`; `USER_010_EDIT` (EAM-5010) — `test/selenium/cases/02-users-permissions/uc004/admin-accounts.cases.js:110`; `USER_015_CANCEL_LOCK` (EAM-5162) — `test/selenium/cases/02-users-permissions/uc004/admin-accounts.cases.js:43`; `USER_015_CANCEL_UNLOCK` (EAM-5163) — `test/selenium/cases/02-users-permissions/uc004/admin-accounts.cases.js:44`.
- **permission: partial.** Có chặn đọc directory non-admin; chưa đủ mọi mutation quản trị. Nguồn: `RBAC_008_TEACHER` (EAM-5169) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:42`; `RBAC_008_STUDENT` (EAM-5170) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:43`.
- **state: covered.** Khóa cấm login, mở khóa login đúng người dùng. Nguồn: `USER_011` (EAM-4871) — `test/selenium/cases/02-users-permissions/uc004/admin-accounts.cases.js:119`; `USER_012` (EAM-4872) — `test/selenium/cases/02-users-permissions/uc004/admin-accounts.cases.js:128`.
- **postcondition: covered.** Tên sau reload và vai trò tạo đúng API. Nguồn: `USER_009` (EAM-4869) — `test/selenium/cases/02-users-permissions/uc004/admin-accounts.cases.js:102`; `USER_014_ADMIN` (EAM-5161) — `test/selenium/cases/02-users-permissions/uc004/admin-accounts.cases.js:42`.

## UC005 — Phân quyền người dùng

Căn cứ: SRS PDF trang 30; quyết định: DEC-ADMIN-ROLE, SRS-UC005.

- **main: covered.** Đổi vai trò và /users/me ở phiên tiếp theo. Nguồn: `RBAC_001` (EAM-4874) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:47`; `RBAC_007_TEACHER_ADMIN` (EAM-5166) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:40`; `RBAC_007_ADMIN_STUDENT` (EAM-5168) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:41`.
- **alternative: partial.** Self-demotion bị disabled UI; chưa cưỡng ép API và kiểm vai trò không đổi. Nguồn: `RBAC_002` (EAM-4875) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:56`.
- **permission: partial.** Có URL/API/IDOR điển hình; chưa ma trận toàn endpoint. Nguồn: `RBAC_003` (EAM-4876) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:60`; `RBAC_004` (EAM-4877) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:63`; `RBAC_005` (EAM-4878) — `test/selenium/cases/02-users-permissions/uc005/student-attempts.cases.js:16`; `RBAC_008_TEACHER` (EAM-5169) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:42`; `RBAC_008_STUDENT` (EAM-5170) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:43`.
- **state: covered.** Phiên mới có role đích sau chuyển. Nguồn: `RBAC_007_TEACHER_ADMIN` (EAM-5166) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:40`; `RBAC_007_ADMIN_STUDENT` (EAM-5168) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:41`.
- **postcondition: covered.** HTTP200 và danh tính/role đích đúng. Nguồn: `RBAC_007_TEACHER_ADMIN` (EAM-5166) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:40`.

## UC006 — Quản lý giáo viên

Căn cứ: SRS PDF trang 33; quyết định: DEC-NAME-LENGTH, SRS-UC006.

- **main: partial.** Tạo/xem/khóa có kiểm; thiếu cập nhật thông tin giảng dạy theo bước3 SRS. Nguồn: `TCHR_001` (EAM-4880) — `test/selenium/cases/02-users-permissions/uc006/admin-teachers.cases.js:35`; `TCHR_002` (EAM-4881) — `test/selenium/cases/02-users-permissions/uc006/admin-teachers.cases.js:36`; `TCHR_006` (EAM-5172) — `test/selenium/cases/02-users-permissions/uc006/admin-teachers.cases.js:31`; `TCHR_004_LOCK` (EAM-5018) — `test/selenium/cases/02-users-permissions/uc006/admin-teachers.cases.js:55`.
- **alternative: covered.** Thiếu bắt buộc/trùng email báo lỗi và không tạo tài khoản. Nguồn: `TCHR_003_NAME` (EAM-5015) — `test/selenium/cases/02-users-permissions/uc006/admin-teachers.cases.js:46`; `TCHR_003_EMAIL` (EAM-5016) — `test/selenium/cases/02-users-permissions/uc006/admin-teachers.cases.js:46`; `TCHR_003_DUPLICATE` (EAM-5017) — `test/selenium/cases/02-users-permissions/uc006/admin-teachers.cases.js:46`.
- **permission: partial.** Directory admin được bảo vệ; chưa thử mutation hồ sơ giáo viên bằng non-admin. Nguồn: `RBAC_008_TEACHER` (EAM-5169) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:42`; `RBAC_008_STUDENT` (EAM-5170) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:43`.
- **state: covered.** Status API và khả năng login đổi tương ứng. Nguồn: `TCHR_004_LOCK` (EAM-5018) — `test/selenium/cases/02-users-permissions/uc006/admin-teachers.cases.js:55`; `TCHR_004_UNLOCK` (EAM-5019) — `test/selenium/cases/02-users-permissions/uc006/admin-teachers.cases.js:55`.
- **postcondition: partial.** Tạo/đọc có kiểm; phần cập nhật chuyên môn chưa có oracle. Nguồn: `TCHR_002` (EAM-4881) — `test/selenium/cases/02-users-permissions/uc006/admin-teachers.cases.js:36`; `TCHR_006` (EAM-5172) — `test/selenium/cases/02-users-permissions/uc006/admin-teachers.cases.js:31`.

## UC007 — Quản lý học viên

Căn cứ: SRS PDF trang 36; quyết định: DEC-NAME-LENGTH, DEC-STUDENT-PICKER-PAGING, DEC-ACCOUNT-SEARCH, SRS-UC007, DEC-IDENTITY-EMAIL-USERCODE, DEC-STUDENT-CODE-AUTO.

- **main: covered.** Tạo và sửa tên qua wizard/UI, đọc API sau reload. Nguồn: `STDT_001` (EAM-4884) — `test/selenium/cases/02-users-permissions/uc007/admin-students.cases.js:69`; `STDT_003` (EAM-4886) — `test/selenium/cases/02-users-permissions/uc007/admin-students.cases.js:71`.
- **alternative: partial.** Trùng email và mã tự sinh có kiểm; chưa kiểm collision code qua API. PM yêu cầu mã chỉ đọc thay nhập tay. Nguồn: `STDT_002` (EAM-4885) — `test/selenium/cases/02-users-permissions/uc007/admin-students.cases.js:70`; `STDT_008_CODE_GENERATED` (EAM-5208) — `test/selenium/cases/02-users-permissions/uc007/pm-decisions.cases.js:19`.
- **permission: partial.** Guard admin chung; chưa đủ mutation student-profile non-admin. Nguồn: `RBAC_008_TEACHER` (EAM-5169) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:42`; `RBAC_008_STUDENT` (EAM-5170) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:43`.
- **state: not_applicable.** UC007 không quy định lifecycle riêng; khóa tài khoản ở UC004.
- **postcondition: covered.** Tên sau sửa và mã STD sáu chữ số/uniqueness có kiểm. Nguồn: `STDT_003` (EAM-4886) — `test/selenium/cases/02-users-permissions/uc007/admin-students.cases.js:71`; `STDT_008_CODE_GENERATED` (EAM-5208) — `test/selenium/cases/02-users-permissions/uc007/pm-decisions.cases.js:19`.

## UC008 — Quản lý lớp học

Căn cứ: SRS PDF trang 38; quyết định: DEC-CLASS-NAME150, DEC-CLASS-DUPLICATE, DEC-CLASS-LOCKED-TEACHER, DEC-CLASS-CHANGE-TEACHER, DEC-CLASS-SCHEDULE, DEC-CLASS-LIFECYCLE, SRS-UC008, DEC-CLASS-DATE-ORDER, DEC-CLASS-CODE-POLICY.

- **main: partial.** Tạo/sửa có API; test mã tùy chỉnh tồn tại không đồng nghĩa issue441 đã đạt. Nguồn: `CLS_001` (EAM-4888) — `test/selenium/cases/03-classes-members/uc008/admin-classes.cases.js:18`; `CLS_008` (EAM-4895) — `test/selenium/cases/03-classes-members/uc008/admin-classes.cases.js:39`; `CLS_013_CODE_SUGGESTION` (EAM-5209) — `test/selenium/cases/03-classes-members/uc008/pm-decisions.cases.js:38`; `CLS_014_CODE_CUSTOM` (EAM-5210) — `test/selenium/cases/03-classes-members/uc008/pm-decisions.cases.js:41`.
- **alternative: partial.** Vòng lặp kiểm teacher disabled có thể rỗng; chưa assert cảnh báo hoặc sửa sang teacher hợp lệ. Nguồn: `CLS_006` (EAM-4893) — `test/selenium/cases/03-classes-members/uc008/admin-classes.cases.js:37`.
- **permission: gap.** Không tìm thấy ca Selenium UC008 non-admin tạo/sửa/đóng lớp; directory guard không thay mutation lớp.
- **state: covered.** ACTIVE ↔ COMPLETED qua UI và API. Nguồn: `CLS_007_CLOSE` (EAM-5020) — `test/selenium/cases/03-classes-members/uc008/admin-classes.cases.js:38`; `CLS_007_REOPEN` (EAM-5021) — `test/selenium/cases/03-classes-members/uc008/admin-classes.cases.js:38`.
- **postcondition: covered.** Tên sau F5/API, liên kết teacher từ fixture tạo lớp. Nguồn: `CLS_008` (EAM-4895) — `test/selenium/cases/03-classes-members/uc008/admin-classes.cases.js:39`; `CLS_001` (EAM-4888) — `test/selenium/cases/03-classes-members/uc008/admin-classes.cases.js:18`.

## UC009 — Quản lý thành viên lớp học

Căn cứ: SRS PDF trang 41; quyết định: DEC-CLASS-CAPACITY, DEC-ENROLL-PERMISSIONS, DEC-STUDENT-PICKER-PAGING, DEC-STUDENT-TRANSFER, SRS-UC009, DEC-STUDENT-PICKER-PM.

- **main: covered.** Thêm/xóa thành viên có readback membership. Nguồn: `MEM_001` (EAM-4896) — `test/selenium/cases/03-classes-members/uc009/admin-members.cases.js:19`; `MEM_003_CONFIRM` (EAM-5023) — `test/selenium/cases/03-classes-members/uc009/admin-members.cases.js:33`.
- **alternative: covered.** Thêm trùng và Hủy xóa giữ danh sách. Nguồn: `MEM_002` (EAM-4897) — `test/selenium/cases/03-classes-members/uc009/admin-members.cases.js:23`; `MEM_003_CANCEL` (EAM-5022) — `test/selenium/cases/03-classes-members/uc009/admin-members.cases.js:33`.
- **permission: partial.** Có foreign teacher và student denied; chưa đủ mọi mode mutation/role. Nguồn: `MEM_005` (EAM-4900) — `test/selenium/cases/03-classes-members/uc009/teacher-members.cases.js:18`; `MEM_010_STUDENT_CANNOT_MUTATE_MEMBERS` (EAM-5620) — `test/selenium/cases/03-classes-members/uc009/expanded10.cases.js:21`.
- **state: covered.** Sĩ số trước/tại/vượt150 có fixture và kiểm kết quả. Nguồn: `MEM_004_BELOW` (EAM-5024) — `test/selenium/cases/03-classes-members/uc009/admin-members.cases.js:34`; `MEM_004_AT` (EAM-5025) — `test/selenium/cases/03-classes-members/uc009/admin-members.cases.js:34`; `MEM_004_ABOVE` (EAM-5026) — `test/selenium/cases/03-classes-members/uc009/admin-members.cases.js:34`.
- **postcondition: covered.** Xóa xác nhận và thêm trùng không nhân đôi membership. Nguồn: `MEM_003_CONFIRM` (EAM-5023) — `test/selenium/cases/03-classes-members/uc009/admin-members.cases.js:33`; `MEM_009_DUPLICATE_ADD_GUARD` (EAM-5619) — `test/selenium/cases/03-classes-members/uc009/expanded10.cases.js:10`.

## UC010 — Xem danh sách lớp học

Căn cứ: SRS PDF trang 44; quyết định: SRS-UC010.

- **main: covered.** Danh sách chính chủ và chọn lớp tới chi tiết. Nguồn: `CLV_001` (EAM-4901) — `test/selenium/cases/03-classes-members/uc010/student-classes.cases.js:27`; `CLV_002` (EAM-4902) — `test/selenium/cases/03-classes-members/uc010/teacher-classes.cases.js:36`; `CLV_005_STUDENT` (EAM-5177) — `test/selenium/cases/03-classes-members/uc010/student-classes.cases.js:23`; `CLV_005_TEACHER` (EAM-5178) — `test/selenium/cases/03-classes-members/uc010/teacher-classes.cases.js:32`.
- **alternative: covered.** Chưa có lớp có thông báo và gợi ý liên hệ. Nguồn: `CLV_003` (EAM-4903) — `test/selenium/cases/03-classes-members/uc010/student-classes.cases.js:28`; `CLV_004_EMPTY_TEACHER` (EAM-5176) — `test/selenium/cases/03-classes-members/uc010/teacher-classes.cases.js:24`.
- **permission: covered.** Outside-class denied ở chi tiết lớp cụ thể; không suy toàn API. Nguồn: `UC010_EXT_FOREIGN_CLASS_STUDENT_DENIED` (EAM-5517) — `test/selenium/cases/03-classes-members/uc010/comprehensive.cases.js:10`.
- **state: not_applicable.** Thao tác đọc không có transition nghiệp vụ riêng.
- **postcondition: covered.** API có assigned ID và UI đúng tên fixture. Nguồn: `UC010_EXT_TEACHER_CLASS_VIEW_CONSISTENT` (EAM-5622) — `test/selenium/cases/03-classes-members/uc010/expanded10.cases.js:24`.

## UC011 — Quản lý bài tập

Căn cứ: SRS PDF trang 47; quyết định: DEC-ASSIGN-DRAFT-HIDDEN, DEC-ERROR-NOT-EMPTY, SRS-UC011, DEC-ASSIGNMENT-SOFT-DELETE.

- **main: partial.** Lọc skill/status/search có kiểm; chưa đủ mọi kết hợp bộ lọc. Nguồn: `ASG_001_WRITING` (EAM-5027) — `test/selenium/cases/04-assignments/uc011/teacher-assignments.cases.js:20`; `ASG_002` (EAM-4905) — `test/selenium/cases/04-assignments/uc011/teacher-assignments.cases.js:21`.
- **alternative: covered.** Cảnh báo ảnh hưởng và Hủy/xác nhận xóa bài có nộp. Nguồn: `ASG_003_CANCEL` (EAM-5031) — `test/selenium/cases/04-assignments/uc011/teacher-assignments.cases.js:22`; `ASG_003_CONFIRM` (EAM-5032) — `test/selenium/cases/04-assignments/uc011/teacher-assignments.cases.js:22`; `ASG_026_DELETE_WARNING` (EAM-5211) — `test/selenium/cases/04-assignments/uc011/pm-decisions.cases.js:6`.
- **permission: partial.** Draft ẩn khỏi student; thiếu foreign teacher delete riêng. Nguồn: `ASG_022` (EAM-4925) — `test/selenium/cases/04-assignments/uc011/teacher-assignments.cases.js:23`.
- **state: covered.** Xóa bài giữ submission và grading lịch sử. Nguồn: `ASG_027_DELETE_HISTORY` (EAM-5212) — `test/selenium/cases/04-assignments/uc011/pm-decisions.cases.js:7`.
- **postcondition: covered.** Kiểm history qua API sau xóa. Nguồn: `ASG_027_DELETE_HISTORY` (EAM-5212) — `test/selenium/cases/04-assignments/uc011/pm-decisions.cases.js:7`.

## UC012 — Tạo bài tập

Căn cứ: SRS PDF trang 50; quyết định: DEC-ASSIGN-TITLE200, DEC-ATTEMPT-UI-1-10, DEC-ATTEMPT-UPDATE-CAP, DEC-MODULE-MAX-SCORE, DEC-QUESTION-SCORE, DEC-QUESTION-CORRECT-ANSWER, DEC-READING-EDIT-NO-LOSS, DEC-MULTIPART10, SRS-UC012, DEC-TEACHER-LISTENING-FILE-CAP.

- **main: partial.** Tạo bốn kỹ năng có ca; một số input chỉ đo constraint UI, cần readback đủ module/question. Nguồn: `ASG_004` (EAM-4907) — `test/selenium/cases/04-assignments/uc012/teacher-assignments.cases.js:47`; `ASG_005` (EAM-4908) — `test/selenium/cases/04-assignments/uc012/teacher-assignments.cases.js:48`; `ASG_006` (EAM-4909) — `test/selenium/cases/04-assignments/uc012/teacher-assignments.cases.js:49`; `ASG_023_SPEAKING` (EAM-5179) — `test/selenium/cases/04-assignments/uc012/teacher-assignments.cases.js:43`.
- **alternative: covered.** Sai định dạng/vượt50MB/thiếu tiêu đề có ca theo quyết định upload. Nguồn: `ASG_007` (EAM-4910) — `test/selenium/cases/04-assignments/uc012/teacher-assignments.cases.js:50`; `ASG_008_ABOVE` (EAM-5035) — `test/selenium/cases/04-assignments/uc012/teacher-assignments.cases.js:63`; `ASG_009` (EAM-4912) — `test/selenium/cases/04-assignments/uc012/teacher-assignments.cases.js:93`.
- **permission: partial.** Student không vào create UI; chưa ma trận POST create/module/upload mọi role. Nguồn: `RBAC_004` (EAM-4877) — `test/selenium/cases/02-users-permissions/uc005/admin-accounts.cases.js:63`.
- **state: covered.** Lưu nháp Writing/Speaking có thiết kế riêng. Nguồn: `ASG_004` (EAM-4907) — `test/selenium/cases/04-assignments/uc012/teacher-assignments.cases.js:47`; `ASG_023_SPEAKING` (EAM-5179) — `test/selenium/cases/04-assignments/uc012/teacher-assignments.cases.js:43`.
- **postcondition: partial.** Có readback nhưng chưa đủ mọi thuộc tính module của bốn kỹ năng. Nguồn: `ASG_005` (EAM-4908) — `test/selenium/cases/04-assignments/uc012/teacher-assignments.cases.js:48`; `ASG_006` (EAM-4909) — `test/selenium/cases/04-assignments/uc012/teacher-assignments.cases.js:49`.

## UC013 — Mởbài tập

Căn cứ: SRS PDF trang 53; quyết định: DEC-ASSIGN-REOPEN, SRS-UC013, DEC-ATTEMPT-LOWER-AFTER-SUBMIT.

- **main: covered.** Mở draft có confirm, PUBLISHED và student thấy bài. Nguồn: `ASG_017` (EAM-4920) — `test/selenium/cases/04-assignments/uc013/teacher-assignments.cases.js:28`.
- **alternative: covered.** Hạn quá khứ báo lỗi; Hủy giữ draft và student denied. Nguồn: `ASG_018` (EAM-4921) — `test/selenium/cases/04-assignments/uc013/teacher-assignments.cases.js:29`; `ASG_025_CANCEL_PUBLISH` (EAM-5183) — `test/selenium/cases/04-assignments/uc013/teacher-assignments.cases.js:23`.
- **permission: covered.** Foreign teacher publish bị từ chối, draft không đổi. Nguồn: `UC013_EXT_FOREIGN_TEACHER_PUBLISH_DENIED` (EAM-5520) — `test/selenium/cases/04-assignments/uc013/comprehensive.cases.js:38`.
- **state: covered.** DRAFT→PUBLISHED hoặc Hủy→DRAFT. Nguồn: `ASG_017` (EAM-4920) — `test/selenium/cases/04-assignments/uc013/teacher-assignments.cases.js:28`; `ASG_025_CANCEL_PUBLISH` (EAM-5183) — `test/selenium/cases/04-assignments/uc013/teacher-assignments.cases.js:23`.
- **postcondition: covered.** Publish readback và danh sách student chứa đúng bài. Nguồn: `UC013_EXT_PUBLISHED_VISIBLE_TO_STUDENT` (EAM-5624) — `test/selenium/cases/04-assignments/uc013/expanded10.cases.js:31`.

## UC014 — Khóa bài tập

Căn cứ: SRS PDF trang 55; quyết định: SRS-UC014.

- **main: covered.** Đóng qua UI, API CLOSED, student không khởi tạo bài. Nguồn: `ASG_019` (EAM-4922) — `test/selenium/cases/04-assignments/uc014/teacher-assignments.cases.js:39`.
- **alternative: covered.** Hủy đóng giữ PUBLISHED và vẫn nộp được. Nguồn: `ASG_020` (EAM-4923) — `test/selenium/cases/04-assignments/uc014/teacher-assignments.cases.js:40`; `UC014_AUTO_CANCEL_STILL_SUBMIT` (EAM-5476) — `test/selenium/cases/04-assignments/uc014/low-coverage.cases.js:11`.
- **permission: covered.** Foreign teacher không đóng được bài; trạng thái giữ PUBLISHED. Nguồn: `UC014_EXT_FOREIGN_TEACHER_CLOSE_DENIED` (EAM-5522) — `test/selenium/cases/04-assignments/uc014/comprehensive.cases.js:41`.
- **state: covered.** CLOSED qua reload và chặn nộp lượt đang dở. Nguồn: `UC014_AUTO_CLOSED_RELOAD` (EAM-5477) — `test/selenium/cases/04-assignments/uc014/low-coverage.cases.js:17`; `ASG_026_BLOCK_EXISTING_ATTEMPT` (EAM-5184) — `test/selenium/cases/04-assignments/uc014/teacher-assignments.cases.js:23`.
- **postcondition: covered.** submittedAt cũ giữ nguyên, chặn lượt2 sau đóng. Nguồn: `UC014_EXT_CLOSED_PRESERVES_SUBMITTED` (EAM-5521) — `test/selenium/cases/04-assignments/uc014/comprehensive.cases.js:13`.

## UC015 — Xem bài tập

Căn cứ: SRS PDF trang 57; quyết định: DEC-ASSIGN-DRAFT-HIDDEN, DEC-ATTEMPT-CONFIG, SRS-UC015.

- **main: covered.** Overview metadata/hạn chính xác; xem không tiêu lượt. Nguồn: `DO_001` (EAM-4926) — `test/selenium/cases/05-attempts-submissions/uc015/student-attempts.cases.js:16`; `UC015_AUTO_EXACT_DEADLINE` (EAM-5478) — `test/selenium/cases/05-attempts-submissions/uc015/low-coverage.cases.js:9`.
- **alternative: partial.** Closed CTA disabled/draft hidden; phân biệt overview chưa mở trong SRS với policy draft ẩn theo PM. Nguồn: `DO_002` (EAM-4927) — `test/selenium/cases/05-attempts-submissions/uc015/student-attempts.cases.js:17`; `UC015_EXT_DRAFT_HIDDEN_FROM_STUDENT` (EAM-5524) — `test/selenium/cases/05-attempts-submissions/uc015/comprehensive.cases.js:13`.
- **permission: covered.** Positive control owner200, foreign403/404, không lộ title/instructions. Nguồn: `UC015_AUTO_FOREIGN_OVERVIEW` (EAM-5480) — `test/selenium/cases/05-attempts-submissions/uc015/low-coverage.cases.js:35`.
- **state: covered.** Refresh giữ0 lượt, CTA vẫn enabled. Nguồn: `UC015_AUTO_REFRESH_NO_ATTEMPT` (EAM-5479) — `test/selenium/cases/05-attempts-submissions/uc015/low-coverage.cases.js:27`.
- **postcondition: covered.** max4/used1/remaining3 từ fixture có kiểm. Nguồn: `UC015_EXT_REMAINING_ATTEMPTS_DISPLAY` (EAM-5526) — `test/selenium/cases/05-attempts-submissions/uc015/comprehensive.cases.js:57`.

## UC016 — Làm bài tập viết

Căn cứ: SRS PDF trang 59; quyết định: DEC-SUBMIT-MODULE-ONLY, DEC-WRITING-TEXT-PERSIST, DEC-WRITING-DOCUMENT-PERSIST, DEC-WRITING-SUBMIT20, DEC-UPLOAD-EMPTY, DEC-MULTIPART10, SRS-UC016, DEC-WRITING-STUDENT-FILE-CAP, DEC-WRITING-FILE-FORMATS, DEC-WRITING-DOCUMENT-WORDS.

- **main: partial.** Text nháp qua reload và file READY có kiểm; đề bài/word-limit chưa assert đủ. Nguồn: `DO_003` (EAM-4928) — `test/selenium/cases/05-attempts-submissions/uc016/student-attempts.cases.js:17`; `WRT_PDF_WORDS_21` (EAM-5197) — `test/selenium/cases/05-attempts-submissions/uc016/writing-files.cases.js:28`.
- **alternative: covered.** EXE không gọi upload, biên10MB có kiểm theo quyết định. Nguồn: `DO_005` (EAM-4930) — `test/selenium/cases/05-attempts-submissions/uc016/student-attempts.cases.js:19`; `DO_004_MAX_ABOVE` (EAM-5047) — `test/selenium/cases/05-attempts-submissions/uc016/student-attempts.cases.js:18`.
- **permission: partial.** Quyền overview chung; chưa thử document upload/submit foreign riêng. Nguồn: `UC015_AUTO_FOREIGN_OVERVIEW` (EAM-5480) — `test/selenium/cases/05-attempts-submissions/uc015/low-coverage.cases.js:35`.
- **state: partial.** Draft IN_PROGRESS có kiểm; module-only transition cần ma trận đa module. Nguồn: `DO_003` (EAM-4928) — `test/selenium/cases/05-attempts-submissions/uc016/student-attempts.cases.js:17`.
- **postcondition: covered.** Essay chính xác sau reload, duy nhất một lượt IN_PROGRESS. Nguồn: `DO_003` (EAM-4928) — `test/selenium/cases/05-attempts-submissions/uc016/student-attempts.cases.js:17`.

## UC017 — Làm bài tập nói

Căn cứ: SRS PDF trang 62; quyết định: DEC-SUBMIT-MODULE-ONLY, DEC-SPEAKING-AUDIO-PERSIST, DEC-SPEAKING-UPLOAD25, DEC-MULTIPART10, DEC-PRESIGNED-AUDIO, SRS-UC017.

- **main: covered.** Ghi âm/playback thời gian tiến, lưu READY/key và reload. Nguồn: `DO_006` (EAM-4931) — `test/selenium/cases/05-attempts-submissions/uc017/student-attempts.cases.js:16`; `UC017_AUTO_SAVED_PLAYBACK_RELOAD` (EAM-5482) — `test/selenium/cases/05-attempts-submissions/uc017/low-coverage.cases.js:22`.
- **alternative: covered.** Re-record và micro permission recovery có ca riêng. Nguồn: `DO_007` (EAM-4932) — `test/selenium/cases/05-attempts-submissions/uc017/student-attempts.cases.js:17`; `DO_008` (EAM-4933) — `test/selenium/cases/05-attempts-submissions/uc017/student-attempts.cases.js:18`; `UC017_AUTO_PERMISSION_RECOVERY` (EAM-5481) — `test/selenium/cases/05-attempts-submissions/uc017/low-coverage.cases.js:10`.
- **permission: partial.** Guard bài chung; chưa kiểm speaking upload URL foreign riêng. Nguồn: `UC015_AUTO_FOREIGN_OVERVIEW` (EAM-5480) — `test/selenium/cases/05-attempts-submissions/uc015/low-coverage.cases.js:35`.
- **state: covered.** Hai lượt riêng, audioStorageKey khác nhau. Nguồn: `UC017_EXT_SECOND_ATTEMPT_SPEAKING` (EAM-5529) — `test/selenium/cases/05-attempts-submissions/uc017/comprehensive.cases.js:43`.
- **postcondition: covered.** Audio key gắn đúng module sau ghi âm. Nguồn: `DO_006` (EAM-4931) — `test/selenium/cases/05-attempts-submissions/uc017/student-attempts.cases.js:16`; `UC017_AUTO_PERMISSION_RECOVERY` (EAM-5481) — `test/selenium/cases/05-attempts-submissions/uc017/low-coverage.cases.js:10`.

## UC018 — Làm bài tập đọc

Căn cứ: SRS PDF trang 65; quyết định: DEC-SUBMIT-MODULE-ONLY, DEC-QUIZ-RENDER, SRS-UC018.

- **main: covered.** MCQ/short-answer lưu chính xác từng questionID. Nguồn: `DO_009` (EAM-4934) — `test/selenium/cases/05-attempts-submissions/uc018/student-attempts.cases.js:16`; `UC018_EXT_MCQ_OPTION_SELECTION` (EAM-5530) — `test/selenium/cases/05-attempts-submissions/uc018/comprehensive.cases.js:37`; `UC018_EXT_MIXED_QUESTION_TYPES` (EAM-5531) — `test/selenium/cases/05-attempts-submissions/uc018/comprehensive.cases.js:59`.
- **alternative: covered.** Bỏ3/4 câu báo đúng3 và chưa final submit. Nguồn: `DO_010` (EAM-4935) — `test/selenium/cases/05-attempts-submissions/uc018/student-attempts.cases.js:17`.
- **permission: partial.** Guard overview chung; chưa thử answer API foreign riêng. Nguồn: `UC015_AUTO_FOREIGN_OVERVIEW` (EAM-5480) — `test/selenium/cases/05-attempts-submissions/uc015/low-coverage.cases.js:35`.
- **state: covered.** Sau submit chặn overwrite và giữ đáp án cũ. Nguồn: `UC018_EXT_SUBMITTED_READONLY_LOCK` (EAM-5533) — `test/selenium/cases/05-attempts-submissions/uc018/comprehensive.cases.js:101`.
- **postcondition: covered.** selectedOptionIds/text đúng câu trên API. Nguồn: `UC018_EXT_MIXED_QUESTION_TYPES` (EAM-5531) — `test/selenium/cases/05-attempts-submissions/uc018/comprehensive.cases.js:59`.

## UC019 — Làm bài tập nghe

Căn cứ: SRS PDF trang 67; quyết định: DEC-SUBMIT-MODULE-ONLY, DEC-QUIZ-RENDER, DEC-PRESIGNED-AUDIO, DEC-LISTEN-UNLIMITED, SRS-UC019.

- **main: covered.** Audio currentTime>0, MCQ/gaps lưu đúng câu. Nguồn: `DO_011` (EAM-4936) — `test/selenium/cases/05-attempts-submissions/uc019/student-attempts.cases.js:16`; `UC019_EXT_MCQ_WITH_AUDIO_PLAYBACK` (EAM-5534) — `test/selenium/cases/05-attempts-submissions/uc019/comprehensive.cases.js:14`; `UC019_AUTO_DISTINCT_GAPS` (EAM-5486) — `test/selenium/cases/05-attempts-submissions/uc019/low-coverage.cases.js:10`.
- **alternative: gap.** Không thấy Listening bỏ trống k câu và assert đúng số cảnh báo; Reading UC020 không thay được.
- **permission: partial.** Guard bài chung; chưa test answer cross-owner riêng Listening. Nguồn: `UC015_AUTO_FOREIGN_OVERVIEW` (EAM-5480) — `test/selenium/cases/05-attempts-submissions/uc015/low-coverage.cases.js:35`.
- **state: covered.** Nộp đè API bị từ chối và apple giữ nguyên; title còn nói UI nhưng code chỉ API. Nguồn: `UC019_EXT_SUBMITTED_LISTENING_LOCK` (EAM-5536) — `test/selenium/cases/05-attempts-submissions/uc019/comprehensive.cases.js:60`.
- **postcondition: covered.** Map questionID→answer đối chiếu đầy đủ. Nguồn: `UC019_AUTO_DISTINCT_GAPS` (EAM-5486) — `test/selenium/cases/05-attempts-submissions/uc019/low-coverage.cases.js:10`.

## UC020 — Xem lại bài làm

Căn cứ: SRS PDF trang 69; quyết định: DEC-REVIEW-PRESUBMIT, SRS-UC020, DEC-SCORE-DISPLAY-TEN.

- **main: partial.** Có review Reading+Writing; chưa đủ Speaking/Listening trong cùng review. Nguồn: `UC020_EXT_MULTIMODULE_STEPPER_STATUS` (EAM-5538) — `test/selenium/cases/05-attempts-submissions/uc020/comprehensive.cases.js:26`; `UC020_NEW_COMPLETION_STATES` (EAM-5361) — `test/selenium/cases/05-attempts-submissions/uc020/review-additions.cases.js:31`.
- **alternative: covered.** Báo đúng số câu trống, sửa và quay lại không final. Nguồn: `UC020_NEW_UNANSWERED_WARNING` (EAM-5362) — `test/selenium/cases/05-attempts-submissions/uc020/review-additions.cases.js:49`; `UC020_NEW_EDIT_AND_RETURN` (EAM-5365) — `test/selenium/cases/05-attempts-submissions/uc020/review-additions.cases.js:86`.
- **permission: partial.** Guard overview chung; chưa isolation dữ liệu review foreign cụ thể. Nguồn: `UC015_AUTO_FOREIGN_OVERVIEW` (EAM-5480) — `test/selenium/cases/05-attempts-submissions/uc015/low-coverage.cases.js:35`.
- **state: covered.** Một module submitted, module kia chưa nộp, parent chưa submittedAt. Nguồn: `UC020_EXT_MULTIMODULE_STEPPER_STATUS` (EAM-5538) — `test/selenium/cases/05-attempts-submissions/uc020/comprehensive.cases.js:26`.
- **postcondition: covered.** Câu trả lời giữ khi quay lại, parent IN_PROGRESS. Nguồn: `UC020_NEW_EDIT_AND_RETURN` (EAM-5365) — `test/selenium/cases/05-attempts-submissions/uc020/review-additions.cases.js:86`.

## UC021 — Nộp bài tập

Căn cứ: SRS PDF trang 71; quyết định: DEC-REVIEW-PRESUBMIT, DEC-SUBMIT-MODULE-ONLY, DEC-FINAL-SUBMIT-CONFIRM, DEC-SUBMIT-ERROR, SRS-UC021.

- **main: partial.** Có submit/timestamp/autograde; helper mặc định chấp nhận direct result nên chưa chứng minh confirm bắt buộc mọi đường đi. Nguồn: `DO_013` (EAM-4938) — `test/selenium/cases/05-attempts-submissions/uc021/student-attempts.cases.js:16`; `DO_018` (EAM-4943) — `test/selenium/cases/05-attempts-submissions/uc021/student-attempts.cases.js:20`; `UC021_EXT_MULTIMODULE_COMPLETE_FINALIZE` (EAM-5540) — `test/selenium/cases/05-attempts-submissions/uc021/comprehensive.cases.js:53`.
- **alternative: covered.** Hủy giữ nội dung, mất mạng lỗi và khôi phục gửi lại. Nguồn: `DO_014` (EAM-4939) — `test/selenium/cases/05-attempts-submissions/uc021/student-attempts.cases.js:17`; `DO_016` (EAM-4941) — `test/selenium/cases/05-attempts-submissions/uc021/student-attempts.cases.js:19`.
- **permission: covered.** Other không submit bài owner; owner còn IN_PROGRESS. Nguồn: `UC021_EXT_FOREIGN_SUBMISSION_SUBMIT_DENIED` (EAM-5541) — `test/selenium/cases/05-attempts-submissions/uc021/comprehensive.cases.js:89`.
- **state: covered.** No attempt→IN_PROGRESS→SUBMITTED; nộp module không final parent. Nguồn: `ST_SUB_001` (EAM-8003) — `test/selenium/cases/05-attempts-submissions/uc021/deep.cases.js:9`; `UC021_EXT_MULTIMODULE_PARTIAL_NO_FINALIZE` (EAM-5539) — `test/selenium/cases/05-attempts-submissions/uc021/comprehensive.cases.js:16`.
- **postcondition: covered.** Một lượt đã nộp, timestamp/autograde10, double click không nhân lượt. Nguồn: `DO_018` (EAM-4943) — `test/selenium/cases/05-attempts-submissions/uc021/student-attempts.cases.js:20`; `DO_015` (EAM-4940) — `test/selenium/cases/05-attempts-submissions/uc021/student-attempts.cases.js:18`.

## UC022 — Quản lý lần làm và làm lại bài

Căn cứ: SRS PDF trang 74; quyết định: DEC-ATTEMPT-CONFIG, DEC-ATTEMPT-UPDATE-CAP, SRS-UC022, DEC-ATTEMPT-LOWER-AFTER-SUBMIT.

- **main: partial.** Lượt mới độc lập; history chỉ regex timestamp, chưa so điểm/thời gian từng hàng với API. Nguồn: `DO_019_FIRST` (EAM-5051) — `test/selenium/cases/05-attempts-submissions/uc022/student-attempts.cases.js:18`; `DO_021` (EAM-4946) — `test/selenium/cases/05-attempts-submissions/uc022/student-attempts.cases.js:24`; `UC022_EXT_PRESERVE_PREVIOUS_ATTEMPT_DATA` (EAM-5542) — `test/selenium/cases/05-attempts-submissions/uc022/comprehensive.cases.js:18`.
- **alternative: covered.** Closed/cap block UI/API. Nguồn: `DO_020` (EAM-4945) — `test/selenium/cases/05-attempts-submissions/uc022/student-attempts.cases.js:23`; `UC022_EXT_MAX_ATTEMPT_LIMIT_BLOCKED` (EAM-5636) — `test/selenium/cases/05-attempts-submissions/uc022/expanded10.cases.js:15`.
- **permission: partial.** Owner submit guard chung; retry foreign chưa kiểm riêng. Nguồn: `UC021_EXT_FOREIGN_SUBMISSION_SUBMIT_DENIED` (EAM-5541) — `test/selenium/cases/05-attempts-submissions/uc021/comprehensive.cases.js:89`.
- **state: covered.** Không tạo trùng active, module lượt mới sạch. Nguồn: `UC022_EXT_SINGLE_ACTIVE_IN_PROGRESS` (EAM-5543) — `test/selenium/cases/05-attempts-submissions/uc022/comprehensive.cases.js:50`; `UC022_EXT_RETRY_MULTIMODULE_FRESH_STATE` (EAM-5544) — `test/selenium/cases/05-attempts-submissions/uc022/comprehensive.cases.js:71`.
- **postcondition: covered.** ID hai lượt khác nhau, đáp án cũ/mới độc lập. Nguồn: `UC022_EXT_PRESERVE_PREVIOUS_ATTEMPT_DATA` (EAM-5542) — `test/selenium/cases/05-attempts-submissions/uc022/comprehensive.cases.js:18`.

## UC023 — Xem trạng thái bài làm

Căn cứ: SRS PDF trang 77; quyết định: DEC-STUDENT-GRADE-IDENTITY, SRS-UC023, DEC-SUBMISSION-PENDING-LABEL.

- **main: covered.** Đủ checkpoint nhãn, điểm0 được coi đã chấm. Nguồn: `DO_023` (EAM-4948) — `test/selenium/cases/05-attempts-submissions/uc023/student-attempts.cases.js:22`; `UC023_NEW_GRADED_ZERO` (EAM-5384) — `test/selenium/cases/05-attempts-submissions/uc023/status-additions.cases.js:77`.
- **alternative: covered.** Reading graded/Writing pending không gán graded cả bài. Nguồn: `UC023_EXT_MULTIMODULE_MIXED_GRADING_STATUS` (EAM-5545) — `test/selenium/cases/05-attempts-submissions/uc023/comprehensive.cases.js:11`.
- **permission: partial.** Foreign submission guard chung; label ngoài lớp chưa kiểm riêng. Nguồn: `RBAC_005` (EAM-4878) — `test/selenium/cases/02-users-permissions/uc005/student-attempts.cases.js:16`.
- **state: covered.** Năm checkpoint theo DEC-SUBMISSION-PENDING-LABEL. Nguồn: `DO_023` (EAM-4948) — `test/selenium/cases/05-attempts-submissions/uc023/student-attempts.cases.js:22`.
- **postcondition: covered.** Link đúng submission và feedback. Nguồn: `UC023_NEW_CORRECTION_LINK` (EAM-5385) — `test/selenium/cases/05-attempts-submissions/uc023/status-additions.cases.js:84`.

## UC024 — Chấm bài thủcông

Căn cứ: SRS PDF trang 79; quyết định: DEC-GRADING-PRECISION, DEC-GRADING-DYNAMIC-SCALE, DEC-GRADING-DRAFT, DEC-GRADING-FEEDBACK, DEC-PRESIGNED-AUDIO, DEC-FILE-DOWNLOAD, SRS-UC024.

- **main: partial.** Chấm chính thức có persistence; rubric từng tiêu chí và đọc nội dung file trước chấm chưa đủ mọi loại. Nguồn: `GRD_001` (EAM-4949) — `test/selenium/cases/06-grading-scores/uc024/teacher-grading.cases.js:37`; `GRD_017_SPEAKING` (EAM-5185) — `test/selenium/cases/06-grading-scores/uc024/teacher-grading.cases.js:27`.
- **alternative: covered.** Âm/vượt max/không số bị từ chối. Nguồn: `GRD_002` (EAM-4950) — `test/selenium/cases/06-grading-scores/uc024/teacher-grading.cases.js:42`; `GRD_005` (EAM-4953) — `test/selenium/cases/06-grading-scores/uc024/teacher-grading.cases.js:42`; `GRD_006` (EAM-4954) — `test/selenium/cases/06-grading-scores/uc024/teacher-grading.cases.js:38`.
- **permission: covered.** Foreign teacher không chấm bài lớp khác. Nguồn: `GRD_016` (EAM-4964) — `test/selenium/cases/06-grading-scores/uc024/student-grading.cases.js:24`.
- **state: covered.** grade helper đợi COMPLETED và kiểm finalScore/feedback. Nguồn: `GRD_001` (EAM-4949) — `test/selenium/cases/06-grading-scores/uc024/teacher-grading.cases.js:37`.
- **postcondition: covered.** Điểm/nhận xét lưu đúng, teacher mở lại giữ giá trị; student visibility được kiểm riêng ở UC025/030. Nguồn: `GRD_001` (EAM-4949) — `test/selenium/cases/06-grading-scores/uc024/teacher-grading.cases.js:37`; `GRD_017_SPEAKING` (EAM-5185) — `test/selenium/cases/06-grading-scores/uc024/teacher-grading.cases.js:27`.

## UC025 — Hỗtrợchấm chữa bài viết bằng AI

Căn cứ: SRS PDF trang 82; quyết định: DEC-AI-PERSISTED-RESULT, DEC-AI-NO-FAKE-FALLBACK, DEC-AI-WRITING20, DEC-AI-DOC-EMPTY, DEC-AI-DOC-10MIB, SRS-UC025, DEC-WRITING-DOCUMENT-WORDS.

- **main: partial.** Gợi ý/duyệt/từ chối/override có assertion; chất lượng mọi nhóm grammar/spelling/coherence chưa có oracle chuẩn. Nguồn: `GRD_008_ACCEPTED` (EAM-5054) — `test/selenium/cases/06-grading-scores/uc025/teacher-grading.cases.js:27`; `GRD_008_REJECTED` (EAM-5055) — `test/selenium/cases/06-grading-scores/uc025/teacher-grading.cases.js:27`; `UC025_EXT_TEACHER_OVERRIDE_AI_WRITING` (EAM-5547) — `test/selenium/cases/06-grading-scores/uc025/comprehensive.cases.js:55`.
- **alternative: covered.** Chặn network AI, phải báo lỗi và cho grade manual. Nguồn: `GRD_009` (EAM-4957) — `test/selenium/cases/06-grading-scores/uc025/teacher-grading.cases.js:47`.
- **permission: partial.** Student denied trigger; helper cho404, thiếu positive control cùng endpoint trong ca. Nguồn: `UC025_EXT_STUDENT_CANNOT_TRIGGER_WRITING_AI` (EAM-5641) — `test/selenium/cases/06-grading-scores/uc025/expanded10.cases.js:7`.
- **state: covered.** AI không tự final qua reload; teacher override thành official. Nguồn: `UC025_EXT_CRITERIA_SUGGESTION_NON_FINAL` (EAM-5546) — `test/selenium/cases/06-grading-scores/uc025/comprehensive.cases.js:31`.
- **postcondition: covered.** Student thấy đúng điểm teacher và feedback. Nguồn: `UC025_EXT_TEACHER_OVERRIDE_AI_WRITING` (EAM-5547) — `test/selenium/cases/06-grading-scores/uc025/comprehensive.cases.js:55`.

## UC026 — Hỗtrợchấm chữa bài nói bằng AI

Căn cứ: SRS PDF trang 85; quyết định: DEC-AI-PERSISTED-RESULT, DEC-AI-NO-FAKE-FALLBACK, SRS-UC026.

- **main: partial.** Transcript/IPA/override có assertion; fixture phải sinh lỗi phát âm thật, có thể BLOCKED. Nguồn: `GRD_011` (EAM-4959) — `test/selenium/cases/06-grading-scores/uc026/teacher-grading.cases.js:44`; `UC026_AUTO_FULL_TRANSCRIPT` (EAM-5487) — `test/selenium/cases/06-grading-scores/uc026/low-coverage.cases.js:13`; `UC026_AUTO_TEACHER_OVERRIDES_AI` (EAM-5489) — `test/selenium/cases/06-grading-scores/uc026/low-coverage.cases.js:34`.
- **alternative: covered.** Clean positive control, noisy fixture có SNR và warning tạp âm UI. Nguồn: `GRD_012` (EAM-4960) — `test/selenium/cases/06-grading-scores/uc026/teacher-grading.cases.js:41`.
- **permission: partial.** Có role/owner denied; helper cho404, chưa positive control cùng endpoint ngay ca. Nguồn: `UC026_EXT_STUDENT_CANNOT_TRIGGER_SPEAKING_AI` (EAM-5642) — `test/selenium/cases/06-grading-scores/uc026/expanded10.cases.js:7`; `UC026_EXT_FOREIGN_TEACHER_AI_GRADING_DENIED` (EAM-5550) — `test/selenium/cases/06-grading-scores/uc026/comprehensive.cases.js:33`.
- **state: covered.** AI không thành điểm chính thức. Nguồn: `UC026_AUTO_SUGGESTION_NOT_OFFICIAL` (EAM-5488) — `test/selenium/cases/06-grading-scores/uc026/low-coverage.cases.js:21`.
- **postcondition: covered.** Teacher quyết định khác AI, student nhận đúng điểm. Nguồn: `UC026_AUTO_TEACHER_OVERRIDES_AI` (EAM-5489) — `test/selenium/cases/06-grading-scores/uc026/low-coverage.cases.js:34`.

## UC027 — Chấm bài đọc

Căn cứ: SRS PDF trang 88; quyết định: DEC-QUESTION-CORRECT-ANSWER, DEC-ANSWER-NORMALIZE, DEC-ANSWER-CAMELCASE, SRS-UC027.

- **main: partial.** Oracle7.5 và trọng số3/7 có kiểm; bước teacher mở kết quả chưa có UI riêng. Nguồn: `UC027_EXT_MCQ_AUTO_GRADE_ACCURACY` (EAM-5552) — `test/selenium/cases/06-grading-scores/uc027/comprehensive.cases.js:11`; `UC027_AUTO_UNEQUAL_QUESTION_WEIGHTS` (EAM-5490) — `test/selenium/cases/06-grading-scores/uc027/low-coverage.cases.js:11`.
- **alternative: not_applicable.** SRS không có nhánh phụ riêng; zero/mixed kiểm dưới main/state.
- **permission: partial.** Foreign submission guard chung; teacher review riêng chưa đủ. Nguồn: `RBAC_005` (EAM-4878) — `test/selenium/cases/02-users-permissions/uc005/student-attempts.cases.js:16`.
- **state: covered.** Reading auto graded, Writing chưa final. Nguồn: `UC027_EXT_MIXED_READING_WRITING_AUTO_PARTIAL` (EAM-5555) — `test/selenium/cases/06-grading-scores/uc027/comprehensive.cases.js:108`.
- **postcondition: covered.** API finalScore và UI normalized5/10 có test; không tự suy lỗi34 đã sửa. Nguồn: `UC027_EXT_MCQ_AUTO_GRADE_ACCURACY` (EAM-5552) — `test/selenium/cases/06-grading-scores/uc027/comprehensive.cases.js:11`; `UC027_EXT_SCALE_NORMALIZATION_TO_10` (EAM-5554) — `test/selenium/cases/06-grading-scores/uc027/comprehensive.cases.js:76`.

## UC028 — Chấm bài nghe

Căn cứ: SRS PDF trang 91; quyết định: DEC-QUESTION-CORRECT-ANSWER, DEC-ANSWER-NORMALIZE, DEC-ANSWER-CAMELCASE, SRS-UC028, DEC-SCORE-DISPLAY-TEN.

- **main: partial.** Tự chấm0/5/10, MCQ/trọng số có kiểm; thiếu teacher mở kết quả nghe UI riêng. Nguồn: `GRD_018_LISTENING_HALF` (EAM-5187) — `test/selenium/cases/06-grading-scores/uc028/student-grading.cases.js:42`; `UC028_EXT_LISTENING_UNEQUAL_WEIGHTS` (EAM-5557) — `test/selenium/cases/06-grading-scores/uc028/comprehensive.cases.js:49`.
- **alternative: not_applicable.** SRS không có nhánh phụ riêng.
- **permission: partial.** Submission guard chung; teacher review riêng chưa đủ. Nguồn: `RBAC_005` (EAM-4878) — `test/selenium/cases/02-users-permissions/uc005/student-attempts.cases.js:16`.
- **state: partial.** listeningScore đợi finalScore khác null và assert số; chưa assert COMPLETED. Nguồn: `GRD_018_LISTENING_FULL` (EAM-5188) — `test/selenium/cases/06-grading-scores/uc028/student-grading.cases.js:43`.
- **postcondition: covered.** Điểm theo trọng số có oracle số, không chỉ text. Nguồn: `UC028_EXT_LISTENING_UNEQUAL_WEIGHTS` (EAM-5557) — `test/selenium/cases/06-grading-scores/uc028/comprehensive.cases.js:49`.

## UC029 — Xem điểm số

Căn cứ: SRS PDF trang 94; quyết định: DEC-STUDENT-GRADE-IDENTITY, SRS-UC029, DEC-SCORE-DISPLAY-TEN, DEC-GRADEBOOK-DATE-RANGE.

- **main: partial.** Điểm từng hàng có kiểm; SCR_002 set/reset date không assert dữ liệu lọc. Nguồn: `SCR_002` (EAM-4966) — `test/selenium/cases/06-grading-scores/uc029/teacher-progress.cases.js:24`; `UC029_AUTO_DISTINCT_SKILL_SCORES` (EAM-5492) — `test/selenium/cases/06-grading-scores/uc029/low-coverage.cases.js:19`.
- **alternative: covered.** Pending label/finalScore null và tách zero. Nguồn: `SCR_003` (EAM-4967) — `test/selenium/cases/06-grading-scores/uc029/student-results.cases.js:25`; `UC029_AUTO_ZERO_VS_PENDING` (EAM-5491) — `test/selenium/cases/06-grading-scores/uc029/low-coverage.cases.js:9`.
- **permission: partial.** Chính chủ/foreign teacher có kiểm; chưa đủ ma trận endpoint. Nguồn: `SCR_001` (EAM-4965) — `test/selenium/cases/06-grading-scores/uc029/student-results.cases.js:24`; `UC029_EXT_FOREIGN_CLASS_GRADEBOOK_DENIED` (EAM-5560) — `test/selenium/cases/06-grading-scores/uc029/comprehensive.cases.js:57`.
- **state: covered.** Official zero khác pending. Nguồn: `UC029_AUTO_ZERO_VS_PENDING` (EAM-5491) — `test/selenium/cases/06-grading-scores/uc029/low-coverage.cases.js:9`.
- **postcondition: partial.** Raw chỉ header không giá trị; menu fallback nav có thể che lỗi điều hướng. Nguồn: `UC029_EXT_RAW_AND_SCALED_10_COLUMNS` (EAM-5559) — `test/selenium/cases/06-grading-scores/uc029/comprehensive.cases.js:41`; `UC029_EXT_STUDENT_CAN_ACCESS_GRADES_VIA_MENU` (EAM-5649) — `test/selenium/cases/06-grading-scores/uc029/expanded10.cases.js:22`.

## UC030 — Quản lý điểm số

Căn cứ: SRS PDF trang 97; quyết định: DEC-GRADE-ADJUST-AUDIT, SRS-UC030.

- **main: covered.** Điểm mới/lý do/old-new score được đọc lại đúng. Nguồn: `SCR_004` (EAM-4968) — `test/selenium/cases/06-grading-scores/uc030/teacher-progress.cases.js:26`; `UC030_EXT_DECIMAL_SCORE_ADJUSTMENT` (EAM-5561) — `test/selenium/cases/06-grading-scores/uc030/comprehensive.cases.js:15`.
- **alternative: covered.** Sai range hoặc thiếu reason không đổi điểm. Nguồn: `SCR_005_OUT_OF_RANGE` (EAM-5065) — `test/selenium/cases/06-grading-scores/uc030/teacher-progress.cases.js:33`; `SCR_005_MISSING_REASON` (EAM-5066) — `test/selenium/cases/06-grading-scores/uc030/teacher-progress.cases.js:33`.
- **permission: covered.** Foreign mutation giữ điểm8 và số audit entries. Nguồn: `UC030_EXT_FOREIGN_TEACHER_ADJUST_DENIED` (EAM-5563) — `test/selenium/cases/06-grading-scores/uc030/comprehensive.cases.js:50`.
- **state: covered.** Hai audit entry riêng, timestamp và old/new đúng. Nguồn: `UC030_AUTO_MULTIPLE_AUDIT_ENTRIES` (EAM-5494) — `test/selenium/cases/06-grading-scores/uc030/low-coverage.cases.js:25`.
- **postcondition: covered.** Result/gradebook student cùng8.5 sau teacher sửa. Nguồn: `UC030_EXT_STUDENT_SEES_UPDATED_SCORE` (EAM-5562) — `test/selenium/cases/06-grading-scores/uc030/comprehensive.cases.js:32`.

## UC031 — Xem kết quảhọc tập

Căn cứ: SRS PDF trang 100; quyết định: DEC-STUDENT-GRADE-IDENTITY, DEC-STUDENT-ANALYTICS, DEC-OVERALL-EQUAL-WEIGHT, SRS-UC031, DEC-SCORE-DISPLAY-TEN.

- **main: partial.** Hai skill có oracle độc lập; chưa fixture4skill equal-weight và HALF_UP. Nguồn: `UC031_AUTO_DISTINCT_SKILL_AVERAGES` (EAM-5496) — `test/selenium/cases/07-results-reports/uc031/low-coverage.cases.js:42`; `UC031_EXT_MULTI_ATTEMPT_RESULT_CONSISTENCY` (EAM-5566) — `test/selenium/cases/07-results-reports/uc031/comprehensive.cases.js:80`.
- **alternative: covered.** Không dữ liệu phải thông báo. Nguồn: `RES_002` (EAM-4971) — `test/selenium/cases/07-results-reports/uc031/student-results.cases.js:25`.
- **permission: covered.** Positive self report, foreign403/404. Nguồn: `UC031_AUTO_FOREIGN_REPORT_DENIED` (EAM-5497) — `test/selenium/cases/07-results-reports/uc031/low-coverage.cases.js:53`.
- **state: covered.** Pending không kéo trung bình về0. Nguồn: `UC031_EXT_PENDING_EXCLUDED_FROM_AVERAGE` (EAM-5564) — `test/selenium/cases/07-results-reports/uc031/comprehensive.cases.js:37`.
- **postcondition: partial.** Ca accessible chỉ title/bool progress; ca khác bù từng skill, chưa overall4skill. Nguồn: `UC031_EXT_STUDENT_ANALYTICS_ACCESSIBLE` (EAM-5652) — `test/selenium/cases/07-results-reports/uc031/expanded10.cases.js:11`.

## UC032 — Xem bài chữa

Căn cứ: SRS PDF trang 103; quyết định: DEC-ANSWER-CAMELCASE, DEC-GRADING-FEEDBACK, DEC-STUDENT-GRADE-IDENTITY, DEC-APPROVED-ANNOTATIONS, DEC-PRESIGNED-AUDIO, DEC-FILE-DOWNLOAD, SRS-UC032.

- **main: partial.** Answer/feedback/score đúng; download chỉ nút/HTTPS URL, audio chỉ src HTTPS chưa phát thật. Nguồn: `UC032_AUTO_WRONG_ANSWER_COMPARISON` (EAM-5498) — `test/selenium/cases/07-results-reports/uc032/low-coverage.cases.js:15`; `UC032_EXT_DOCUMENT_SUBMISSION_VIEW_DOWNLOAD` (EAM-5567) — `test/selenium/cases/07-results-reports/uc032/comprehensive.cases.js:14`; `UC032_EXT_SPEAKING_FEEDBACK_AND_AUDIO` (EAM-5569) — `test/selenium/cases/07-results-reports/uc032/comprehensive.cases.js:60`.
- **alternative: covered.** Pending giải thích chưa chấm, finalScore null. Nguồn: `RES_004` (EAM-4973) — `test/selenium/cases/07-results-reports/uc032/student-results.cases.js:25`.
- **permission: covered.** Foreign không đọc submission/grading hoặc thấy feedback. Nguồn: `UC032_EXT_FOREIGN_STUDENT_SUBMISSION_DENIED` (EAM-5568) — `test/selenium/cases/07-results-reports/uc032/comprehensive.cases.js:48`.
- **state: covered.** Hai lượt không lẫn score/feedback. Nguồn: `UC032_AUTO_ATTEMPT_SPECIFIC_FEEDBACK` (EAM-5499) — `test/selenium/cases/07-results-reports/uc032/low-coverage.cases.js:27`.
- **postcondition: covered.** Feedback unicode và điểm đúng persisted/readback. Nguồn: `UC032_AUTO_WRITING_UNICODE_FEEDBACK` (EAM-5500) — `test/selenium/cases/07-results-reports/uc032/low-coverage.cases.js:42`.

## UC033 — Xem và đánh giá kết quảhọc viên

Căn cứ: SRS PDF trang 106; quyết định: DEC-OVERALL-EQUAL-WEIGHT, SRS-UC033.

- **main: partial.** Lưu evaluation chắc; chưa so bảng điểm/lịch sử4skill trong drawer trước đánh giá. Nguồn: `RES_005` (EAM-4974) — `test/selenium/cases/07-results-reports/uc033/teacher-progress.cases.js:24`; `UC033_AUTO_UNICODE_RELOAD` (EAM-5502) — `test/selenium/cases/07-results-reports/uc033/low-coverage.cases.js:43`.
- **alternative: covered.** Student mới có warning limited data. Nguồn: `RES_006` (EAM-4975) — `test/selenium/cases/07-results-reports/uc033/teacher-progress.cases.js:25`.
- **permission: covered.** Foreign write403/404, ID/content cũ giữ. Nguồn: `UC033_AUTO_FOREIGN_TEACHER_WRITE` (EAM-5503) — `test/selenium/cases/07-results-reports/uc033/low-coverage.cases.js:56`.
- **state: covered.** Nhiều nhận xét giữ history không ghi đè. Nguồn: `UC033_EXT_MULTIPLE_CHRONOLOGICAL_HISTORY` (EAM-5572) — `test/selenium/cases/07-results-reports/uc033/comprehensive.cases.js:75`.
- **postcondition: covered.** Nội dung/class đúng, F5 giữ unicode và tách student. Nguồn: `UC033_AUTO_UNICODE_RELOAD` (EAM-5502) — `test/selenium/cases/07-results-reports/uc033/low-coverage.cases.js:43`; `UC033_AUTO_STUDENT_ISOLATION` (EAM-5501) — `test/selenium/cases/07-results-reports/uc033/low-coverage.cases.js:33`.

## UC034 — Theo dõi tiến độhọc tập

Căn cứ: SRS PDF trang 109; quyết định: SRS-UC034.

- **main: partial.** %50/roster chắc; thiếu fixture late submission và phổ điểm chính xác. Nguồn: `UC034_NEW_COMPLETION_RATE` (EAM-5453) — `test/selenium/cases/07-results-reports/uc034/progress-additions.cases.js:54`; `UC034_NEW_NOT_STARTED_GROUP` (EAM-5454) — `test/selenium/cases/07-results-reports/uc034/progress-additions.cases.js:66`; `RES_007` (EAM-4976) — `test/selenium/cases/07-results-reports/uc034/teacher-progress.cases.js:28`.
- **alternative: partial.** Chỉ search student; chưa chọn assignment cụ thể và so kết quả theo SRS. Nguồn: `UC034_EXT_SEARCH_AND_STATUS_FILTER` (EAM-5573) — `test/selenium/cases/07-results-reports/uc034/comprehensive.cases.js:16`.
- **permission: partial.** Foreign teacher strong; Student kiểm body không chứa literal CSS, chưa bảo đảm không lộ roster. Nguồn: `UC034_NEW_FOREIGN_CLASS_REPORT` (EAM-5459) — `test/selenium/cases/07-results-reports/uc034/progress-additions.cases.js:100`; `UC034_EXT_STUDENT_DENIED_TEACHER_CLASS_PROGRESS` (EAM-5659) — `test/selenium/cases/07-results-reports/uc034/expanded10.cases.js:21`.
- **state: covered.** Official0 counted scored, pending khác0. Nguồn: `UC034_AUTO_ZERO_VS_PENDING` (EAM-5475) — `test/selenium/cases/07-results-reports/uc034/progress-additions.cases.js:111`.
- **postcondition: partial.** Title full API sync nhưng chỉ tên1student/table; có test roster mạnh hơn, late/distribution còn thiếu. Nguồn: `UC034_EXT_CLASS_PROGRESS_API_AND_UI_SYNC` (EAM-5658) — `test/selenium/cases/07-results-reports/uc034/expanded10.cases.js:11`.

## UC035 — Xem báo cáo và thống kê học tập

Căn cứ: SRS PDF trang 112; quyết định: DEC-REPORT-FILTER, DEC-ERROR-NOT-EMPTY, SRS-UC035, DEC-SCORE-DISPLAY-TEN.

- **main: partial.** Bốn metric số so snapshot; users/submissions/distribution chỉ label; thiếu oracle filter course/teacher/phổ điểm. Nguồn: `RES_008_CLASS_COUNT` (EAM-5067) — `test/selenium/cases/07-results-reports/uc035/admin-reports.cases.js:25`; `RES_008_USERS` (EAM-5071) — `test/selenium/cases/07-results-reports/uc035/admin-reports.cases.js:25`; `RES_008_DISTRIBUTION` (EAM-5073) — `test/selenium/cases/07-results-reports/uc035/admin-reports.cases.js:25`; `RES_010` (EAM-4979) — `test/selenium/cases/07-results-reports/uc035/admin-reports.cases.js:34`.
- **alternative: covered.** Empty period báo no-data, hướng dẫn mở rộng và API count0. Nguồn: `RES_009` (EAM-4978) — `test/selenium/cases/07-results-reports/uc035/admin-reports.cases.js:31`.
- **permission: partial.** Title gồm Teacher+Student nhưng code chỉ Teacher trên2API; thiếu Student. Nguồn: `UC035_EXT_TEACHER_DENIED_ADMIN_REPORTS` (EAM-5660) — `test/selenium/cases/07-results-reports/uc035/expanded10.cases.js:6`.
- **state: not_applicable.** Read/export không có transition nghiệp vụ riêng.
- **postcondition: partial.** CSV đúng lớp/số liệu có so sánh; chart distribution chưa numeric oracle. Nguồn: `RES_010` (EAM-4979) — `test/selenium/cases/07-results-reports/uc035/admin-reports.cases.js:34`; `RES_008_DISTRIBUTION` (EAM-5073) — `test/selenium/cases/07-results-reports/uc035/admin-reports.cases.js:25`.

## Ràng buộc phiên bản nguồn

Đối chiếu trích assertion tại `2026-11-30T13:05:30.432263+00:00`: 0 case bị đánh dấu unknown do nguồn đổi. JSON lưu SHA-256 từng file và helper. Dòng được định vị theo nguyên văn assertion. Nhãn DISPATCH_REFERENCE_ONLY chỉ có dispatch, không khẳng định có assertion ngay dòng đó.

Catalog lúc nghiên cứu: `35e58bd0c08b01b1ba6e30bdc6e0dc4c0345be9346147ab717dd7cbc7c90d972`; catalog hiện tại: `35e58bd0c08b01b1ba6e30bdc6e0dc4c0345be9346147ab717dd7cbc7c90d972`. Thay đổi metadata đồng thời không chứng nhận lại runtime cũ. Hash ghi hiện tại ràng buộc trích dẫn đã kiểm, không chứng nhận mọi dòng hoặc bản staging.

## Helper và ưu tiên bổ sung

- `test/selenium/common/flows/support/common/auth.js:69`: successful kiểm dashboard và identity API sau login/reload.
- `test/selenium/common/flows/support/student/attempts.js:44`: submit mặc định chấp nhận dialog/review/direct result; không chứng minh bắt buộc confirm mọi đường đi.
- `test/selenium/common/flows/support/student/attempts.js:91`: verifySubmitted kiểm timestamp/assignment ID; không thay oracle từng câu trả lời.
- `test/selenium/common/flows/grading.js:26`: editor chỉ kiểm ô điểm visible, chưa kiểm đầy đủ nút AI.
- `test/selenium/common/flows/comprehensive-support.js:10`: denied helper chấp nhận401/403/404; cần positive control tránh404 do sai endpoint.

Ưu tiên UC006 update chuyên môn; UC008 quyền mutation/picker rỗng; UC019 cảnh báo câu trống; UC021 confirm mọi kỹ năng; UC029/034/035 oracle lọc/phổ điểm/nộp muộn; UC031 fixture W18/20,S8/10,R6/10,L4/10 cho67.5% và6.8/10; UC032 tải bytes/hash và playback thật.

Không sửa kết quả lịch sử hoặc Qase trong nghiên cứu. Khoảng trống assertion không tự trở thành bug sản phẩm.
