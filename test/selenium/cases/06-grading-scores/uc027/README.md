# UC027 — Chấm bài đọc

Suite Qase: 301.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| GRD_013_SCORE_0 | Chấm Đọc: 0/10 | student | [student-grading.cases.js](student-grading.cases.js) | EAM-5059 |
| GRD_013_SCORE_5 | Chấm Đọc: 5/10 | student | [student-grading.cases.js](student-grading.cases.js) | EAM-5060 |
| GRD_013_SCORE_10 | Chấm Đọc: 10/10 | student | [student-grading.cases.js](student-grading.cases.js) | EAM-5061 |
| GRD_015 | Bài Đọc/Nghe chưa có đáp án chuẩn | student | [student-grading.cases.js](student-grading.cases.js) | EAM-4963 |
| UC027_AUTO_UNEQUAL_QUESTION_WEIGHTS | Hai câu trọng số 3 và 7: chỉ đúng câu đầu phải được 3/10 | student | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5490 |
| UC027_EXT_MCQ_AUTO_GRADE_ACCURACY | Tự động chấm bài Đọc gồm 4 câu MCQ (2.5 điểm/câu): đúng 3/4 câu đạt chính xác 7.5/10 | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5552 |
| UC027_EXT_BLANK_SUBMISSION_ZERO_SCORE | Nộp bài Đọc để trống toàn bộ câu hỏi tự động hoàn tất chấm 0/10, không kẹt chờ chấm | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5553 |
| UC027_EXT_SCALE_NORMALIZATION_TO_10 | Quy đổi chuẩn hóa thang điểm về thang 10 khi tổng điểm thô câu hỏi khác 10 (#360) | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5554 |
| UC027_EXT_MIXED_READING_WRITING_AUTO_PARTIAL | Bài tập ghép Đọc + Viết tự động chấm ngay phần Đọc trong khi giữ phần Viết chờ chấm tay | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5555 |
| UC027_EXT_CASE_INSENSITIVE_SHORT_ANSWER | Chấm tự động Reading chuẩn hóa khoảng trắng và không phân biệt hoa thường | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5644 |
| UC027_EXT_ZERO_SCORE_ALL_WRONG | Chấm tự động Reading ghi nhận chính xác 0 điểm khi sai toàn bộ câu hỏi | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5645 |
