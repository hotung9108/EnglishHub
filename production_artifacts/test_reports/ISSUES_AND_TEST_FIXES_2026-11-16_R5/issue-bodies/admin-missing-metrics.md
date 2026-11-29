<!-- verified-r5-20261116:admin-missing-metrics -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 112; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Admin mở Báo cáo & Thống kê ở chế độ toàn thời gian.

2. Đọc toàn bộ các chỉ số và biểu đồ hiện có.

3. Đối chiếu tổng người dùng, tổng bài nộp và biểu đồ phổ điểm với UC035.

### Kết quả mong đợi

Hiển thị các chỉ số và biểu đồ tổng quan đã nêu trong UC035.

### Kết quả thực tế

Có số lớp, tỷ lệ hoàn thành, điểm trung bình và bài chờ chấm; không thấy tổng người dùng, tổng bài nộp hoặc phổ điểm.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/da44715fe98512605cf069c077177acb3deee284/admin-missing-metrics.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/f6ba2efa5cce341768ac4c48c5b45daadab9c0e6/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `290d53d9375ee56688fe0cc95e448b008fc78ced811137ff7cdee3f6504df715`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

### Tiêu chí kiểm tra lại

- [ ] Hiển thị các chỉ số và biểu đồ tổng quan đã nêu trong UC035.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Bằng chứng xác nhận trong điều kiện dưới đây; không suy nguyên nhân từ source local hoặc biến triệu chứng này thành lỗi khác.

Không trùng #193 đã đóng về lọc sai lớp; issue này nói về các chỉ số còn thiếu.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
