<!-- verified-r5-20261116:empty-class-contact -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 44; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Đăng nhập học viên kiểm thử riêng chưa được ghi danh vào lớp nào.

2. Mở mục Lớp học của tôi.

3. Đọc toàn bộ thông báo khi danh sách lớp rỗng.

### Kết quả mong đợi

Giải thích chưa có lớp và gợi ý liên hệ để được hỗ trợ theo UC010.

### Kết quả thực tế

Có thông báo ‘Bạn chưa tham gia lớp học nào’ và giải thích về ghi danh, nhưng thiếu gợi ý liên hệ.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/89d1b464a1a07a0e5ae31056a2b27fc27eddd30d/empty-class-contact.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/f6ba2efa5cce341768ac4c48c5b45daadab9c0e6/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `af4434723ee60027af7c71b85d6ec30186495aec1cc7dc3ff0e6289144f385db`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng empty-class-contact](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/c216c4ef62239073b4a95356d391d91192339bf1/empty-class-contact-1.png)

### Tiêu chí kiểm tra lại

- [ ] Giải thích chưa có lớp và gợi ý liên hệ để được hỗ trợ theo UC010.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Bằng chứng xác nhận trong điều kiện dưới đây; không suy nguyên nhân từ source local hoặc biến triệu chứng này thành lỗi khác.

Đã rà các issue mở và đã đóng; chưa thấy issue cùng tình huống và triệu chứng.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
