# UC031 — Xem kết quảhọc tập

Suite Qase: 305.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| RES_001 | Bảng điểm tổng quan học viên và số liệu đúng với kết quả đã chấm | student | [student-results.cases.js](student-results.cases.js) | EAM-4970 |
| RES_002 | Chưa có bài được chấm | student | [student-results.cases.js](student-results.cases.js) | EAM-4971 |
| UC031_AUTO_OFFICIAL_ZERO | Reading đã chấm 0 phải hiển thị 0/10 trên đúng thẻ kỹ năng | student | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5495 |
| UC031_AUTO_DISTINCT_SKILL_AVERAGES | Hai kỹ năng điểm 3 và 8 được thống kê độc lập đúng thẻ | student | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5496 |
| UC031_AUTO_FOREIGN_REPORT_DENIED | Học viên xem được báo cáo mình và bị từ chối báo cáo người khác | student | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5497 |
| UC031_EXT_PENDING_EXCLUDED_FROM_AVERAGE | Bài nộp đang Chờ chấm không bị tính thành 0 làm giảm điểm trung bình kỹ năng của Học viên | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5564 |
| UC031_EXT_UPDATED_GRADE_REFLECTS_IN_KPI | Thẻ điểm trung bình kỹ năng tự cập nhật chính xác ngay sau khi Giáo viên chấm thêm bài mới | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5565 |
| UC031_EXT_MULTI_ATTEMPT_RESULT_CONSISTENCY | Thống kê kết quả học tập cá nhân nhất quán giữa UI và API khi bài tập có nhiều lượt nộp đã chấm | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5566 |
| UC031_EXT_STUDENT_ANALYTICS_ACCESSIBLE | Học viên xem biểu đồ và tổng hợp kết quả học tập cá nhân trên /student/analytics | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5652 |
| UC031_EXT_FOREIGN_STUDENT_ANALYTICS_DENIED | Học viên bị chặn xem kết quả học tập của học viên khác | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5653 |
