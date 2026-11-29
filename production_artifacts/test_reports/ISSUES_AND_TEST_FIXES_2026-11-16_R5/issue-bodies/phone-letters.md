<!-- verified-r5-20261116:phone-letters -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 24; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Đăng nhập bằng tài khoản kiểm thử riêng và mở Hồ sơ cá nhân.

2. Nhập abcxyz vào trường Số điện thoại rồi bấm Lưu thay đổi.

3. Đọc GET /users/me và tải lại trang để kiểm tra giá trị phone đã lưu.

### Kết quả mong đợi

Từ chối dữ liệu không phải số điện thoại, chỉ rõ trường cần sửa và giữ nguyên dữ liệu hợp lệ trước đó.

### Kết quả thực tế

Giao diện thông báo cập nhật thành công; API đọc lại trả phone=abcxyz.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/0419ce9d5471d87504872fb5c9eb1b5a0756abcd/phone-letters.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/f6ba2efa5cce341768ac4c48c5b45daadab9c0e6/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `bd887aae70b02bff72cb7cb556e626b731b05cebad9d78c6b0b4ebbbf08ef0aa`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng phone-letters](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/9f34d5194f207f44a8a3032ac91e9852a0268d81/phone-letters-1.png)

### Tiêu chí kiểm tra lại

- [ ] Từ chối dữ liệu không phải số điện thoại, chỉ rõ trường cần sửa và giữ nguyên dữ liệu hợp lệ trước đó.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Bằng chứng xác nhận trong điều kiện dưới đây; không suy nguyên nhân từ source local hoặc biến triệu chứng này thành lỗi khác.

Đã đối chiếu #228 đã đóng: lỗi đó là phone dài hơn 20 ký tự đi vào persistence. Issue này là chuỗi sáu chữ cái được lưu, không phải hồi quy của cùng ca độ dài.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
