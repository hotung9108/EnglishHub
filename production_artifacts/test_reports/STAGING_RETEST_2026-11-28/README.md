# Retest các thẻ Testing — 28/11/2026

**Đã đối chiếu 17 thẻ: 12 thẻ đầu lượt và 5 thẻ PM vừa đưa vào Testing qua PR449.** Kết quả: **7 thẻ đạt các luồng chức năng đã kiểm, 7 thẻ còn tiêu chí chưa đạt, 3 thẻ chưa đủ bằng chứng nghiệm thu.** Không dùng tỷ lệ PASS thô của máy chạy để kết luận toàn thẻ hoặc toàn bộ DoD.

Lượt này chạy kiểm thử và lưu báo cáo; chưa đăng bình luận mới, chuyển Trello, đóng issue hoặc ghi đè kết quả Qase. Không sửa mã nguồn Frontend/Backend, không commit/push.

## Phiên bản đã kiểm

- Đầu lượt: nhánh Staging ở `ae651d4844e128137c8d805cba95730b5ccc05f9` (PR448).
- Trong lúc kiểm, PM promote PR449 thành `639f942ac94a51709e86759982b10b62f354823d`, bổ sung 5 thẻ mới. Đã lấy lại cột Testing, đọc PR442–446/449 và chạy bổ sung nhóm mới. Các phép kiểm quan trọng của nhóm cũ được chạy lại ở `runtime-stable449` và `runtime-core449`.
- [Lượt lấy hash HTML/bundle đầu](runtime-extra/summary.json) và [lượt sau promote](runtime-stable449/summary.json) ghi riêng. Không coi mọi phép đo xuyên suốt lượt là một bản deploy bất biến. SHA nhánh/CD là nguồn đối chiếu; API không cung cấp build SHA riêng cho từng response.
- Nguồn: [thẻ/PR/issue đầu lượt](sources.json), [PR nhóm promote449](promote449-sources.json), [biên bản số ca và hash](verification.json).

## Kết quả từng thẻ

