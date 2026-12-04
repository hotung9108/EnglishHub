# UC010 — Xem danh sách lớp học

Suite Qase: 284.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| CLV_001 | Học viên chỉ thấy lớp mình tham gia | student | [student-classes.cases.js](student-classes.cases.js) | EAM-4901 |
| CLV_002 | Giáo viên chỉ thấy lớp mình phụ trách | teacher | [teacher-classes.cases.js](teacher-classes.cases.js) | EAM-4902 |
| CLV_003 | Chưa thuộc lớp nào | student | [student-classes.cases.js](student-classes.cases.js) | EAM-4903 |
| CLV_004_EMPTY_TEACHER | Giáo viên chưa phụ trách lớp có thông báo và gợi ý liên hệ | teacher | [teacher-classes.cases.js](teacher-classes.cases.js) | EAM-5176 |
| CLV_005_STUDENT | Học viên chọn lớp của mình từ danh sách để mở chi tiết | student | [student-classes.cases.js](student-classes.cases.js) | EAM-5177 |
| CLV_005_TEACHER | Giáo viên chọn lớp phụ trách từ danh sách để quản lý | teacher | [teacher-classes.cases.js](teacher-classes.cases.js) | EAM-5178 |
| UC010_EXT_FOREIGN_CLASS_STUDENT_DENIED | Học viên ngoài lớp không xem được chi tiết lớp học không tham gia | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5517 |
| UC010_EXT_SEARCH_FILTER_CLASS | Giáo viên tìm kiếm lớp phụ trách theo tên lớp và khôi phục danh sách khi xóa lọc | teacher | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5518 |
| UC010_EXT_STUDENT_CLASS_SEARCH_AND_RESET | Học viên tìm kiếm lớp học theo từ khóa, xử lý không kết quả và khôi phục danh sách | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5621 |
| UC010_EXT_TEACHER_CLASS_VIEW_CONSISTENT | Đối chiếu danh sách lớp của Giáo viên giữa UI và API phân công | teacher | [expanded10.cases.js](expanded10.cases.js) | EAM-5622 |
