# UC002 — nhánh phiên đã hết hạn

Đối chiếu riêng UC002-ALTERNATIVE-01, không đại diện toàn UC002.

| Cấu hình | Raw gần nhất | Bằng chứng nhánh | Execution |
|---|---|---|---|
| pc | PASSED | SCOPED_EXECUTION_EVIDENCE_VERIFIED | [execution](pc-2026-12-04T03-10-32-802Z/LOGOUT_004/execution.json) |
| tablet | BLOCKED | NOT_VERIFIED | [execution](tablet-2026-12-03T13-09-42-258Z/LOGOUT_004/execution.json) |
| mobile | BLOCKED | NOT_VERIFIED | [execution](mobile-2026-12-03T13-09-52-445Z/LOGOUT_004/execution.json) |

PC đã có token server cấp tự hết hạn, server401, UI tự vềlogin, source snapshot khớp fingerprint và kích thước ảnh đúng. Refresh bị thu hồi để không gia hạn, chưa kiểm refresh tự hết hạn7ngày. Đọc [metadata](UC002_EXPIRY_BRANCH_EVIDENCE.json) và [Qase run52](https://app.qase.io/run/EAM/dashboard/52).

## Đề xuất đính chính cách đọc báo cáo cũ

Báo cáo semantic ngày30/11 gán alternative=covered nhưng bằng chứng chỉ DISPATCH_REFERENCE_ONLY; các execution cũ thực tế BLOCKED vì chưa có fixture expiry. Giữ nguyên file gốc và các kết quả cũ. Không dùng nhãn thiết kế covered đó để tuyên bố nhánh đã có assertion đầy đủ hoặc đã chạy đạt; chỉ lượt PC mới có bằng chứng phạm vi nêu trên.
