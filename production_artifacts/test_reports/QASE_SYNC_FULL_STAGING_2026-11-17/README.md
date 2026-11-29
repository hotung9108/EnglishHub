# Báo cáo chạy staging toàn bộ 288 mã — 17/11/2026

Đã ghi đủ **288 kết quả mới, mỗi mã đúng một lần**: **207 PASS, 35 FAIL, 44 BLOCKED, 2 SKIPPED**. Bộ có 286 procedure và 2 ca ngoài phạm vi. Không lấy kết quả lịch sử và không retry ca để thay FAIL. Không so sánh trực tiếp số FAIL với bộ 170 vì cách tách ca đã thay đổi.

[Mở báo cáo HTML độc lập có ảnh](REPORT.html) · [CSV để lọc](results.csv) · [Dữ liệu kết quả](results.json) · [Kiểm chứng tính đầy đủ](verification.json)

## Qase

Đã đọc lại và xác minh **288 ID Qase duy nhất** tại [dự án EAM](https://app.qase.io/project/EAM), suite 243: 286 Draft, 2 Deprecated ngoài phạm vi. 154 ca con có ID riêng; 36 ca gộp giữ ID/lịch sử tại suite archive 312. Các ca giữ nguyên dùng lại ID cũ, không tạo trùng.

**Kết quả lượt chạy mới chưa được ghi vào Test Run Qase.** Qase trả lỗi giới hạn active runs; #27 còn 8 ca chưa chạy và #29 còn 4 ca chưa chạy vẫn đang mở. Đang chờ lựa chọn có kết thúc run cũ hay giữ nguyên; không tự kết thúc hoặc abort run cũ. [Lỗi gốc và trạng thái chờ](qase-run-blocker.json).

Đã chuẩn bị [payload 288 kết quả](qase-results-pending.json) để gửi khi có chỗ tạo run, không cần chạy lại Selenium. Draft là trạng thái duyệt định nghĩa, không phải kết quả thực thi.

## Phạm vi và điều kiện

- Staging: https://staging.hotung9108.me; API https://api-staging.hotung9108.me/api/v1.
- Thời gian Việt Nam: 17/11/2026 21:28:34 → 22:16:18; thời lượng 47 phút 43 giây.
- Bộ chính chạy Chrome headless. Riêng ma trận bố cục có đủ 24 tổ hợp: Chrome/Edge × 1920×1080/1366×768 × 6 form. Cả 24 ca bố cục PASS; không diễn giải thành toàn bộ 286 procedure đã chạy trên cả hai trình duyệt.
- Đủ 288 ID theo catalog, không thiếu và không lặp. Cùng một mã băm bộ chạy cho cả 12 nhóm kỹ thuật: `fa319fbcb94d4280c284f16a9cf18a41bbc8250660104acf9d07fc893957f38b`. Đây là một lượt đầy đủ, không phải 12 bộ case khác nhau.
- Commit backend đang triển khai chưa xác định. Fingerprint asset frontend trước/sau không đổi. Không suy ra build staging từ commit local.
- Không sửa sản phẩm, đặc tả, expected hoặc locator trong lúc chạy. Không tạo defect/issue từ FAIL tự động.

## Theo nhóm chức năng

| Nhóm | PASS | FAIL | BLOCKED | SKIPPED | Tổng |
|---|---:|---:|---:|---:|---:|
| Xác thực và hồ sơ | 43 | 2 | 6 | 0 | 51 |
| Tài khoản và phân quyền | 35 | 2 | 0 | 0 | 37 |
| Lớp và thành viên | 13 | 3 | 4 | 0 | 20 |
| Bài tập | 13 | 8 | 14 | 0 | 35 |
| Làm và nộp bài | 17 | 4 | 8 | 0 | 29 |
| Ngoài phạm vi | 0 | 0 | 0 | 2 | 2 |
| Chấm bài và điểm | 16 | 4 | 8 | 0 | 28 |
| Kết quả và báo cáo | 8 | 8 | 0 | 0 | 16 |
| Giao diện và khả dụng | 62 | 4 | 4 | 0 | 70 |

## Các điểm cần đọc đúng

- 35 FAIL là ca có assertion/điều khiển/thông báo không đạt kỳ vọng; chưa phải 35 bug sản phẩm đã xác nhận. Cần đối chiếu SRS, locator và ảnh/log trước khi lên issue.
- Hai nhánh AI Duyệt/Từ chối dừng tại kiểm tra điểm gợi ý hiển thị, chưa tới thao tác duyệt. Không ghi nhận nhầm thành nút duyệt hỏng.
- `NFR_003_MENU_ADMIN_COVERAGE` phát hiện `/admin/settings` chưa có ca riêng. Đây là khoảng trống bao phủ test, không phải lỗi sản phẩm.
- BLOCKED gồm thiếu quy tắc đã chốt, dữ liệu/tiền điều kiện chưa tạo được và thiếu cơ sở so sánh. Ví dụ `GRD_015`: API từ chối fixture thiếu đáp án; không được coi HTTP 400 đó là bug.
- `DO_017` và `GRD_012` SKIPPED theo phạm vi được người dùng chốt trước đó.
- Các nhánh 0/5/10 điểm Đọc, khóa/mở khóa giáo viên, Hủy/Xác nhận xóa thành viên, lượt đầu/cuối/hết lượt và các màn/bộ lọc độc lập đã có kết quả riêng. Một ca lỗi không chặn ca anh em.

## Danh sách FAIL cần triage

| Case / Qase | Ghi nhận lần chạy |
|---|---|
| `LOGIN_004` / EAM-4822 | AssertionError: The input did not match the regular expression /tạm khóa\|temporarily locked\|account is locked/iu. Input: |
| `PROF_005` / EAM-4853 | TimeoutError: Missing validation error /điện thoại\|phone\|định dạng\|invalid/i |
| `TCHR_003_EMAIL` / EAM-5016 | TimeoutError: Expected visible text /Vui lòng nhập.*email\|email.*bắt buộc\|email.*required\|email.*hợp lệ\|valid.*email/i |
| `STDT_003` / EAM-4886 | TimeoutError: Missing action /^(Chỉnh sửa\|Sửa thông tin\|Edit Profile\|Edit)$/i |
| `CLS_002` / EAM-4889 | TimeoutError: Missing validation error /tên lớp\|class name\|bắt buộc\|required/i |
| `CLS_007_CLOSE` / EAM-5020 | TimeoutError: Missing action /^(Đóng lớp\|Kết thúc lớp\|Close Class\|Complete Class)$/i |
| `CLV_003` / EAM-4903 | TimeoutError: Expected visible text /liên hệ\|contact/i |
| `ASG_002` / EAM-4905 | TimeoutError: Missing action /^(Đang mở\|Open)(\s*\(?\d*\)?)?$/i |
| `ASG_003_CANCEL` / EAM-5031 | TimeoutError: Missing action /^(Xóa bài tập\|Delete Assignment)$/i |
| `ASG_003_CONFIRM` / EAM-5032 | TimeoutError: Missing action /^(Xóa bài tập\|Delete Assignment)$/i |
| `ASG_005` / EAM-4908 | AssertionError: The expression evaluated to a falsy value: |
| `ASG_016` / EAM-4919 | TimeoutError: Missing validation error /hạn\|deadline\|quá khứ\|past/i |
| `ASG_017` / EAM-4920 | TimeoutError: Missing visible control [role=dialog],.adm-modal,.confirm-dialog,.modal-overlay,.tad-modal-overlay |
| `ASG_018` / EAM-4921 | TimeoutError: Missing validation error /hạn\|deadline\|past\|quá hạn/i |
| `ASG_021` / EAM-4924 | TimeoutError: Missing action /^(Mở lại bài tập\|Mở bài tập\|Reopen Assignment\|Open Assignment)$/i |
| `DO_007` / EAM-4932 | TimeoutError: Missing visible control main input[type=text] |
| `DO_010` / EAM-4935 | TimeoutError: Expected visible text /3\s*(câu\|questions)\|(?:còn trống\|unanswered).*3/i |
| `DO_013` / EAM-4938 | TimeoutError: Missing visible control [role=dialog],.adm-modal,.confirm-dialog,.modal-overlay,.tad-modal-overlay |
| `DO_014` / EAM-4939 | TimeoutError: Missing visible control [role=dialog],.adm-modal,.confirm-dialog,.modal-overlay,.tad-modal-overlay |
| `GRD_008_ACCEPTED` / EAM-5054 | TimeoutError: Expected visible text /(?:Điểm AI đề xuất\|AI Suggested(?: Score)?)\s*:?\s*3\.5\s*\/\s*10/i |
| `GRD_008_REJECTED` / EAM-5055 | TimeoutError: Expected visible text /(?:Điểm AI đề xuất\|AI Suggested(?: Score)?)\s*:?\s*3\s*\/\s*10/i |
| `GRD_011` / EAM-4959 | TimeoutError: Expected visible text /Today I would like to talk/ |
| `SCR_002` / EAM-4966 | TimeoutError: Missing visible control main select:has(option[value="229"]) |
| `RES_001` / EAM-4970 | AssertionError: Student must be allowed to view own learning results |
| `RES_002` / EAM-4971 | TimeoutError: Expected visible text /chưa.*dữ liệu\|chưa.*kết quả\|no data\|not enough\|no results/i |
| `RES_006` / EAM-4975 | TimeoutError: Expected visible text /chưa.*dữ liệu\|dữ liệu.*hạn chế\|limited data\|insufficient\|not enough/i |
| `RES_007` / EAM-4976 | TimeoutError: Missing action /^(Bài tập\|Assignments)$/i |
| `RES_008_USERS` / EAM-5071 | TimeoutError: Expected visible text /tổng số người dùng\|total users/i |
| `RES_008_SUBMISSIONS` / EAM-5072 | TimeoutError: Expected visible text /tổng số bài nộp\|total submissions/i |
| `RES_008_DISTRIBUTION` / EAM-5073 | TimeoutError: Expected visible text /phổ điểm\|score distribution/i |
| `RES_009` / EAM-4978 | TimeoutError: Expected visible text /không.*dữ liệu\|no.*data/i |
| `NFR_001_LOGIN` / EAM-5074 | AssertionError: login: label audit must satisfy all fields |
| `NFR_001_ASSIGNMENT` / EAM-5078 | AssertionError: assignment: label audit must satisfy all fields |
| `NFR_001_GRADING` / EAM-5079 | AssertionError: grading: label audit must satisfy all fields |
| `NFR_006` / EAM-4985 | AssertionError: Same account status must have the same text in list/detail |

## Cleanup và lưu trữ

- **310 tài nguyên DELETED qua API; 9 lớp ARCHIVED còn tồn tại.** Không gọi ARCHIVED là đã xóa, không tự purge DB.
- `cleanup.errors` rỗng ở cả 12 nhóm. Số lỗi cleanup riêng từng ca: 0; ca lỗi thu thập bằng chứng: 0.
- Chi tiết lớp còn lưu: xem cleanup.json/fixture-journal.json của từng thư mục trong [session](../../../test/selenium/reports/batch-session-2026-11-17T14-28-34-965Z/session.json).
- Báo cáo tổng hợp trước khi chạy được giữ tại `test/selenium/reports/srs-reviewed-before-full288-20261117/`; không xóa các lượt lịch sử.
- Backup Qase trước/sau đồng bộ: `D:/ki7/prj1-archive/qase-split-sync-20261117/`.
- HTML độc lập bổ sung metadata session, SHA và tổng cleanup từ verification.json đã kiểm chứng; giữ nguyên ID, trạng thái và ảnh của 288 kết quả gốc.
- HTML độc lập kèm 284 ảnh cuối ca; hai ca ngoài phạm vi và hai ca bị chặn từ kiểm tra expected không có ảnh. Bằng chứng đầy đủ nằm trong từng lượt gốc. [Manifest mã băm](evidence-manifest.json).
- Bản chia sẻ không kèm .env, credential, token hoặc API log thô. [ZIP dữ liệu nhỏ](run-data-evidence.zip) giữ JSON/CSV và snapshot catalog/mapping.

**Kết luận:** đã hoàn tất thực thi bộ Selenium hiện hành; chưa đủ điều kiện kết luận sản phẩm đạt nghiệm thu vì còn FAIL, BLOCKED và khoảng trống test cần rà soát. Chưa commit/push thay đổi mới.
