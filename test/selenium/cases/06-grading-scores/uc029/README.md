# UC029 — Xem điểm số

Suite Qase: 303.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| SCR_001 | Học viên chỉ thấy điểm của mình | student | [student-results.cases.js](student-results.cases.js) | EAM-4965 |
| SCR_002 | Giáo viên xem điểm cả lớp; lọc theo bài/khoảng thời gian | teacher | [teacher-progress.cases.js](teacher-progress.cases.js) | EAM-4966 |
| SCR_003 | Bài chưa chấm hiển thị 'Đang chấm' | student | [student-results.cases.js](student-results.cases.js) | EAM-4967 |
| UC029_AUTO_ZERO_VS_PENDING | Bảng điểm phân biệt điểm 0 đã chấm và ô chờ chấm của bài khác | student | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5491 |
| UC029_AUTO_DISTINCT_SKILL_SCORES | Điểm từng bài và kỹ năng không bị gán chéo giữa hai hàng | student | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5492 |
| UC029_EXT_STUDENT_CLASS_AND_SKILL_FILTER | Học viên lọc theo kỹ năng và tìm kiếm tên bài trên Bảng điểm cá nhân | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5558 |
| UC029_EXT_RAW_AND_SCALED_10_COLUMNS | Bảng điểm hiển thị đồng thời cột Điểm gốc và cột chuẩn hóa Thang 10 để đối soát (#360) | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5559 |
| UC029_EXT_FOREIGN_CLASS_GRADEBOOK_DENIED | Giáo viên ngoài lớp bị từ chối xem sổ điểm và danh sách thành viên của lớp khác | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5560 |
| UC029_EXT_PENDING_SUBMISSION_NOT_SHOWN_AS_ZERO | Bài nộp đang Chờ chấm không bị hiển thị nhầm thành điểm 0 trên Bảng điểm | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5648 |
| UC029_EXT_STUDENT_CAN_ACCESS_GRADES_VIA_MENU | Học viên truy cập màn hình Xem điểm số qua điều hướng giao diện chuẩn | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5649 |