| Thẻ | Kết luận | Kết quả thực tế |
|---|---|---|
| **FE-94** | **Đạt luồng đã kiểm** | Toolbar đậm/nghiêng, preview và đếm từ hoạt động; tệp nộp giữ nguyên nội dung, trang Giáo viên render đúng Daily/English. [Minh chứng 1](runtime-stable449/writing-teacher-render-and-wordcount-teacher.png) · [Minh chứng 2](runtime-stable449/summary.json) |
| **FE-101** | **Chưa đạt** | Modal đã giải thích bảo lưu. Nhưng bài đã chấm 7/10 bị mất khỏi scoreTimeline/skillAverages sau xóa mềm; Admin vẫn đọc điểm cũ, Giáo viên/Học viên đọc bản chấm bị 404. [Minh chứng 1](runtime-core449/report-before-after-soft-delete-control-report-before-after.json) · [Minh chứng 2](runtime-core449/delete-warning-and-history-rbac-delete-comparison.json) |
| **FE-83** | **Đạt luồng đã kiểm** | Tải được XLSX thật, chữ ký ZIP hợp lệ; mở bằng openpyxl và đối chiếu có đủ học viên đã nộp/chưa nộp cùng dữ liệu fixture. [Minh chứng 1](runtime-stable449/xlsx-download-and-data.png) · [Minh chứng 2](xlsx-verified.json) |
| **FE-106** | **Chưa đủ nghiệm thu** | 7 KPI hiện đủ, 5 KPI chính khớp overview; báo cáo không còn tràn ở CSS viewport 1440/768/414/390. Khoảng ngày trống có giải thích/gợi ý. Chưa phủ hết 5 nhóm yêu cầu PM. [Minh chứng 1](runtime-core449/summary.json) · [Minh chứng 2](runtime-extra/empty-date-range-and-distribution.png) |
| **FE-107** | **Đạt luồng đã kiểm** | Email trống submit đã hiện lỗi chữ đỏ ngay; cả Học viên và Giáo viên thật sự chưa có lớp đều có hướng dẫn liên hệ. Nhãn tiêu đề/module, lỗi tên lớp, ghi chú thiếu dữ liệu và chặn mật khẩu trùng đã kiểm. [Minh chứng 1](runtime-core449/email-empty-submit-vs-blur-native-vs-inline.json) · [Minh chứng 2](runtime-stable449/empty-classes-both-roles-both-roles.json) |
| **FE-108** | **Đạt luồng đã kiểm** | Module tạo lỗi có kiểm soát không phát hành bài; lọc Mở/Đóng/Nháp đúng. AI thật Writing/Speaking hoàn tất và dữ liệu trình duyệt cập nhật trước F5; Speaking hiện transcript. [Minh chứng 1](runtime-extra/create-module-failure-blocks-publish.png) · [Minh chứng 2](runtime-final/assignment-status-filters-filter-options.json) |
| **FE-102** | **Chưa đạt** | Text 19 bị chặn, 20/21 được nộp; TXT rỗng/19 bị chặn, 20/21 nộp và đọc lại đúng. Nhưng PDF/DOCX >1KB chứa 0/19/20 từ vẫn được nộp; 21 từ cũng được nhận. [Minh chứng 1](runtime-final/pdf-19-word-content-binary-content.json) · [Minh chứng 2](runtime-final/docx-19-word-content-binary-content.json) |
| **FE-97** | **Chưa đạt** | Reading nộp xong giữ parent IN_PROGRESS và về Overview. Chọn tiếp Writing, nhập bài đủ từ rồi bấm Nộp: báo Không tìm thấy phiên làm bài hợp lệ; không có POST upload/submit Writing. [Minh chứng 1](runtime-promote449/multimodule-ui-submit-and-finalize-module-click-WRITING.json) · [Minh chứng 2](runtime-promote449/multimodule-ui-submit-and-finalize-module-click-WRITING.png) |
| **FE-103** | **Đạt luồng đã kiểm** | Gõ Option A = apple trên trình soạn thảo, lưu rồi đọc API vẫn đủ ký tự; đối chiếu AI cập nhật qua cùng lượt kiểm FE-108. [Minh chứng 1](runtime-stable449/reading-option-a-real-editor-mcq-input-observations.json) · [Minh chứng 2](runtime-stable449/reading-option-a-real-editor-assignment-readback.json) |
| **FE-109** | **Chưa đạt** | Các trang và màn làm bài không tràn ngoài viewport; đã thao tác nộp 4 kỹ năng trên giả lập mobile. Nhưng nhiều nút toolbar Writing 30x30px, nút hành động khác cao 34/36px, dưới mức >=44x44 trên thẻ. [Minh chứng 1](runtime-mobile-multi/mobile-exam-WRITING-exam-layouts.json) · [Minh chứng 2](runtime-pm-menu/mobile-menu-and-touch-targets-menu-and-targets.json) |
| **OPS-49** | **Chưa đủ nghiệm thu** | CI Frontend đã có các lượt success; SHA 639f942 có 2 lần success trên Staging tại thời điểm đọc. Chưa đủ 5 lần trigger liên tiếp của cùng candidate và chưa có bằng chứng lặp test 10/10. [Minh chứng 1](ci-runs-latest.json) |
| **BE-91** | **Đạt luồng đã kiểm** | Cả Admin/Giáo viên/Học viên: mật khẩu trùng trả 400, đổi khác hợp lệ trả 200, mật khẩu cũ đăng nhập 401. Module maxScore 0/100.01/1000 bị 400, 0.01/100 hợp lệ; điểm câu hỏi 0 hợp lệ và >100 bị 400. [Minh chứng 1](runtime-stable449/summary.json) |
| **OPS-48** | **Chưa đạt** | Release v1.0.0 mới là Draft, published_at=null, chưa có assets. Chưa có release chính thức như thẻ yêu cầu. [Minh chứng 1](releases.json) |
| **BE-92** | **Chưa đủ nghiệm thu** | PR442 có script dry-run mặc định và token xác nhận xóa theo tên DB; giữ flyway_schema_history, dự kiến 16 bảng/14 sequence. Chưa chạy script trên sandbox/môi trường đích để chứng nhận FK, sequence và dữ liệu sạch. [Minh chứng 1](source/clean-old-seed-data.sql) · [Minh chứng 2](promote449-sources.json) |
| **BE-93/FE-110** | **Chưa đạt** | Tạo 2 lớp để trống mã và 1 lớp mã tùy chỉnh, đọc lại cả 3: API không trả trường code. AC tự sinh/lưu mã chưa đạt dù PR446 đã thêm Frontend. [Minh chứng 1](runtime-promote449/class-code-auto-custom-readback-codes.json) · [Minh chứng 2](runtime-promote449/class-code-auto-custom-readback.png) |
| **FE-111** | **Đạt luồng đã kiểm** | Tài khoản Học viên và Giáo viên khóa hiện cùng nhãn Bị khóa trên Accounts, trang chi tiết và danh sách đã tìm đúng fixture. [Minh chứng 1](runtime-normalized-badges/locked-badge-across-accounts-and-profiles-badge-pages.json) · [Minh chứng 2](runtime-normalized-badges/locked-badge-across-accounts-and-profiles-detail-students.png) |
| **FE-112** | **Chưa đạt** | Cả 4 kỹ năng phía Học viên hiển thị 5.0/10.0 kèm raw 10/20 đúng. Studio chấm của Giáo viên vẫn không có điểm quy đổi 5.0/10, nên chưa đạt toàn phạm vi hai vai trò. [Minh chứng 1](runtime-normalized-badges/normalized-score-READING-normalized.json) · [Minh chứng 2](runtime-normalized-badges/normalized-score-READING-teacher.png) |

