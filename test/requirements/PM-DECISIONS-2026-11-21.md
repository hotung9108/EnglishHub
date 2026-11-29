# Quyết định PM bổ sung ngày 21/11/2026

Nguồn tải trực tiếp bằng GitHub CLI: 126 issue, 161 bình luận; PM theo roster là hotung9108. Đọc 10 bình luận PM: 1 đóng tracker cũ và 9 bình luận quyết định mới, gộp thành 8 nhóm (352/358 cùng quyết định). Giữ bản sao UTF-8 và mã băm trong sources/pm-issues-2026-11-21.

| Issue/comment | Quyết định | Mã yêu cầu | Test liên quan |
|---|---|---|---|
| [339](https://github.com/hotung9108/EnglishHub/issues/339#issuecomment-7056184678) | Định danh bằng email/userCode, không có username riêng | DEC-IDENTITY-EMAIL-USERCODE | LOGIN_001, STDT_001 |
| [340](https://github.com/hotung9108/EnglishHub/issues/340#issuecomment-7056372077) | Mã học viên tự sinh, không nhập/sửa tay | DEC-STUDENT-CODE-AUTO | STDT_006_CODE_CREATE, STDT_007_CODE_EDIT, STDT_008_CODE_GENERATED |
| [343](https://github.com/hotung9108/EnglishHub/issues/343#issuecomment-7056379354) | Mã lớp gợi ý tự sinh, được sửa và phải duy nhất | DEC-CLASS-CODE-POLICY | CLS_013_CODE_SUGGESTION, CLS_014_CODE_CUSTOM |
| [347](https://github.com/hotung9108/EnglishHub/issues/347#issuecomment-7056380843) | Picker tìm server, debounce 300ms và phân trang | DEC-STUDENT-PICKER-PM | MEM_001 |
| [351](https://github.com/hotung9108/EnglishHub/issues/351#issuecomment-7056380619) | Xóa mềm bài có bài nộp, bảo lưu kết quả | DEC-ASSIGNMENT-SOFT-DELETE | ASG_003_CANCEL, ASG_003_CONFIRM, ASG_026_DELETE_WARNING, ASG_027_DELETE_HISTORY |
| [352](https://github.com/hotung9108/EnglishHub/issues/352#issuecomment-7056379569) | Được giảm maxSubmissions sau khi có bài nộp | DEC-ATTEMPT-LOWER-AFTER-SUBMIT | ASG_028_CAP_BELOW_USED, ASG_029_CAP_EQUAL_USED, ASG_030_CAP_ABOVE_USED |
| [360](https://github.com/hotung9108/EnglishHub/issues/360#issuecomment-7056380201) | Điểm thang 10 là chính, điểm thô là phụ | DEC-SCORE-DISPLAY-TEN | Checklist manual theo từng màn hình |
| [372](https://github.com/hotung9108/EnglishHub/issues/372#issuecomment-7056380413) | Sổ điểm lớp có lọc từ ngày/đến ngày và reset | DEC-GRADEBOOK-DATE-RANGE | SCR_002 |

Quyết định mới thay expected cũ ở phần tương ứng, không chứng minh source staging đã sửa. Không sửa report lịch sử. Quyết định DO_023 của người dùng vẫn giữ nguyên. Timer/tạp âm không được các comment PM trên hủy bỏ.
