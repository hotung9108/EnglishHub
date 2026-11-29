<!-- verified-r5-20261116:limited-data-feedback -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 106; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Tạo lớp riêng có một bài Reading đã giao và một học viên chưa làm/nộp bài nào.

2. Giáo viên phụ trách mở chi tiết học viên trong sổ điểm của lớp.

3. Chờ request GET /students/{id}/evaluations trả 200, hết dòng Đang tải và nội dung ổn định qua nhiều lần đọc.

4. Đọc điểm, tiến độ và lời nhắc về mức độ đầy đủ của dữ liệu đánh giá.

### Kết quả mong đợi

UC033 yêu cầu nhắc rằng dữ liệu đánh giá còn hạn chế khi học viên mới chưa có đủ dữ liệu bài nộp.

### Kết quả thực tế

Sau khi tải xong, hồ sơ hiện điểm —, tiến độ 0/1, trạng thái Cần hỗ trợ và ‘Chưa có nhận xét nào trước đây.’; không nhắc dữ liệu đánh giá còn hạn chế. JSON có response 200 và ảnh sau khi nội dung ổn định.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/487d3a26388512eb7933d809d129ded14d719d58/limited-data-feedback.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/f6ba2efa5cce341768ac4c48c5b45daadab9c0e6/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `d2c37c0a770b86e8af0e9c5c2db7466c9575b359c95b13f90f8c8ef9e0805ef3`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng limited-data-feedback](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/3856c28e03c7c7b06228e63ad71c41e4cd1257dc/limited-data-feedback-1.png)

### Tiêu chí kiểm tra lại

- [ ] UC033 yêu cầu nhắc rằng dữ liệu đánh giá còn hạn chế khi học viên mới chưa có đủ dữ liệu bài nộp.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Bằng chứng xác nhận trong điều kiện dưới đây; không suy nguyên nhân từ source local hoặc biến triệu chứng này thành lỗi khác.

Đã kiểm tra lại riêng để loại trừ ảnh chụp lúc còn loading. Không trùng issue analytics của học viên: đây là lời nhắc trên màn đánh giá do giáo viên mở.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
