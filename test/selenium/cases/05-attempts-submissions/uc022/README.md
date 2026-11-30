# UC022 — Quản lý lần làm và làm lại bài

Suite Qase: 296.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| DO_019_FIRST | Lượt làm bài: FIRST | student | [student-attempts.cases.js](student-attempts.cases.js) | EAM-5051 |
| DO_019_LAST | Lượt làm bài: LAST | student | [student-attempts.cases.js](student-attempts.cases.js) | EAM-5052 |
| DO_019_EXHAUSTED | Lượt làm bài: EXHAUSTED | student | [student-attempts.cases.js](student-attempts.cases.js) | EAM-5053 |
| DO_020 | Làm lại khi bài đã bị khóa | student | [student-attempts.cases.js](student-attempts.cases.js) | EAM-4945 |
| DO_021 | Lịch sử các lần nộp hiển thị đúng | student | [student-attempts.cases.js](student-attempts.cases.js) | EAM-4946 |
| UC022_EXT_PRESERVE_PREVIOUS_ATTEMPT_DATA | Làm lại lượt thứ 2 với đáp án mới vẫn bảo toàn nguyên vẹn dữ liệu đáp án của lượt 1 | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5542 |
| UC022_EXT_SINGLE_ACTIVE_IN_PROGRESS | Mở lại bài tập khi đang có lượt làm dở tiếp tục đúng lượt cũ, không sinh 2 lượt IN_PROGRESS | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5543 |
| UC022_EXT_RETRY_MULTIMODULE_FRESH_STATE | Tạo lượt làm lại thứ 2 trên bài tập đa kỹ năng khởi tạo mới các module sạch sẽ | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5544 |
| UC022_EXT_MAX_ATTEMPT_LIMIT_BLOCKED | Chặn tạo thêm lượt làm mới khi đã đạt tối đa maxSubmissions | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5636 |
| UC022_EXT_SECOND_ATTEMPT_INCREMENTS_COUNT | Cho phép làm lại lượt 2 khi chưa vượt maxSubmissions = 2 | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5637 |
