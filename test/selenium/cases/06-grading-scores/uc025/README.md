# UC025 — Hỗtrợchấm chữa bài viết bằng AI

Suite Qase: 299.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| GRD_008_ACCEPTED | Duyệt gợi ý AI: ACCEPTED | teacher | [teacher-grading.cases.js](teacher-grading.cases.js) | EAM-5054 |
| GRD_008_REJECTED | Duyệt gợi ý AI: REJECTED | teacher | [teacher-grading.cases.js](teacher-grading.cases.js) | EAM-5055 |
| GRD_009 | AI chậm/gián đoạn → cho chấm thủ công / gửi lại | teacher | [teacher-grading.cases.js](teacher-grading.cases.js) | EAM-4957 |
| GRD_010_EMPTY | GRD_010: EMPTY | teacher | [teacher-grading.cases.js](teacher-grading.cases.js) | EAM-5056 |
| GRD_010_SHORT | GRD_010: SHORT | teacher | [teacher-grading.cases.js](teacher-grading.cases.js) | EAM-5057 |
| UC025_EXT_CRITERIA_SUGGESTION_NON_FINAL | AI phân tích bài Viết trả về điểm gợi ý và nhận xét nhưng giữ nguyên trạng thái chưa chốt điểm | teacher | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5546 |
| UC025_EXT_TEACHER_OVERRIDE_AI_WRITING | Giáo viên chấm điểm khác đề xuất của AI Writing, Học viên nhận đúng điểm Giáo viên quyết định | teacher | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5547 |
| UC025_EXT_MANUAL_GRADING_WITHOUT_AI | Giáo viên chấm điểm và lưu nhận xét bài Viết trực tiếp mà không cần kích hoạt AI | teacher | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5548 |
| UC025_EXT_STUDENT_CANNOT_TRIGGER_WRITING_AI | Học viên bị chặn quyền gọi API kích hoạt AI chấm bài viết | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5641 |
| UC025_EXT_AI_STATUS_VISIBLE_ON_GRADING_EDITOR | Màn chấm bài Writing hiển thị đầy đủ công cụ kích hoạt AI gợi ý cho Giáo viên | teacher | [expanded10.cases.js](expanded10.cases.js) | EAM-5675 |
