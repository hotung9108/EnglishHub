# Bàn giao kiểm thử phi chức năng EnglishHub — USA & MAI

Cập nhật 2026-11-20T23:21:47+07:00. Mở [báo cáo tổng hợp](index.html).

Kết luận: **chưa đủ điều kiện nghiệm thu release**. Chỉ xét USA-01..06 và MAI-01..06; không thêm nhóm NFR khác.

Candidate local `ec5f9caed7c86cdba93fd2f7e8e31c2ebace2e3a`; staging chưa xác nhận SHA, không có release được PM phê duyệt trong lượt này. Kết luận từng NFR thuộc bản khảo sát; PASS local không tự trở thành PASS cho staging.

| Kết luận NFR | Số lượng |
|---|---:|
| PASS | 2 |
| FAIL | 3 |
| NOT VERIFIED | 7 |

- [Ma trận 12 NFR](requirements.csv), [finding và kiểm lại](findings.json), [manifest](manifest.json).
- [Rà soát FAIL/SKIP và đính chính](revalidation/index.html): 26/26 test SKIP đã kiểm chứng riêng đạt; phân loại lỗi runner, oracle, precondition và TODO lỗi thời.
- [Selenium chính](selenium-main/index.html): 72 ca, giữ trạng thái gốc.
- [Ma trận bố cục mới nhất](layout-matrix.json): 48 instance, {'PASSED': 48}; chưa thay thế tác vụ đầy đủ của USA-05.
- [Lighthouse manifest](lighthouse-v2/manifest.json): 14 HTML/JSON, đúng trang và trạng thái sau đăng nhập.
- [Coverage](coverage/index.html): 16 chỉ số của 4 trang đều ≥80%; FE 1022 passed/1 todo.
- [Backend](backend-tests/index.html): 1856 passed/26 skipped; [Flyway](flyway-history.csv): V1..V5 success.
- [Pytest](ai-tests.log): 194 passed sau bổ sung FFmpeg; Python local 3.10.6, CI 3.11.
- [SonarQube](sonar-measures.json): phân tích hỗ trợ MAI, không thêm Quality Gate nghiệm thu.
- [Git/PR](git-review.md), [module](module-review.md), [thiết lập lại](setup-probes.json), [CI](ci-summary.json).

Chưa gửi đến dịch vụ ngoài hoặc ký nghiệm thu. Danh sách việc phải làm trước bàn giao release nằm cuối báo cáo HTML. Giữ riêng mọi lần lỗi công cụ, không đổi FAIL lịch sử thành PASS. Thông tin purge fixture xem retained-fixtures.json; không xóa cứng lớp được ARCHIVED.
