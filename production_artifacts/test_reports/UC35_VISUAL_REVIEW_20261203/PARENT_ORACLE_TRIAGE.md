# Phân loại riêng assertion enum cha #480

Chỉ đối chiếu sáu procedure đã review, đúng stack `exactStudentResult` tại assertion cũ dòng10 và đúng actual SUBMITTED/expected GRADED. Không đổi file execution, Qase result hoặc lịch sử FAIL. Phân loại này không xác nhận lỗi sản phẩm và không chuyển ca thành PASS.

| Lượt | Case | Cấu hình | Raw | Phân loại | Bằng chứng |
|---|---|---|---|---|---|
| pc-2026-12-03T13-09-10-421Z | ST_SUB_001 | pc | FAILED | ORACLE_REVIEW_REQUIRED | [execution](pc-2026-12-03T13-09-10-421Z/ST_SUB_001/execution.json) |
| pc-2026-12-03T13-09-10-421Z | CEG_JRN_001 | pc | FAILED | ORACLE_REVIEW_REQUIRED | [execution](pc-2026-12-03T13-09-10-421Z/CEG_JRN_001/execution.json) |
| pc-2026-12-03T13-09-10-421Z | JOURNEY_004 | pc | FAILED | ORACLE_REVIEW_REQUIRED | [execution](pc-2026-12-03T13-09-10-421Z/JOURNEY_004/execution.json) |
| pc-2026-12-03T13-09-10-421Z | CEG_JRN_002 | pc | FAILED | ORACLE_REVIEW_REQUIRED | [execution](pc-2026-12-03T13-09-10-421Z/CEG_JRN_002/execution.json) |
| pc-2026-12-03T13-09-10-421Z | DT_GRD_001 | pc | FAILED | ORACLE_REVIEW_REQUIRED | [execution](pc-2026-12-03T13-09-10-421Z/DT_GRD_001/execution.json) |
| pc-2026-12-03T13-09-10-421Z | BVA_GRD_001 | pc | FAILED | ORACLE_REVIEW_REQUIRED | [execution](pc-2026-12-03T13-09-10-421Z/BVA_GRD_001/execution.json) |
| pc-2026-12-03T16-26-47-260Z | CEG_JRN_001 | pc | FAILED | ORACLE_REVIEW_REQUIRED | [execution](pc-2026-12-03T16-26-47-260Z/CEG_JRN_001/execution.json) |
| pc-2026-12-04T02-53-22-575Z | CEG_JRN_002 | pc | FAILED | ORACLE_REVIEW_REQUIRED | [execution](pc-2026-12-04T02-53-22-575Z/CEG_JRN_002/execution.json) |
| pc-2026-12-04T02-53-22-575Z | JOURNEY_004 | pc | FAILED | ORACLE_REVIEW_REQUIRED | [execution](pc-2026-12-04T02-53-22-575Z/JOURNEY_004/execution.json) |
| pc-2026-12-04T02-53-22-575Z | BVA_GRD_001 | pc | FAILED | ORACLE_REVIEW_REQUIRED | [execution](pc-2026-12-04T02-53-22-575Z/BVA_GRD_001/execution.json) |
| pc-2026-12-04T02-53-22-575Z | DT_GRD_001 | pc | FAILED | ORACLE_REVIEW_REQUIRED | [execution](pc-2026-12-04T02-53-22-575Z/DT_GRD_001/execution.json) |

Các bước chưa chạy sau assertion dừng sớm vẫn chưa được xác minh. Procedure mới ghi enum parent riêng, xác minh ID/điểm/lời phê/COMPLETED và reload rồi tiếp tục audio/lịch sử; runner giữ BLOCKED cuối ca nếu còn oracle, hoặc FAILED nếu một assertion sau đó thực sự thất bại.
