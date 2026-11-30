# Selenium EnglishHub — 406 mã, tách tình huống độc lập

Thời gian chờ AI: tối đa **300 giây** cho xử lý, và **120 giây** cho giao diện hiển thị kết quả. Cấu hình bằng `SELENIUM_AI_WAIT_MS` / `SELENIUM_AI_UI_WAIT_MS` (mili giây). Đây là giới hạn của bộ chạy, không phải SLA sản phẩm. Tác vụ đã trả trạng thái `FAILED` được ghi riêng, không đợi hết 300 giây rồi gọi là timeout Selenium.

Kết quả thực thi mới nhất ngày 24/11: **23 PASS / 3 FAIL / 2 BLOCKED** cho 28 ca bổ sung, sau sửa lỗi mã test và retest. Staging đã hoạt động trở lại; kết quả này thay thế lượt 28 BLOCKED do HTTP 530 nêu bên dưới. [Báo cáo và minh chứng](../../production_artifacts/test_reports/LOW_UC_AUTOMATION_2026-11-24/live-rerun.html) · [Qase run 33](https://app.qase.io/run/EAM/dashboard/33).

Source chia theo nhóm chức năng → UC → case, khớp cách quản lý trên Qase. Kiểm kê ngày 24/11/2026: **406 mã, 402 procedure và 4 ca ngoài phạm vi**, giữ truy vết 170 mã gốc. Sau 17 procedure cho UC020/UC023/UC034, bổ sung thêm 28 procedure cho 12 UC dưới 5 ca; hiện cả 35 UC có ít nhất 5 ca trong phạm vi. Bộ đề xuất manual giữ tại tmp ngoài dự án để người dùng duyệt, không cộng vào số này. Kiểm tra bộ chạy: 47/47 đạt; chạy 28 ca mới: 28 BLOCKED do API đăng nhập staging HTTP 530, chưa xác minh nghiệp vụ. [Kết quả bổ sung](../../production_artifacts/test_reports/LOW_UC_AUTOMATION_2026-11-24/summary.json) · [Qase run 32](https://app.qase.io/run/EAM/dashboard/32). Các mốc 288/334/351/361/378 bên dưới là lịch sử. Định nghĩa Automated không đồng nghĩa đã PASS staging. [SRS cuối](../requirements/FINAL-SRS-2026-11-21.md) · [Mục lục UC](cases/README.md) · [Lượt nghiệm thu 22/11](../../production_artifacts/test_reports/ACCEPTANCE_2026-11-22/README.md).

Chạy tuần tự theo UC: `npm run review:list` để kiểm kê; `npm run review:run -- UC001` để chạy một UC; `npm run review:watch -- --hours=8` chờ API phục hồi rồi chạy các UC đã CHECKED; `npm run review:report` dựng bảng tiến độ. Worker không tự sửa sản phẩm, mở chat AI hoặc đăng issue. Xem `reports/uc-review/2026-11-18/watcher-status.json` để biết có thực sự đang chạy nền hay không. File `STOP` cùng thư mục dừng tại ranh giới UC sau cleanup.

```text
selenium/
├── cases/              Mã test thực tế theo nhóm chức năng và UC
│   ├── 01-auth-profile/uc001/ ... uc003/
│   ├── 02-users-permissions/uc004/ ... uc007/
│   ├── 03-classes-members/uc008/ ... uc010/
│   ├── 04-assignments/uc011/ ... uc014/
│   ├── 05-attempts-submissions/uc015/ ... uc023/
│   ├── 06-grading-scores/uc024/ ... uc030/
│   ├── 07-results-reports/uc031/ ... uc035/
│   └── 08-nfr/
├── common/             Helper dùng chung, không đặt ca kiểm thử ở đây
│   ├── runner/         CLI, registry, batch, báo cáo, mã băm
│   ├── ui/             Thao tác Selenium
│   ├── fixtures/       Tạo dữ liệu, journal, cleanup
│   └── flows/          Helper luồng lớp/chấm bài và support cho các UC
├── catalog/            Nội dung ca và bảng tra cứu
├── config/             Bộ nạp môi trường
├── fixtures/           Audio và tài liệu mẫu
├── integrations/qase/  Mapping 406 ID + ledger 170 gốc và cây UC
├── tools/              Tra cứu, kiểm chứng và xem báo cáo
├── tests/              Kiểm thử offline của bộ chạy
├── reports/            Kết quả runtime, không commit
└── run.js              Launcher chính
```

Một thư mục UC chứa các file `.cases.js`; khi cùng UC có nhiều vai trò, tên file nêu vai trò. `.test.js` kiểm tra chính bộ chạy, dùng offline. Registry từ chối mã ca trùng. Case liên quan nhiều UC đặt tại UC đầu tiên trong catalog và giữ đủ tham chiếu; không sao chép sang nhiều thư mục. Hai ca ngoài phạm vi chỉ có metadata, không tạo procedure giả.

## Tình huống độc lập

Xem [biên bản tách ca](catalog/SPLIT-REVIEW.md). `USER_007_NAME`, `USER_007_EMAIL`, `USER_007_ROLE` có kết quả và phiên trình duyệt riêng. `npm test -- USER_007` chạy đủ ba ca con; `npm test -- USER_007_EMAIL` chỉ chạy nhánh email. Lỗi một ca không bỏ qua các ca con còn lại. Các bước phụ thuộc như nhập → lưu → tải lại vẫn thuộc cùng một ca.

`catalog/parent-cases.json` giữ170 ID gốc; các chỉnh sửa nội dung có truy vết và backup trước rà. `catalog/split-plan.json` khai báo biến thể cha–con; `catalog/additional-cases.json` giữ ca mới, không làm mất170 mục tiêu gốc. Sinh lại catalog/index/mục lục sau khi sửa:

```powershell
node tools/build-split-catalog.js
node tools/build-case-index.js
node tools/build-uc-navigation.js
```

Các ngưỡng chưa được đặc tả chốt tiếp tục BLOCKED riêng từng biên. Tách ca không biến một tình huống chưa có procedure kiểm chứng thành ca đã chạy thành công. Các báo cáo cũ giữ nguyên; không suy ra kết quả ca con từ PASS/FAIL của ca gộp.

## Cách chạy

Node.js 22+, Chrome/Edge và WebDriver tương thích. Fixture giọng nói dùng Microsoft David Desktop trên Windows. Cài dependency bằng `npm ci` tại `test/selenium`.

```powershell
# Chỉ tra cứu/kiểm tra, không gọi staging
npm run list
npm run find -- ASG_009
npm run find -- --role=teacher --requirement=UC012
npm run check

# Thực thi trên staging: cần credential admin bootstrap qua .env hoặc biến môi trường
npm test -- ASG_009
npm run test:admin
npm run test:teacher
npm run test:student
npm test

# Chia toàn bộ thành 7 batch, tối đa 25 ca/batch
npm run test:all
node common/runner/run-batches.js --list
node common/runner/run-batches.js --resume=reports/batch-session-<timestamp>
```

`SELENIUM_ADMIN_EMAIL`, `SELENIUM_ADMIN_PASSWORD` lấy từ môi trường local, không ghi vào Git. Dùng `SELENIUM_HEADLESS=false` để quan sát trình duyệt, `SELENIUM_BROWSER=edge` để chọn Edge. Giữ nguyên credential riêng của từng vai trò; không tự hợp nhất các `.env` cũ.

`npm test` không có ID chạy đủ danh mục; không dùng nó để chỉ kiểm tra cài đặt. Lệnh chưa hỗ trợ bị từ chối trước khi tạo fixture. `test:admin/teacher/student` lọc theo vai trò fixture ban đầu; ca liên vai trò có thể đăng nhập vai trò khác trong các bước sau. Các ca chung không có fixture-role cụ thể tra trong catalog và chạy theo ID.

## Tìm lại một ca

- [case-index.csv](catalog/case-index.csv): mã, tên, yêu cầu, vai trò, file source, phạm vi, Qase ID.
- [cases.json](catalog/cases.json): nội dung gốc, expected đã rà, nguồn SRS và scope exclusion.
- `npm run find -- "tiêu đề"`: tìm theo nội dung, ID hoặc mã yêu cầu.
- Kết quả thực thi: `reports/<run-id>/<case-id>/execution.json`, ảnh PNG và evidence JSON.
- Index được sinh lại bằng `node tools/build-case-index.js`; không sửa CSV/JSON index bằng tay.
- Mục lục UC sinh bằng `node tools/build-uc-navigation.js`. `catalog/source-migration.json` ghi mã ca và đường dẫn cũ → mới.
- Các thư mục cũ `admin/teacher/student/` đã đưa khỏi khu source. Report Admin nằm trong `reports/legacy-roles/admin/`; cấu hình và fixture/trạng thái cũ nằm ở backup riêng ngoài repository. Xem [bản đồ đường dẫn](../docs/history/legacy-role-layout.md).

## Tìm và trình bày báo cáo

Mở [reports/index.html](reports/index.html) để chọn lượt chạy, tìm mã/tên case, lọc UC/chức năng, trạng thái và ngày theo giờ Việt Nam. Mỗi case có ảnh phóng to và đường dẫn tới dữ liệu thực thi gốc. Các số tổng luôn thuộc lượt đang chọn, không cộng dồn các lần chạy lại.

`npm run reports:build` cập nhật mục lục từ dữ liệu đã có, không chạy test. Runner tự cập nhật sau khi kết thúc lượt chạy và khi tạo báo cáo tổng hợp. Các summary cũ không đúng định dạng xuất hiện ở mục bỏ qua; không bị sửa hoặc đoán kết quả.

Nút **Chế độ trình bày** ẩn chi tiết kỹ thuật phụ; giữ kết quả, thời điểm và thông tin cleanup. **In / lưu PDF** in toàn bộ ca khớp bộ lọc, không chỉ 50 mục đầu. PDF là bảng kết quả, xem ảnh trực tiếp trong HTML.

Để gửi một file HTML tự chứa ảnh: `npm run reports:export -- --run=full-rerun-20261116-r6`. Có thể bỏ `--run` để chọn lượt đầy đủ mặc định. File nằm trong `reports/exports/`, giữ đủ kết quả và tối đa ảnh cuối mỗi case; không kèm file API/network thô hoặc liên kết phụ thuộc thư mục gốc. Bằng chứng đầy đủ vẫn ở từng lượt chạy gốc.

## Quy tắc diễn giải kết quả

Catalog hiện hành có 406 ID: 402 procedure và 4 ca ngoài phạm vi; đủ 170 mục tiêu gốc vẫn truy vết được. FAIL có thể là lỗi sản phẩm, locator, runtime hoặc dữ liệu test; đọc minh chứng trước khi tạo bug. BLOCKED không phải PASS. Không thay expected theo hành vi đang lỗi để tăng tỷ lệ PASS.

Migration chỉ đổi tổ chức source và đường dẫn, không sửa yêu cầu/test logic còn tồn đọng. Kết quả 170 ca trước migration là 116 PASS, 33 FAIL, 19 BLOCKED, 2 SKIPPED. Đây là kết quả lịch sử, không được gọi là lượt chạy mới theo mã băm sau migration.

Journal/fixture cũ được giữ nguyên trong backup riêng, không gửi kèm source. Báo cáo được di chuyển nguyên thư mục để giữ ảnh và evidence tương đối; chỉ mục báo cáo được sinh lại từ vị trí mới. Không xóa tài nguyên staging chỉ vì đã chuyển file local.

## Bộ cũ và Qase

- [Source trước migration](../archive/selenium-before-layout-20261116/README.md).
- [Biên bản và bản đồ đường dẫn](../../production_artifacts/test_reports/WORKSPACE_ORGANIZATION_2026-11-16/MIGRATION/README.md).
- [Hướng dẫn workspace](../docs/WORKSPACE.md).
- [Qase](integrations/qase/README.md): 170 định nghĩa gốc đã nhập trước đó. Đã đồng bộ đủ 288 mã, gồm 154 ca con với ID riêng; 36 ca gộp lưu tại suite archive 312.

Không đưa `.env`, backup private, node_modules hay toàn bộ reports vào Git. Giữ bản báo cáo bàn giao chọn lọc trong `production_artifacts/test_reports/`.

## Lượt kiểm sau khi chốt yêu cầu 20/11/2026

Catalog hiện tại: **351 ca**, giữ170 mã gốc; gồm15 ca tệp Writing mới và2 ca menu bổ sung. 6 ca ngoài yêu cầu được giữ ID và ghi SKIPPED rõ nguồn. Những ca mới chưa đồng bộ Qase, không tái sử dụng ID của ca cha.

Xem [báo cáo lượt chạy](../../production_artifacts/test_reports/FULL_CONFIRMED_2026-11-20/index.html). Các thư mục admin/teacher/student/nfr trong lượt này là nhóm thực thi, không phải bộ source cũ.


## Bàn giao theo quyết định PM — 21/11/2026

Catalog tại mốc PM 21/11: **361 mã** (giữ170mã gốc); 10 ca mới có source `pm-decisions.cases.js` trong UC007/UC008/UC011/UC013. [Quyết định và bình luận gốc](../requirements/PM-DECISIONS-2026-11-21.md). Dùng catalog/case-index.csv để tra cứu số liệu hiện hành; số trong các mục lịch sử phía trên không thay thế catalog mới.

Chạy nhóm thay đổi: `npm run test:pm-decisions`. Script này ghi dữ liệu thử trên staging và tự cleanup. 16 ca manual bổ sung ở [checklist PM](../manual/pm-decisions-2026-11-21/README.md), chưa có kết quả thực thi. Không suy PASS cho debounce, điểm thô/điểm chuẩn trên các màn hay lịch sử sổ điểm chỉ từ các test API. Ca mới UNMAPPED trên Qase cho tới khi đồng bộ thật.


## Lượt staging theo PDF cuối — 21/11/2026

[Báo cáo361/361ca](../../production_artifacts/test_reports/FINAL_SRS_STAGING_2026-11-21/index.html):301PASS/53FAILED/3BLOCKED/4SKIPPED;4nhóm cùng snapshot procedure, kèm1lần kiểm lại SCR_002 sau sửa bước chọn lớp không tồn tại. SRS mới nhất và mã băm nằm ở [sổ yêu cầu](../requirements/FINAL-SRS-2026-11-21.md). GRD_012 đã khôi phục; DO_017 ngoài phạm vi theo PDF mới. Số lượng và mô tả của các lượt trước ở trên là lịch sử.
