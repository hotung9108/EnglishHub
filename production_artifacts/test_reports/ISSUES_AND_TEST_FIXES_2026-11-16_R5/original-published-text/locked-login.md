<!-- verified-r5-20261116:locked-login -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 19; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Admin khóa tài khoản riêng, GET xác nhậnstatus=LOCKED.

2. Tại/login, nhập đúng email và mật khẩu tài khoản đó rồiĐăng nhập.

3. Đọc thông báo và kiểm không vào đượcdashboard.

### Kết quả mong đợi

Thông báo tài khoản tạm khóa và từ chối truy cập.

### Kết quả thực tế

Bị từ chối nhưng chỉ hiện“Tài khoản hoặc mật khẩu không chính xác.”

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/locked-login.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `9a3e7fa9129a46b6728ce7e4f00e3fa1bc0dd7cc47c287673ab8d18857c275be`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng locked-login](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/locked-login-1.png)

### Tiêu chí kiểm tra lại

- [ ] Thông báo tài khoản tạm khóa và từ chối truy cập.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Bằng chứng xác nhận trong điều kiện dưới đây; không suy nguyên nhân từ source local hoặc biến triệu chứng này thành lỗi khác.

#33 đã đóng nói LOCKED vẫnđăngnhập/cấp token; ởđây chặnđăngnhậpđúng nhưngthôngbáosai, khôngmởlại#33.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
