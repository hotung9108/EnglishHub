# UC018 — Làm bài tập đọc

Suite Qase: 292.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| DO_009 | Bài Đọc: trả lời đủ và lưu | student | [student-attempts.cases.js](student-attempts.cases.js) | EAM-4934 |
| DO_010 | Chưa trả lời hết: cảnh báo số câu trống | student | [student-attempts.cases.js](student-attempts.cases.js) | EAM-4935 |
| UC018_AUTO_DISTINCT_ANSWERS | Ba câu trả lời khác nhau được lưu đúng questionId | student | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5483 |
| UC018_AUTO_EDIT_BEFORE_SUBMIT | Sửa đáp án trước nộp: chỉ lưu giá trị cuối | student | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5484 |
| UC018_AUTO_NAVIGATION_RETAINS | Chuyển câu qua lại giữ đúng đáp án từng câu đến khi nộp | student | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5485 |
| UC018_EXT_MCQ_OPTION_SELECTION | Làm bài Đọc dạng trắc nghiệm 4 lựa chọn (MCQ): chọn và đổi đáp án trước khi nộp | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5530 |
| UC018_EXT_MIXED_QUESTION_TYPES | Làm bài Đọc kết hợp cả câu trắc nghiệm MCQ và câu điền từ ngắn trong cùng module | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5531 |
| UC018_EXT_PREV_NEXT_BOUNDARY_NAV | Điều hướng tuần tự bằng nút Câu sau và Câu trước giữ nguyên đoạn văn và đáp án đã nhập | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5532 |
| UC018_EXT_SUBMITTED_READONLY_LOCK | Bài Đọc đã nộp hết lượt tự động khóa chỉnh sửa trên UI và từ chối nộp đè qua API | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5533 |
| UC018_EXT_PASSAGE_AND_QUESTION_VISIBLE | Giao diện làm bài Reading hiển thị đầy đủ nội dung đọc hiểu và ô trả lời | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5629 |
| UC018_EXT_DRAFT_SHORT_ANSWER_RELOAD_PERSISTS | Đáp án đang nhập trên bài Reading được bảo toàn sau khi reload trang | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5630 |
