# Biên bản Retest Staging `PR #490`, Cập nhật Trello/GitHub & Bàn giao Bug Mới — 05/12/2026

- **Môi trường kiểm thử:** `https://staging.hotung9108.me (PR #490 · index-QPrIUpo4.js)`
- **Lô Retest Batch 1 (22 ca):** `{'PASSED': 15, 'FAILED': 7, 'BLOCKED': 0, 'SKIPPED': 0}` ([summary](../../../test/selenium/reports/retest-20261205-batch1/summary.json))
- **Lô Retest Batch 2 (14 ca):** `{'PASSED': 0, 'FAILED': 14, 'BLOCKED': 0, 'SKIPPED': 0}` ([summary](../../../test/selenium/reports/retest-20261205-batch2/summary.json))
- **Unit Tests FE (`FE113..116.test.tsx`):** `4/4` files, `16/16 PASSED` ([vitest-fe113-116.log](vitest-fe113-116.log))
- **Unit Tests FE API/Cache (`npm test`, gồm `fe115-cache.test.ts`):** `227/227 PASSED` ([vitest-fe115-cache.log](vitest-fe115-cache.log))
- **Export Tests (`TeacherSubmissionsExport.test.tsx`):** `6/6 PASSED`
- **OPS-52 HikariCP Neon Probe:** `10/10` `/actuator/health` `HTTP 200 UP` (`min 199.2ms / p50 271.4ms / max 587.9ms`) ([ops52-hikaricp-probe.json](ops52-hikaricp-probe.json))

