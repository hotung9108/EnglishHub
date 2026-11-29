<!-- verified-r5-20261116:class-close-reopen -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 38; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Admin mởdanh sáchlớp riêngđangACTIVE.

2. Mởchi tiết rồiCài đặt lớp học.

3. Kiểmtoàn bộ nút/link và quay lại danh sách để tìmĐóng/Mở lớp.

### Kết quả mong đợi

Có đườngĐóng/Mởlớp theo UC008.

### Kết quả thực tế

Không thấy thao tác đổi trạng thái lớp ởcác màn đã kiểm.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/class-close-reopen.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `7ee42db6bb8ffa5e35c6b4f67a00469bb5aaa99ebe60ae480e7f1fe6d55ae867`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng class-close-reopen](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/class-close-reopen-1.png)

![Minh chứng class-close-reopen](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/class-close-reopen-2.png)

### Tiêu chí kiểm tra lại

- [ ] Có đườngĐóng/Mởlớp theo UC008.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Bằng chứng xác nhận trong điều kiện dưới đây; không suy nguyên nhân từ source local hoặc biến triệu chứng này thành lỗi khác.

Khôngtrùng#152: #152 làĐóngbài tậpvàđãđóngPASS, đâylàlớphọc.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
