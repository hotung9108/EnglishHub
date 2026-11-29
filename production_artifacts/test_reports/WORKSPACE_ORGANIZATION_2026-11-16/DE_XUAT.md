# Đề xuất tổ chức lại workspace PRJ1 và Selenium

Ngày rà: 16/11/2026. Đây là đề xuất, chưa thực hiện di chuyển/xóa code, dữ liệu, báo cáo hay thay đổi Qase.

## 1. Phạm vi và kết quả rà thực tế

Ưu tiên làm sạch Selenium và tài liệu kiểm thử trong repository `D:/ki7/prj1/BTL_PRJ1/EnglishHub`. Rà thêm tầng ngoài `D:/ki7/prj1` để đề xuất chỗ lưu hồ sơ và công cụ. Không đổi cấu trúc frontend/backend/AI trong đợt này.

- Git chỉ đăng ký một worktree của repository đang xét, trên nhánh `develop`. Không có lý do tạo hoặc di chuyển worktree trong đề xuất này.
- Có thay đổi local và nhiều file chưa được Git theo dõi; cần giữ nguyên và ghi manifest trước bất kỳ migration nào.
- Selenium có 20 tệp ở thư mục gốc và 31 npm script. Kiểm tra tĩnh không phát hiện đích launcher trực tiếp bị thiếu; điều này không chứng minh mọi launcher cũ còn chạy đúng.
- Bộ 170 ca hiện chạy từ `remake/`, trong khi nhiều README/launcher còn hướng người đọc sang bộ cũ.
- `admin/` hiện chủ yếu chứa `.env`, `.cache` và báo cáo lịch sử; tên thư mục không phản ánh code đang chạy.
- `test/selenium/reports/` có 48.104 tệp, 5.859.256.879 byte (khoảng 5,86 GB thập phân), chưa tính báo cáo ở vị trí khác và các thư mục đã loại khỏi thống kê.
- README workspace trỏ đến `test/docs/WORKSPACE.md`, nhưng tệp này không còn tồn tại.
- Có một nhóm code trùng hoàn toàn trong phạm vi rà source ngoài reports: `support/admin/network.js` và `support/student/network.js`. Phải kiểm tra nơi import và hành vi trước khi dùng chung; chưa đề nghị xóa bản nào ngay.
- Các source snapshot giống nhau trong báo cáo là bằng chứng lịch sử, không tính là code thừa cần xóa.

Chi tiết: [INVENTORY.json](INVENTORY.json). Đã loại `node_modules`, `.git`, `.venv`, `venv`, `.cache`, `__pycache__` khỏi thống kê; không đọc giá trị thông tin đăng nhập.

## 2. Cấu trúc đề xuất cho Selenium

Giữ quy ước `test/selenium/` của dự án. Đưa bộ 170 ca hiện hành thành bộ chính tại đây, không để tên tạm `remake/` lâu dài.