## 1. GitHub Issues Đã Comment & Đóng (`CLOSED` — 13 Issues)
| Issue | Tiêu đề | Kết luận |
|---|---|---|
| [#472](https://github.com/hotung9108/EnglishHub/issues/472) | [FE][Admin Tổng quan] Lối tắt Quản lý tài khoản dẫn tới /admin/users không tồn tại | `CLOSED` |
| [#473](https://github.com/hotung9108/EnglishHub/issues/473) | [FE][Admin Tài khoản] Badge số lượng vai trò đếm theo trang hiện tại thay vì tổng dữ liệu | `CLOSED` |
| [#474](https://github.com/hotung9108/EnglishHub/issues/474) | [FE][Admin Tài khoản] Lọc trạng thái bỏ sót tài khoản khớp nằm ngoài trang đầu | `CLOSED` |
| [#477](https://github.com/hotung9108/EnglishHub/issues/477) | [FE][Teacher Lớp học] Card bài tập DRAFT bị gắn nhãn Đã đóng | `CLOSED` |
| [#478](https://github.com/hotung9108/EnglishHub/issues/478) | [FE][Admin Tạo lớp] Sĩ số 0 và 151 thiếu phản hồi validation ngay trên form | `CLOSED` |
| [#480](https://github.com/hotung9108/EnglishHub/issues/480) | [QA/Đặc tả] Đối chiếu expected GRADED của submission cha sau chấm, giữ nguyên lịch sử FAIL | `CLOSED` |
| [#438](https://github.com/hotung9108/EnglishHub/issues/438) | [FE][Submission Result] Màn kết quả chi tiết bài nộp chỉ hiển thị điểm thô 10/20 chưa quy đổi thang 10 | `CLOSED` |
| [#407](https://github.com/hotung9108/EnglishHub/issues/407) | [BE][Assignment Validation] Điểm 1000 gây HTTP 500 khi tạo module hoặc câu hỏi | `CLOSED` |
| [#414](https://github.com/hotung9108/EnglishHub/issues/414) | [MAI-04] Cập nhật tài khoản mẫu trong README để fresh setup có thể đăng nhập | `CLOSED` |
| [#336](https://github.com/hotung9108/EnglishHub/issues/336) | [FE/BE][Admin Password][BUG-01] Kiểm chứng và xử lý luồng cấp lại mật khẩu học viên/giáo viên | `CLOSED` |
| [#338](https://github.com/hotung9108/EnglishHub/issues/338) | [FE][Admin Profiles][BUG-03] Bổ sung hoặc hoàn thiện đường chỉnh sửa hồ sơ giáo viên/học viên | `CLOSED` |
| [#374](https://github.com/hotung9108/EnglishHub/issues/374) | [FE/BE][Admin Reports] Báo cáo tổng thiếu tổng người dùng, tổng bài nộp và phổ điểm | `CLOSED` |
| [#375](https://github.com/hotung9108/EnglishHub/issues/375) | [FE][Admin Reports] Lọc thời gian không có bài vẫn thiếu giải thích và gợi ý mở rộng bộ lọc | `CLOSED` |

## 2. GitHub Issues Đã Comment Kết quả Retest & Giữ Mở (`OPEN` — 11 Issues)
| Issue | Tiêu đề | Lý do giữ mở |
|---|---|---|
| [#475](https://github.com/hotung9108/EnglishHub/issues/475) | [FE/API][Admin Lớp học] Cài đặt lớp thiếu điều khiển sửa ngày bắt đầu và kết thúc đào tạo | FE (`ClassDetails.tsx:168-196`) đã gửi `startDate/endDate`, BE (`UpdateClassRequest.java`) chưa lưu `startDate` (chờ `[BE-94]`) |
| [#476](https://github.com/hotung9108/EnglishHub/issues/476) | [FE/API][Teacher Thành viên lớp] Hàng học viên hiển thị dấu — thay cho email | BE (`ClassMemberDetail.java:4`, `ClassMemberResponse.java:5`) chưa trả `email` (chờ `[BE-94]`) |
| [#479](https://github.com/hotung9108/EnglishHub/issues/479) | [BE][Thành viên lớp] Có thể thêm học viên thứ 151 dù giới hạn toàn cục là 150 | `DT_CLS_001` & `MEM_004_ABOVE` thêm học viên thứ 151 vẫn trả `HTTP 201` (chờ `[BE-94]`) |
| [#481](https://github.com/hotung9108/EnglishHub/issues/481) | [Đặc tả/UX][QA] Chốt các kiến nghị mã giáo viên, mật khẩu khởi tạo, kho lớp và đáp án khi làm lại | Phần FE (`FE-113`) đã xong; còn chờ `[BE-94]` và ẩn đáp án khi còn lượt làm lại (`StudentSubmissionResult.tsx:1566-1575`) |
| [#482](https://github.com/hotung9108/EnglishHub/issues/482) | [QA][30/11/2026] Tổng hợp đối soát Qase, 35 UC, kiểm thử UI/E2E và kế hoạch Usability–Maintainability | Issue tổng kết toàn chiến dịch đối soát QA `05/12/2026` |
| [#441](https://github.com/hotung9108/EnglishHub/issues/441) | [FE/BE][Classes] Mã lớp gợi ý/tự sinh trên form Tạo lớp chỉ hiển thị xem trước, chưa được lưu và trả về qua API | Tự sinh `ENG-1139/1140` đạt, nhưng mã tùy chỉnh `CUST-84071` vẫn bị BE ghi đè thành `ENG-1146` |
| [#351](https://github.com/hotung9108/EnglishHub/issues/351) | [FE][Assignment Delete][BUG-16] Hoàn thiện đường xóa bài tập và cảnh báo ảnh hưởng dữ liệu | `ASG_027_DELETE_HISTORY` trả `HTTP 404` cho `GET /gradings/{id}` do `GradingContextJpaAdapter.java:78` lọc `!isDeleted()` |
| [#352](https://github.com/hotung9108/EnglishHub/issues/352) | [FE/BE][Assignment Attempts][BUG-17] Kiểm chứng cập nhật maxSubmissions trên bài đã tạo | `ASG_010` nhập tay `11` vẫn giữ `11` do `TeacherCreateAssignment.tsx:838` thiếu `Math.min(10, ...)` |
| [#358](https://github.com/hotung9108/EnglishHub/issues/358) | [Spec/BE][Attempt Policy][BUG-23] Chốt và xử lý thay đổi maxSubmissions/module sau khi có lượt nộp | Liên kết `#352` và chờ kiểm sửa cấu trúc module sau khi có lượt nộp |
| [#361](https://github.com/hotung9108/EnglishHub/issues/361) | [AI/BE][Short Writing AI][BUG-26] Áp dụng tối thiểu 20 từ để AI chấm bài Writing | Chờ áp dụng ngưỡng 20 từ phía dịch vụ AI/BE (phần chặn file input client tách sang issue mới) |
| [#154](https://github.com/hotung9108/EnglishHub/issues/154) | [FE][Export] Xuất danh sách bài nộp không tạo file sau 60 giây | Unit test `6/6 PASS` & có toast lỗi ở `TeacherAssignmentDetails.tsx:157-199`; giữ mở chờ test giả lập lỗi tải file trực tiếp |

## 3. Cập nhật Trello Board `Project1`
### Đã chuyển sang `Done (Bổ sung)` (6 thẻ)
- `[QA-31]` — PR `#491` merged, Qase Runs 53–65, Lighthouse `95/100`
- `[FE-113]` — `#472, #473, #474` đóng, UX FE `#481` & `FE113.test.tsx` PASS
- `[FE-115]` — `227/227` API/Cache tests PASS, vendor chunks `200 OK`, `8/8` `NFR_002_*` PASS
- `[FE-116]` — Refactor 3 trang lớn + `FE116.test.tsx` & luồng UI `UC027/032/034` PASS
- `[OPS-52]` — `10/10` `/actuator/health` `UP`, ổn định toàn chiến dịch NFR & Retest
- `[OPS-48]` — `v1.0.0/v1.0.1`, `docker-compose.prod.yml`, `README.md` 3 tài khoản mẫu login `200 OK` (`#414` đóng)
### Giữ lại theo dõi (4 thẻ đã comment)
- `[FE-114]` (`Testing`) — `#477, #478` đạt; `#475, #476` chờ `[BE-94]`
- `[BE-92]` (`Testing`) — Đã review tĩnh an toàn; `PH-03` chờ cửa sổ bảo trì DB
- `[BE-93]` (`Ongoing`) — Còn lỗi mã lớp tùy chỉnh (`#441`)
- `[QA-39]` (`Sprint Backlog`) — Đã tick 3/4 DoD; 4/7 issue Sprint 10 đã đóng (`#336, #338, #374, #375`), 3 issue giữ mở (`#351, #352, #358`)

## 4. GitHub Issues Mới Tạo Bàn Giao Cho Dev (9 Issues · `#492..#500`)
| Issue | Tiêu đề | Nhãn |
|---|---|---|
| [#492](https://github.com/hotung9108/EnglishHub/issues/492) | [FE][Exam Workspace][UC018, UC019, UC020] Mất bản nháp câu trả lời ngắn Reading & Listening khi tải lại trang hoặc quay lại từ Tổng quan | `bug` |
| [#493](https://github.com/hotung9108/EnglishHub/issues/493) | [FE/BE][File Validation][UC012, UC016] Chưa chặn tệp bài Viết < 20 từ / > 10MB và tệp Audio Nghe vượt giới hạn ở bước xác nhận | `bug` |
| [#494](https://github.com/hotung9108/EnglishHub/issues/494) | [FE/BE][Assignment Validation][UC012, UC013] Thiếu chặn tiêu đề > 200 ký tự, hạn nộp quá khứ, nút mở lại bài và hộp thoại xác nhận công bố | `bug` |
| [#495](https://github.com/hotung9108/EnglishHub/issues/495) | [BE][RBAC Reports][UC035] Tài khoản Giáo viên gọi GET /api/v1/reports/overview vẫn nhận HTTP 200 thay vì 403 Forbidden | `bug` |
| [#496](https://github.com/hotung9108/EnglishHub/issues/496) | [FE][Score Display][UC031, UC034] Điểm chính thức bằng 0 bị hiển thị nhầm thành 'Chưa có điểm' / '—' như bài chưa chấm | `bug` |
| [#497](https://github.com/hotung9108/EnglishHub/issues/497) | [FE][Mobile & Tablet Responsive][UC004, UC018, UC021, UC022, UC024] Ẩn khung câu hỏi trên Mobile (390×844) và lệch/che phủ overlay trên Tablet (820×1180) | `bug` |
| [#498](https://github.com/hotung9108/EnglishHub/issues/498) | [FE][Usability & List][USA-01, UC006] Form tạo bài tập thiếu htmlFor ở 3 nhãn và danh sách Giáo viên chỉ tải 100 bản ghi đầu lọc client | `bug` |
| [#499](https://github.com/hotung9108/EnglishHub/issues/499) | [BE][Student Code][UC007] Tạo học viên để trống studentCode không tự sinh mã định dạng STD + 6 chữ số theo chốt PM #340 | `bug` |
| [#500](https://github.com/hotung9108/EnglishHub/issues/500) | [FE][Admin Teacher Profile][UC006] Cập nhật hồ sơ giáo viên thành công nhưng thiếu thông báo phản hồi trực quan (Toast/Banner) | `bug` |
