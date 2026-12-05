# Kiểm sâu phía sau oracle #480 và quyết định Q8

## Kết quả thực thi

Lượt PC `pc-2026-12-04T03-08-35-302Z`:3ca,42ảnh, cleanup0lỗi. Đã công bố [Qase run51](https://app.qase.io/run/EAM/dashboard/51), đọc lại3kết quả và tải lại kiểm byte/SHA-256 đủ3ZIP. [Readback](pc-2026-12-04T03-08-35-302Z/qase-publication/readback.json) · [kiểm hash](pc-2026-12-04T03-08-35-302Z/qase-publication/verification.json).

| Case | Raw | Đã xác minh / giới hạn |
|---|---|---|
| CEG_JRN_001 / EAM-8001 | BLOCKED | Teacher và Student phát audio qua control native; điểm8.5/feedback đúng identity, submission, assignment/module và reload. Cuối ca vẫn BLOCKED#480. Audio là giọng đọc tổng hợp WindowsTTS, không nghiệm thu chất lượngAI. Một tham chiếu stateJSONTeacher bị ghi đè do nhãn lặp; giữ raw và flag integrity, chưa xem toàn metadata đã đạt. |
| JOURNEY_004 / EAM-8004 | FAILED | Đã tới trang auditAdmin. Ảnh có nút Xem lịch sử sửa điểm nhưng procedure chưa mở drawer; API lưu đúng6→7.5 và lý do. Đây là lỗi procedure, chưa đủ căn cứ lỗi sản phẩm. Đã sửa mở đúngGR-id, kiểm hàng/Teacher/old/new/note rồi reload và mở lại; bản sửa chưa chạy. |
| UC013_EXT_PUBLISH_EMPTY_DRAFT_REJECTED / EAM-5623 | FAILED | Expected cũ yêu cầu API400/422. UI đã chặn và DRAFT sau reload; API riêng cho phépPUBLISHED, được GET trong cleanup xác nhận. Q8 sau đó chấp nhận giới hạnAPI; giữ FAIL cũ, chưa tự chuyển PASS. |

## Q8 đã chốt

Người dùng chọn **Chỉ UI chặn; ghi rõ giới hạn API**. Nguồn: [GitHub481](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7399880481). Đã đăng ký `DEC-EMPTY-DRAFT-UI-ONLY` trong sổ yêu cầu và xác minh tra được bằng `node test/requirements/find.mjs DEC-EMPTY-DRAFT-UI-ONLY`.

Case5623 hiện kiểm UI/reload trước, probeAPI sau để ghi giới hạn đã được chấp nhận. Không yêu cầu sửa backend, không đánh FAIL mới chỉ do API cho phépPUBLISHED. Đã cập nhật Qase; procedure/expected mới vẫn cần lượt chạy mới.

## Độ sâu assertion và lịch sử

Helper kiểm đúng ID của Student/assignment/submission/module, gradingCOMPLETED, điểm thô/feedback và reload; ghi enumparent riêng, cho chạy tiếp audio hoặc audit. Runner giữ BLOCKED sau khi các checkpoint đã chạy nếu còn oracle, và giữ FAILED nếu một assertion nghiệp vụ sau đó lỗi. Không sửa sản phẩm.

Đã chạy `node --test tests/deep-evidence.test.js tests/core.test.js`:20/20kiểm tra nội bộ đạt, gồm chặn PASS khi còn oracle và không che FAIL phát sinh về sau. Đây là kiểm tra framework, không phải20caUI.

[Phân loại11lượt lịch sử đúng callsite](PARENT_ORACLE_TRIAGE.md) giữ nguyên rawFAILED và đánh dấu ORACLE_REVIEW_REQUIRED. [Kiểm integrity224named-state](named-state-integrity.json) flag1tham chiếuTeacher bị alias; đã sửa snapshot mới dùng fileJSONbất biến theo sequence, đồng thời giữ ảnh/named-state cũ.

Đã cập nhật bảy case Qase:8001,8002,8003,8004,8009,8011,5623; [trước](deep-qase-before-20261204.json) và [sau](deep-qase-after-20261204.json). Thảo luận [GitHub480](https://github.com/hotung9108/EnglishHub/issues/480#issuecomment-7400009924) giữ riêng source/contract chưa rõ và lỗi procedure.

## Tiếp tục hàng đợi

Lượt chạy lại29ca bị530 đã kết thúc11PASS/18FAIL trong phạm vi procedure. Cleanup ban đầu từ chối một assignment thiếu title trongjournal; đã lấy đúng ID3030/class1012/title từ POST201 gốc, giữ [journal cũ](pc-2026-12-04T02-53-22-575Z/fixture-journal-before-title-recovery.json), [biên bản](pc-2026-12-04T02-53-22-575Z/fixture-title-recovery.json), rồi recovery cleanup0lỗi. Không dùng cleanup lỗi để kết luận lỗi sản phẩm.

[Hàng đợiV3](resume-20261204-plan-v3.json) tiếp tục: ca hết hạn phiên thật trênPC, các batch tablet/mobile còn thiếu và expiry trênhai cấu hình đó. [StateV3](resume-20261204-state-v3.json) cần kiểm cùng PID thật. Expiry chờ exp do server cấp, không sửa clock/JWT/storage; refresh được thu hồi để không gia hạn, không tuyên bố refresh hết hạn tự nhiên7ngày.

Chưa chứng minh mọi luồng của35UC; SHAtriển khai vẫnNOT_VERIFIED. PC/tablet/mobile cần giữ dấu nhận diện build và actual viewport theo từng lượt, không gộp thành một releasePASS.

## Nhánh hết hạn phiên PC đã có bằng chứng chạy

`LOGOUT_004` trong `pc-2026-12-04T03-10-32-802Z` đã PASS trong phạm vi procedure. Access token server cấp hết hạn lúc **03:25:48UTC**; request cùng token bị từ chối401 lúc **03:25:48.388UTC**; UI sau đó tự chuyển về `/login`. 25ảnh và cleanup0lỗi. Đã xem trực quan ảnh login cuối; không sử dụng xóa storage hoặc sửa clock/JWT để thay expiry. Refresh bị thu hồi bằng API ở bước chuẩn bị, chưa kiểm refresh tự hết hạn7ngày.

Đã công bố [Qase run52](https://app.qase.io/run/EAM/dashboard/52), đọc lại1kết quảPASS và tải lại kiểm byte/hash1ZIP: [readback](pc-2026-12-04T03-10-32-802Z/qase-publication/readback.json), [kiểm hash](pc-2026-12-04T03-10-32-802Z/qase-publication/verification.json), [server rejection timestamp](pc-2026-12-04T03-10-32-802Z/LOGOUT_004/naturally-expired-token-denied.json). Không chuyển BLOCKED cũ thànhPASS; tablet/mobile chưa có kết quả ca expiry mới.

Kiểm tra rộng hơn phát hiện metadata trong `catalog/cases.json` chưa được đưa về các nguồn canonical `parent-cases.json`/`additional-cases.json`. Đã đồng bộ đúng8case đã chỉnh, giữ [bản ghi thay đổi nguồn](canonical-catalog-source-update.json), sinh lại catalog rồi chạy **57/57kiểm tra nội bộ đạt**: [TAP](framework-check-20261204.tap). Không bỏ qua hoặc nới assertion của test catalog để che sai lệch.

Hàng đợiV3 đã chuyển sang `tablet-remaining`217ca sau khi expiryPC hoàn tất. Các task còn lại giữ nguyên, gồm expiry trên tablet/mobile; file state phải kiểm cùng PID thật ở thời điểm đọc.

Đã lập [đối soát riêng UC002-ALTERNATIVE-01](UC002_EXPIRY_BRANCH_EVIDENCE.md):PC có bằng chứng xác minh trong phạm vi, tablet/mobile chưa đạt bằng chứng đó. Báo cáo30/11 ghi alternative=covered từ DISPATCH_REFERENCE_ONLY, nhưng execution cũ BLOCKED vì fixture chưa có; ghi đề xuất đính chính cách đọc, không sửa lịch sử. Q9 về tiêu chí enum parent đang chờ người dùng chốt; trước khi có quyết định, #480 vẫn giữBLOCKED.