## Các phần cần sửa hoặc bổ sung minh chứng

### FE-101 — Chưa đạt

Modal đã giải thích bảo lưu. Nhưng bài đã chấm 7/10 bị mất khỏi scoreTimeline/skillAverages sau xóa mềm; Admin vẫn đọc điểm cũ, Giáo viên/Học viên đọc bản chấm bị 404.

Lỗi bảo lưu báo cáo #351 vẫn còn trên lượt sau promote #449. Không kết luận DB đã xóa điểm.

Minh chứng:

- [report-before-after-soft-delete-control-report-before-after.json](runtime-core449/report-before-after-soft-delete-control-report-before-after.json)
- [delete-warning-and-history-rbac-delete-comparison.json](runtime-core449/delete-warning-and-history-rbac-delete-comparison.json)
- [delete-warning-and-history-rbac-warning.png](runtime-core449/delete-warning-and-history-rbac-warning.png)

### FE-106 — Chưa đủ nghiệm thu

7 KPI hiện đủ, 5 KPI chính khớp overview; báo cáo không còn tràn ở CSS viewport 1440/768/414/390. Khoảng ngày trống có giải thích/gợi ý. Chưa phủ hết 5 nhóm yêu cầu PM.

Chưa đủ nghiệm thu toàn module: chưa kiểm StudentPicker >100/debounce và hết các nhánh điểm/sổ điểm/mã học viên. Mã lớp đang vướng BE-93/FE-110, không quy mọi thiếu sót cho PR412.

Minh chứng:

- [summary.json](runtime-core449/summary.json)
- [empty-date-range-and-distribution.png](runtime-extra/empty-date-range-and-distribution.png)
- [pm-identity-and-classcode-readback-pm-readback.json](runtime-pm-menu/pm-identity-and-classcode-readback-pm-readback.json)

### FE-102 — Chưa đạt

Text 19 bị chặn, 20/21 được nộp; TXT rỗng/19 bị chặn, 20/21 nộp và đọc lại đúng. Nhưng PDF/DOCX >1KB chứa 0/19/20 từ vẫn được nộp; 21 từ cũng được nhận.

Đối chiếu DEC-WRITING-DOCUMENT-WORDS và chốt người dùng 20/11: phải trích nội dung, không thay bằng kiểm >1KB. Chưa tìm thấy chốt mới bỏ yêu cầu này.

Minh chứng:

- [pdf-19-word-content-binary-content.json](runtime-final/pdf-19-word-content-binary-content.json)
- [docx-19-word-content-binary-content.json](runtime-final/docx-19-word-content-binary-content.json)
- [pdf-0-word-content.png](runtime-final/pdf-0-word-content.png)
- [docx-0-word-content.png](runtime-final/docx-0-word-content.png)
- [19-words.pdf](fixtures/19-words.pdf)
- [19-words.docx](fixtures/19-words.docx)

### FE-97 — Chưa đạt

Reading nộp xong giữ parent IN_PROGRESS và về Overview. Chọn tiếp Writing, nhập bài đủ từ rồi bấm Nộp: báo Không tìm thấy phiên làm bài hợp lệ; không có POST upload/submit Writing.

Lỗi thực tế khác timeout/hộp thoại của test. Chưa nghiệm thu được nộp toàn bài qua UI; không lấy phép thử API ngày 27/11 để gọi UI PASS.

Minh chứng:

