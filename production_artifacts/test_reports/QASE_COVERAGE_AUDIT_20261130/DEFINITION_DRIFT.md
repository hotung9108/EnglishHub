# Chênh lệch định nghĩa và procedure

Snapshot gốc qase-snapshot.json giữ nguyên. Có ID tương ứng không có nghĩa đã đồng bộ ngữ nghĩa.

| Qase | Case | Chênh lệch / xử lý |
|---|---|---|
| 8005–8007 | EP_CLS_001/002, BVA_CLS_001 | Qase dùng /admin/classes/add; route thật /admin/classes/create. Đã sửa procedure đi qua form và picker thật. |
| 8003 | ST_SUB_001 | Qase nêu POST /assignments/{id}/start; source dùng POST /assignments/{id}/submissions. Qase còn negative grade-before-submit; code hiện kiểm submitted-module edit bị từ chối, chưa thay thế negative còn lại. NO_ATTEMPT là trạng thái UI không có row. |
| 8008 | DT_CLS_001 | Qase mô tả N=1; DEC-CLASS-CAPACITY chốt global150. Procedure kiểm150→151, không suy backend hỗ trợ capacity1 từ description. |
| 8001–8002 | CEG_JRN_001/002 | Procedure cũ không upload binary thật và có allowError bỏ qua grade failure. Đã sửa upload/playback/hash/score/feedback chính xác. Run mới có FAIL, không kế thừa PASS handoff. |
| 8004,8011 | JOURNEY_004, DT_GRD_001 | Đã bổ sung reason rỗng, audit history, student/admin readback. Không sửa kết quả lịch sử. |
| 8013–8016 | UNIT_BVA_001/002, UNIT_EP_001/002 | Chưa có canonical UNIT_* ID trong title Vitest hoặc mapping Selenium. Xem mapping bên dưới. |
| 5578–5579 | RV-MAI05-01/02 | Qase nêu npm run test/test:coverage. FE thực dùng test:ui hoặc profile full; test chỉ chọn API tests, test:coverage chưa tồn tại. Counts1022/1882 trong expected không phải invariant hiện tại. |
| 5677 | RV-MAI02-02 | Pin V1–V17 không thay inventory migration hiện hành; không bỏ migration mới. |
| 5680 | RV-MAI05-03 | Config cũ chỉ12file; full-source config mới tách riêng. Con số178file trong mô tả không thay tập file/threshold thực đo. |

## Mapping bốn ca unit để review

Cùng file frontend/src/__tests__/components/AddClassCapacityBoundary.test.tsx:

| Qase | Title thực trong code |
|---|---|
| 8013 | [BVA_CLS_001] accepts valid boundary capacity 1 (min valid) |
| 8014 | [BVA_CLS_002] accepts valid boundary capacity 150 (max valid) |
| 8015 | [EP_CLS_001] rejects negative capacity (-5) and zero (0) with inline alert |
| 8016 | [EP_CLS_002] rejects capacity above 150 (151 and 999) with inline alert |

Unit/integration case không có steps có thể hợp lệ nếu source là đặc tả thực thi. File tồn tại chưa chứng minh method, tham số và expected còn khớp. Không tự chuyển manual review MAI thành automated.

## Triage

- **Procedure đã sửa:** route/picker/number selector và roster endpoint trả lặp khi bỏ qua pagination. Timeout/đếm lặp ở lượt đầu không được gọi là bug sản phẩm.
- **Observed behavior:** grade COMPLETED nhưng submission SUBMITTED; capacity inline lỗi chưa hiện; API nhận student151. Cần đối chiếu deployed SHA trước nghiệm thu cuối.
- **Môi trường:** Sonar không chạy; BE Docker/DB; AI FFmpeg/FFprobe.
- **Thiếu bằng chứng:** partial/gap trong35UC và geometry/hành vi toàn trang.

Xem [README](README.md), [UC review](UC_SEMANTIC_REVIEW.md) và [NFR](NFR.md). Không ghi Qase results hoặc thay lịch sử FAIL/BLOCKED.
