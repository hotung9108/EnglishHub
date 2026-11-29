<!-- verified-r5-20261116:BUG-01 -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 24, 27; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Admin mở hồ sơ học viên và giáo viên riêng → Bảo mật

2. nhập mật khẩu mới hợp lệ và lưu

3. thử đăng nhập bằng mật khẩu mới/cũ.


**Chi tiết đã chạy: reset-student**

1. Admin mở hồ sơ học viên fixture → Bảo mật → Đặt lại mật khẩu.

2. Nhập mật khẩu mới hợp lệ, bấm Xác nhận.

3. Đọc request cập nhật; thử đăng nhập API bằng mật khẩu mới và mật khẩu cũ.


**Chi tiết đã chạy: reset-teacher**

1. Admin mở hồ sơ giáo viên fixture → Bảo mật.

2. Nhập mật khẩu mới hợp lệ, bấm Lưu mật khẩu mới.

3. Thử đăng nhập bằng mật khẩu mới và cũ.

### Kết quả mong đợi

Mật khẩu mới đăng nhập được; mật khẩu cũ không còn hợp lệ.

### Kết quả thực tế

Reset học viên/giáo viên đều400; mật khẩu mới401, mật khẩu cũ200. UI báo lỗi, khác mô tả cũ báo thành công.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/cef13484dffcc63e1859d0834fd5b4808ca373cd/BUG-01.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/f6ba2efa5cce341768ac4c48c5b45daadab9c0e6/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `8e09eec765be661e906c30c1e28ba510a95164ee1d55c477766a7aaa3fb12bcb`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng BUG-01](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/fa1ed76c3bb9265b5b332da716c0f845ccc1c203/BUG-01-1.png)

![Minh chứng BUG-01](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/ab0fc19d6db6fc813351a182bf27fb2c30d331c9/BUG-01-2.png)

### Tiêu chí kiểm tra lại

- [ ] Mật khẩu mới đăng nhập được; mật khẩu cũ không còn hợp lệ.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Chỉ xác nhận triệu chứng nêu trên, không áp dụng mọi nhận định/nguyên nhân trong manual.

Dùng lại issue manual #336; đã rà các issue mở/đóng, không tạo task trùng.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
