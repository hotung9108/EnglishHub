<!-- verified-r5-20261116:BUG-02 -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 33; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Admin đặt specialization khác TESOL/IELTS cho giáo viên riêng bằng API

2. đọc lại

3. mở danh sách giáo viên và tìm đúng email.


**Chi tiết đã chạy: teacher-specialization**

1. Admin đặt specialization khác TESOL/IELTS cho giáo viên fixture qua API.

2. Mở danh sách Giáo viên, tìm đúng email fixture, đối chiếu chuyên môn hiển thị với API.

3. Mở hồ sơ cá nhân của Giáo viên, xem trường chuyên môn có sửa được không.

### Kết quả mong đợi

Chuyên môn hiển thị theo dữ liệu thật.

### Kết quả thực tế

GET có chuyên môn riêng, danh sách vẫn badge TESOL/IELTS, không có giá trị thật.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/BUG-02.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `74ed9e7cbc672e991f32c234317d927b09f6626817e8af9281f1d539d8fdc7a2`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng BUG-02](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/BUG-02-1.png)

### Tiêu chí kiểm tra lại

- [ ] Chuyên môn hiển thị theo dữ liệu thật.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Chỉ xác nhận triệu chứng nêu trên, không áp dụng mọi nhận định/nguyên nhân trong manual.

Dùng lại issue manual #337; đã rà các issue mở/đóng, không tạo task trùng.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