```text
EnglishHub/
├── test/
│   ├── selenium/
│   │   ├── README.md                  Điểm bắt đầu duy nhất
│   │   ├── package.json               Các lệnh chạy chính
│   │   ├── package-lock.json
│   │   ├── run.js                     Launcher công khai
│   │   ├── .env.example               Chỉ tên biến và giá trị mẫu
│   │   ├── admin/
│   │   │   ├── accounts.cases.js
│   │   │   ├── teachers.cases.js
│   │   │   ├── students.cases.js
│   │   │   ├── classes.cases.js
│   │   │   ├── members.cases.js
│   │   │   └── reports.cases.js
│   │   ├── teacher/
│   │   │   ├── classes.cases.js
│   │   │   ├── assignments.cases.js
│   │   │   ├── grading.cases.js
│   │   │   └── progress.cases.js
│   │   ├── student/
│   │   │   ├── classes.cases.js
│   │   │   ├── attempts.cases.js
│   │   │   └── results.cases.js
│   │   ├── common/
│   │   │   ├── auth.cases.js          Ca dùng chung nhiều vai trò
│   │   │   ├── profile.cases.js
│   │   │   ├── nfr.cases.js
│   │   │   ├── runner/                Chọn ca, batch, ghi kết quả
│   │   │   ├── ui/                    Locator và thao tác giao diện
│   │   │   ├── api/                   API client, đọc lại dữ liệu
│   │   │   └── fixtures/              Tạo dữ liệu, journal, cleanup
│   │   ├── catalog/
│   │   │   ├── cases.json             Nội dung 170 ca và nguồn SRS
│   │   │   └── case-index.csv         Bảng tra cứu sinh từ catalog
│   │   ├── config/                   Cấu hình; không chứa mật khẩu thật
│   │   ├── fixtures/                 Audio/tài liệu mẫu có nguồn rõ ràng
│   │   ├── integrations/
│   │   │   └── qase/                 Ánh xạ, đồng bộ ca, gửi kết quả
│   │   ├── tools/                    Chẩn đoán và xử lý báo cáo
│   │   ├── tests/                    Kiểm thử chính bộ chạy (*.test.js)
│   │   └── reports/                  Kết quả runtime, được Git ignore
│   ├── docs/
│   │   └── selenium/                 Hướng dẫn, quy tắc, migration map
│   └── archive/
│       └── selenium/                Source cũ sau khi xác minh dependency
└── production_artifacts/
    └── test_reports/                Báo cáo bàn giao đã được kiểm chứng
```

Không tạo file cho từng mã ca nếu chỉ vài dòng. Một file chức năng có thể chứa nhiều ca; giữ mã `ASG_009`, `DO_019`… trong registry để tìm chính xác. Tách thêm theo kỹ năng Reading/Listening/Writing/Speaking khi file trở nên khó đọc.

`.cases.js` phân biệt kịch bản Selenium với `.test.js` kiểm thử bộ chạy. Tránh để Node tự quét nhầm kịch bản staging khi chỉ định chạy kiểm tra offline.

Thư mục Admin/Teacher/Student hiện có phải kiểm kê và chuyển dữ liệu lịch sử ra trước khi nhận code mới; không chép đè lên thư mục có `.env`, cache hoặc fixture journal.

## 3. Tìm lại test và chuẩn bị Qase

`catalog/cases.json` là nguồn nội dung ca trong Git. Không sửa đồng thời bản CSV và JSON bằng tay: CSV chỉ được sinh ra để đọc/lọc.

Mỗi ca cần tối thiểu: `id`, `title`, `roles`, `feature`, `requirement`, `sourceReferences`, `sourceFile`, `procedureExport`, `reviewStatus`, `scopeExclusion` nếu có. Dùng thêm liên kết issue khi đã đối chiếu, không coi mọi FAIL là bug.

Ví dụ tra cứu dự kiến, chưa phải tính năng đã triển khai:

| Cần tìm | Cách tìm đề xuất |
|---|---|
| Thiếu tiêu đề bài tập | Tìm `ASG_009` hoặc từ khóa trong case-index |
| Các ca của giáo viên | Lọc role=teacher |
| Tất cả ca liên quan UC012 | Lọc requirement=UC012 |
| Ca đã có issue | Lọc liên kết issue và mức xác minh |
| Kết quả một ca | Mở reports/<run-id>/<case-id>/execution.json |
| Mã tương ứng trên Qase | Xem integrations/qase/mapping.json |

Đồng bộ Qase phải giữ ánh xạ `(projectCode, localCaseId) -> qaseCaseId`. Dự án EAM đã có dữ liệu; tìm ca tương đương trước khi tạo. Suite tổ chức theo vai trò/chức năng, không theo batch hoặc ngày chạy. Một lượt thực thi tạo một Test Run riêng. Không ghi đè bước/expected ở Qase nếu có chỉnh sửa ngoài Git chưa được đối chiếu; ghi xung đột vào báo cáo đồng bộ.

Lỗi sản phẩm không ngăn đưa ca đúng lên Qase; ca còn sai mục tiêu hoặc expected chưa được duyệt cần thể hiện trạng thái đang rà soát. Đợt đề xuất này chưa ghi dữ liệu lên Qase.

## 4. Ánh xạ code hiện tại sang nơi mới

