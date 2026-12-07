# UC028 — Chấm bài nghe

Suite Qase: 302.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| GRD_014_EXACT | GRD_014: EXACT | student | [student-grading.cases.js](student-grading.cases.js) | EAM-5062 |
| GRD_014_CASE | GRD_014: CASE | student | [student-grading.cases.js](student-grading.cases.js) | EAM-5063 |
| GRD_014_WHITESPACE | GRD_014: WHITESPACE | student | [student-grading.cases.js](student-grading.cases.js) | EAM-5064 |
| GRD_018_LISTENING_ZERO | Chấm tự động Nghe: không câu nào đúng, điểm 0/10 | student | [student-grading.cases.js](student-grading.cases.js) | EAM-5186 |
| GRD_018_LISTENING_HALF | Chấm tự động Nghe: một trong hai câu đúng, điểm 5/10 | student | [student-grading.cases.js](student-grading.cases.js) | EAM-5187 |
| GRD_018_LISTENING_FULL | Chấm tự động Nghe: cả hai câu đúng, điểm 10/10 | student | [student-grading.cases.js](student-grading.cases.js) | EAM-5188 |
| UC028_EXT_LISTENING_MCQ_AUTO_GRADE | Tự động chấm bài Nghe 4 câu MCQ: trả lời đúng 3/4 câu đạt chính xác 7.5/10 | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5556 |
| UC028_EXT_LISTENING_UNEQUAL_WEIGHTS | Tự động chấm bài Nghe có trọng số câu hỏi lệch nhau (2 điểm và 8 điểm) | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5557 |
| UC028_EXT_CASE_INSENSITIVE_LISTENING | Chấm tự động Listening chuẩn hóa khoảng trắng và không phân biệt hoa thường | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5646 |
| UC028_EXT_ZERO_SCORE_LISTENING_ALL_WRONG | Chấm tự động Listening trả về 0 điểm khi học viên làm sai toàn bộ | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5647 |
