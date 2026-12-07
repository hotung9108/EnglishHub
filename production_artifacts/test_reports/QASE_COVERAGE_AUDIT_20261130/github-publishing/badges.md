### Phân loại
Sai lệch số liệu giao diện đã tái hiện. Đề xuất bỏ số là phương án thiết kế, chưa phải quyết định bắt buộc.

### Bước tái hiện
1. Chuẩn bị tài khoản nhiều hơn một trang, có nhiều vai trò.
2. Admin mở quản lý tài khoản, ghi số trên bộ lọc vai trò.
3. Đối chiếu tổng API qua toàn bộ trang, chuyển trang và áp dụng tìm kiếm/bộ lọc.

### Kỳ vọng
Nếu hiển thị số tổng theo vai trò, con số phải đúng toàn bộ tập dữ liệu với phạm vi bộ lọc được công bố; không thay đổi chỉ vì phân trang. Nếu chỉ là số trang hiện tại phải ghi nhãn rõ. Không tự gán SRS yêu cầu phải có badge.

### Thực tế
Trong fixture mới nhất, Student badge = **6**, tổng Student đối chiếu API = **56**. Tổng có thể thay đổi giữa các run; 56 không phải dữ liệu cố định.

### Nghiệm thu lại
- [ ] Chốt giữ tổng đúng hoặc bỏ số theo UX/PM.
- [ ] Đối chiếu vai trò, tìm kiếm, trạng thái và phân trang với dữ liệu >1 trang.
- [ ] Sau tạo/khóa tài khoản và reload, tổng/list vẫn cùng phạm vi.

### Bằng chứng
[UI_ACC_001 / EAM-8018](https://app.qase.io/case/EAM-8018) · [ZIP ảnh, request/response đã che bí mật và provenance](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/7bb565ffdbcebd685be768395a558ae155bd52f7/UI_ACC_001.zip)

### Môi trường và giới hạn bằng chứng
Đo ngày 30/11/2026 trên https://staging.hotung9108.me; API https://api-staging.hotung9108.me/api/v1. Selenium điều khiển Chrome 158.0.8127.38, cửa sổ cấu hình 1366×768. API chỉ chuẩn bị/dọn fixture và đối chiếu dữ liệu, không thay hành động UI. Đã đối chiếu sau tải lại/phiên độc lập ở checkpoint liên quan.

Local HEAD `fb6c719d27aebb1607a098c497bd2de9cf845123` có thay đổi chưa commit; FE asset `/assets/index-0EoMi4FA.js`, Last-Modified 29/11/2026 13:56:10 UTC. **Chưa xác minh SHA triển khai**; không coi đây là nghiệm thu bản sau mọi PR. Bằng chứng thuộc [Qase run 38](https://app.qase.io/run/EAM/dashboard/38), kết quả lịch sử giữ nguyên. Fixture có thể đã được cleanup/lưu trữ, cần tạo lại dữ liệu tương đương; không dùng dữ liệu người học thật.
