# UC030 — Quản lý điểm số

Suite Qase: 304.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| SCR_004 | Điều chỉnh điểm kèm lý do; lưu lịch sử | teacher | [teacher-progress.cases.js](teacher-progress.cases.js) | EAM-4968 |
| SCR_005_OUT_OF_RANGE | Điều chỉnh điểm: OUT_OF_RANGE | teacher | [teacher-progress.cases.js](teacher-progress.cases.js) | EAM-5065 |
| SCR_005_MISSING_REASON | Điều chỉnh điểm: MISSING_REASON | teacher | [teacher-progress.cases.js](teacher-progress.cases.js) | EAM-5066 |
| UC030_AUTO_ADJUST_TO_ZERO | Điều chỉnh điểm 5 xuống 0, lưu lý do và lịch sử chính xác | teacher | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5493 |
| UC030_AUTO_MULTIPLE_AUDIT_ENTRIES | Hai lần điều chỉnh giữ cả hai mốc điểm và lý do riêng | teacher | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5494 |
| UC030_EXT_DECIMAL_SCORE_ADJUSTMENT | Điều chỉnh điểm sang số thập phân lẻ (7.5) kèm lý do bảo toàn chính xác phần thập phân | teacher | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5561 |
| UC030_EXT_STUDENT_SEES_UPDATED_SCORE | Điểm số sau khi Giáo viên điều chỉnh được đồng bộ ngay sang trang Kết quả và Bảng điểm Học viên | teacher | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5562 |
| UC030_EXT_FOREIGN_TEACHER_ADJUST_DENIED | Giáo viên ngoài lớp không thể gửi yêu cầu sửa điểm hoặc ghi thêm lịch sử audit trái phép | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5563 |
| UC030_EXT_AUDIT_LOG_CREATED_ON_SCORE_EDIT | Chỉnh sửa điểm đã chấm tạo đúng lịch sử biến động điểm và lý do | teacher | [expanded10.cases.js](expanded10.cases.js) | EAM-5650 |
| UC030_EXT_ADMIN_VIEW_AUDIT_GRADINGS_PAGE | Admin truy cập màn hình Lịch sử chỉnh sửa điểm toàn hệ thống | admin | [expanded10.cases.js](expanded10.cases.js) | EAM-5651 |
