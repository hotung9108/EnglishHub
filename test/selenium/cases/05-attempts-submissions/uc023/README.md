# UC023 — Xem trạng thái bài làm

Suite Qase: 297.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| DO_023 | Trạng thái bài làm: Chưa làm → Đang làm → Chờ chấm → Đã có điểm | student | [student-attempts.cases.js](student-attempts.cases.js) | EAM-4948 |
| UC023_NEW_NOT_STARTED | Nhãn Chưa làm khi chưa tồn tại lượt làm | student | [status-additions.cases.js](status-additions.cases.js) | EAM-5380 |
| UC023_NEW_IN_PROGRESS | Nhãn Đang làm cho lượt dở thực tế | student | [status-additions.cases.js](status-additions.cases.js) | EAM-5381 |
| UC023_NEW_SUBMITTED_PENDING | Nhãn Chờ chấm cho bài đã nộp chưa có điểm | student | [status-additions.cases.js](status-additions.cases.js) | EAM-5382 |
| UC023_NEW_GRADED_SUMMARY | Bài chấm 7/10 có nhãn và điểm chính thức đúng | student | [status-additions.cases.js](status-additions.cases.js) | EAM-5383 |
| UC023_NEW_GRADED_ZERO | Điểm chính thức 0 không bị coi là chưa chấm | student | [status-additions.cases.js](status-additions.cases.js) | EAM-5384 |
| UC023_NEW_CORRECTION_LINK | Liên kết bài chữa mở đúng lần nộp và nhận xét | student | [status-additions.cases.js](status-additions.cases.js) | EAM-5385 |
| UC023_EXT_MULTIMODULE_MIXED_GRADING_STATUS | Bài tập Đọc + Viết đã nộp hiển thị trạng thái Chờ chấm khi phần Viết chưa được chấm | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5545 |
| UC023_EXT_GRADED_STATUS_VISIBLE_ON_STUDENT_LIST | Danh sách bài tập Học viên cập nhật trạng thái Đã chấm sau khi hoàn tất chấm điểm | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5638 |
| UC023_EXT_TEACHER_SUBMISSIONS_SHOWS_SUBMITTED_COUNT | Giáo viên xem được trạng thái bài nộp của Học viên trong màn quản lý bài nộp | teacher | [expanded10.cases.js](expanded10.cases.js) | EAM-5639 |