| Nguồn hiện tại | Đích đề xuất | Lưu ý |
|---|---|---|
| remake/cli.js, run.js, run-batches.js | run.js + common/runner/ | Một đường chạy chính; batch là tùy chọn |
| remake/catalog.json | catalog/cases.json | Giữ đủ 170 ID và hash nguồn |
| remake/admin.js | admin/accounts.cases.js | Giữ nguyên hành vi trước khi sửa test riêng |
| remake/management.js | admin/, teacher/, student/ theo vai trò thực thi | Tách theo registry từng ca, không chỉ theo tên file |
| remake/assignments.js | teacher/assignments.cases.js | Helper tạo bài dùng chung phải ra common/fixtures/ |
| remake/learning.js | student/attempts.cases.js | Helper đáp án/nộp bài được tách khỏi kịch bản |
| remake/grading.js | teacher/grading, progress; admin/reports; student/results | Tệp hiện gộp nhiều chức năng và vai trò |
| remake/login.js, personal.js, nfr.js | common/* .cases.js | Giữ đúng các vai trò mà ca thực sự kiểm |
| remake/core.js, browser-observer.js, provenance.js | common/runner/ | Hash phải bao phủ source sau migration, không chỉ một thư mục cũ |
| remake/ui.js, csv-evidence.js, time.js | common/ui/ và utility có mục đích rõ | Giữ kiểm tra parser và ngày giờ |
| remake/fixtures.js | common/fixtures/ | Giữ journal, thứ tự cleanup và che secret |
| remake/*.test.js | tests/ | Chỉ chạy offline, không gọi staging |
| tools/ công cụ vẫn dùng | tools/ theo mục đích | Chuyển công cụ dùng một lần sang archive nếu hết dependency |
| batch1–5, launcher QA cũ, legacy | test/archive/selenium/ sau khi rà import | Không mặc định toàn bộ đều bỏ được |
| accounts.js, profile.js cũ trong remake | Đối chiếu registry/import trước | Chưa đủ căn cứ chỉ nhìn tên để xóa |
| QA29/30/31 README, case notes | test/docs/selenium/history/ | Thêm trạng thái lịch sử và link bộ chính |

Trước khi di chuyển phải ghi mapping chi tiết từng file, SHA256, các nơi import và nơi sử dụng asset. Bảng trên là thiết kế, chưa phải manifest cho thao tác tự động.

## 5. Báo cáo, archive và thư mục ngoài repository

- Giữ nguyên đường dẫn và nội dung báo cáo đã gửi trên GitHub hoặc chia sẻ cho người khác. Thêm trang điều hướng tổng hợp thay vì di chuyển toàn bộ 48.104 tệp báo cáo chỉ để gọn giao diện.
- `reports/` chứa dữ liệu chạy tự sinh, không đưa toàn bộ lên Git. Có thể ẩn nó trong Explorer của editor bằng cấu hình riêng của workspace; không chỉnh cấu hình chung của nhóm nếu chưa cần.
- `production_artifacts/test_reports/` giữ bản bàn giao chọn lọc và link báo cáo gốc. Tránh sao chép toàn bộ runtime mỗi lần nếu không cần một gói độc lập.
- Source snapshot, ảnh, log và ZIP lịch sử có mục đích kiểm chứng. Không xóa theo tiêu chí giống tên, cũ hoặc cùng hash một mình.
- `.env`, cache tài khoản, journal còn tài nguyên và state cleanup phải được giữ; dùng tên đường dẫn để kiểm kê, không xuất giá trị secret vào báo cáo.
- Tầng `D:/ki7/prj1` nên giữ README chỉ dẫn và repository trong `BTL_PRJ1`. Các file JSON/báo cáo/ZIP rời được đối chiếu rồi gom vào thư mục hồ sơ thích hợp; không kéo hết vào Git.
- Giữ `outputs/` cho dữ liệu đầu vào và hồ sơ ngoài repo đang được tham chiếu, bổ sung README phân nhóm. Các script tái sử dụng mới được chuyển vào `test/tools/` sau khi bỏ hardcode; không mặc định coi mọi thứ trong outputs là file tạm.
- `issue_comments`, `review_results`, `TEST_BUGS`, `TEST_FIXTURES`, `tmp` cần phân loại theo nội dung/dependency trước. Không đổi tên/xóa chỉ dựa trên nhãn thư mục.
- `test_reborn`, `test_manual`, test API/performance và mã ứng dụng nằm ngoài phạm vi di chuyển Selenium trong giai đoạn đầu; chưa kết luận là dự án thừa.

## 6. Thứ tự thực hiện đề xuất

1. Tạo trang chỉ dẫn thật tại `test/docs/WORKSPACE.md`, ghi đâu là bộ chính, bộ lịch sử và báo cáo mới nhất. Sửa các README đang dẫn sai.
2. Chụp Git status, lập manifest từng file, backup phần sẽ sửa đường dẫn; đọc import/asset/launcher graph. Xác định `.env` và journal cần giữ trước khi xử lý Admin/Teacher/Student.
3. Chuyển bộ hiện hành từ remake thành cấu trúc theo vai trò/chức năng. Tách helper dùng chung; không sửa expected, sản phẩm hay kết quả lịch sử cùng lượt migration.
4. Sửa import, đường dẫn fixture, nguồn hash, reader Python, report viewer, launcher và đóng gói. Tập trung lệnh công khai về chạy test, chạy batch, tìm ca, kiểm tra offline và Qase.
5. Đưa source/launcher cũ đã xác minh hết dependency vào archive; giữ chỉ dẫn tương ứng. Kiểm tra lại các liên kết cũ.
6. Sinh case-index và ánh xạ Qase dự kiến, xuất dry-run báo ca tạo mới/cập nhật/xung đột. Chưa tự gửi 170 ca thành bản mới trùng với dữ liệu EAM.
7. Kiểm tra offline; chỉ chạy Selenium liên quan khi migration thực sự thay đổi source, rồi kiểm tra toàn bộ theo cùng phiên bản trước khi chốt bản dùng chung.

Việc sửa các BLOCKED sai, dữ liệu test và độ ổn định được ghi thành thay đổi riêng, để phân biệt ảnh hưởng do chuyển thư mục với thay đổi nghiệp vụ kiểm thử.

## 7. Điều kiện xác nhận làm sạch thành công

- Người mới mở README biết chạy bộ nào và xem kết quả ở đâu.
- Tra mọi ID trong 170 ca ra đúng source, yêu cầu và kết quả; không mất/trùng ID, giữ hai scope exclusion đã duyệt.
- Một source chính cho từng ca; không để các bản copy cùng được coi là hiện hành.
- Import và asset đều tồn tại; hash phản ánh đủ source mới; kiểm thử bộ chạy/parser/mapping còn đạt.
- Không mất thay đổi local, secret, fixture journal, bằng chứng hoặc liên kết GitHub đã công bố.
- Qase có mapping ổn định, dry-run không tạo trùng; chưa đồng bộ ca còn sai như thể đã được duyệt.
- Báo cáo cuối ghi rõ file chuyển, file thực sự xóa nếu có, mục giữ lại và cách hoàn nguyên.

## 8. Skill đã đọc và nguồn

- `prj1-workspace-organizer`: `D:/ki7/prj1/.agents/skills/prj1-workspace-organizer/SKILL.md`; dùng quy ước Admin/Teacher/Student/Common và bảo toàn bằng chứng, Git/worktree.
- `find-skills`: `C:/Users/nguye/.agents/skills/find-skills/SKILL.md`; tìm và kiểm tra nguồn skill phù hợp.
- `file-organizer` của Composio: [nguồn](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/file-organizer), đã tải vào `D:/ki7/prj1/.agents/skills/file-organizer/SKILL.md`, ghim commit `044d48b594f060c164f3b20fac9ea01374721bca`. Hash và URL tải trong SOURCE.json cùng thư mục.

Nguyên tắc áp dụng: phân loại theo mục đích, giữ bản đang dùng rõ ràng, phát hiện trùng bằng nội dung, có bản đồ đường dẫn trước/sau, giữ lịch sử có giá trị. Chưa có thao tác dọn/xóa trong đợt khảo sát này.
