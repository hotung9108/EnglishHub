<!-- verified-r5-20261116:class-required-feedback -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 38, 114; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Admin mở Quản lý lớp học và chọn Tạo lớp học mới.

2. Để trống Tên lớp học, giữ ngày bắt đầu hợp lệ; focus vào trường tên rồi nhấn Tab.

3. Quan sát nút Tiếp theo và thử Enter ở trường tên; đọc phản hồi trên form.

### Kết quả mong đợi

Chặn tạo lớp thiếu tên và có phản hồi bằng chữ xác định trường hoặc nguyên nhân cần sửa theo USA01.

### Kết quả thực tế

Nút Tiếp theo bị vô hiệu hóa và form vẫn ở bước 1, nhưng không có thông báo bằng chữ hoặc đánh dấu lỗi phát sinh hướng dẫn bổ sung tên.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/ac8a869019c41af9ea47ca4bddd539645daea1de/class-required-feedback.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/f6ba2efa5cce341768ac4c48c5b45daadab9c0e6/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `07655e7f36164bc3d922d7cf7b9b7092fa0636da44bccf0cf9e8ceaef2542638`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng class-required-feedback](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/8c44b7ea9ca2609dc47b0ad571686984a1566b25/class-required-feedback-1.png)

### Tiêu chí kiểm tra lại

- [ ] Chặn tạo lớp thiếu tên và có phản hồi bằng chữ xác định trường hoặc nguyên nhân cần sửa theo USA01.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Bằng chứng xác nhận trong điều kiện dưới đây; không suy nguyên nhân từ source local hoặc biến triệu chứng này thành lỗi khác.

Không trùng các issue cũ về tên lớp trùng hoặc độ dài tên. Phạm vi là phản hồi khi bỏ trống trường tên, không phải tạo được lớp rỗng.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
