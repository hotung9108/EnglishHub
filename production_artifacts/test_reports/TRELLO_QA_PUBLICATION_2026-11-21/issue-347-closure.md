✅ [QA RETEST & VERIFICATION - PASSED]

Ngày cập nhật: 22/11/2026 (UTC+7). Kết quả kiểm thử sử dụng đợt Staging ngày21/11/2026; đây không phải lần chạy mới ngày22/11.
Môi trường: https://staging.hotung9108.me
Bản Staging đối chiếu: `8252cd6f5f5e85c1847d21a3cc6c4e66200eb33c`.

PR sửa lỗi: https://github.com/hotung9108/EnglishHub/pull/380

### Kết quả kiểm thử liên quan
PASS phần sửa403/phân trang/tìm kiếm: Giáo viên dùng endpoint candidates đúng quyền; các trang1/2/3 limit50 trả200 trên tổng109; tìm email chính xác trả1 kết quả. UI tìm được học viên ngoài100 bản ghi đầu; API phân trang trả các phần tử khác nhau.
Lỗi sản phẩm liên quan còn tồn tại: bấm trực tiếp checkbox không giữ lựa chọn; bấm dòng thì chọn và thêm học viên thành công. So mã trước PR380 đã có row onClick và checkbox onChange cùng toggle, nên đây là lỗi cũ, không phải regression do PR380. Nghiệm thu PASS giới hạn ở403/phân trang/tìm kiếm của thẻ.

### Minh chứng và thẻ liên quan
- [Bình luận nghiệm thu BE-86](https://trello.com/c/qfpqQYYu#comment-6b01abffd1f758a47091d0c7)
- [Gói minh chứng tiếng Việt, kết quả API/UI và ảnh liên quan](https://trello.com/1/cards/6afb0ec6593058bc45ccd299/attachments/6b01abfecf2c27f40a05ea25/download/QA-BE-86-20261121.zip) — truy cập bằng tài khoản có quyền Trello Project1.

Kết luận: đóng issue theo kết quả QA đã PASS và yêu cầu của người phụ trách. Phạm vi nghiệm thu là lỗi nêu trên; không chứng nhận thay các quality gate/coverage chưa được đo.

<!-- qa-close-passed-20261122-v1 -->