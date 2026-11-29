<!-- verified-r5-20261116:admin-empty-period -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 112; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Admin mở Báo cáo & Thống kê.

2. Đặt Từ ngày=1990-01-01 và Đến ngày=1990-01-02.

3. Chờ các request hoàn tất, đọc các chỉ số, bảng và thông báo hướng dẫn.

### Kết quả mong đợi

UC035 yêu cầu giải thích chưa có dữ liệu trong khoảng đã chọn và gợi ý mở rộng phạm vi lọc.

### Kết quả thực tế

Vẫn hiện các lớp với tỷ lệ 0%, không có thông báo thiếu dữ liệu hoặc gợi ý điều chỉnh khoảng thời gian.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/16426432fa886869045b44cb145440a54404b553/admin-empty-period.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/f6ba2efa5cce341768ac4c48c5b45daadab9c0e6/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `e0c7796be47798375b5233bf81b15f5735c1418a8432eb212f8a0d40d1f47824`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

### Tiêu chí kiểm tra lại

- [ ] UC035 yêu cầu giải thích chưa có dữ liệu trong khoảng đã chọn và gợi ý mở rộng phạm vi lọc.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Bằng chứng xác nhận trong điều kiện dưới đây; không suy nguyên nhân từ source local hoặc biến triệu chứng này thành lỗi khác.

Khác #193 về lọc theo lớp; đây là phản hồi khi bộ lọc thời gian không có dữ liệu.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
