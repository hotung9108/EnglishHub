# UC015 — Xem bài tập

Suite Qase: 289.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| DO_001 | Xem chi tiết bài tập | student | [student-attempts.cases.js](student-attempts.cases.js) | EAM-4926 |
| DO_002 | Xem bài đã khóa / chưa mở | student | [student-attempts.cases.js](student-attempts.cases.js) | EAM-4927 |
| UC015_AUTO_EXACT_DEADLINE | Hạn nộp trên tổng quan khớp đúng bài được mở | student | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5478 |
| UC015_AUTO_REFRESH_NO_ATTEMPT | Chỉ xem và tải lại tổng quan không tiêu hao lượt làm | student | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5479 |
| UC015_AUTO_FOREIGN_OVERVIEW | URL tổng quan bài ngoài lớp không lộ đề hoặc tạo lượt | student | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5480 |
| UC015_EXT_DRAFT_HIDDEN_FROM_STUDENT | Bài tập ở trạng thái Nháp (DRAFT) ẩn hoàn toàn khỏi Học viên trên cả danh sách và URL trực tiếp | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5524 |
| UC015_EXT_SKILL_AND_SEARCH_FILTER | Học viên tìm kiếm bài tập theo từ khóa tiêu đề lọc chính xác từng bài | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5525 |
| UC015_EXT_REMAINING_ATTEMPTS_DISPLAY | Trang tổng quan bài tập hiển thị đúng tỷ lệ lượt làm theo maxSubmissions thực tế từ API | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5526 |
| UC015_EXT_FOREIGN_STUDENT_VIEW_DENIED | Học viên ngoài lớp bị chặn xem chi tiết bài tập của lớp khác | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5626 |
| UC015_EXT_TEACHER_DETAIL_SHOWS_MODULES | Giáo viên xem chi tiết bài tập hiển thị đầy đủ thông tin module và dữ liệu API khớp | teacher | [expanded10.cases.js](expanded10.cases.js) | EAM-5673 |
