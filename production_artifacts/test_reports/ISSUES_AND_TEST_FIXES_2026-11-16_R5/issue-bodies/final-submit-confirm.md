<!-- verified-r5-20261116:final-submit-confirm -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 71; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Tạo bài Reading riêng gồm một module và một câu hỏi hợp lệ; cấu hình còn lượt làm bài.

2. Học viên bắt đầu bài và nhập đáp án apple.

3. Bấm Hoàn thành & Nộp phần Đọc; quan sát hộp thoại và các request gửi đi.

4. Đợi xử lý xong rồi đọc GET submission và submission-module để đối chiếu trạng thái, thời gian nộp và đáp án.

### Kết quả mong đợi

Theo UC021, trước khi nộp toàn bộ bài phải có hộp xác nhận; người dùng có thể Hủy để quay lại bài chưa nộp.

### Kết quả thực tế

Sau request nộp module, giao diện tự gửi final-submit. Bài chuyển SUBMITTED và có submittedAt mà không qua bước xác nhận hoặc cho Hủy.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/654535497f1828599ac1e79284a029eead9ffda5/final-submit-confirm.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/f6ba2efa5cce341768ac4c48c5b45daadab9c0e6/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `6ac561e9cf7c6ac818bdf54713739c9631eedf829662d4cc5f0e2b083ca7f388`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng final-submit-confirm](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/cf4b212b591e17a7162643e1f56487c6ce61a35c/final-submit-confirm-1.png)

### Tiêu chí kiểm tra lại

- [ ] Theo UC021, trước khi nộp toàn bộ bài phải có hộp xác nhận; người dùng có thể Hủy để quay lại bài chưa nộp.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Bằng chứng xác nhận trong điều kiện dưới đây; không suy nguyên nhân từ source local hoặc biến triệu chứng này thành lỗi khác.

Khác #355/BUG-20: #355 nói bài còn module khác nhưng đã bị chốt toàn bộ. Issue này nói thiếu xác nhận nộp cuối trên bài chỉ có một module.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
