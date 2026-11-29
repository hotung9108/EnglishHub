<!-- verified-r5-20261116:student-analytics-access -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 100; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Cho học viên riêng hoàn thành và có điểm Reading trong lớp.

2. Đăng nhập học viên, mởKết quả học tập/đường/student/analytics.

3. Ghi thôngbáo vàrequestbịtừchối.

4. Lặp với học viên chưa có bàiđểkiểmthôngbáothiếudữliệu.

### Kết quả mong đợi

Học viên xem kếtquảcủamình; chưacóđiểm thì báo thiếu dữliệu theo UC031.

### Kết quả thực tế

Gặp thông báo từ chốiquyền, cảhọcviênđãcóđiểmlẫnhọcviêntrống.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/student-analytics-access.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `29a8f24551984b312e737ab1dae2378a38e504ff5211aae51c03e9a95f5a8ca8`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng student-analytics-access](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/student-analytics-access-1.png)

### Tiêu chí kiểm tra lại

- [ ] Học viên xem kếtquảcủamình; chưacóđiểm thì báo thiếu dữliệu theo UC031.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Bằng chứng xác nhận trong điều kiện dưới đây; không suy nguyên nhân từ source local hoặc biến triệu chứng này thành lỗi khác.

Khôngtrùng#233/179/178: cácmụccũlàannotation/bàichữa/bảngđiểm, khôngphảianalyticscánhân.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
