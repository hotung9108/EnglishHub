# UC017 — Làm bài tập nói

Suite Qase: 291.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| DO_006 | Bài Nói: ghi âm → nghe lại → lưu | student | [student-attempts.cases.js](student-attempts.cases.js) | EAM-4931 |
| DO_007 | Ghi âm lại sau khi hủy bản tạm | student | [student-attempts.cases.js](student-attempts.cases.js) | EAM-4932 |
| DO_008 | Từ chối quyền micro | student | [student-attempts.cases.js](student-attempts.cases.js) | EAM-4933 |
| UC017_AUTO_PERMISSION_RECOVERY | Từ chối micro, cấp lại quyền rồi ghi và nộp bản ghi thật | student | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5481 |
| UC017_AUTO_SAVED_PLAYBACK_RELOAD | Phát bản ghi đã lưu sau tải lại kết quả, không dùng blob tạm | student | [low-coverage.cases.js](low-coverage.cases.js) | EAM-5482 |
| UC017_EXT_SUBMIT_DISABLED_WITHOUT_AUDIO | Chưa thực hiện thu âm bài Nói thì nút Nộp bài bị khóa disabled và không tạo lượt nộp | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5527 |
| UC017_EXT_AUDIO_MIME_BOUNDARY | Kiểm tra biên định dạng MIME khi xin cấp URL tải lên bản thu Speaking | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5528 |
| UC017_EXT_SECOND_ATTEMPT_SPEAKING | Học viên thu âm và nộp lại lượt thứ 2 bài Speaking thành công với tệp lưu trữ độc lập | student | [comprehensive.cases.js](comprehensive.cases.js) | EAM-5529 |
| UC017_EXT_SPEAKING_PROMPT_AND_CONTROLS_VISIBLE | Không gian làm bài Speaking hiển thị đầy đủ đề bài và nút điều khiển ghi âm | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5627 |
| UC017_EXT_SPEAKING_RELOAD_KEEPS_IN_PROGRESS | Tải lại trang khi đang làm bài Speaking giữ nguyên trạng thái IN_PROGRESS | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5628 |
