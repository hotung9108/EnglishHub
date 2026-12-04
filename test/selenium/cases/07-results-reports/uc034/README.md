# UC034 — Theo dõi tiến độhọc tập

Suite Qase: 308.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| RES_007 | Theo dõi tiến độ lớp: % hoàn thành, chưa nộp, nộp muộn | teacher | [teacher-progress.cases.js](teacher-progress.cases.js) | EAM-4976 |
| UC034_NEW_COMPLETION_RATE | Một trong hai học viên nộp bài: tiến độ 50% | teacher | [progress-additions.cases.js](progress-additions.cases.js) | EAM-5453 |
| UC034_NEW_NOT_STARTED_GROUP | Đúng học viên chưa làm và học viên đã nộp | teacher | [progress-additions.cases.js](progress-additions.cases.js) | EAM-5454 |
| UC034_NEW_EMPTY_CLASS_DATA | Báo cáo lớp có học viên nhưng không có bài tập | teacher | [progress-additions.cases.js](progress-additions.cases.js) | EAM-5458 |
| UC034_NEW_ZERO_STUDENTS | Báo cáo lớp không có học viên | teacher | [progress-additions.cases.js](progress-additions.cases.js) | EAM-5474 |
| UC034_NEW_FOREIGN_CLASS_REPORT | Giáo viên ngoài lớp không đọc được báo cáo đích | student | [progress-additions.cases.js](progress-additions.cases.js) | EAM-5459 |
| UC034_AUTO_ZERO_VS_PENDING | Tiến độ lớp phân biệt điểm 0 đã chấm với điểm chờ chấm | teacher | [progress-additions.cases.js](progress-additions.cases.js) | EAM-5475 |
| UC034_EXT_SEARCH_AND_STATUS_FILTER | Tìm kiếm học viên theo họ tên trên bảng Tiến độ lớp lọc chính xác và khôi phục khi xóa lọc | teacher | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5573 |
| UC034_EXT_CLASS_PROGRESS_API_AND_UI_SYNC | Bảng theo dõi tiến độ lớp học hiển thị đầy đủ thành viên lớp | teacher | [expanded10.cases.js](expanded10.cases.js) | EAM-5658 |
| UC034_EXT_STUDENT_DENIED_TEACHER_CLASS_PROGRESS | Chặn Học viên truy cập trang theo dõi tiến độ lớp của Giáo viên | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5659 |
