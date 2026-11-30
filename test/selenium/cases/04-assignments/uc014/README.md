# UC014 — Khóa bài tập

Suite Qase: 288.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| ASG_019 | Mở → Khóa bài tập; HV không nộp mới được | teacher | [teacher-assignments.cases.js](teacher-assignments.cases.js) | EAM-4922 |
| ASG_020 | Hủy xác nhận khóa | teacher | [teacher-assignments.cases.js](teacher-assignments.cases.js) | EAM-4923 |
| ASG_026_BLOCK_EXISTING_ATTEMPT | Khóa bài chặn nộp cuối lượt làm đã bắt đầu trước đó | teacher | [teacher-assignments.cases.js](teacher-assignments.cases.js) | EAM-5184 |
| UC014_AUTO_CANCEL_STILL_SUBMIT | Hủy đóng bài rồi học viên thực sự nộp được bài | teacher | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5476 |
| UC014_AUTO_CLOSED_RELOAD | Trạng thái đóng được lưu sau tải lại và đồng bộ tới học viên | teacher | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5477 |
| UC014_EXT_CLOSED_PRESERVES_SUBMITTED | Khóa bài tập bảo toàn nguyên vẹn bài đã nộp trước đó và khóa tạo lượt mới | teacher | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5521 |
| UC014_EXT_FOREIGN_TEACHER_CLOSE_DENIED | Giáo viên ngoài lớp không thể đóng bài tập đang mở của lớp khác | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5522 |
| UC014_EXT_STUDENT_START_AFTER_CLOSE_API | Sau khi khóa bài tập, cả nút giao diện lẫn API khởi tạo lượt làm mới đều bị chặn | teacher | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5523 |
| UC014_EXT_CLOSED_ASSIGNMENT_BLOCKS_SUBMIT_API | Bài tập đã khóa chặn Học viên khởi tạo lượt làm mới qua API | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5625 |
| UC014_EXT_CLOSED_LIST_BADGE_SYNC | Bài tập đã khóa đồng bộ trạng thái Đã đóng giữa danh sách Giáo viên và tổng quan Học viên | teacher | [expanded10.cases.js](expanded10.cases.js) | EAM-5672 |
