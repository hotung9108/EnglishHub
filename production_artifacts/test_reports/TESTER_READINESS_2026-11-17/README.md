# Mức sẵn sàng của thư mục tester chính

Kết luận: **test/ dùng được làm nơi quản lý chính; chưa thể coi là bộ kiểm thử toàn diện đã nghiệm thu hoặc backup Qase đầy đủ. Có thể chuẩn bị commit source với trạng thái đang hoàn thiện; không công bố tất cả kiểm thử/API/Qase đã hoàn tất.**

| Hạng mục | Bằng chứng hiện có | Phần còn thiếu |
|---|---|---|
| Cấu trúc source | 170 mã Selenium theo UC, mapping Qase, tìm kiếm, portal báo cáo | Các thư mục lịch sử khác còn giữ; cần rà riêng trước khi dọn tiếp |
| Offline harness | 28/28 kiểm tra đạt ở đợt portal | Không thay thế chạy staging và duyệt nội dung case |
| Nội dung Selenium | 168 procedure + 2 scope exclusion | 40 case ưu tiên rà; vẫn còn kỳ vọng giả định/mâu thuẫn đã ghi nhận |
| API | 8 collection / 623 request nhận vào catalog, JSON/count check | NEEDS_REVIEW, chưa bật runner thực thi trong bộ mới; chưa chứng nhận đúng expected/cleanup |
| Lịch sử API | Tìm thấy local; backup 275 file, hash đầy đủ | Chưa gộp vào portal Selenium; số file không phải số run |
| Qase | Đọc live thấy 8 run: 20,22,24,25,26,27,28,29; metadata đã lưu | R6 chưa thành run Qase mới; 27/29 còn in_progress. Tìm kiếm chỉ xuất 46 result, chưa đủ phục hồi mọi kết quả/attachment |
| Test Reborn | 519 file đã backup và chuyển archive, hash giữ nguyên | Chưa duyệt và nhập mọi tình huống hữu ích; archive vẫn cần giữ |
| Git | Source mới hiện untracked, không bị ignore; credential/report/archive bị bỏ qua đúng chủ đích | Chưa stage/commit/push. Clone từ Git sẽ không có báo cáo/archive local; cần backup hoặc gói bàn giao riêng |

Backup riêng:

- Test Reborn: `D:/ki7/prj1/backups/test-reborn-before-consolidation-20261117/test-reborn-full.zip` (519 file).
- Lịch sử API: `D:/ki7/prj1/backups/tester-readiness-20261117/api-report-history.zip` (275 file).
- Qase metadata và partial results: cùng thư mục tester-readiness, có ghi rõ chưa đầy đủ; không gọi là full backup.

Thứ tự trước khi chốt bộ chính hoàn chỉnh: duyệt các case cần rà theo đặc tả đã chốt; hoàn thiện runner API/fixture/cleanup; chạy kiểm chứng; gửi kết quả thật qua mapping Qase; bổ sung export lịch sử Qase đầy đủ; kiểm source trên một bản cài sạch; chuẩn bị commit riêng phần test. Không ghi PASS hoặc đóng run chỉ để hồ sơ trông hoàn tất.

Không xóa archive/backup gốc trong đợt đánh giá này. Thư mục test_reborn ở cấp repo chỉ còn README chuyển hướng; các script cũ đã nằm trong archive. Không commit/push hoặc ghi Qase trong lần kiểm tra này.
