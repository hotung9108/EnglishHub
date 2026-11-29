<!-- verified-r5-20261116:BUG-07 -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 38; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Admin khóa giáo viên riêng

2. POST/classes gán teacherId đó

3. GET lớp

4. PUT/classes/{id} đổi giáo viên lớp riêng sang người bị khóa

5. đọc lại.


**Chi tiết đã chạy: assign-locked-teacher**

1. Admin khóa giáo viên fixture.

2. Gửi POST tạo lớp với teacherId giáo viên LOCKED; đọc lại lớp nếu được tạo.

3. Gửi PUT đổi teacherId của lớp fixture sang giáo viên LOCKED; đọc lại rồi khôi phục.

### Kết quả mong đợi

Từ chối phân công giáo viên không khả dụng và yêu cầu chọn người khác.

### Kết quả thực tế

POST 201 và PUT 200 đều nhận giáo viên LOCKED; GET xác nhận đã gán.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/d9748121815f8dd846bc96364aa13a75ede04fad/BUG-07.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/f6ba2efa5cce341768ac4c48c5b45daadab9c0e6/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `a29bc8fc1a1e4f9708864a61c632909b3efcfdbdfaf671f01b0dca32049f8b10`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng BUG-07](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/81077ebb03c097794fe5df2cb92493481c73aa79/BUG-07-1.png)

### Tiêu chí kiểm tra lại

- [ ] Từ chối phân công giáo viên không khả dụng và yêu cầu chọn người khác.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Chỉ xác nhận triệu chứng nêu trên, không áp dụng mọi nhận định/nguyên nhân trong manual.

Dùng lại issue manual #342; đã rà các issue mở/đóng, không tạo task trùng.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
