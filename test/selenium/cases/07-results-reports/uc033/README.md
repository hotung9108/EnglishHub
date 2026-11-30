# UC033 — Xem và đánh giá kết quảhọc viên

Suite Qase: 307.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| RES_005 | Giáo viên đánh giá năng lực học viên | teacher | [teacher-progress.cases.js](teacher-progress.cases.js) | EAM-4974 |
| RES_006 | Học viên mới thiếu dữ liệu | teacher | [teacher-progress.cases.js](teacher-progress.cases.js) | EAM-4975 |
| UC033_AUTO_STUDENT_ISOLATION | Hai học viên cùng lớp có lịch sử nhận xét tách biệt | teacher | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5501 |
| UC033_AUTO_UNICODE_RELOAD | Nhận xét nhiều dòng được lưu đúng lớp và còn nguyên sau tải lại | teacher | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5502 |
| UC033_AUTO_FOREIGN_TEACHER_WRITE | Giáo viên ngoài lớp không thêm được nhận xét vào học viên đích | teacher | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5503 |
| UC033_EXT_EMPTY_EVALUATION_REJECTED | Chặn gửi nhận xét đánh giá học viên rỗng hoặc chỉ toàn khoảng trắng trên cả Drawer và API | teacher | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5570 |
| UC033_EXT_DELETE_OWN_EVALUATION | Giáo viên xóa nhận xét đánh giá đã tạo và xác nhận lịch sử cập nhật sạch khi mở lại | teacher | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5571 |
| UC033_EXT_MULTIPLE_CHRONOLOGICAL_HISTORY | Lưu liên tiếp nhiều nhận xét cho cùng học viên giữ đầy đủ các mốc lịch sử không ghi đè | teacher | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5572 |
| UC033_EXT_CREATE_AND_READ_STUDENT_EVALUATION | Giáo viên tạo đánh giá định kỳ cho học viên và đối chiếu danh sách đánh giá | teacher | [expanded10.cases.js](expanded10.cases.js) | EAM-5656 |
| UC033_EXT_STUDENT_CANNOT_CREATE_EVALUATION | Học viên bị chặn khi gọi API tạo đánh giá của Giáo viên | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5657 |
