<!-- verified-r5-20261116:teacher-required-email -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 33; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Admin mở Thêm giáo viên mới.

2. Nhập họ tên và mật khẩu hợp lệ, để email trống; focus trường email rồi nhấn Tab.

3. Quan sát nút Tiếp theo, sau đó nhấn Enter khi focus ở email; đọc phản hồi trên form.

### Kết quả mong đợi

UC006 yêu cầu đánh dấu trường lỗi và yêu cầu bổ sung khi thiếu dữ liệu bắt buộc.

### Kết quả thực tế

Nút Tiếp theo bị vô hiệu hóa, form vẫn ở bước 1; không có lời nhắc hoặc đánh dấu lỗi phát sinh ở email. Đây là lỗi phản hồi, không phải tạo được tài khoản thiếu email.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/292c609cae9f61fae5cef1e159d94a3e389b2c8f/teacher-required-email.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/f6ba2efa5cce341768ac4c48c5b45daadab9c0e6/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `16de0ca0f4fe4bfd35630bda8a68d455f66311c6f2574eb70139a6c3e19eca51`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng teacher-required-email](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/985b5a3f2aabc9580d798b8c5d6d612ed8a331cc/teacher-required-email-1.png)

### Tiêu chí kiểm tra lại

- [ ] UC006 yêu cầu đánh dấu trường lỗi và yêu cầu bổ sung khi thiếu dữ liệu bắt buộc.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Bằng chứng xác nhận trong điều kiện dưới đây; không suy nguyên nhân từ source local hoặc biến triệu chứng này thành lỗi khác.

Không trùng #338 về thiếu đường sửa hồ sơ; issue này nói về validation tại form tạo giáo viên.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
