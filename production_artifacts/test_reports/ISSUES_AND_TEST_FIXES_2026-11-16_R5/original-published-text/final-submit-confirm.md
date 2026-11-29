<!-- verified-r5-20261116:final-submit-confirm -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 71; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Tạo Reading 1 module với câu hỏi hợp lệ vàmaxSubmissionsđủ.

2. Học viênbắtđầuvàtrảlờiapple.

3. BấmHoàn thành & Nộp phầnĐọc; theo dõimodalvàrequest.

4. Đọc GET submission vàmodule sauhoàn tất.

### Kết quả mong đợi

UC021 hiệnxácnhậntrướcnộpcuối; người dùngcóthểHủy.

### Kết quả thực tế

POST module-submitrồifinal-submittựchạy, parent SUBMITTED,cósubmittedAt; không cóbướcxácnhận/Hủy.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/final-submit-confirm.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `6ac561e9cf7c6ac818bdf54713739c9631eedf829662d4cc5f0e2b083ca7f388`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng final-submit-confirm](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/final-submit-confirm-1.png)

### Tiêu chí kiểm tra lại

- [ ] UC021 hiệnxácnhậntrướcnộpcuối; người dùngcóthểHủy.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Bằng chứng xác nhận trong điều kiện dưới đây; không suy nguyên nhân từ source local hoặc biến triệu chứng này thành lỗi khác.

Khôngtrùng#355/BUG20: #355 làđóngcảbàikhicònmodulekhác, đâylàthiếuxácnhậnnộpcuốicủabài1 module.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
