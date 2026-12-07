# Kết quả thực thi audit và cleanup

> **Đối chiếu GitHub bổ sung ngày 30/11:** [issue tổng hợp #482](https://github.com/hotung9108/EnglishHub/issues/482), [biên bản đăng và kiểm tra lại](GITHUB_PUBLICATION.md). Khi đọc #185, phát hiện expected bắt buộc submission cha `GRADED` cần rà lại contract; `SUBMITTED` cùng grading `COMPLETED` chưa tự chứng minh lỗi sản phẩm. Bốn E2E UI và sáu ca deep cùng nhóm giữ nguyên FAIL lịch sử, nhưng các kết luận phía dưới về “lỗi trạng thái sau chấm” là kết luận trước đối chiếu, cần đọc cùng [#480](https://github.com/hotung9108/EnglishHub/issues/480). Chưa chuyển PASS, chưa sửa sản phẩm hoặc kết quả Qase.

> Đợt kiểm chứng các phản ánh UI và chuỗi Teacher→Student nằm riêng tại [UI_REVIEW.md](UI_REVIEW.md) và [UI_MANUAL_CASES.md](UI_MANUAL_CASES.md). Bốn kỹ năng đã chạy hết checkpoint đến làm lại, hết lượt và đóng bài; vẫn FAIL ở nhất quán trạng thái submission sau chấm. Giữ nguyên các kết quả sâu trước đợt UI ở dưới.

Chọn latest theo case ID và thời gian bắt đầu, giữ nguyên toàn bộ raw run. Không phải full-suite hoặc nghiệm thu release đã chốt SHA.

| Case | Qase | Kết quả | Source case còn khớp run | Bằng chứng |
|---|---:|---|---|---|
| BVA_CLS_001 | 8007 | PASSED | True | [execution](evidence/BVA_CLS_001/execution.json) |
| BVA_GRD_001 | 8009 | FAILED | True | [execution](evidence/BVA_GRD_001/execution.json) |
| BVA_GRD_002 | 8010 | PASSED | True | [execution](evidence/BVA_GRD_002/execution.json) |
| BVA_UPL_001 | 8012 | PASSED | True | [execution](evidence/BVA_UPL_001/execution.json) |
| CEG_JRN_001 | 8001 | FAILED | True | [execution](evidence/CEG_JRN_001/execution.json) |
| CEG_JRN_002 | 8002 | FAILED | True | [execution](evidence/CEG_JRN_002/execution.json) |
| DT_CLS_001 | 8008 | FAILED | True | [execution](evidence/DT_CLS_001/execution.json) |
| DT_GRD_001 | 8011 | FAILED | True | [execution](evidence/DT_GRD_001/execution.json) |
| EP_CLS_001 | 8005 | FAILED | True | [execution](evidence/EP_CLS_001/execution.json) |
| EP_CLS_002 | 8006 | FAILED | True | [execution](evidence/EP_CLS_002/execution.json) |
| JOURNEY_004 | 8004 | FAILED | True | [execution](evidence/JOURNEY_004/execution.json) |
| ST_SUB_001 | 8003 | FAILED | True | [execution](evidence/ST_SUB_001/execution.json) |

## Cleanup

- 2026-11-30T12-55-51-677Z: {'deleted': 321, 'retained': 1, 'remaining': 0, 'allFixturesDeleted': False, 'status': 'RETAINED_DATA_REQUIRES_FOLLOWUP', 'retentionPolicy': 'ARCHIVED classes still exist. No automatic purge or database deletion is performed. The environment owner must approve a long-term retention/purge policy.'}; retained [('class', 766, 'ARCHIVED')].
- 2026-11-30T13-01-55-932Z: {'deleted': 315, 'retained': 0, 'remaining': 0, 'allFixturesDeleted': True, 'status': 'ALL_DELETED', 'retentionPolicy': 'ARCHIVED classes still exist. No automatic purge or database deletion is performed. The environment owner must approve a long-term retention/purge policy.'}; retained [].
- 2026-11-30T13-03-04-910Z: {'deleted': 13, 'retained': 0, 'remaining': 0, 'allFixturesDeleted': True, 'status': 'ALL_DELETED', 'retentionPolicy': 'ARCHIVED classes still exist. No automatic purge or database deletion is performed. The environment owner must approve a long-term retention/purge policy.'}; retained [].
- 2026-11-30T13-14-30-884Z: {'deleted': 15, 'retained': 1, 'remaining': 0, 'allFixturesDeleted': False, 'status': 'RETAINED_DATA_REQUIRES_FOLLOWUP', 'retentionPolicy': 'ARCHIVED classes still exist. No automatic purge or database deletion is performed. The environment owner must approve a long-term retention/purge policy.'}; retained [('class', 776, 'ARCHIVED')].
- 2026-11-30T13-00-36-116Z: {'deleted': 13, 'retained': 1, 'remaining': 0, 'allFixturesDeleted': False, 'status': 'RETAINED_DATA_REQUIRES_FOLLOWUP', 'retentionPolicy': 'ARCHIVED classes still exist. No automatic purge or database deletion is performed. The environment owner must approve a long-term retention/purge policy.'}; retained [('class', 769, 'ARCHIVED')].

Lighthouse giữ class765 ARCHIVED với0cleanup errors. Các lớp Selenium ARCHIVED được liệt kê riêng ở từng run phía trên; ARCHIVED không có nghĩa đã xóa. Không tự purge DB.

Các timeout picker/selector và đếm roster lặp ở lượt cũ được sửa rồi retest, không gọi là bug sản phẩm. Bản mới vẫn quan sát HTTP201 ở student151 và submission SUBMITTED sau khi grading COMPLETED. Chi tiết ở README và DEFINITION_DRIFT.
