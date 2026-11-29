# Nghiệm thu EnglishHub — 22/11/2026

**Khuyến nghị: CHƯA ĐỦ ĐIỀU KIỆN BÀN GIAO.**

## Phiên bản và phạm vi

- Kiểm kê thực tế: 361 mã; 357 procedure; 4 ngoài phạm vi.
- API: 623 request trong 8 collection; chưa được duyệt thực thi. Xem api-request-review.csv.
- SRS: PDF cuối ngày 21/11 và quyết định bổ sung trong test/requirements. PENDING hiện không còn câu hỏi nghiệp vụ; thiếu fixture không phải thiếu yêu cầu.
- baseline.json lưu HEAD local, trạng thái worktree, staging SHA, pipeline và dấu vân tay HTTP. HEAD local khác staging; không dùng kết quả local để chứng nhận staging.
- Chưa chứng minh runtime commit của cả frontend/backend/AI; CD thành công chỉ là bằng chứng pipeline.

## Lượt chạy mới

- acceptance-20261122-smoke: {"PASSED": 11}; kết thúc: 2026-11-22T12:10:40.058Z; cleanup: {"deleted": 32, "retained": 1, "remaining": 0, "allFixturesDeleted": false, "status": "RETAINED_DATA_REQUIRES_FOLLOWUP", "retentionPolicy": "ARCHIVED classes still exist. No automatic purge or database deletion is performed. The environment owner must approve a long-term retention/purge policy."}.
- acceptance-20261122-regression: {"PASSED": 120, "BLOCKED": 1, "FAILED": 9}; kết thúc: None; cleanup: null.
- acceptance-20261122-pm: {"FAILED": 8, "BLOCKED": 7, "PASSED": 1}; kết thúc: 2026-11-22T12:20:18.867Z; cleanup: {"counts": {"DELETED": 122, "ARCHIVED": 1}, "remaining": 0}.
- acceptance-20261122-pm-retest: {"FAILED": 7, "PASSED": 3}; kết thúc: 2026-11-22T12:25:47.122Z; cleanup: {"counts": {"DELETED": 117, "ARCHIVED": 1}, "remaining": 0}.
- acceptance-20261122-pm-pagination: {"PASSED": 1}; kết thúc: 2026-11-22T12:27:42.490Z; cleanup: {"counts": {"DELETED": 115}, "remaining": 0}.

Đối soát PM theo từng ca: {"FAILED": 8, "BLOCKED": 4, "PASSED": 4}. Xem manual-current.csv để biết lượt và procedure SHA của từng kết quả; đây không phải một lượt chạy gộp mới.

Lighthouse: 56 quan sát; xem lighthouse-summary.json và kho báo cáo gốc. AUDITED không đồng nghĩa PASS; không đo Performance trong snapshot này.

## Bằng chứng và giới hạn

- traceability.csv: yêu cầu → case → kết quả mới → liên kết issue lịch sử → execution.json. triage.csv giữ FAIL/BLOCKED; liên kết issue chưa xác nhận nguyên nhân.
- 16 ca PM có định nghĩa riêng; kết quả supplement được liệt kê theo lượt riêng nếu có. NOT_RUN trong định nghĩa gốc không bị sửa. Các kết luận BLOCKED vẫn cần xử lý độc lập.
- Các báo cáo ngày 21/11, manual run 27 và Qase run 30 là lịch sử, không cộng vào lượt này.
- Chưa gửi bình luận, đổi trạng thái Trello/GitHub hoặc đồng bộ Qase trong lượt này.
- AI: procedure kiểm tra tích hợp không thay thế đánh giá chất lượng bằng rubric/bộ bài chuẩn. Performance chỉ đạt khi đo đúng tải và ngưỡng yêu cầu.

## Điều kiện đóng nghiệm thu

1. Xác minh runtime SHA/image digest và thời điểm deploy cho frontend/backend/AI; đối chiếu baseline trước/sau.
2. Triage từng FAIL, phân biệt sản phẩm/script/dữ liệu/môi trường; retest bản sửa cùng luồng và phân quyền liên quan.
3. Hoàn tất manual PM, API semantic review và các nhánh rủi ro chưa có bằng chứng (đồng thời/mất mạng/hết phiên thật).
4. Chạy regression trên bản bàn giao; luồng trọng yếu PASS, không còn lỗi nghiêm trọng về quyền/mất bài/sai điểm hoặc BLOCKED trọng yếu.
5. Chủ dự án xác nhận các lỗi chấp nhận còn lại; giữ journal ARCHIVED riêng với DELETED.
