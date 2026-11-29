❌ [QA RETEST REPORT - CHƯA ĐẠT TOÀN THẺ]

Trạng thái: PARTIAL / CHƯA NGHIỆM THU
Môi trường: Staging Live (https://staging.hotung9108.me); riêng OPS là đo Docker local đúng source Staging.
Đợt kiểm thử và đối chiếu PR: 21/11/2026 (UTC+7).
Bản đối chiếu Staging: 8252cd6f5f5e85c1847d21a3cc6c4e66200eb33c.
PR đã đọc mô tả, diff cuối và đối chiếu runtime: https://github.com/hotung9108/EnglishHub/pull/382

### 1. Kết quả Expected vs Actual
PASS phần bàn giao tạm: hợp nhất bộ test và tài liệu setup trong PR382. Catalog đã commit trên Staging có 170 mã; 361 mã local là phần mở rộng sau PR, không được tính là toàn bộ đóng góp của PR382.
Chưa đạt nghiệm thu toàn thẻ: chưa đủ bằng chứng đối soát toàn bộ UC/bug, coverage, /doctor và đồng bộ Qase. Chính phần bàn giao cũng ghi còn thiếu các mục này.

### 2. Minh chứng kỹ thuật
Gói đính kèm QA-QA-29-20261121.zip: báo cáo tiếng Việt, trích kết quả máy chạy đúng case, metadata/diff PR và ảnh tái hiện nếu có. Các số liệu là kết quả đợt kiểm nêu trên, không phải lần chạy mới khi đăng bình luận.
Không suy trạng thái PR MERGED thành đã kiểm hết DoD; không xác nhận thay cho các quality gate/coverage hoặc đồng bộ Qase chưa có chứng cứ.

### 3. Kết luận & người phụ trách
@zawntsu @hvittung
Giữ Testing; các phần PASS được ghi riêng ở trên, chưa đóng toàn thẻ.
Hoàn thiện đối soát SRS cuối, từng bug và bộ test thật; cung cấp kết quả quality gate/coverage cùng liên kết Qase. Không dùng số liệu lịch sử làm kết quả của commit mới.

[qa-retest-20261121-pr-audit-v1]