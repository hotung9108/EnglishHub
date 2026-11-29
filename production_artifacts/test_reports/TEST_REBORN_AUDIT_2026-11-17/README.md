# Rà test_reborn và đề xuất nơi quản lý kiểm thử chính

Ngày 17/11/2026. Kiểm tra đọc source, cấu hình và tài liệu; không thực thi trình duyệt, API, k6 hoặc đồng bộ Qase. Chưa di chuyển/xóa test_reborn.

## Kết luận

Dùng `test/` làm cửa vào duy nhất; giữ bộ Selenium theo UC ở `test/selenium/`. Tận dụng từng phần của test_reborn, không nhập nguyên framework và không coi tất cả mục trong bugs/active là lỗi còn tồn tại. Chất lượng được xét theo yêu cầu và bằng chứng, không theo tên thư mục mới/cũ.

## Những gì có thể tận dụng

| Nguồn trong test_reborn | Giá trị thực tế | Đích hoặc cách dùng đề xuất | Điều kiện |
|---|---|---|---|
| `black-box/e2e/` | Kịch bản cũ theo ADM/TEA/STU, page object, assertion đọc lại dữ liệu | Chọn assertion hoặc tình huống còn thiếu, đưa vào UC tương ứng trong `test/selenium/cases/`; helper có ích đưa vào `common/flows/` | Lập đối chiếu với 170 mã; không giữ runner thứ hai hoặc tạo bản sao chức năng |
| `black-box/e2e/run-parallel.js` | Điều phối worker và tổng hợp kết quả | Tham khảo cho runner chính nếu cần chạy song song | Nhánh check-only hiện luôn exit(0) sau tổng hợp, không xét worker thất bại; worker thiếu exit code bị đổi thành 0. Không bê nguyên cơ chế kết luận thành công |
| `black-box/api/catalog.json`, `run.cjs` và 8 suite | Có catalog và bộ lọc role/suite, dry-run | Đối chiếu request/assertion với `test/api/` rồi hợp nhất tại đó | UC dùng kiểu UC01, mapping Qase cũ; collection khác hash chưa chứng minh kiểm tra thêm. Chưa chạy API |
| `common/support/qase-adapter.js` | Có bật/tắt tích hợp, resolve ID, tạo run và ghi kết quả | Tham khảo thiết kế cho `test/selenium/integrations/qase/` | Mapping ADM/TEA/STU không phải mapping 170 mã hiện tại. completeRun ghi log hoàn tất ngay cả khi API trả lỗi. Chưa thấy request timeout trong adapter. Phải sửa và kiểm thử offline trước khi dùng |
| `bugs/templates/BUG_REPORT_TEMPLATE.md` | Mẫu mô tả expected/actual, thao tác và minh chứng | Có thể chuẩn hóa thành mẫu trong `test/docs/` | Không tự tạo GitHub issue từ các bản cũ |
| `bugs/active/` | 110 thư mục lưu nhận định và bằng chứng cũ | Giữ lịch sử tại báo cáo hoặc archive, lập chỉ mục theo issue/case/UC | Ví dụ ADM-048 ghi localhost:5173, PRODUCT_CANDIDATE và OPEN; không phải chứng minh staging hiện vẫn lỗi |
| `tools/build_evidence_report.py` | Tổng hợp HTML từ kết quả có sẵn, escape nội dung | Tham khảo phần render cho công cụ báo cáo hiện hành | Đường dẫn run và output hardcode, ghi vào test_reborn/docs; chưa phải công cụ tổng quát |
| `docs/edge-cases-matrix.md` | Danh sách ý tưởng ngoại lệ để rà coverage | Chuyển các tình huống hợp lệ thành case có expected cụ thể theo UC | Có expected kiểu “trim hoặc báo lỗi”; chưa phải một tiêu chí nghiệm thu xác định |
| `performance/scenarios/` | Ý tưởng tải đăng nhập và đột biến nộp bài | Hoàn thiện tại `test/performance/` khi có yêu cầu tải được chốt | Script nộp dùng ID 1, token mặc định mock-token, endpoint và ngưỡng cần xác minh; không chạy nguyên bản |
| `docs/*NFR*`, ma trận white-box | Tài liệu và liên kết kiểm thử theo yêu cầu | Chọn làm tài liệu tham khảo tại `test/docs/` | Không coi là đặc tả thay thế PDF và tài liệu đã chốt của người dùng |

## Phần không được tính là test hữu ích đã triển khai

- `white-box/frontend/utils/validators.test.ts`: chỉ `assert.ok(true)`, không gọi validator.
- `white-box/frontend/api/services/auth.service.test.ts`: chỉ `assert.ok(true)`, không gọi auth service.
- `white-box/ai-service/test_whitebox_extensions.py`: chỉ hai dòng chú thích, không có test.
- Cả ba file trên đã có nội dung giống trong `test/white-box/`. Không nhập thêm và không tính chúng vào coverage.
- README mô tả Qase có 845 case/78 suite là thông tin lịch sử, không dùng làm số hiện tại.

