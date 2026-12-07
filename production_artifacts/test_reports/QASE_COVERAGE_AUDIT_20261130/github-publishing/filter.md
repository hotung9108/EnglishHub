### Phân loại
Lỗi kết quả lọc đã tái hiện, không kết luận chỉ từ việc thiếu request. Khác #189 (tìm kiếm email/q).

### Bước tái hiện
1. Tạo dữ liệu vượt một trang và tài khoản QA có trạng thái LOCKED.
2. Đối chiếu API để chứng minh tài khoản mục tiêu tồn tại và không thuộc trang đầu.
3. Mở quản lý tài khoản bằng Admin; chọn trạng thái Đã khóa.
4. Tìm tài khoản mục tiêu, kiểm trang tiếp theo, tổng và network trước/sau lọc.

### Kỳ vọng
Mọi tài khoản khớp trạng thái đều có thể tìm thấy trong tập kết quả đã lọc; phân trang/tổng dựa trên tập đó.

### Thực tế
Tài khoản LOCKED ngoài trang đầu bị bỏ sót. Bộ lọc chỉ xử lý tập FE hiện có; không có request lấy tập khớp bổ sung. File bằng chứng giữ target và network delta.

### Nghiệm thu lại
- [ ] Dữ liệu >1 trang: ACTIVE/LOCKED và trạng thái không có kết quả.
- [ ] Kết hợp vai trò + trạng thái + tìm kiếm; chuyển trang, xóa lọc, reload.
- [ ] List/tổng/phân trang nhất quán; không bắt buộc một cách triển khai request cụ thể nếu kết quả toàn bộ đúng.

### Bằng chứng
[UI_ACC_002 / EAM-8019](https://app.qase.io/case/EAM-8019) · [ZIP ảnh, request/response đã che bí mật và provenance](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/b1b63f0466e15c0ade390572d333ccfe2443e1fd/UI_ACC_002.zip)

### Môi trường và giới hạn bằng chứng
Đo ngày 30/11/2026 trên https://staging.hotung9108.me; API https://api-staging.hotung9108.me/api/v1. Selenium điều khiển Chrome 158.0.8127.38, cửa sổ cấu hình 1366×768. API chỉ chuẩn bị/dọn fixture và đối chiếu dữ liệu, không thay hành động UI. Đã đối chiếu sau tải lại/phiên độc lập ở checkpoint liên quan.

Local HEAD `fb6c719d27aebb1607a098c497bd2de9cf845123` có thay đổi chưa commit; FE asset `/assets/index-0EoMi4FA.js`, Last-Modified 29/11/2026 13:56:10 UTC. **Chưa xác minh SHA triển khai**; không coi đây là nghiệm thu bản sau mọi PR. Bằng chứng thuộc [Qase run 38](https://app.qase.io/run/EAM/dashboard/38), kết quả lịch sử giữ nguyên. Fixture có thể đã được cleanup/lưu trữ, cần tạo lại dữ liệu tương đương; không dùng dữ liệu người học thật.
