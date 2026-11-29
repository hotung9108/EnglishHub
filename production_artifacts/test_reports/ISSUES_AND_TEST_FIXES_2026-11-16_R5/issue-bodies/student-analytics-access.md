<!-- verified-r5-20261116:student-analytics-access -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 100; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Cho học viên kiểm thử riêng hoàn thành bài Reading và có điểm trong lớp đã tham gia.

2. Đăng nhập học viên đó, mở trang Kết quả học tập cá nhân tại /student/analytics.

3. Ghi thông báo trên giao diện và các request bị từ chối.

4. Lặp với học viên riêng chưa có bài để kiểm tra thông báo thiếu dữ liệu.

### Kết quả mong đợi

Học viên xem được kết quả của chính mình. Khi chưa có bài được chấm, hệ thống giải thích chưa đủ dữ liệu theo UC031.

### Kết quả thực tế

Gặp thông báo từ chối quyền thay vì kết quả hoặc hướng dẫn thiếu dữ liệu, ở cả học viên có điểm và học viên chưa có bài.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/14e8a0ccba648ea96653fbea95858aaeaa113e1c/student-analytics-access.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/f6ba2efa5cce341768ac4c48c5b45daadab9c0e6/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `29a8f24551984b312e737ab1dae2378a38e504ff5211aae51c03e9a95f5a8ca8`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng student-analytics-access](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/cf34662990c166405ec39b53d019db477b2e5307/student-analytics-access-1.png)

### Tiêu chí kiểm tra lại

- [ ] Học viên xem được kết quả của chính mình. Khi chưa có bài được chấm, hệ thống giải thích chưa đủ dữ liệu theo UC031.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Bằng chứng xác nhận trong điều kiện dưới đây; không suy nguyên nhân từ source local hoặc biến triệu chứng này thành lỗi khác.

Khác #233, #179 và #178 đã đóng: các issue đó về annotation, bài chữa hoặc bảng điểm; issue này về trang analytics cá nhân.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