- [multimodule-ui-submit-and-finalize-module-click-WRITING.json](runtime-promote449/multimodule-ui-submit-and-finalize-module-click-WRITING.json)
- [multimodule-ui-submit-and-finalize-module-click-WRITING.png](runtime-promote449/multimodule-ui-submit-and-finalize-module-click-WRITING.png)
- [multimodule-ui-submit-and-finalize-module-click-WRITING.json](runtime-multi-diagnostic/multimodule-ui-submit-and-finalize-module-click-WRITING.json)

### FE-109 — Chưa đạt

Các trang và màn làm bài không tràn ngoài viewport; đã thao tác nộp 4 kỹ năng trên giả lập mobile. Nhưng nhiều nút toolbar Writing 30x30px, nút hành động khác cao 34/36px, dưới mức >=44x44 trên thẻ.

Đây là CSS viewport 375/390/412/768, không phải thử điện thoại thật. Chưa kiểm bàn phím ảo/safe-area trên thiết bị thật; không dùng 0 tràn ngang để PASS mọi AC.

Minh chứng:

- [mobile-exam-WRITING-exam-layouts.json](runtime-mobile-multi/mobile-exam-WRITING-exam-layouts.json)
- [mobile-menu-and-touch-targets-menu-and-targets.json](runtime-pm-menu/mobile-menu-and-touch-targets-menu-and-targets.json)
- [mobile-exam-READING.png](runtime-module-confirm/mobile-exam-READING.png)
- [mobile-exam-SPEAKING.png](runtime-submission-final/mobile-exam-SPEAKING.png)

### OPS-49 — Chưa đủ nghiệm thu

CI Frontend đã có các lượt success; SHA 639f942 có 2 lần success trên Staging tại thời điểm đọc. Chưa đủ 5 lần trigger liên tiếp của cùng candidate và chưa có bằng chứng lặp test 10/10.

Không gọi một lần success là chứng nhận hết flaky test. Chưa tự trigger pipeline hoặc thay hạ tầng.

Minh chứng:

- [ci-runs-latest.json](ci-runs-latest.json)

### OPS-48 — Chưa đạt

Release v1.0.0 mới là Draft, published_at=null, chưa có assets. Chưa có release chính thức như thẻ yêu cầu.

Không tự publish release hoặc chạy production. Chưa nghiệm thu image 3 dịch vụ và fresh compose/seed 4 kỹ năng.

Minh chứng:

- [releases.json](releases.json)

### BE-92 — Chưa đủ nghiệm thu

PR442 có script dry-run mặc định và token xác nhận xóa theo tên DB; giữ flyway_schema_history, dự kiến 16 bảng/14 sequence. Chưa chạy script trên sandbox/môi trường đích để chứng nhận FK, sequence và dữ liệu sạch.

Docker daemon local chưa hoạt động. Không thực hiện lệnh xóa toàn bộ DB Staging đang có dữ liệu.

Minh chứng:

- [clean-old-seed-data.sql](source/clean-old-seed-data.sql)
- [promote449-sources.json](promote449-sources.json)
- [seed-cleanup-runtime-inventory-seed-inventory.json](runtime-promote449/seed-cleanup-runtime-inventory-seed-inventory.json)

### BE-93/FE-110 — Chưa đạt

Tạo 2 lớp để trống mã và 1 lớp mã tùy chỉnh, đọc lại cả 3: API không trả trường code. AC tự sinh/lưu mã chưa đạt dù PR446 đã thêm Frontend.

Không dùng mã fallback ENG-{id} trên giao diện làm bằng chứng Backend đã lưu mã. Chưa đóng #441.

Minh chứng:

- [class-code-auto-custom-readback-codes.json](runtime-promote449/class-code-auto-custom-readback-codes.json)
- [class-code-auto-custom-readback.png](runtime-promote449/class-code-auto-custom-readback.png)
- [promote449-sources.json](promote449-sources.json)

### FE-112 — Chưa đạt

Cả 4 kỹ năng phía Học viên hiển thị 5.0/10.0 kèm raw 10/20 đúng. Studio chấm của Giáo viên vẫn không có điểm quy đổi 5.0/10, nên chưa đạt toàn phạm vi hai vai trò.

PR445 chỉ sửa StudentSubmissionResult. Không đánh lỗi vì giữ điểm thô; thiếu là điểm chuẩn thang 10 bên Giáo viên theo phạm vi thẻ.

Minh chứng:

- [normalized-score-READING-normalized.json](runtime-normalized-badges/normalized-score-READING-normalized.json)
- [normalized-score-READING-teacher.png](runtime-normalized-badges/normalized-score-READING-teacher.png)
- [normalized-score-WRITING-student.png](runtime-normalized-badges/normalized-score-WRITING-student.png)

