<!-- verified-r5-20261116:login-required-indicator -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 114; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Mở /login trong phiên chưa đăng nhập.

2. Quan sát nhãn Email, Mật khẩu và chú thích chung của form.

3. Đối chiếu dấu hiệu nhìn thấy trên màn với thuộc tính HTML required=true của hai trường.

### Kết quả mong đợi

Theo USA01, trường bắt buộc có dấu hiệu nhận biết nhìn thấy được, không chỉ thuộc tính HTML required.

### Kết quả thực tế

Hai trường có nhãn nhưng thiếu dấu * hoặc lời chỉ dẫn bắt buộc nhìn thấy được.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/202c5d26267b48ce214562c6e415f547fdb6816e/login-required-indicator.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/f6ba2efa5cce341768ac4c48c5b45daadab9c0e6/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `1f72de539057d1a1e2f72860d7d14392070774a6a2400d123270dc2ded519e7d`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng login-required-indicator](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/67aec2cd585c3813220289f9f6f85b7a1aeccc0b/login-required-indicator-1.png)

### Tiêu chí kiểm tra lại

- [ ] Theo USA01, trường bắt buộc có dấu hiệu nhận biết nhìn thấy được, không chỉ thuộc tính HTML required.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Bằng chứng xác nhận trong điều kiện dưới đây; không suy nguyên nhân từ source local hoặc biến triệu chứng này thành lỗi khác.

Không trùng lỗi thông báo tài khoản khóa; phạm vi là nhận biết trường bắt buộc trên form đăng nhập.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