## Số liệu inventory và giới hạn

Đã lập inventory 268 file source/cấu hình/tài liệu (không gồm node_modules, .env, cache, báo cáo, evidence hoặc backup). Có 17 file trùng nội dung với file trong test/ sau chuẩn hóa xuống dòng. Đây là trùng file; không phải đếm case trùng. 251 file khác hash có thể chỉ đổi import/đường dẫn hoặc metadata, không được coi là 251 chức năng mới.

Danh sách chi tiết và hash tại [inventory.json](inventory.json). Không xuất giá trị credential/token vào báo cáo. Chưa kết luận số tình huống riêng thực sự của bộ Selenium cũ; cần đối chiếu từng tình huống với 170 case và đặc tả trước khi đưa vào bộ chính.

## Cấu trúc khuyên dùng

Giữ lớp đầu theo công cụ/loại chạy mà người dùng cần tìm; bên trong Selenium chia theo chức năng và UC. Không lồng `black-box/e2e/selenium/` vì tăng tầng nhưng không giúp tìm mã case.

```text
test/
├── README.md                 Điểm bắt đầu: tìm/chạy/xem báo cáo ở đâu
├── docs/                     Hướng dẫn, ma trận yêu cầu, mẫu bug
├── selenium/
│   ├── README.md             Lệnh chạy và quy tắc bộ Selenium
│   ├── cases/
│   │   ├── README.md         Mục lục UC và số case
│   │   ├── 01-auth-profile/uc001/ ... uc003/
│   │   ├── 02-users-permissions/uc004/ ... uc007/
│   │   ├── 03-classes-members/uc008/ ... uc010/
│   │   ├── 04-assignments/uc011/ ... uc014/
│   │   ├── 05-attempts-submissions/uc015/ ... uc023/
│   │   ├── 06-grading-scores/uc024/ ... uc030/
│   │   ├── 07-results-reports/uc031/ ... uc035/
│   │   └── 08-nfr/
│   ├── catalog/              Nội dung case, index, nguồn yêu cầu
│   ├── common/               UI, fixture, flows, runner dùng chung
│   ├── config/               Nạp cấu hình; không chứa credential commit
│   ├── fixtures/             File mẫu
│   ├── integrations/qase/    Mapping local ID → Qase ID
│   ├── tests/                Test offline của bộ chạy
│   ├── tools/                Tra cứu, retest, sinh mục lục/báo cáo
│   ├── reports/              Kết quả theo run; không commit
│   └── run.js
├── api/                      Một catalog và runner API chính
├── performance/              Kịch bản tải được xác minh
├── fixtures/                 Dữ liệu mẫu dùng chung nhiều công cụ
├── scripts/                  Launcher dễ nhớ
└── archive/                  Source lịch sử, có README chỉ nơi thay thế

production_artifacts/test_reports/
└── <đợt-kiểm-tra>/           Báo cáo bàn giao và minh chứng đã chọn
```

Unit/integration test kiểm tra logic dịch vụ nên ở backend/src/test, frontend và ai-service tương ứng; test/docs chỉ làm bản đồ liên kết, không tạo bản sao test giả trong white-box. Các thư mục black-box/white-box/e2e cũ trong test/ cần rà tham chiếu riêng trước khi gom hoặc archive; cây trên là đích đề xuất cho phần còn lại, chưa phải tuyên bố đã dọn xong mọi thư mục.

## Quy tắc giúp dễ tìm

1. Tìm bằng mã case ổn định: `npm run find -- ASG_009`; không dựa vào batch hoặc ngày tạo.
2. Tìm theo UC: `npm run find -- --requirement=UC012`. UC giữ ba chữ số theo catalog/SRS; vai trò là bộ lọc, không tạo bản sao case.
3. Tên thư mục nhóm có số thứ tự, tên UC có mã; README trong từng UC liệt kê case, file và Qase ID. Không tạo tầng thư mục cho mỗi giá trị biên.
4. Source, tài liệu, kết quả chạy và lịch sử có nơi riêng; không đặt báo cáo runtime cạnh case hoặc coi báo cáo cũ là test mới.
5. Không tạo thư mục rỗng chỉ để đẹp cây. Chỉ thêm nơi chứa khi có nội dung thật.
6. Chỉ một runner và mapping hiện hành cho mỗi bộ kiểm thử; launcher cũ không xuất hiện như lựa chọn ngang hàng bộ chính.

## Trình tự hợp nhất phù hợp

Giữ nguyên test_reborn trong lúc rà. Lập danh sách case cần bổ sung theo UC; nhập từng tình huống sau khi kiểm yêu cầu và trùng lặp. Sau đó mới port công cụ cần thiết, sửa tham chiếu, kiểm offline, chạy các luồng có thay đổi và archive phần cũ có backup. Không chuyển toàn bộ 110 thư mục bugs thành lỗi đang mở hoặc đẩy lại các ID Qase cũ.
