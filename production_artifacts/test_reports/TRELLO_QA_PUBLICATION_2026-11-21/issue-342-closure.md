✅ [QA RETEST & VERIFICATION - PASSED]

Ngày cập nhật: 22/11/2026 (UTC+7). Kết quả kiểm thử sử dụng đợt Staging ngày21/11/2026; đây không phải lần chạy mới ngày22/11.
Môi trường: https://staging.hotung9108.me
Bản Staging đối chiếu: `8252cd6f5f5e85c1847d21a3cc6c4e66200eb33c`.

PR sửa lỗi: https://github.com/hotung9108/EnglishHub/pull/381

### Kết quả kiểm thử liên quan
PASS chặn giáo viên LOCKED: tạo/cập nhật lớp với giáo viên khóa trả400; lần cập nhật thất bại giữ nguyên giáo viên cũ. Giáo viên ACTIVE được gán và lưu thành công200. Đã đối chiếu kiểm tra trạng thái/tài khoản xóa mềm trong adapter cùng test của PR381.
Kết quả API/UI liên quan đạt; các giới hạn race/seed PR nêu ngoài phạm vi không được dùng làm kết luận lỗi mới.

### Minh chứng và thẻ liên quan
- [Bình luận nghiệm thu BE-83](https://trello.com/c/8STzw9zm#comment-6b01abed91eb2fce2c6b2b6e)
- [Gói minh chứng tiếng Việt, kết quả API/UI và ảnh liên quan](https://trello.com/1/cards/6afb0ec1a055418645fd5b50/attachments/6b01abedf29fdb880c819b8f/download/QA-BE-83-20261121.zip) — truy cập bằng tài khoản có quyền Trello Project1.

Kết luận: đóng issue theo kết quả QA đã PASS và yêu cầu của người phụ trách. Phạm vi nghiệm thu là lỗi nêu trên; không chứng nhận thay các quality gate/coverage chưa được đo.

<!-- qa-close-passed-20261122-v1 -->