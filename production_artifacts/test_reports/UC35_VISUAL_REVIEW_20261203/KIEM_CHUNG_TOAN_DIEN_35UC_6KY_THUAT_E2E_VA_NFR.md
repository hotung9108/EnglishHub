# BÁO CÁO KIỂM CHỨNG TOÀN DIỆN: 35 USE CASE, 6 KỸ THUẬT HỘP ĐEN, E2E VÀ NFR

> **Bản cập nhật đối soát cuối (sau khi làm sạch 3 ca nghi lỗi script & chạy live bộ công cụ NFR trên Staging `PR #490` ngày `05/12/2026`)**
> - **Tài liệu chuyên đề đi kèm:** [BAI_TAP_HOP_DEN_6_KY_THUAT_E2E_VA_NFR.md](./BAI_TAP_HOP_DEN_6_KY_THUAT_E2E_VA_NFR.md)
> - **Thư viện ảnh đối chiếu trực quan:** [compare.html](./compare.html) · [README.md](./README.md) · [SEMANTIC_GAPS.md](./SEMANTIC_GAPS.md)
> - **Thư mục kiểm chứng NFR live ngày 05/12/2026:** [NFR_LIVE_VERIFICATION_20261205](../NFR_LIVE_VERIFICATION_20261205/)

---

## 1. Tổng kiểm kê sau đợt tái kiểm & làm sạch ngày `05/12/2026`

Nguồn dữ liệu chuẩn: [CATALOG_EXECUTION_INVENTORY.json](./CATALOG_EXECUTION_INVENTORY.json) và [evidence-index.json](./evidence-index.json).

| Chỉ số kiểm kê | PC (`1366×768`) | Tablet (`820×1180`) | Mobile (`390×844`) | Tổng hợp 3 thiết bị |
| :--- | :---: | :---: | :---: | :---: |
| **Số mã catalog mục tiêu** | `449` | `449` | `449` | **`449` mã × 3 = `1.347` lượt active** |
| **Đã thực thi & có ảnh PNG** | `449/449` (`100%`) | `449/449` (`100%`) | `449/449` (`100%`) | **`0 NOT_EXECUTED · 0 noImages`** |
| **PASSED (active gần nhất)** | **`404`** (`89,98%`) | **`406`** (`90,42%`) | **`395`** (`87,97%`) | **`384/449` (`85,52%`) PASSED cả 3 thiết bị** |
| **FAILED** | `34` | `39` | `47` | Thuộc nhóm `65/449` ca cần xử lý |
| **BLOCKED** | `11` | `4` | `7` | Chủ yếu dịch vụ AI ngoài / controlled input |

- **Tổng kho thư viện ảnh `compare.html`:** **`72` thư mục run**, **`2.071` lượt thực thi (caseExecutions)**, **`17.364` ảnh PNG**, bao phủ **`35/35` Use Cases (`UC001..UC035`)**.
- **Phân biệt bản build rõ ràng:** Thư viện gắn nhãn tự động `PR#490 (2d9ce2d) · index-QPrIUpo4.js` với nền cũ `Pre-PR#490 · index-0EoMi4FA.js`, không gộp mập mờ các SHA khác nhau.

---

## 2. Kết quả làm sạch 3 ca nghi lỗi test script (Bước 2)

Trước đây 3 ca bị nghi lỗi selector/regex trong kịch bản kiểm thử đã được sửa sạch (không đụng 1 dòng code sản phẩm), kiểm tra static `npm --prefix test/selenium run check` đạt **`59/59 PASS`**, sau đó chạy lại trực tiếp trên Staging `PR #490` và đẩy đủ bằng chứng SHA-256 lên Qase Runs `62–65`:

| Mã test case (Qase) | Lỗi nghi do script ban đầu | Sửa đổi thực hiện trong `test/selenium/` | Kết quả chạy lại trên `PR #490` (PC / Tablet / Mobile) | Kết luận bóc tách (Script vs Sản phẩm thật) |
| :--- | :--- | :--- | :--- | :--- |
| `UI_NAV_001` (`EAM-8017`) | Regex `/404\|.../` bắt nhầm chuỗi timestamp chứa số `404` trong tên lớp test | Thu hẹp thành ranh giới từ `/\b404\b\|.../` trong `ui-audit.js` | **PASSED / PASSED / PASSED** (28 ảnh/thiết bị, Run `62`) | **Lỗi giả của regex script → ĐÃ SẠCH.** |
| `UI_CLASS_002` (`EAM-8021`) | Selector chỉ tìm `Lưu thay đổi` thay vì `Lưu thay đổi lớp học` | Mở rộng selector thành `/^(Lưu thay đổi( lớp học)?\|Save Changes)$/i` trong `ui-audit.js` | **FAILED / FAILED / FAILED** (9 ảnh/thiết bị, Run `62`) | **Lỗi sản phẩm thật:** Bấm lưu thành công nhưng `startDate` vẫn giữ `'2026-11-28'` thay vì `'2026-12-06'` do [ClassDetails.tsx](../../../frontend/src/pages/ClassDetails.tsx#L161-L180) (`handleSaveSettings` gọi `classService.update` thiếu `startDate`/`endDate`). |
| `UC020_EXT_RETURN_FROM_OVERVIEW_TO_WORKSPACE` (`EAM-5634`) | Chưa khớp nút `Tiếp tục làm bài (...)` và tab `Câu hỏi (...)` trên Mobile | Thêm `By.xpath`/regex nhắm đúng nút quay lại và chuyển tab trên Mobile trong `uc020/expanded10.cases.js` | **FAILED / FAILED / FAILED** (7/7/13 ảnh, Runs `63, 64, 65`) | **Lỗi sản phẩm thật:** PC & Tablet mất bản nháp `'keep-on-return'` (`actual: ''`, cùng họ bug với `UC018_EXT_DRAFT_SHORT_ANSWER_RELOAD_PERSISTS` & `UC019_EXT_LISTENING_ANSWER_PERSISTS_RELOAD`); Mobile timeout chờ `.exam-short-answer-input`. |

---

## 3. Giải đáp tường minh: `SEMANTIC_GAPS.md` là gì? Bạn có phải verify tay từng Use Case không?

Nhiều người dễ nhầm `SEMANTIC_GAPS.md` nghĩa là *"chưa kiểm xong, phải ngồi tự duyệt tay từng Use Case mới tính"*. Thực tế kiểm chứng của dự án tách thành **3 lớp độc lập**:

1. **Lớp 1 — Thực thi tự động của máy (100% ĐÃ XONG):** Selenium đã đăng nhập bằng tài khoản thật theo đúng vai trò (`ADMIN / TEACHER / STUDENT`), thao tác trên trình duyệt thật ở cả 3 viewport PC/Tablet/Mobile, kiểm tra assertion và lưu `execution.json` + ảnh PNG cho **`449/449` ca × 3 thiết bị (`0 NOT_EXECUTED`)**.
2. **Lớp 2 — Rà soát trực quan bằng mắt (`compare.html`):** Thư viện ảnh nhóm sẵn từng Use Case × 3 thiết bị giúp bạn (hoặc hội đồng) **mở xem trực tiếp giao diện thật** trong vài giây để xác nhận không bị vỡ layout, che nút hay dịch sai nội dung — **KHÔNG bắt buộc phải tự chấm tay 17.364 ảnh để kịch bản được coi là đã chạy.**
3. **Lớp 3 — Khoảng trống độ sâu ngữ nghĩa ([SEMANTIC_GAPS.md](./SEMANTIC_GAPS.md)):** Đây là **danh mục tự soi độ sâu (honest audit disclosures)** ghi rõ 9 chỗ mà đặc tả nghiệp vụ có kịch bản nâng cao/phụ sâu hơn mức assertion hiện tại của script, gồm:
   - **6 mục độ sâu kịch bản tự động:** kiểm tra thêm trạng thái/thông điệp sâu hơn ở `UC015` (màn chi tiết GV khi học viên chưa nộp), `UC016/018/025` (chi tiết bài chấm/feedback AI), `UC026` (kiểm tra lỗi âm thanh thực chất chứ không chỉ chữ UI), `UC028` (nghe audio ở mức binary thật), `allUseCaseFlows` (khác biệt giữa *đủ ảnh từng case catalog* vs *mọi nhánh phụ sâu nhất của SRS*).
   - **3 mục quyết định sản phẩm (`Q9 / Q7 / Q8`):** Trong đó **`Q9`** (không bắt buộc admin cho mọi lớp ở bước tạo bài/quản lý phù hợp role) và **`Q7`** (hiển thị hộp thoại cảnh báo chặn nộp khi bỏ trống 100% — `VIS_UC019_ALL_BLANK_BLOCKED` **PASSED 3/3 thiết bị** trên `PR #490`) **ĐÃ CHỐT XONG**; còn **`Q8`** là quy ước hiển thị điểm `0` vs `Chưa có điểm` / `—` ở `UC031/UC034`.

> **Tóm lại để trả lời dứt khoát:** `SEMANTIC_GAPS.md` là **biên bản trung thực về giới hạn độ phủ ngữ nghĩa sâu**, không phải danh sách việc bạn phải ngồi duyệt tay bù thì bài test mới hợp lệ. Bạn chỉ cần dùng `compare.html` để xem nhanh khoảng 5–10 ca trọng điểm trước khi lên bảo vệ.

---

## 4. Bảng phủ tổng hợp theo 35 Use Cases (`UC001..UC035`)

| UC | Số mã catalog | PASSED cả 3 thiết bị | PC PASSED | Tablet PASSED | Mobile PASSED |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `UC001` | 33 | **33/33** | 33/33 | 33/33 | 33/33 |
| `UC002` | 10 | **9/10** | 10/10 | 10/10 | 9/10 |
| `UC003` | 23 | **23/23** | 23/23 | 23/23 | 23/23 |
| `UC004` | 23 | **18/23** | 20/23 | 21/23 | 21/23 |
| `UC005` | 11 | **11/11** | 11/11 | 11/11 | 11/11 |
| `UC006` | 11 | **9/11** | 9/11 | 9/11 | 9/11 |
| `UC007` | 10 | **9/10** | 9/10 | 9/10 | 9/10 |
| `UC008` | 20 | **17/20** | 18/20 | 18/20 | 17/20 |
| `UC009` | 11 | **9/11** | 9/11 | 9/11 | 9/11 |
| `UC010` | 10 | **9/10** | 10/10 | 9/10 | 9/10 |
| `UC011` | 10 | **8/10** | 8/10 | 8/10 | 8/10 |
| `UC012` | 26 | **19/26** | 20/26 | 21/26 | 21/26 |
| `UC013` | 11 | **7/11** | 7/11 | 7/11 | 7/11 |
| `UC014` | 10 | **10/10** | 10/10 | 10/10 | 10/10 |
| `UC015` | 10 | **8/10** | 8/10 | 8/10 | 8/10 |
| `UC016` | 17 | **14/17** | 14/17 | 14/17 | 14/17 |
| `UC017` | 10 | **10/10** | 10/10 | 10/10 | 10/10 |
| `UC018` | 11 | **6/11** | 10/11 | 10/11 | 6/11 |
| `UC019` | 13 | **12/13** | 12/13 | 12/13 | 12/13 |
| `UC020` | 10 | **9/10** | 9/10 | 9/10 | 9/10 |
| `UC021` | 12 | **9/12** | 10/12 | 11/12 | 10/12 |
| `UC022` | 10 | **7/10** | 9/10 | 10/10 | 8/10 |
| `UC023` | 10 | **9/10** | 9/10 | 9/10 | 9/10 |
| `UC024` | 14 | **13/14** | 13/14 | 13/14 | 13/14 |
| `UC025` | 10 | **6/10** | 8/10 | 9/10 | 7/10 |
| `UC026` | 10 | **6/10** | 9/10 | 8/10 | 7/10 |
| `UC027` | 11 | **10/11** | 10/11 | 10/11 | 10/11 |
| `UC028` | 10 | **10/10** | 10/10 | 10/10 | 10/10 |
| `UC029` | 10 | **9/10** | 9/10 | 9/10 | 9/10 |
| `UC030` | 12 | **12/12** | 12/12 | 12/12 | 12/12 |
| `UC031` | 10 | **9/10** | 9/10 | 9/10 | 9/10 |
| `UC032` | 10 | **10/10** | 10/10 | 10/10 | 10/10 |
| `UC033` | 10 | **9/10** | 9/10 | 9/10 | 9/10 |
| `UC034` | 10 | **7/10** | 8/10 | 8/10 | 9/10 |
| `UC035` | 10 | **8/10** | 9/10 | 8/10 | 8/10 |

---

## 5. Phân loại đầy đủ toàn bộ `65/449` ca có ít nhất 1 thiết bị chưa `PASSED`

Dưới đây là toàn bộ **65/449** mã ca có trạng thái `FAILED` hoặc `BLOCKED` ở ít nhất 1 thiết bị trong lần chạy active mới nhất ([uc35-65-nonpassed-breakdown.json](../NFR_LIVE_VERIFICATION_20261205/uc35-65-nonpassed-breakdown.json)), tách theo 3 nhóm nguyên nhân để trình bày minh bạch khi phản biện:

| Nhóm phân loại | Số lượng ca | Ý nghĩa khi trả lời hội đồng |
| :--- | :---: | :--- |
| **Nhóm A — Lỗi sản phẩm / đặc tả đồng nhất trên cả 3 thiết bị (PC/Tab/Mob đều FAILED)** | **33** | Bóc tách rõ khỏi lỗi chạy test; có ảnh chụp và log lỗi cụ thể cho từng thiết bị |
| **Nhóm B — Lỗi Responsive / che khuất nút trên Tablet hoặc Mobile (PC PASSED)** | **15** | Bóc tách rõ khỏi lỗi chạy test; có ảnh chụp và log lỗi cụ thể cho từng thiết bị |
| **Nhóm C — BLOCKED do dịch vụ AI ngoài / 502 / Timeout** | **7** | Bóc tách rõ khỏi lỗi chạy test; có ảnh chụp và log lỗi cụ thể cho từng thiết bị |
| **Nhóm C — BLOCKED do input React controlled / tiền điều kiện thiết bị** | **7** | Bóc tách rõ khỏi lỗi chạy test; có ảnh chụp và log lỗi cụ thể cho từng thiết bị |
| **Nhóm C — BLOCKED do điều kiện API / timeout** | **3** | Bóc tách rõ khỏi lỗi chạy test; có ảnh chụp và log lỗi cụ thể cho từng thiết bị |

### Nhóm A — Lỗi sản phẩm / đặc tả đồng nhất trên cả 3 thiết bị (PC/Tab/Mob đều FAILED) (`33` ca)

| STT | Mã ca | UC | PC | Tablet | Mobile | Tóm tắt nguyên nhân thực tế từ log |
| :-: | :--- | :--- | :---: | :---: | :---: | :--- |
| 1 | `ASG_002` | `UC011` | FAILED | FAILED | FAILED | `[pc]` TimeoutError: Expected visible text /SEL17963152094606eb5e9-WRITING-bda0e8dbed/ Wait timed out after 10103ms |
| 2 | `ASG_008_ABOVE` | `UC012` | FAILED | FAILED | FAILED | `[pc]` AssertionError: Oversized audio must not be saved as an assignment |
| 3 | `ASG_010` | `UC012` | FAILED | FAILED | FAILED | `[pc]` AssertionError: UI may clamp invalid attempts to the documented minimum 1  11 !== 1 |
| 4 | `ASG_016` | `UC012` | FAILED | FAILED | FAILED | `[pc]` TimeoutError: Missing validation error /hạn\|deadline\|quá khứ\|past/i Wait timed out after 10143ms |
| 5 | `ASG_017` | `UC013` | FAILED | FAILED | FAILED | `[pc]` TimeoutError: Missing visible control [role=dialog],.adm-modal,.confirm-dialog,.modal-overlay,.tad-modal-overlay Wait timed out after 10126ms |
| 6 | `ASG_018` | `UC013` | FAILED | FAILED | FAILED | `[pc]` TimeoutError: Missing validation error /hạn\|deadline\|past\|quá hạn/i Wait timed out after 10089ms |
| 7 | `ASG_021` | `UC013` | FAILED | FAILED | FAILED | `[pc]` TimeoutError: Missing action /^(Mở lại bài tập\|Mở bài tập\|Reopen Assignment\|Open Assignment)$/i Wait timed out after 10269ms |
| 8 | `ASG_024_TITLE_ABOVE` | `UC012` | FAILED | FAILED | FAILED | `[pc]` TimeoutError: Missing validation error /tiêu đề\|title\|200\|ký tự\|character/i Wait timed out after 10142ms |
| 9 | `ASG_025_CANCEL_PUBLISH` | `UC013` | FAILED | FAILED | FAILED | `[pc]` TimeoutError: Missing visible control [role=dialog],.adm-modal,.confirm-dialog,.modal-overlay,.tad-modal-overlay Wait timed out after 10142ms |
| 10 | `ASG_027_DELETE_HISTORY` | `UC011` | FAILED | FAILED | FAILED | `[pc]` AssertionError: Expected values to be strictly equal:  404 !== 200 |
| 11 | `DO_015` | `UC021` | FAILED | FAILED | FAILED | `[pc]` TimeoutError: Module submission must show dialog, final review or result Wait timed out after 15008ms |
| 12 | `DT_CLS_001` | `UC009` | FAILED | FAILED | FAILED | `[pc]` TimeoutError: Expected route /admin/dashboard Wait timed out after 10197ms |
| 13 | `EP_CLS_002` | `UC008` | FAILED | FAILED | FAILED | `[pc]` TimeoutError: Expected route /admin/dashboard Wait timed out after 10147ms |
| 14 | `GRD_012` | `UC026` | FAILED | FAILED | FAILED | `[pc]` TimeoutError: Expected visible text /độ chính xác.*(giảm\|thấp)\|chất lượng.*(kém\|thấp)\|nhiều tạp âm\|âm thanh.*nhiễu\|accuracy.*(reduc\|low)\|po... |
| 15 | `MEM_004_ABOVE` | `UC009` | FAILED | FAILED | FAILED | `[pc]` AssertionError: The expression evaluated to a falsy value:    assert.ok(result.status>=400&&result.status<500) |
| 16 | `SCR_002` | `UC029` | FAILED | FAILED | FAILED | `[pc]` TimeoutError: Expected route /teacher/dashboard Wait timed out after 10193ms |
| 17 | `STDT_008_CODE_GENERATED` | `UC007` | FAILED | FAILED | FAILED | `[pc]` TimeoutError: Expected route /admin/dashboard Wait timed out after 10173ms |
| 18 | `TCHR_010_SEARCH_NO_RESULT_AND_RESET` | `UC006` | FAILED | FAILED | FAILED | `[pc]` TimeoutError: Expected route /admin/dashboard Wait timed out after 10174ms |
| 19 | `UC015_AUTO_EXACT_DEADLINE` | `UC015` | FAILED | FAILED | FAILED | `[pc]` AssertionError: Expected values to be strictly equal: + actual - expected  + 'Mở trực tuyến' - '16/12/2026' |
| 20 | `UC015_AUTO_REFRESH_NO_ATTEMPT` | `UC015` | FAILED | FAILED | FAILED | `[pc]` TimeoutError: Expected visible text /Đã nộp 0\/3/ Wait timed out after 10089ms |
| 21 | `UC018_EXT_DRAFT_SHORT_ANSWER_RELOAD_PERSISTS` | `UC018` | FAILED | FAILED | FAILED | `[pc]` AssertionError: Expected values to be strictly equal: + actual - expected  + '' - 'persisted-reading-ans' |
| 22 | `UC019_EXT_LISTENING_ANSWER_PERSISTS_RELOAD` | `UC019` | FAILED | FAILED | FAILED | `[pc]` AssertionError: Expected values to be strictly equal: + actual - expected  + '' - 'listening-draft-val' |
| 23 | `UC020_EXT_RETURN_FROM_OVERVIEW_TO_WORKSPACE` | `UC020` | FAILED | FAILED | FAILED | `[pc]` AssertionError: Expected values to be strictly equal: + actual - expected  + '' - 'keep-on-return' |
| 24 | `UC023_EXT_TEACHER_SUBMISSIONS_SHOWS_SUBMITTED_COUNT` | `UC023` | FAILED | FAILED | FAILED | `[pc]` TimeoutError: Missing action /^Quản lý bài nộp$\|^Manage Submissions$/i Wait timed out after 10328ms |
| 25 | `UC031_AUTO_OFFICIAL_ZERO` | `UC031` | FAILED | FAILED | FAILED | `[pc]` AssertionError: Expected an actual numeric score cell, got Chưa có điểm |
| 26 | `UC033_EXT_CREATE_AND_READ_STUDENT_EVALUATION` | `UC033` | FAILED | FAILED | FAILED | `[pc]` TimeoutError: Expected route /teacher/dashboard Wait timed out after 10205ms |
| 27 | `UC034_AUTO_ZERO_VS_PENDING` | `UC034` | FAILED | FAILED | FAILED | `[pc]` AssertionError: Expected an actual numeric score cell, got — |
| 28 | `UC034_EXT_CLASS_PROGRESS_API_AND_UI_SYNC` | `UC034` | FAILED | PASSED | PASSED | `[pc]` TimeoutError: Expected route /teacher/dashboard Wait timed out after 10026ms |
| 29 | `UC035_EXT_TEACHER_DENIED_ADMIN_REPORTS` | `UC035` | FAILED | FAILED | FAILED | `[pc]` TimeoutError: Expected route /teacher/dashboard Wait timed out after 10156ms |
| 30 | `VIS_UC006_PROFILE_EDIT` | `UC006` | FAILED | FAILED | FAILED | `[pc]` AssertionError: A successful profile update must provide visible feedback |
| 31 | `WRT_DOCX_WORDS_20` | `UC016` | FAILED | FAILED | FAILED | `[pc]` AssertionError: Invalid document was accepted through final assignment confirmation  1 !== 0 |
| 32 | `WRT_FILE_SIZE_ABOVE` | `UC016` | FAILED | FAILED | FAILED | `[pc]` AssertionError: Invalid document was accepted through final assignment confirmation  1 !== 0 |
| 33 | `WRT_PDF_WORDS_20` | `UC016` | FAILED | FAILED | FAILED | `[pc]` AssertionError: Invalid document was accepted through final assignment confirmation  1 !== 0 |

### Nhóm B — Lỗi Responsive / che khuất nút trên Tablet hoặc Mobile (PC PASSED) (`15` ca)

| STT | Mã ca | UC | PC | Tablet | Mobile | Tóm tắt nguyên nhân thực tế từ log |
| :-: | :--- | :--- | :---: | :---: | :---: | :--- |
| 34 | `ASG_005` | `UC012` | PASSED | PASSED | FAILED | `[mobile]` TimeoutError: Missing action /^(Giao bài tập\|Create & Publish)$/i Wait timed out after 10017ms |
| 35 | `CLS_007_REOPEN` | `UC008` | PASSED | PASSED | FAILED | `[mobile]` TimeoutError: Missing action /^(Kho Lưu Trữ & Lịch Sử Lớp Học\|Class Archive & History)$/i Wait timed out after 10671ms |
| 36 | `LOGOUT_003` | `UC002` | PASSED | PASSED | FAILED | `[mobile]` ElementNotInteractableError: element not interactable   (Session info: chrome=158.0.8127.108) |
| 37 | `RES_008_USERS` | `UC035` | PASSED | FAILED | FAILED | `[tablet]` TimeoutError: Expected visible text /tổng số người dùng\|total users/i Wait timed out after 10164ms |
| 38 | `UC010_EXT_TEACHER_CLASS_VIEW_CONSISTENT` | `UC010` | PASSED | FAILED | FAILED | `[tablet]` TimeoutError: Expected visible text /SEL17963547653661dd85b-Main-93e071/ Wait timed out after 10259ms |
| 39 | `UC018_EXT_MCQ_OPTION_SELECTION` | `UC018` | PASSED | PASSED | FAILED | `[mobile]` TimeoutError: Missing visible control .exam-options-group Wait timed out after 10037ms |
| 40 | `UC018_EXT_MIXED_QUESTION_TYPES` | `UC018` | PASSED | PASSED | FAILED | `[mobile]` TimeoutError: Missing visible control .exam-options-group Wait timed out after 10037ms |
| 41 | `UC018_EXT_PASSAGE_AND_QUESTION_VISIBLE` | `UC018` | PASSED | PASSED | FAILED | `[mobile]` TimeoutError: Expected visible text /SRS READING module/i Wait timed out after 10149ms |
| 42 | `UC018_EXT_PREV_NEXT_BOUNDARY_NAV` | `UC018` | PASSED | PASSED | FAILED | `[mobile]` TimeoutError: Expected visible text /SRS READING: describe daily practice in English./ Wait timed out after 10262ms |
| 43 | `UC021_EXT_MULTIMODULE_PARTIAL_NO_FINALIZE` | `UC021` | PASSED | PASSED | FAILED | `[mobile]` TimeoutError: Missing visible control .exam-short-answer-input Wait timed out after 10096ms |
| 44 | `UC022_EXT_PRESERVE_PREVIOUS_ATTEMPT_DATA` | `UC022` | PASSED | PASSED | FAILED | `[mobile]` TimeoutError: Missing visible control .exam-short-answer-input Wait timed out after 10031ms |
| 45 | `UC022_EXT_SINGLE_ACTIVE_IN_PROGRESS` | `UC022` | PASSED | PASSED | FAILED | `[mobile]` TimeoutError: Missing visible control .exam-short-answer-input Wait timed out after 10162ms |
| 46 | `UC034_EXT_SEARCH_AND_STATUS_FILTER` | `UC034` | PASSED | FAILED | PASSED | `[tablet]` ElementClickInterceptedError: element click intercepted: Element <input class="tcd-search-input" placeholder="Tìm kiếm theo tên hoặc mã HV..." type... |
| 47 | `USER_014_ADMIN` | `UC004` | PASSED | FAILED | FAILED | `[tablet]` TimeoutError: Control must receive the native click; overlay may still cover it Wait timed out after 10010ms |
| 48 | `USER_014_TEACHER` | `UC004` | PASSED | FAILED | FAILED | `[tablet]` TimeoutError: Control must receive the native click; overlay may still cover it Wait timed out after 10097ms |

### Nhóm C — BLOCKED do dịch vụ AI ngoài / 502 / Timeout (`7` ca)

| STT | Mã ca | UC | PC | Tablet | Mobile | Tóm tắt nguyên nhân thực tế từ log |
| :-: | :--- | :--- | :---: | :---: | :---: | :--- |
| 49 | `GRD_010_EMPTY` | `UC025` | PASSED | PASSED | BLOCKED | `[mobile]` Blocked: AI failed on the valid positive control; the short-text guard cannot be accepted from a generic AI failure. |
| 50 | `GRD_010_SHORT` | `UC025` | BLOCKED | PASSED | BLOCKED | `[pc]` Blocked: AI failed on the valid positive control; the short-text guard cannot be accepted from a generic AI failure. |
| 51 | `UC025_EXT_CRITERIA_SUGGESTION_NON_FINAL` | `UC025` | PASSED | BLOCKED | PASSED | `[tablet]` Blocked: Writing AI service returned FAILED without aiFeedback. |
| 52 | `UC025_EXT_TEACHER_OVERRIDE_AI_WRITING` | `UC025` | FAILED | PASSED | BLOCKED | `[pc]` Error: GET /gradings/2345: HTTP 502 hotung9108.me \| 502: Bad gateway |
| 53 | `UC026_AUTO_FULL_TRANSCRIPT` | `UC026` | PASSED | PASSED | BLOCKED | `[mobile]` Blocked: Actual Speaking AI returned FAILED after 64s without a transcript; this is not the Selenium wait deadline. |
| 54 | `UC026_AUTO_SUGGESTION_NOT_OFFICIAL` | `UC026` | PASSED | BLOCKED | PASSED | `[tablet]` Blocked: Actual Speaking AI returned FAILED after 64s without a transcript; this is not the Selenium wait deadline. |
| 55 | `UC026_AUTO_TEACHER_OVERRIDES_AI` | `UC026` | PASSED | PASSED | BLOCKED | `[mobile]` Blocked: Actual Speaking AI returned FAILED after 63s without a transcript; this is not the Selenium wait deadline. |

### Nhóm C — BLOCKED do input React controlled / tiền điều kiện thiết bị (`7` ca)

| STT | Mã ca | UC | PC | Tablet | Mobile | Tóm tắt nguyên nhân thực tế từ log |
| :-: | :--- | :--- | :---: | :---: | :---: | :--- |
| 56 | `ASG_009` | `UC012` | BLOCKED | PASSED | PASSED | `[pc]` Blocked: Native input did not retain requested value: .assignment-edit-title-input |
| 57 | `ASG_011` | `UC012` | BLOCKED | FAILED | PASSED | `[pc]` Blocked: Native input did not retain requested value: input[type=number][placeholder="1"] |
| 58 | `EP_CLS_001` | `UC008` | BLOCKED | FAILED | FAILED | `[pc]` Blocked: Native input did not retain requested value: main input[type=number] |
| 59 | `GRD_006` | `UC024` | BLOCKED | BLOCKED | BLOCKED | `[pc]` Blocked: Native input did not retain requested value: main input[type=number][placeholder="0.0"] |
| 60 | `USER_007_EMAIL` | `UC004` | BLOCKED | PASSED | PASSED | `[pc]` Blocked: Native input did not retain requested value: .adm-drawer input[type=email] |
| 61 | `USER_007_NAME` | `UC004` | BLOCKED | PASSED | PASSED | `[pc]` Blocked: Native input did not retain requested value: .adm-drawer input[placeholder="Nguyễn Văn A..."] |
| 62 | `USER_013_SIZE` | `UC004` | BLOCKED | PASSED | PASSED | `[pc]` Mandatory screenshot/cleanup could not be verified |

### Nhóm C — BLOCKED do điều kiện API / timeout (`3` ca)

| STT | Mã ca | UC | PC | Tablet | Mobile | Tóm tắt nguyên nhân thực tế từ log |
| :-: | :--- | :--- | :---: | :---: | :---: | :--- |
| 63 | `GRD_015` | `UC027` | BLOCKED | BLOCKED | BLOCKED | `[pc]` Error: PUT /questions/1351: HTTP 400 {"error":"correctAnswer phải là {\"options\": [...]} cho MULTIPLE_CHOICE hoặc {\"correctAnswer\": \"...\"} cho... |
| 64 | `UC021_EXT_CLOSED_ASSIGNMENT_SUBMIT_API_DENIED` | `UC021` | BLOCKED | PASSED | PASSED | `[pc]` Error: PATCH /assignments/2818/status: HTTP 400 {"error":"Không thể chuyển sang trạng thái này."} |
| 65 | `UC022_EXT_MAX_ATTEMPT_LIMIT_BLOCKED` | `UC022` | BLOCKED | PASSED | PASSED | `[pc]` TimeoutError: The operation was aborted due to timeout |

---

## 6. Sổ cái kiểm chứng Qase Cloud (`Runs 40–65`, kiểm tra từng byte & SHA-256)

Tất cả các run bên dưới đều có `readback.json` đọc lại từ Qase và `verification.json` do `test/selenium/tools/verify-uc35-qase.mjs` tự tải lại ảnh để đối chiếu kích thước byte + mã băm SHA-256 (`100%` khớp):

| Qase Run ID | Số ca | Ảnh verify SHA-256 | Phân bố trạng thái | Đường dẫn `verification.json` |
| :---: | :---: | :---: | :--- | :--- |
| **`#40`** | 35 | 167 | `{"passed": 32, "failed": 1, "blocked": 2}` | [pc-2026-12-03T09-25-58-021Z/qase-publication/verification.json](./pc-2026-12-03T09-25-58-021Z/qase-publication/verification.json) |
| **`#41`** | 2 | 22 | `{"passed": 2}` | [pc-2026-12-03T09-45-49-373Z/qase-publication/verification.json](./pc-2026-12-03T09-45-49-373Z/qase-publication/verification.json) |
| **`#44`** | 8 | 106 | `{"passed": 8}` | [pc-visual-additions-canonical-publication/verification.json](./pc-visual-additions-canonical-publication/verification.json) |
| **`#45`** | 8 | 106 | `{"passed": 8}` | [tablet-2026-12-03T13-31-11-840Z/qase-publication/verification.json](./tablet-2026-12-03T13-31-11-840Z/qase-publication/verification.json) |
| **`#46`** | 8 | 106 | `{"passed": 8}` | [mobile-2026-12-03T13-33-24-825Z/qase-publication/verification.json](./mobile-2026-12-03T13-33-24-825Z/qase-publication/verification.json) |
| **`#51`** | 3 | 3 | `{"failed": 2, "blocked": 1}` | [pc-2026-12-04T03-08-35-302Z/qase-publication/verification.json](./pc-2026-12-04T03-08-35-302Z/qase-publication/verification.json) |
| **`#52`** | 1 | 1 | `{"passed": 1}` | [pc-2026-12-04T03-10-32-802Z/qase-publication/verification.json](./pc-2026-12-04T03-10-32-802Z/qase-publication/verification.json) |
| **`#53`** | 3 | 3 | `{"passed": 3}` | [pc-2026-12-04T08-54-55-386Z/qase-publication/verification.json](./pc-2026-12-04T08-54-55-386Z/qase-publication/verification.json) |
| **`#54`** | 1 | 1 | `{"passed": 1}` | [tablet-2026-12-05T05-53-20-772Z/qase-publication/verification.json](./tablet-2026-12-05T05-53-20-772Z/qase-publication/verification.json) |
| **`#55`** | 1 | 1 | `{"passed": 1}` | [mobile-2026-12-05T06-09-02-816Z/qase-publication/verification.json](./mobile-2026-12-05T06-09-02-816Z/qase-publication/verification.json) |
| **`#56`** | 4 | 4 | `{"passed": 4}` | [pc-2026-12-05T02-21-22-631Z/qase-publication/verification.json](./pc-2026-12-05T02-21-22-631Z/qase-publication/verification.json) |
| **`#57`** | 4 | 4 | `{"passed": 4}` | [tablet-2026-12-05T02-38-47-455Z/qase-publication/verification.json](./tablet-2026-12-05T02-38-47-455Z/qase-publication/verification.json) |
| **`#58`** | 4 | 4 | `{"passed": 2, "failed": 2}` | [mobile-2026-12-05T02-55-01-976Z/qase-publication/verification.json](./mobile-2026-12-05T02-55-01-976Z/qase-publication/verification.json) |
| **`#59`** | 9 | 9 | `{"passed": 7, "failed": 2}` | [tablet-2026-12-04T08-59-28-949Z/qase-publication/verification.json](./tablet-2026-12-04T08-59-28-949Z/qase-publication/verification.json) |
| **`#60`** | 10 | 10 | `{"passed": 8, "failed": 2}` | [mobile-2026-12-05T02-16-03-104Z/qase-publication/verification.json](./mobile-2026-12-05T02-16-03-104Z/qase-publication/verification.json) |
| **`#61`** | 6 | 6 | `{"passed": 3, "failed": 3}` | [pc-2026-12-05T03-05-09-663Z/qase-publication/verification.json](./pc-2026-12-05T03-05-09-663Z/qase-publication/verification.json) |
| **`#62`** | 2 | 2 | `{"passed": 1, "failed": 1}` | [pc-2026-12-05T13-38-46-994Z/qase-publication/verification.json](./pc-2026-12-05T13-38-46-994Z/qase-publication/verification.json) |
| **`#63`** | 1 | 1 | `{"failed": 1}` | [pc-2026-12-05T13-47-01-574Z/qase-publication/verification.json](./pc-2026-12-05T13-47-01-574Z/qase-publication/verification.json) |
| **`#64`** | 1 | 1 | `{"failed": 1}` | [tablet-2026-12-05T13-47-39-730Z/qase-publication/verification.json](./tablet-2026-12-05T13-47-39-730Z/qase-publication/verification.json) |
| **`#65`** | 1 | 1 | `{"failed": 1}` | [mobile-2026-12-05T13-48-18-477Z/qase-publication/verification.json](./mobile-2026-12-05T13-48-18-477Z/qase-publication/verification.json) |

---

## 7. Hồ sơ kiểm chứng NFR live ngày `05/12/2026` trên Staging `PR #490`

Toàn bộ log thô và JSON kiểm chứng ngày `05/12/2026` lưu tại [NFR_LIVE_VERIFICATION_20261205](../NFR_LIVE_VERIFICATION_20261205/):

- **Selenium `08-nfr` (`118` ca, live `PR #490`):** **`108 PASSED / 8 FAILED / 2 BLOCKED / 0 SKIPPED`** (`48/48` `NFR_008` desktop Chrome/Edge `PASSED`). Xem [selenium-nfr-pr490-summary.json](../NFR_LIVE_VERIFICATION_20261205/selenium-nfr-pr490-summary.json).
- **Google Lighthouse Accessibility v13.6.0 (live `PR #490` public `/login`):** Chrome 158 **`95/100`**, Edge 158 **`95/100`** (`5/5` unit test PASS); lịch sử `coverage-audit-20261130` đạt TB **`94.02/100`** trên `136` lượt. Xem [lighthouse-pr490-public-summary.json](../NFR_LIVE_VERIFICATION_20261205/lighthouse-pr490-public-summary.json).
- **Frontend Static & Vitest Coverage (live `05/12/2026`):**
  - `npx tsc --noEmit`: **`0` lỗi (`exit 0`)** ([fe-tsc.log](../NFR_LIVE_VERIFICATION_20261205/fe-tsc.log)).
  - `npm run lint`: **`0` lỗi ở source chính**, `1` lỗi unused `'within'` ở `AddClassCapacityBoundary.test.tsx:1:38` ([fe-lint.log](../NFR_LIVE_VERIFICATION_20261205/fe-lint.log)).
  - `vitest --coverage`: **`49/50` files (`1.664/1.666` tests PASS)**, baseline total Lines **`94.2%`**, Statements **`92.85%`**, Functions **`90.19%`**, Branches **`82.81%`**; cả 4 file SRS lõi đạt **16/16 chỉ số `>= 80%`** ([fe-srs-coverage-exact.json](../NFR_LIVE_VERIFICATION_20261205/fe-srs-coverage-exact.json)).
- **SonarQube (`qa22-sonarqube`):** Bản đo đầy đủ ngày `20/11/2026` (SHA `ec5f9caed7c86cdba93fd2f7e8e31c2ebace2e3a`, `82.393` NCLOC, Duplicated `8,4%`, Code Smells `1.111`, Technical Debt `10.762` phút) tại [sonar-historical-20261120.json](../NFR_LIVE_VERIFICATION_20261205/sonar-historical-20261120.json); lần thử bật lại live ngày `05/12/2026` ghi nhận WSL2 ngắt pipe do máy chỉ còn `~1,94 GB / 16 GB` RAM trống ([sonar-live-attempt.json](../NFR_LIVE_VERIFICATION_20261205/sonar-live-attempt.json), [sonar-metrics-live.json](../NFR_LIVE_VERIFICATION_20261205/sonar-metrics-live.json)).
