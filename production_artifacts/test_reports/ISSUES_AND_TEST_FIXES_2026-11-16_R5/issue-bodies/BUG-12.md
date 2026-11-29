<!-- verified-r5-20261116:BUG-12 -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 41; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Chuẩn bị hơn100 học viên và một học viên riêng ngoài trang đầu100

2. Admin mở pickerThêm học viên

3. tìm đúng email mục tiêu

4. đối chứng GET/admin/users?q=email.


**Chi tiết đã chạy: picker-beyond-first-100**

1. Tạo đủ tài khoản fixture để tổng ứng viên vượt100 và một học viên fixture không thuộc trang đầu100.

2. Admin mở modal chọn học viên, tìm đúng email mục tiêu; so sánh request/tổng số và kết quả UI.

3. Đọc API tìm chính xác email làm đối chứng; chỉ cleanup tài khoản do lượt chạy tạo.

### Kết quả mong đợi

Tìm học viên hợp lệ toàn bộ dữ liệu, không chỉ100 bản ghi đầu.

### Kết quả thực tế

API tìm đúngemail có kết quả; modal chỉ tải/lọc100 đầu nên không tìm thấy mục tiêu.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/ba8b79e8d581aea47282c6127294ac13bd340c1a/BUG-12.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/f6ba2efa5cce341768ac4c48c5b45daadab9c0e6/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `7fc0ac1a0ea32c8c68b9d45ec65f5d913506d3bf3ea3d45db3ef97d70e737196`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng BUG-12](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/92e1fd997e42c0cf6146944bd4e0d5641b35ad1f/BUG-12-1.png)

### Tiêu chí kiểm tra lại

- [ ] Tìm học viên hợp lệ toàn bộ dữ liệu, không chỉ100 bản ghi đầu.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Chỉ xác nhận triệu chứng nêu trên, không áp dụng mọi nhận định/nguyên nhân trong manual.

Dùng lại issue manual #347; đã rà các issue mở/đóng, không tạo task trùng.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
