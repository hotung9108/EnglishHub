# Kiểm toán Qase, độ phủ 35 UC và NFR — EnglishHub

> **Bộ test plan mới:** [Master plan + Usability/Maintainability chi tiết](TEST_PLAN_TOAN_DU_AN.md) và [workbook Excel 11 sheet](../../../outputs/englishhub-test-plan-20261130/EnglishHub_Test_Plan.xlsx). Đây là tài liệu kế hoạch và đối soát; các case mới chưa chạy, không thay kết quả lịch sử hoặc chứng minh nghiệm thu toàn vẹn.

> **Đối chiếu GitHub bổ sung ngày 30/11:** [issue tổng hợp #482](https://github.com/hotung9108/EnglishHub/issues/482), [biên bản đăng và kiểm tra lại](GITHUB_PUBLICATION.md). Khi đọc #185, phát hiện expected bắt buộc submission cha `GRADED` cần rà lại contract; `SUBMITTED` cùng grading `COMPLETED` chưa tự chứng minh lỗi sản phẩm. Bốn E2E UI và sáu ca deep cùng nhóm giữ nguyên FAIL lịch sử, nhưng các kết luận phía dưới về “lỗi trạng thái sau chấm” là kết luận trước đối chiếu, cần đọc cùng [#480](https://github.com/hotung9108/EnglishHub/issues/480). Chưa chuyển PASS, chưa sửa sản phẩm hoặc kết quả Qase.

> **Bổ sung UI xuyên vai trò:** xem [UI_REVIEW.md](UI_REVIEW.md). Đã thêm 17 case Qase 8017–8033, suite321; tổng cloud mới 4.505 case/191 suite. Các số 4.488/190 và ma trận phía dưới là snapshot trước bổ sung, được giữ để đối chiếu lịch sử. Kết quả UI bổ sung: 4 PASS, 11 FAIL, 2 BLOCKED; không dùng tỷ lệ này làm điểm Usability hay độ phủ toàn dự án.

Ngày 30/11/2026 (UTC+7). Nguồn SRS cuối 21/11; SHA-256 `7b2b92db8f68632632afa4e59c05ce0b314bf3bbd397812f4ebeb78e6265bdb2`. HEAD cục bộ `fb6c719d27aebb1607a098c497bd2de9cf845123`, có thay đổi chưa commit. Mã nguồn triển khai staging chưa xác minh SHA, vì vậy không kết luận nghiệm thu release từ số đo cục bộ.

## Kết luận

**Đồng bộ ID Selenium đạt 561/561; chưa đồng bộ đầy đủ ngữ nghĩa, metadata hoặc chứng minh phủ toàn dự án.** Snapshot Qase có đủ 4.488 ID duy nhất, 190 suite. Số này bao gồm 942 ca archive và 4 ca ngoài phạm vi; không được trình bày thành 4.488 ca hiện hành đã chạy/PASS.

| Phân loại Qase theo cây suite và mapping | Số record |
|---|---:|
| Selenium hiện hành, gồm Usability | 545 |
| Selenium chuyên sâu bổ sung | 12 |
| Unit/integration FE, BE, AI | 2.319 |
| Định nghĩa API | 597 |
| NFR cũ | 39 |
| Bổ sung MAI, hồi quy và bốn ca unit biên | 30 |
| Ngoài phạm vi đã chốt | 4 |
| Archive | 942 |
| Tổng | 4.488 |

Có 2.319 mô tả trỏ tới file nguồn unit/integration tồn tại. Điều này chưa chứng minh từng method/parameterized invocation còn giống nội dung Qase. Có **1.951 record** automation chưa là Automated(2): 566 FE, 1.369 BE và 16 ca suite 320. Không sửa metadata hàng loạt hoặc kết quả lịch sử để làm đẹp tỷ lệ. Xem [inventory](qase-inventory.csv), [đối soát 561 ca](selenium-sync.csv), [findings](sync-findings.csv) và [snapshot](qase-snapshot.json).

API local có 623 request trong tám collection review-only, executionEnabled=false. Lệnh kiểm JSON/counts hợp lệ không chứng minh 597 định nghĩa API trên Qase ánh xạ 1:1 hoặc đã chạy. Giữ điểm này là khoảng trống truy vết cần rà từng request/assertion.

## 35 UC: thiết kế khác với kết quả chạy

[Ma trận 35 UC](uc-matrix.csv), [nghiên cứu ngữ nghĩa](UC_SEMANTIC_REVIEW.md) và [JSON có nguồn assertion](uc-semantic-review.json) phân biệt luồng chính, luồng phụ, quyền, trạng thái và hậu điều kiện. Có 110 facet với assertion giới hạn, 58 partial, 2 gap và 5 không áp dụng. Không chuyển các con số này thành phần trăm hoàn thành sản phẩm.

Khoảng trống ưu tiên: UC006 sửa thông tin giảng dạy; UC008 quyền mutation của non-admin; UC019 cảnh báo số câu nghe trống; UC021 xác nhận trước nộp; UC031 phép tính tổng hợp bốn kỹ năng; UC034 bộ lọc bài, nộp muộn và phổ điểm; UC035 số liệu biểu đồ và từ chối học viên. “Có ít nhất 10 ca” chỉ là kiểm soát danh mục.

## Usability: đo bằng công cụ nào, trên phạm vi nào?

Lượt Lighthouse mới `coverage-audit-20261130` có **136/136 snapshot AUDITED**: 68 trạng thái × Chrome/Edge. Điểm Accessibility trung bình **94,02/100**, thấp nhất **79**, cao nhất **100**; **100/136 snapshot (73,53%) đạt từ 90 điểm**. Đây là một ngưỡng phân bố mô tả, không tự thêm tiêu chí SRS.

Phủ 45/45 nhóm vai trò + component có trong inventory. Toàn router có 65 đường dẫn khai báo tường minh, trong đó 56 page routes; alias/redirect và thao tác động được ghi riêng. 100% nhóm có snapshot **không phải** 100% trạng thái, control, validation hay hành vi được kiểm.

[Ma trận trang–USA](nfr-route-matrix.csv), [số đo và provenance](nfr-metrics.json), [giải trình NFR](NFR.md). Báo cáo Lighthouse mở tại [index](../../../test/reports/lighthouse/runs/coverage-audit-20261130/index.html). Nhóm geometry hiện có 48 ca cho 12 màn/trạng thái; chưa đủ phủ geometry toàn trang.

## Maintainability: số đo tách theo công cụ

| Công cụ / phạm vi | Kết quả thực đo | Giới hạn |
|---|---|---|
| Vitest V8 toàn frontend, 178 file | Lines 57,50%; branches 50,33%; statements 56,29%; functions 47,98% | 1.665 PASS, 1 TODO; 29 file có dòng thực thi nhưng chưa được suite này chạy |
| Vitest bốn trang SRS MAI-05 | 16/16 giá trị file × metric đều ≥80% | Không thay cho coverage toàn frontend hoặc toàn bộ MAI-05 gồm hồi quy |
| JaCoCo backend | Lines 54,70%; branches 50,78% | Partial run: 1.730 ca, 113 FAIL, 40 SKIP; Docker/DB/context chưa khởi tạo, chưa kết luận lỗi sản phẩm |
| Python coverage AI app | Statements 74,72%; branches 62,70% | 181 PASS, 13 SKIP do thiếu FFmpeg/FFprobe |
| SonarQube | UNAVAILABLE, localhost:9000 từ chối kết nối | Chưa có rating hoặc Quality Gate được đo cho phiên bản này |

Số test chạy không đồng nghĩa số record Qase vì tham số hóa và cấp tổng hợp khác nhau. Chi tiết từng lỗi backend, skip AI và raw coverage nằm trong [NFR.md](NFR.md). Không quy đổi rating SonarQube sang phần trăm Maintainability.

Collector Sonar mới đọc phiên bản, metric được server hỗ trợ, measures, Quality Gate, latest analysis revision, file inventory và cấu hình phạm vi. Dùng biến môi trường `SONAR_HOST_URL`, `SONAR_PROJECT_KEYS` (phân cách dấu phẩy), `SONAR_TOKEN`; không ghi token vào artifact. Đối chiếu theo [Web API chính thức của SonarSource](https://docs.sonarsource.com/sonarqube-server/extension-guide/web-api).

## Công thức và điều kiện nghiệm thu

- Tỷ lệ xác minh đạt nhóm = số yêu cầu có đủ bằng chứng PASS / số yêu cầu áp dụng.
- Tỷ lệ thành công trong phần đã có verdict = PASS / (PASS + FAIL); khi mẫu số bằng 0 phải ghi “chưa xác định”.
- NOT_VERIFIED, BLOCKED, SKIPPED không được tính PASS; N/A phải có lý do và được loại khỏi mẫu số áp dụng.
- Checklist release hiện có 6 USA + 6 MAI áp dụng, **0 PASS xác minh đầy đủ, 0 FAIL được chốt theo release, 12 NOT_VERIFIED**. Tỷ lệ đã xác minh đạt hiện là 0/12; đây là mức hoàn thiện bằng chứng, **không phải kết luận chất lượng sản phẩm 0%**.
- Snapshot AUDITED, coverage một số file, cấu hình CI hoặc thư mục phân tầng không đủ để nghiệm thu toàn bộ yêu cầu.

## Sáu kỹ thuật và các sửa đổi đã thực hiện

[Mô hình sáu kỹ thuật](../../../test/selenium/catalog/technique-models.json) có phân lớp, biên, ma trận EP+BVA, bảng quyết định, bảng trạng thái và lược đồ nhân quả có biểu thức logic/truth table. Mô hình chỉ rõ ca nào đã liên kết và quy tắc nào chưa được chứng minh; chuỗi đa vai trò riêng lẻ không được tự gọi là đầy đủ CEG.

Đã sửa 12 procedure chuyên sâu: dùng `grading.id` đúng, tạo/upload file thật, phát audio có thời lượng và tiến triển, kiểm hash PDF tải xuống, kiểm điểm/feedback chính xác, chặn lý do rỗng và đối chiếu lịch sử thay đổi. Các biên điểm sai được xác minh riêng, không chỉ đọc kết quả cuối của hai lần thử. Lớp đầy dùng giới hạn 150 đã chốt, thay vì giả định backend chặn sức chứa tùy chỉnh N=1.

Runner cũ `live-staging-deep-test.mjs` chuyển sang gọi canonical runner để không còn ghi số 8,5 từ hằng số rồi chỉ assert body không rỗng. Báo cáo live lịch sử giữ nguyên.

[Đối chiếu định nghĩa còn lệch](DEFINITION_DRIFT.md) nêu các route/endpoint cũ và bốn unit case chưa có ID runtime tương ứng. Qase không được sửa kết quả lịch sử.

## Lượt chạy mới và phát hiện

Bảng latest result và đường dẫn raw được sinh trong [sync-summary.json](sync-summary.json), [bảng thực thi và cleanup](EXECUTION.md) và [manifest bằng chứng](execution-evidence.json). Có 12 ca chuyên sâu được chạy trong audit, latest gồm 3 PASS và 9 FAIL; không phải full-suite. Cùng một case có nhiều lượt thì lấy thời điểm bắt đầu mới nhất để hiển thị; không gộp hoặc thay thế raw run cũ.

- Sau sửa selector, biên UI 1 và 150 hợp lệ PASS; 0 và 151 chưa hiện lỗi inline như expected trên bản staging đã quan sát.
- Ca lớp đầy quan sát API nhận học viên thứ 151 với HTTP 201 thay vì 409; roster từ 150 thành 151. Đây là bằng chứng runtime cần theo dõi, không tự tạo/đóng issue ngoài phiên.
- Các ca chấm điểm quan sát đúng điểm/feedback và trạng thái grading COMPLETED, nhưng parent submission còn SUBMITTED thay vì GRADED. Giữ FAIL cho assertion lifecycle; không che bằng chữ “Đã chấm”.
- Lỗi selector/pagination ở lượt đầu được ghi riêng là procedure, sửa rồi retest; không phân loại thành bug sản phẩm.

Bản staging chưa gắn SHA nên những quan sát này chưa phải nghiệm thu release cuối. Cleanup và lớp fixture ARCHIVED được liệt kê trong từng raw summary; ARCHIVED không có nghĩa đã xóa.

## Chạy lại và kiểm tra

Từ thư mục EnglishHub:

```powershell
python test/selenium/tools/audit-qase-coverage.py
python test/scripts/collect-sonar-metrics.py
python test/scripts/audit-nfr-coverage.py
npm --prefix test/selenium run check
node test/api/catalog.js --check
node --test test/lighthouse/tests/config.test.mjs
```

Đo coverage toàn FE: `cd frontend; npm run test:ui:full`. Các lệnh BE/AI và môi trường chạy đã dùng được lưu trong NFR.md và raw logs. Thư mục test có các script audit:qase, audit:nfr, audit:sonar và audit:finalize tương ứng bốn collector.

Chạy deep live bằng `node test/selenium/tools/live-staging-deep-test.mjs`, hoặc truyền ID để chạy riêng. Ca DT_CLS_001 tạo 150 học viên tổng hợp và có cleanup; chờ cleanup hoàn tất trước khi kết luận run kết thúc. Lighthouse không ghi đè run ID cũ; chọn run ID mới khi đo lại.
