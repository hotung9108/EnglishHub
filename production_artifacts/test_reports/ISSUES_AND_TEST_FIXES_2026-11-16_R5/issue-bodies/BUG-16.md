<!-- verified-r5-20261116:BUG-16 -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 47; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Tạo bài Reading và cho học viên trong lớp nộp

2. giáo viên sở hữu mở danh sách, chi tiết và chỉnh sửa

3. tìm đườngXóa bài tập (phân biệt Xóa câu hỏi/module).

### Kết quả mong đợi

Có thao tác xóa; bài có bài nộp phải cảnh báo ảnh hưởng dữ liệu và yêu cầu xác nhận.

### Kết quả thực tế

Cả3 màn không có thao tác xóa bài; chưa vào được bướcHủy/Xác nhận. PDFUC011 đã có yêu cầu này.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/a35824b13c7d3487ef9111b8e6ac24b51b068830/BUG-16.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/f6ba2efa5cce341768ac4c48c5b45daadab9c0e6/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `6900aa99d60477582b0e0d142645ba2b0bbc369e893897e8c910a407ac2e275c`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

### Tiêu chí kiểm tra lại

- [ ] Có thao tác xóa; bài có bài nộp phải cảnh báo ảnh hưởng dữ liệu và yêu cầu xác nhận.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Chỉ xác nhận triệu chứng nêu trên, không áp dụng mọi nhận định/nguyên nhân trong manual.

Dùng lại issue manual #351; đã rà các issue mở/đóng, không tạo task trùng.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
