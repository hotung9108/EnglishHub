<!-- verified-r5-20261116:BUG-13 -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 41; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Quyết định bổ sung do người dùng cung cấp: “sĩ số tối đa 1 lớp là 150”; SHA256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Admin tạo lớp riêng

2. thêm các học viên riêng tới149,150,151

3. ghiHTTP từng biên và GET lớp đọcmemberCount.


**Chi tiết đã chạy: agreed-class-capacity**

1. Tạo lớp fixture riêng, thêm lần lượt học viên fixture duy nhất.

2. Đối chiếu thêm học viên thứ149,150,151 với giới hạn150 đã chốt; đọc lại danh sách.

3. Chỉ cleanup tài khoản và lớp do lượt này tạo.

### Kết quả mong đợi

Lớp tối đa150 học viên theofileđặc tả đã chốt; lượt151 bị từ chối.

### Kết quả thực tế

149/150/151 đều201, GET memberCount=151. Đây là lỗi sức chứa, không phải bằng chứng UXchuyển lớp.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/3519c1bfe27955793f51c0adeea67825b80bade4/BUG-13.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/f6ba2efa5cce341768ac4c48c5b45daadab9c0e6/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `87705da8fb46793af8f7d67592c568e3c1140c6a7af297da7e22df47be6d433d`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng BUG-13](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/e12983bb2751b8d2fd3e75e04c4f561cadf1b34e/BUG-13-1.png)

### Tiêu chí kiểm tra lại

- [ ] Lớp tối đa150 học viên theofileđặc tả đã chốt; lượt151 bị từ chối.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Chỉ xác nhận triệu chứng nêu trên, không áp dụng mọi nhận định/nguyên nhân trong manual.

Dùng lại issue manual #348; đã rà các issue mở/đóng, không tạo task trùng.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
