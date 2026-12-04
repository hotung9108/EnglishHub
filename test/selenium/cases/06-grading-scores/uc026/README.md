# UC026 — Hỗtrợchấm chữa bài nói bằng AI

Suite Qase: 300.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| GRD_011 | AI hỗ trợ chấm Nói: transcript + IPA + điểm đề xuất | teacher | [teacher-grading.cases.js](teacher-grading.cases.js) | EAM-4959 |
| GRD_012 | Ghi âm chất lượng kém/nhiều tạp âm | teacher | [teacher-grading.cases.js](teacher-grading.cases.js) | EAM-4960 |
| UC026_AUTO_FULL_TRANSCRIPT | Toàn bộ transcript Speaking trên UI khớp kết quả AI thực | teacher | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5487 |
| UC026_AUTO_SUGGESTION_NOT_OFFICIAL | Điểm AI Speaking hiển thị đúng nhưng chưa thành điểm chính thức | teacher | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5488 |
| UC026_AUTO_TEACHER_OVERRIDES_AI | Giáo viên quyết định điểm khác đề xuất AI và học viên nhận đúng điểm đó | teacher | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5489 |
| UC026_EXT_MANUAL_SPEAKING_WITHOUT_AI | Giáo viên nghe và chấm điểm bài Nói thủ công trực tiếp không cần kích hoạt AI (Fallback) | teacher | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5549 |
| UC026_EXT_FOREIGN_TEACHER_AI_GRADING_DENIED | Giáo viên ngoài lớp bị chặn kích hoạt AI hoặc lưu điểm trên bài Nói của lớp khác | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5550 |
| UC026_EXT_SPEAKING_BOUNDARY_SCORE_VALIDATION | Chặn lưu điểm bài Nói nằm ngoài biên thang điểm 0..10 (-1 và 11) | teacher | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5551 |
| UC026_EXT_STUDENT_CANNOT_TRIGGER_SPEAKING_AI | Học viên bị từ chối quyền gọi API AI đánh giá bài Nói | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5642 |
| UC026_EXT_TEACHER_GRADES_SPEAKING_MANUALLY_BEFORE_AI | Giáo viên chủ động chấm thủ công bài Speaking độc lập với gợi ý AI | teacher | [expanded10.cases.js](expanded10.cases.js) | EAM-5643 |