## Những kết luận cũ đã điều chỉnh

- Báo cáo 27/11 ghi FE-102 PASS mới chỉ đủ phần text ngắn; lượt này đã thử TXT và 8 tệp PDF/DOCX có số từ xác định, lớn hơn 1KB để tách kiểm dung lượng khỏi kiểm nội dung. Không tìm thấy bình luận PM mới trong #361 bỏ quyết định trích chữ của người dùng. Xem DEC-WRITING-DOCUMENT-WORDS trong [sổ yêu cầu](../../../test/requirements/approved.json).
- FE-97 không còn bị đánh trượt chỉ vì đọc URL quá sớm hoặc chưa xác nhận hộp thoại. Đã chờ về Overview, chọn đúng Writing; lỗi xác nhận được là toast thiếu phiên hợp lệ và không có POST Writing. Các timeout selector/hộp thoại giữ làm lịch sử test, không gọi chúng là lỗi sản phẩm.
- FE-109: 0 tràn ngang không thay cho các AC về nút >=44px, bàn phím ảo và thao tác 4 kỹ năng. Trên mobile Reading cần chọn tab Câu hỏi; lỗi test tìm ô trả lời khi còn ở tab Bài đọc đã được chạy lại.
- FE-112 chỉ PASS trên màn Học viên chưa đủ phạm vi thẻ có cả studio Giáo viên. Đã kiểm lại raw 10/20 → 5.0/10 cho cả 4 kỹ năng và ghi riêng 2 vai trò.
- FE-108: chỉ gọi HTTP202 là tiếp nhận công việc. Có đối chứng Backend/browser AI_GRADED và transcript trước F5; phía Giáo viên có điểm gợi ý Writing 3.5 và Speaking 7.9 trước F5. finalScore phía Học viên còn null trước Giáo viên duyệt, không khẳng định đã có điểm chính thức. Chưa chạy lại nhánh Backend FAILED sau bản sửa.
- BE-92: raw PASSED của ca lấy danh sách tài khoản/lớp chỉ nói lấy được danh sách, không chứng nhận DB đã sạch hay sequence đã reset. Không chạy lệnh xóa toàn bộ dữ liệu Staging trong lượt này.
- OPS-48: có một release nháp không đồng nghĩa đã có release v1.0.0 được công bố. Không tự publish để biến kết quả kiểm thành PASS.
- Các lần lỗi do fixture: orderIndex trùng khi tạo module/câu hỏi, tạo DRAFT→CLOSED sai vòng đời, dùng giáo viên đã có lớp để kiểm empty-state và regex lọc sai chữ hoa/thường đều đã được sửa/chạy lại riêng. Không cộng các lỗi này thành lỗi sản phẩm.

## Dữ liệu thử và dọn dẹp

Tài khoản/lớp/bài là fixture riêng theo từng prefix. Có thời điểm API Staging trả 502 trong lúc deploy, làm cleanup ban đầu chưa hoàn tất. Đã chạy phục hồi bằng đúng ID/tên trong nhật ký; với tài khoản tạo bài đã xóa, chỉ chuyển quyền các lớp fixture đã xác minh sang giáo viên QA tạm để dọn tiếp. Không sửa/xóa qua database, không thao tác dữ liệu ngoài nhật ký.

Các thư mục `cleanup-recovery` và `cleanup-recovered.json` giữ quá trình này; [verification.json](verification.json) phân biệt lỗi cleanup ban đầu với kết quả sau phục hồi. Lớp phải giữ do lịch sử được đóng/ARCHIVED theo chính sách API, không gọi là xóa sạch mọi bản ghi.

## Phạm vi nghiệm thu

PASSED trong bảng là luồng thực tế được mô tả và có minh chứng; không tự xác nhận coverage >80%, mọi quality gate, fresh production setup hoặc các trường hợp đồng thời chưa chạy. Không dùng report 27/11 để đóng hàng loạt issue khi phạm vi mới đã cho thấy khác biệt. Kết quả máy chạy đầy đủ nằm ở các thư mục runtime; kết luận nghiệp vụ cuối ở [verdicts.json](verdicts.json).

Đã lưu 89 lần thực thi trong 16 báo cáo runtime (gồm các ca thu thập, lần bị gián đoạn và lần sửa thao tác test); đây không phải 89 ca nghiệm thu độc lập.
