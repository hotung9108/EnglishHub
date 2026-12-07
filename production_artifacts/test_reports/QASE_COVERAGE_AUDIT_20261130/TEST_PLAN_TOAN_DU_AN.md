# Bộ test plan EnglishHub — toàn dự án, Usability và Maintainability

Ngày lập: 30/11/2026. Đợt bàn giao là kế hoạch và đối soát bằng chứng hiện có, không phải báo cáo một lượt chạy mới.

[Workbook Excel](../../../outputs/englishhub-test-plan-20261130/EnglishHub_Test_Plan.xlsx) · [Đối soát GitHub đã bàn giao](GITHUB_PUBLICATION.md) · [Bằng chứng NFR](NFR.md).

## 1. Kết luận hiện trạng và nguồn chuẩn

**Chưa kiểm thử toàn vẹn Usability và Maintainability trên release xác định.** Có 136 audit Lighthouse/68 target; layout mẫu 48 ca / 12 trạng thái; FE/BE/AI coverage và 17 case UI bổ sung. Chưa đủ toàn bộ state, SonarQube, migration, setup sạch và CI cùng SHA. Chưa kiểm không có nghĩa chất lượng 0%; số điểm công cụ không thay tiêu chí SRS.

Thứ tự: SRS cuối 21/11 (SHA256 `7b2b92db8f68632632afa4e59c05ce0b314bf3bbd397812f4ebeb78e6265bdb2`) → PM bổ sung có hiệu lực → code/router/contract/bằng chứng → 04.RP làm mẫu trình bày. 03.TP còn ghi 36 UC và 04.RP gán nghĩa một số mã khác SRS; không sao chép kết luận PASS cũ.

Source manifest nằm trong workbook payload và biên bản kiểm; không xuất secrets. Local source hash không chứng minh SHA triển khai.

## 2. Master test plan

| Plan | Phạm vi | Đầu vào/phụ thuộc | Phương pháp | Điều kiện đánh giá | Đầu ra |
| --- | --- | --- | --- | --- | --- |
| TP-01 Đối soát yêu cầu | 35 UC; USA-01–06; MAI-01–06; quyết định PM | Không; SRS cuối; approved.json; báo cáo cũ | Đọc nguồn; so nghĩa mã, ngưỡng và phiên bản; lập crosswalk; Review + ma trận | Mỗi tiêu chí có nguồn; xung đột được tách, không tự đoán | DOI_CHIEU_RP; UC_35; danh sách nguồn |
| TP-02 Chức năng 35 UC | Main / exception / quyền / trạng thái / hậu điều kiện | TP-01; Release SHA; dữ liệu tổng hợp | Thực thi từng nhánh có yêu cầu; kiểm đúng identity và dữ liệu lưu; Selenium; API; Vitest; JUnit; Pytest | Có assertion nghiệp vụ; N/A có lý do; mỗi kết quả có phiên bản | Case và ma trận 175 facet |
| TP-03 E2E xuyên vai trò | Admin → Teacher → Student; Reading/Listening/Writing/Speaking | TP-01; smoke môi trường; Lớp riêng; giáo viên; học viên trong/ngoài lớp | Nháp→công bố→làm→nộp→chấm→kết quả→retry→hết lượt→đóng; Selenium UI; API đối chiếu | Đúng người/bài/lượt/tệp/điểm, readback và reload; rà #480 | 4 journey mới, screenshot, network đã che bí mật |
| TP-04 Sáu kỹ thuật | EP / BVA / EP+BVA / DT / ST / CEG | TP-01; Ngưỡng và quyết định có nguồn | Thiết kế mô hình; map quy tắc/biên/chuyển và chạy ca khả thi; Mô hình; Selenium; unit/API khi phù hợp | Từng hàng có case hoặc GAP; không yêu cầu 6 kỹ thuật cho từng UC | KY_THUAT_6 |
| TP-05 Usability | SRS desktop + mở rộng toàn trang/trạng thái | TP-01; inventory; release SHA; Chrome/Edge; 1366×768/1920×1080; zoom100% | Lighthouse + hành vi + kiểm trực quan theo USA_CASES; Lighthouse; Selenium; RTL; thủ công | Không gộp Accessibility thành % Usability; yêu cầu PASS chỉ khi mọi ca bắt buộc PASS | TRANG_TRANG_THAI; USA_CASES; raw HTML/JSON/ảnh |
| TP-06 Maintainability | MAI-01–06; FE/BE/AI; 4 trang FE trọng yếu | TP-01; source/release SHA; Sonar; DB cô lập; Docker; FFmpeg; CI; hướng dẫn setup | Review; migration; cài sạch; hồi quy; coverage; CI; SonarQube; Vitest; JaCoCo; coverage.py; Flyway; GitHub Actions | Tách rating, coverage, checklist và CI; thiếu dependency là BLOCKED | MAI_CASES; reports; log; exclusions |
| TP-07 Tích hợp và triển khai | DB/storage/AI; lỗi phụ thuộc; bảo mật/hiệu năng theo nguồn | TP-01; môi trường cô lập; Contract API; ngưỡng có nguồn; dữ liệu test | Test tích hợp; timeout/error; đóng gói; smoke; đo có cấu hình; Integration; API; CI; công cụ tải theo kế hoạch có nguồn | Dữ liệu không mất; đúng quyền; không dùng ngưỡng không có nguồn | Log; readback; artifact; GAP tiêu chí chưa chốt |
| TP-08 Hồi quy và bàn giao | Defect; retest; manifest; đối soát Qase | TP-02–07; Case/run/evidence cùng phiên bản | Chạy mới sau fix; đối soát ID và nội dung; lập TSR; Qase + Excel + báo cáo | Giữ lịch sử; công bố FAIL/BLOCKED/NOT_RUN và mẫu số | Manifest; TSR; ma trận; đề xuất sửa RP |

### 2.1. Giai đoạn, vai trò và điều kiện vào/ra

| Giai đoạn | Điều kiện vào | Công việc | Điều kiện ra | Phụ trách |
|---|---|---|---|---|
| G0: chốt baseline | SRS/PM/code/report hiện có | Crosswalk, inventory, chốt target SHA và fixtures | Không còn expected trọng yếu tự đặt; điểm chưa chốt thành BLOCKED | QA + PM + DevOps |
| G1: thiết kế và review | G0; contract từng tính năng | Case theo35 UC/USA/MAI/6 kỹ thuật; review khả năng thực thi | ID duy nhất, đủ bước/expected/nguồn/mẫu số; N/A có lý do | QA; FE/BE/AI review |
| G2: chạy xác nhận | Release định danh; browser/tools/DB/CI đủ; chỉ trong đợt thực thi sau | Chạy từng plan; lưu artifact theo case/version | Kết quả phân loại đúng; không thay UI bằng API | QA + DevOps |
| G3: retest và bàn giao | Có thay đổi/fix và run mới | Retest phạm vi ảnh hưởng; cập nhật ma trận/TSR | Đạt/không đạt/chưa xác minh có nguồn; lỗi mở được công bố | QA; PM quyết định nghiệm thu |

Đợt này hoàn tất G1 và đối soát dữ liệu lịch sử; không giả hoàn thành G2/G3. Không đặt ngày hoàn tất chạy khi dependency và release chưa chốt. P0 ưu tiên mất dữ liệu, quyền, nộp/chấm, filter sai và oracle; P1 các phạm vi còn lại.

### 2.2. Quy cách case, dữ liệu và môi trường

Mỗi case theo schema25 cột của USA_CASES/MAI_CASES: ID, plan, UC/NFR, nguồn, scope, ưu tiên, role, trang/state, precondition, data, steps, expected từng bước, assertion, tool, QaseID, code, version, actual, verdict, evidence, defect, thiết kế/code/chạy/đạt.

Phiên độc lập Admin/Teacher/Student trong lớp và ngoài lớp; dữ liệu tổng hợp có prefix/runID. API chỉ setup/cleanup và đối chiếu trong bài kiểm UI; các test API được ghi cấp độ API. Tệp Writing đối chiếu bytes/hash; Speaking phát audio có tiến triển và dữ liệu đặc trưng, không suy chất lượng phát âm từ WAV tổng hợp. Chờ theo trạng thái nghiệp vụ có timeout; không lấy sleep cố định làm bằng chứng.

Browser Chrome/Edge, zoom100%,1366×768 và1920×1080; ghi CSS viewport thật. Desktop là baseline, mobile ngoài mặc định. DB migration và fault injection chỉ môi trường cô lập. Không purge lớp ARCHIVED, không xóa dữ liệu người thật. Bí mật cấp ngoài báo cáo, request/response phải che token/password/PII không cần thiết.

## 3. Ma trận35 use case

Mỗi UC có5facet trong Excel; bảng dưới là chỉ mục, không gộp covered thành PASS. Các trạng thái release ban đầu đều NOT_VERIFIED.

| UC | Tên | Main/ngoại lệ/quyền/trạng thái/hậu điều kiện — độ phủ tĩnh | Case/Qase hiện có | Ưu tiên hoàn thiện |
| --- | --- | --- | --- | --- |
| UC001 | Đăng nhập | main:covered; alternative:covered; permission:partial; state:covered; postcondition:covered | 30 case catalog; chi tiết UC_35 | Có chặn admin API và IDOR; chưa là ma trận tất cả tài nguyên sau login. |
| UC002 | Đăng xuất | main:covered; alternative:covered; permission:partial; state:covered; postcondition:covered | 10 case catalog; chi tiết UC_35 | Tab khác bị 401/403, refresh admin bị thu hồi; chưa đủ mọi endpoint/role. |
| UC003 | Quản lý tài khoản cá nhân | main:covered; alternative:partial; permission:partial; state:covered; postcondition:covered | 23 case catalog; chi tiết UC_35 | Lỗi mật khẩu giữ form/đăng nhập cũ; chưa so nguyên giá trị mọi ô form lỗi.; Kiểm hồ sơ chính chủ; chưa thử sửa hồ sơ người khác qua API. |
| UC004 | Quản lý tài khoản người dùng | main:partial; alternative:covered; permission:partial; state:covered; postcondition:covered | 23 case catalog; chi tiết UC_35 | Có tạo/sửa/khóa/mở; reset theo DEC-ADMIN-RESET chưa có Selenium riêng.; Có chặn đọc directory non-admin; chưa đủ mọi mutation quản trị. |
| UC005 | Phân quyền người dùng | main:covered; alternative:partial; permission:partial; state:covered; postcondition:covered | 11 case catalog; chi tiết UC_35 | Self-demotion bị disabled UI; chưa cưỡng ép API và kiểm vai trò không đổi.; Có URL/API/IDOR điển hình; chưa ma trận toàn endpoint. |
| UC006 | Quản lý giáo viên | main:partial; alternative:covered; permission:partial; state:covered; postcondition:partial | 10 case catalog; chi tiết UC_35 | Tạo/xem/khóa có kiểm; thiếu cập nhật thông tin giảng dạy theo bước3 SRS.; Directory admin được bảo vệ; chưa thử mutation hồ sơ giáo viên bằng non-admin.; Tạo/đọc có kiểm; phần cập nhật chuyên môn chưa có oracle. |
| UC007 | Quản lý học viên | main:covered; alternative:partial; permission:partial; state:not_applicable; postcondition:covered | 10 case catalog; chi tiết UC_35 | Trùng email và mã tự sinh có kiểm; chưa kiểm collision code qua API. PM yêu cầu mã chỉ đọc thay nhập tay.; Guard admin chung; chưa đủ mutation student-profile non-admin. |
| UC008 | Quản lý lớp học | main:partial; alternative:partial; permission:gap; state:covered; postcondition:covered | 14 case catalog; chi tiết UC_35 | Tạo/sửa có API; test mã tùy chỉnh tồn tại không đồng nghĩa issue441 đã đạt.; Vòng lặp kiểm teacher disabled có thể rỗng; chưa assert cảnh báo hoặc sửa sang teacher hợp lệ.; Không tìm thấy ca Selenium UC008 non-admin tạo/sửa/đóng lớp; directory guard không thay mutation lớp. |
| UC009 | Quản lý thành viên lớp học | main:covered; alternative:covered; permission:partial; state:covered; postcondition:covered | 11 case catalog; chi tiết UC_35 | Có foreign teacher và student denied; chưa đủ mọi mode mutation/role. |
| UC010 | Xem danh sách lớp học | main:covered; alternative:covered; permission:covered; state:not_applicable; postcondition:covered | 10 case catalog; chi tiết UC_35 | Chạy xác nhận đúng release và các dữ liệu ngoài assertion mẫu |
| UC011 | Quản lý bài tập | main:partial; alternative:covered; permission:partial; state:covered; postcondition:covered | 10 case catalog; chi tiết UC_35 | Lọc skill/status/search có kiểm; chưa đủ mọi kết hợp bộ lọc.; Draft ẩn khỏi student; thiếu foreign teacher delete riêng. |
| UC012 | Tạo bài tập | main:partial; alternative:covered; permission:partial; state:covered; postcondition:partial | 26 case catalog; chi tiết UC_35 | Tạo bốn kỹ năng có ca; một số input chỉ đo constraint UI, cần readback đủ module/question.; Student không vào create UI; chưa ma trận POST create/module/upload mọi role.; Có readback nhưng chưa đủ mọi thuộc tính module của bốn kỹ năng. |
| UC013 | Mởbài tập | main:covered; alternative:covered; permission:covered; state:covered; postcondition:covered | 10 case catalog; chi tiết UC_35 | Chạy xác nhận đúng release và các dữ liệu ngoài assertion mẫu |
| UC014 | Khóa bài tập | main:covered; alternative:covered; permission:covered; state:covered; postcondition:covered | 10 case catalog; chi tiết UC_35 | Chạy xác nhận đúng release và các dữ liệu ngoài assertion mẫu |
| UC015 | Xem bài tập | main:covered; alternative:partial; permission:covered; state:covered; postcondition:covered | 10 case catalog; chi tiết UC_35 | Closed CTA disabled/draft hidden; phân biệt overview chưa mở trong SRS với policy draft ẩn theo PM. |
| UC016 | Làm bài tập viết | main:partial; alternative:covered; permission:partial; state:partial; postcondition:covered | 19 case catalog; chi tiết UC_35 | Text nháp qua reload và file READY có kiểm; đề bài/word-limit chưa assert đủ.; Quyền overview chung; chưa thử document upload/submit foreign riêng.; Draft IN_PROGRESS có kiểm; module-only transition cần ma trận đa module. |
| UC017 | Làm bài tập nói | main:covered; alternative:covered; permission:partial; state:covered; postcondition:covered | 10 case catalog; chi tiết UC_35 | Guard bài chung; chưa kiểm speaking upload URL foreign riêng. |
| UC018 | Làm bài tập đọc | main:covered; alternative:covered; permission:partial; state:covered; postcondition:covered | 10 case catalog; chi tiết UC_35 | Guard overview chung; chưa thử answer API foreign riêng. |
| UC019 | Làm bài tập nghe | main:covered; alternative:gap; permission:partial; state:covered; postcondition:covered | 10 case catalog; chi tiết UC_35 | Không thấy Listening bỏ trống k câu và assert đúng số cảnh báo; Reading UC020 không thay được.; Guard bài chung; chưa test answer cross-owner riêng Listening. |
| UC020 | Xem lại bài làm | main:partial; alternative:covered; permission:partial; state:covered; postcondition:covered | 10 case catalog; chi tiết UC_35 | Có review Reading+Writing; chưa đủ Speaking/Listening trong cùng review.; Guard overview chung; chưa isolation dữ liệu review foreign cụ thể. |
| UC021 | Nộp bài tập | main:partial; alternative:covered; permission:covered; state:covered; postcondition:covered | 13 case catalog; chi tiết UC_35 | Có submit/timestamp/autograde; helper mặc định chấp nhận direct result nên chưa chứng minh confirm bắt buộc mọi đường đi. |
| UC022 | Quản lý lần làm và làm lại bài | main:partial; alternative:covered; permission:partial; state:covered; postcondition:covered | 10 case catalog; chi tiết UC_35 | Lượt mới độc lập; history chỉ regex timestamp, chưa so điểm/thời gian từng hàng với API.; Owner submit guard chung; retry foreign chưa kiểm riêng. |
| UC023 | Xem trạng thái bài làm | main:covered; alternative:covered; permission:partial; state:covered; postcondition:covered | 10 case catalog; chi tiết UC_35 | Foreign submission guard chung; label ngoài lớp chưa kiểm riêng. |
| UC024 | Chấm bài thủ công | main:partial; alternative:covered; permission:covered; state:covered; postcondition:covered | 14 case catalog; chi tiết UC_35 | Chấm chính thức có persistence; rubric từng tiêu chí và đọc nội dung file trước chấm chưa đủ mọi loại. |
| UC025 | Hỗtrợchấm chữa bài viết bằng AI | main:partial; alternative:covered; permission:partial; state:covered; postcondition:covered | 11 case catalog; chi tiết UC_35 | Gợi ý/duyệt/từ chối/override có assertion; chất lượng mọi nhóm grammar/spelling/coherence chưa có oracle chuẩn.; Student denied trigger; helper cho404, thiếu positive control cùng endpoint trong ca. |
| UC026 | Hỗtrợchấm chữa bài nói bằng AI | main:partial; alternative:covered; permission:partial; state:covered; postcondition:covered | 10 case catalog; chi tiết UC_35 | Transcript/IPA/override có assertion; fixture phải sinh lỗi phát âm thật, có thể BLOCKED.; Có role/owner denied; helper cho404, chưa positive control cùng endpoint ngay ca. |
| UC027 | Chấm bài đọc | main:partial; alternative:not_applicable; permission:partial; state:covered; postcondition:covered | 10 case catalog; chi tiết UC_35 | Oracle7.5 và trọng số3/7 có kiểm; bước teacher mở kết quả chưa có UI riêng.; Foreign submission guard chung; teacher review riêng chưa đủ. |
| UC028 | Chấm bài nghe | main:partial; alternative:not_applicable; permission:partial; state:partial; postcondition:covered | 10 case catalog; chi tiết UC_35 | Tự chấm0/5/10, MCQ/trọng số có kiểm; thiếu teacher mở kết quả nghe UI riêng.; Submission guard chung; teacher review riêng chưa đủ.; listeningScore đợi finalScore khác null và assert số; chưa assert COMPLETED. |
| UC029 | Xem điểm số | main:partial; alternative:covered; permission:partial; state:covered; postcondition:partial | 10 case catalog; chi tiết UC_35 | Điểm từng hàng có kiểm; SCR_002 set/reset date không assert dữ liệu lọc.; Chính chủ/foreign teacher có kiểm; chưa đủ ma trận endpoint.; Raw chỉ header không giá trị; menu fallback nav có thể che lỗi điều hướng. |
| UC030 | Quản lý điểm số | main:covered; alternative:covered; permission:covered; state:covered; postcondition:covered | 12 case catalog; chi tiết UC_35 | Chạy xác nhận đúng release và các dữ liệu ngoài assertion mẫu |
| UC031 | Xem kết quảhọc tập | main:partial; alternative:covered; permission:covered; state:covered; postcondition:partial | 10 case catalog; chi tiết UC_35 | Hai skill có oracle độc lập; chưa fixture4skill equal-weight và HALF_UP.; Ca accessible chỉ title/bool progress; ca khác bù từng skill, chưa overall4skill. |
| UC032 | Xem bài chữa | main:partial; alternative:covered; permission:covered; state:covered; postcondition:covered | 10 case catalog; chi tiết UC_35 | Answer/feedback/score đúng; download chỉ nút/HTTPS URL, audio chỉ src HTTPS chưa phát thật. |
| UC033 | Xem và đánh giá kết quảhọc viên | main:partial; alternative:covered; permission:covered; state:covered; postcondition:covered | 10 case catalog; chi tiết UC_35 | Lưu evaluation chắc; chưa so bảng điểm/lịch sử4skill trong drawer trước đánh giá. |
| UC034 | Theo dõi tiến độhọc tập | main:partial; alternative:partial; permission:partial; state:covered; postcondition:partial | 10 case catalog; chi tiết UC_35 | %50/roster chắc; thiếu fixture late submission và phổ điểm chính xác.; Chỉ search student; chưa chọn assignment cụ thể và so kết quả theo SRS.; Foreign teacher strong; Student kiểm body không chứa literal CSS, chưa bảo đảm không lộ roster.; Title full API sync nhưng chỉ tên1student/table; có test roster mạnh hơn, late/distribution còn thiếu. |
| UC035 | Xem báo cáo và thống kê học tập | main:partial; alternative:covered; permission:partial; state:not_applicable; postcondition:partial | 10 case catalog; chi tiết UC_35 | Bốn metric số so snapshot; users/submissions/distribution chỉ label; thiếu oracle filter course/teacher/phổ điểm.; Title gồm Teacher+Student nhưng code chỉ Teacher trên2API; thiếu Student.; CSV đúng lớp/số liệu có so sánh; chart distribution chưa numeric oracle. |

### 3.1. Luồng E2E bốn kỹ năng

| Bước | Thao tác UI | Assertion bắt buộc | Biến thể / ngoại lệ |
|---|---|---|---|
| 1 | Admin tạo lớp, gán Teacher/Student | ID, dates, membership đúng sau reload; hai role nhìn thấy đúng lớp | Ngoài lớp/khác quyền bị từ chối |
| 2 | Teacher tạo DRAFT | Nội dung/cấu hình lưu đúng; Student không list/không đọc URL trực tiếp | Nhãn Draft khác Closed ở cả hai danh sách |
| 3 | Công bố bài | Student đúng lớp thấy đúng bài, số lượt và window; ngoài lớp bị chặn | Chưa mở/đóng; cancel-confirm theo policy |
| 4 | Student làm và nộp | Đúng answer/file/audio thuộc đúng lượt; Teacher đọc đúng người/lượt | Upload lỗi, câu bỏ trống, submit lặp theo UC |
| 5 | Chấm/công bố | Đúng điểm/thang/lời phê, official score sau reload | Tự chấm Reading/Listening; chấm tay/AI theo contract Writing/Speaking |
| 6 | Làm lại còn lượt | ID mới, câu trả lời không tự sao; bài cũ và file giữ nguyên | Xem đáp án theo UC032; thay policy cần PM |
| 7 | Hết lượt/đóng bài | UI và server từ chối lượt mới; không tạo bản ghi dư | Không suy thành trạng thái parent phải GRADED khi #480 chưa chốt |

Bốn E2E lịch sử8017–8033 liên quan được tra trong KET_QUA_BANG_CHUNG; bốn ca E2E8030–8033 vẫn FAIL cuối do oracle parent. Chưa tự chuyển PASS hoặc gọi đó là4bug sản phẩm.

## 4. Test plan Usability

| NFR | Tiêu chí chuẩn | Bằng chứng còn thiếu |
| --- | --- | --- |
| USA-01 | Nhãn + required + valid/empty/invalid trên 4 form | Snapshot có; chưa thực thi lại toàn validation matrix sau sửa assertion |
| USA-02 | Loading, success/failure, disabled và chống gửi lặp | Chưa chạy lại dynamic Selenium trên release chọn |
| USA-03 | Menu đúng vai trò, đường đi và quay lại | Snapshot direct URL không thay click/back/alias |
| USA-04 | Tên/icon/trạng thái nhất quán và có chữ | Checklist mới là mẫu; findings lịch sử chưa retest |
| USA-05 | Không che khuất controls trên Chrome và Edge | Có snapshot mới; chưa lặp layout geometry tất cả trang |
| USA-06 | Empty/filter/reset khôi phục danh sách | Snapshot empty có; assertion audit reset mới chưa chạy live |

### 4.1. Inventory và mẫu số

Đã nhập 65 route khai báo, 45 nhóm role–component, **285 state entry kế hoạch**. State entry là kết quả phân tích source tĩnh, gồm route alias và tín hiệu tab/modal/wizard/loading/error/empty; **không phải số state đã chạy hoặc đã xác minh hoàn chỉnh**. Mỗi entry có source, cách thiết lập và reachability gate trong TRANG_TRANG_THAI.

Freeze mẫu số sau khi walk-through từng component: mở trang thực, mở từng tab/modal/wizard, kiểm children/component dùng chung và các nhánh trạng thái dữ liệu. Nhánh từ token tĩnh không tồn tại ở UI phải loại với lý do; nhánh phát hiện mới phải thêm ID và case trước khi báo phủ toàn trang. Alias kiểm điều hướng riêng, không lặp layout vô ích trên cùng role/component.

USA05 có 4 biến thể browser×size cho mỗi state đã liệt kê theo component; Lighthouse trên 2 browser cho state ổn định. Loading/error kiểm hành vi/layout, không mặc định có score Lighthouse. Không có ngưỡng >=90 hay mobile bắt buộc nếu SRS không quy định.

### 4.2. Thủ tục case chi tiết

Các case đầy đủ nằm trong USA_CASES: **1325 dòng kế hoạch**, chưa chạy mục tiêu. Không dùng số lượng này làm độ phủ đạt.

| Nhóm ID | Phạm vi | Dữ liệu / thao tác | Oracle và bằng chứng |
| --- | --- | --- | --- |
| USA01-* | 4 form SRS + 4 form mở rộng | VALID/EMPTY/INVALID; tên/email/password/sĩ số/ngày/điểm theo nguồn | Nhãn thấy được; required; lỗi chữ đúng field; không lưu sai; sửa rồi submit được |
| USA02-* | Login/tạo bài/nộp/lưu điểm | Pending có điều khiển; success; 5xx/timeout; click lặp | Loading, disable theo SRS, không báo thành công giả, side effect chính xác |
| USA03-NAV-* | 65 route/alias/redirect | Menu thực nếu có; URL trực tiếp; reload; Back; sai role | Đúng URL+nội dung+identity; redirect theo router; không tự đòi menu mọi route |
| USA04-CONS-* | 45 nhóm role/component | So cùng action và entity ở list/detail, cả Draft/Closed/Locked | Tên/icon/nhãn có chữ nhất quán; không lấy filter label làm card status |
| USA05-* | State và 4 môi trường desktop | Control chính, bảng rộng, nội dung dài, overlay, cuộn và thao tác | Bounding box + ảnh trực quan + hoạt động thực; window-size khác CSS viewport |
| USA06-* | Danh sách tài khoản/lớp/bài và mở rộng | Rỗng/không khớp/reset; dữ liệu >1 trang; target ngoài trang 1 | Thông báo đúng, tập ID/tổng/phân trang khôi phục; không fail chỉ vì không có request |
| USA-LH-* | State ổn định trên Chrome/Edge | Audit phiên đã auth, kiểm không chuyển login, lưu HTML/JSON | Score/100 và issues; keyboard/focus bổ sung; không suy WCAG toàn vẹn |
| RETEST-UI_* | 13 case phản ánh UI ngoài 4 E2E | Giữ ID Qase 8017–8029 và procedure tham chiếu | Run mới riêng; historical PASS/FAIL/BLOCKED không ghi vào target verdict |

### 4.3. Minh chứng khả dụng phải báo riêng

1. Accessibility: mean/min/max/phân bố, N audit, tool/browser/config/version; không gọi là % Usability.
2. Audit coverage: số state đủ điều kiện đã audit/tổng state có thể audit đã freeze, có browser dimension rõ. State không audit được liệt kê riêng với phương pháp thay thế.
3. Behaviour/layout coverage: case đã thử chạy/case áp dụng, giữ BLOCKED/NOT_RUN.
4. USA checklist: tiêu chí PASS/tổng tiêu chí áp dụng; đủ điều kiện mới kết luận từng USA. Lỗi đã xác minh trên snapshot có giá trị cho snapshot đó, không đồng nhất deployment mới.

## 5. Test plan Maintainability

| NFR | Tiêu chí chuẩn | Bằng chứng còn thiếu |
| --- | --- | --- |
| MAI-01 | Trách nhiệm module và review thay đổi | Chưa review đầy đủ diff release được chốt |
| MAI-02 | Flyway có phiên bản và migration trên DB sạch | Run mới bị chặn DB/Docker |
| MAI-03 | Commit/PR/task/review truy vết release | Chưa xác minh quy trình trên SHA release chốt |
| MAI-04 | Thành viên mới thiết lập hệ thống theo hướng dẫn | Chưa fresh-member setup lại |
| MAI-05 | Hồi quy trọng yếu PASS + 16 chỉ số coverage >=80 | 16/16 coverage đạt; regression BE chưa PASS và AI có skip |
| MAI-06 | CI test/lint/typecheck/build thành công đúng commit | Chưa kiểm CI/deployed SHA nghiệm thu |

### 5.1. Các thủ tục có thể thực hiện lại

| Case | Phạm vi / công cụ | Tiền điều kiện | Thực hiện | Expected |
| --- | --- | --- | --- | --- |
| MAI01-ARCH-FE | ARCH-FE; Code review + tài liệu; SonarQube hỗ trợ | Tách UI/state/service; đối chiếu quy ước FE và tài liệu module | 1. Xác nhận điều kiện và lưu version/config.<br>2. Đọc route→page→hook→API client cho mọi module; lập danh sách trách nhiệm và import cross-boundary; review diff release.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Không bỏ module chưa review; vi phạm có file/line và rule; Sonar không thay review.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI01-ARCH-BE | ARCH-BE; Code review + dependency graph | Tách domain/application/infrastructure/presentation theo quy ước BE | 1. Xác nhận điều kiện và lưu version/config.<br>2. Lập map toàn bộ bounded context; lần theo use case tới repository; kiểm trách nhiệm và phụ thuộc.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Phạm vi review bao hết module tự phát triển; ghi ngoại lệ, không suy từ folder.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI01-ARCH-AI | ARCH-AI; Code review + tài liệu | Tách API/schema/prompt/service/pipeline và I/O | 1. Xác nhận điều kiện và lưu version/config.<br>2. Đọc các module AI; so quy ước; review xử lý external dependency và validation kết quả.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Có map trách nhiệm và findings có nguồn; không khẳng định accuracy học thuật từ structure.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI01-SONAR-SCAN | SONAR-SCAN; SonarQube + scanner | SonarQube khả dụng; scanner phù hợp; credentials qua env | 1. Xác nhận điều kiện và lưu version/config.<br>2. Ghi server/scanner version; scan source tự phát triển, khai báo exclusions; import coverage đúng format; lưu measures và Quality Gate.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Có raw report/dashboard cùng SHA; thiếu support ngôn ngữ/metric ghi rõ; không tự điền rating.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI02-MIGRATION-REVIEW | MIGRATION-REVIEW; Git + Flyway validate | Danh sách migration và lịch sử schema trong release | 1. Xác nhận điều kiện và lưu version/config.<br>2. So thay đổi schema với tệp Flyway có version; kiểm duplicate/out-of-order/checksum và hướng dẫn phục hồi.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Mọi schema change có version và liên kết commit; không sửa migration đã áp dụng để che checksum.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI02-DB-CLEAN | DB-CLEAN; Flyway + JUnit integration | PostgreSQL cô lập sạch; đúng version; không dùng staging | 1. Xác nhận điều kiện và lưu version/config.<br>2. Khởi tạo DB rỗng; migrate; validate; đọc schema_history; chạy smoke repository/API.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Migration thành công; schema đúng release; log và kết quả đủ; không sửa thủ công schema.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI02-DB-UPGRADE | DB-UPGRADE; Flyway + integration + readback | DB cô lập tại phiên bản trước được xác định; dữ liệu tổng hợp có checksum | 1. Xác nhận điều kiện và lưu version/config.<br>2. Ghi row/constraint trước; migrate tới release; validate; so dữ liệu và smoke; thử chạy lại không có migration mới.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Giữ dữ liệu theo contract; không apply lặp; thiếu phiên bản trước thật ghi BLOCKED.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI02-RECOVERY-PROCEDURE | RECOVERY-PROCEDURE; Backup/restore + Flyway + thủ công | Tài liệu backup/restore; DB test và snapshot riêng | 1. Xác nhận điều kiện và lưu version/config.<br>2. Làm theo quy trình phục hồi trên DB test sau lỗi migration mô phỏng; ghi trạng thái và dữ liệu phục hồi.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Thực hiện được quy trình đã có nguồn; không tự yêu cầu Flyway undo nếu dự án không dùng.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI03-RELEASE-TRACE | RELEASE-TRACE; Git/GitHub read-only | Chốt release SHA/build ID từng dịch vụ | 1. Xác nhận điều kiện và lưu version/config.<br>2. Đối chiếu manifest→commit→PR/task→review và CI; kiểm danh tính tác giả/mô tả và thay đổi trong release.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Truy vết được thay đổi; source dirty/deploy unknown phải công bố; không suy từ PR count.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI03-REVIEW-HISTORY | REVIEW-HISTORY; Git log + GitHub PR checks | Danh sách commit/PR trong diff release xác định | 1. Xác nhận điều kiện và lưu version/config.<br>2. Review toàn bộ thay đổi thuộc phạm vi release; kiểm phê duyệt/check và ngoại lệ theo quy định repo.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Mỗi PR có nguồn quyết định; không yêu cầu luật ngoài repo; ghi ngoại lệ thay vì che.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI04-SETUP-CLEAN | SETUP-CLEAN; Thủ công có log; Docker Compose | VM/container/worktree sạch; thành viên khác hoặc người thực hiện theo tài liệu; không chạm file người dùng | 1. Xác nhận điều kiện và lưu version/config.<br>2. Làm README từng bước: dependency→config mẫu→DB/storage→BE→AI→FE; ghi mọi bước thiếu; không sửa mã nghiệp vụ để chạy.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Khởi chạy được theo tài liệu; mọi can thiệp ngoài hướng dẫn là finding; không PASS vì README tồn tại.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI04-CONFIG-SMOKE | CONFIG-SMOKE; Smoke UI/API + log | Hệ thống vừa setup; tài khoản test qua kênh riêng | 1. Xác nhận điều kiện và lưu version/config.<br>2. Kiểm health/OpenAPI theo route thực trong cấu hình, login, tạo dữ liệu, upload và request AI có kiểm soát; restart rồi đọc lại.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Endpoint đúng source; không bịa /api/docs; secret không xuất ra report; dữ liệu test còn sau restart theo thiết kế.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI05-REGRESSION-AUTH | REGRESSION-AUTH; Vitest; JUnit; Selenium | Bộ hồi quy xác thực có nguồn; DB test hoạt động | 1. Xác nhận điều kiện và lưu version/config.<br>2. Chạy login/logout/khóa/refresh và quyền liên quan; đọc từng failure và skip.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Ca bắt buộc đã chạy đạt; không tính TODO/SKIP thành PASS.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI05-REGRESSION-ASSIGN | REGRESSION-ASSIGN; Vitest; JUnit; Selenium | Fixture Teacher đúng lớp; bộ assignment regression | 1. Xác nhận điều kiện và lưu version/config.<br>2. Chạy tạo/sửa/nháp/công bố/đóng; kiểm persistence và quyền Student.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Không mất cấu hình; nháp không đọc ngoài quyền; trạng thái đúng contract.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI05-REGRESSION-SUBMIT | REGRESSION-SUBMIT; Selenium; JUnit; Pytest | Fixture 4 kỹ năng; FFmpeg/FFprobe; storage | 1. Xác nhận điều kiện và lưu version/config.<br>2. Chạy làm/nộp/retry/hết lượt; đối chiếu answer/file/hash/audio/identity sau reload.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Không mất/nhân bản bài; không ghi đè lượt cũ; ghi #480 nếu oracle cha chưa chốt.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI05-REGRESSION-GRADE | REGRESSION-GRADE; JUnit; Pytest; Selenium | Bài nộp hợp lệ; thang điểm snapshot; chấm tay/tự động/AI đúng scope | 1. Xác nhận điều kiện và lưu version/config.<br>2. Chạy chấm/công bố/điều chỉnh; kiểm điểm raw, lời phê, file, audit và quyền.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Đúng điểm/thang/lượt; không chỉ status2xx; parent enum theo #480.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI05-COVERAGE-FE-CORE | COVERAGE-FE-CORE; Vitest + React Testing Library | Bốn file SRS trọng yếu; config baseline | 1. Xác nhận điều kiện và lưu version/config.<br>2. Chạy npm run test:ui theo script hiện có; lưu summary và coverage; đối chiếu statements/branches/functions/lines từng file.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Login.tsx,TeacherCreateAssignment.tsx,StudentAssignmentWriting.tsx,TeacherSubmissionDetails.tsx mỗi metric>=80%; không lấy trung bình bù file thấp.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI05-COVERAGE-FE-ALL | COVERAGE-FE-ALL; Vitest coverage | Profile toàn src, công bố include/exclude | 1. Xác nhận điều kiện và lưu version/config.<br>2. Chạy npx vitest run --coverage --config vitest.full-coverage.config.ts; lưu summary/file uncovered.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Báo 4 metric và mẫu số; ngưỡng80% không tự áp cho toàn FE; không import report cũ cùng thư mục.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI05-COVERAGE-BE | COVERAGE-BE; JUnit + JaCoCo | DB/Docker đủ; sạch report của đúng run trong workspace riêng | 1. Xác nhận điều kiện và lưu version/config.<br>2. Chạy gradlew.bat test jacocoTestReport; đối chiếu XML/stdout của run; phân loại failures.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Line/branch có counts; partial phải ghi rõ; không gọi context-threshold là product failure đã xác nhận.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI05-COVERAGE-AI | COVERAGE-AI; Pytest + coverage.py | Dependencies đúng requirements; FFmpeg/FFprobe trong PATH | 1. Xác nhận điều kiện và lưu version/config.<br>2. Chạy coverage run --branch --source=app -m pytest; xuất JSON và JUnit; phân loại skip.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Statement/branch giữ đúng tên metric; không gộp percent_covered thành line% khi report không định nghĩa như vậy.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI06-CI-FE | CI-FE; GitHub Actions read-only | GitHub Actions run đúng release SHA | 1. Xác nhận điều kiện và lưu version/config.<br>2. Đọc workflow và run; đối chiếu lint/typecheck/test/build và artifacts, các job có thực chạy.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Bốn bước thành công theo workflow; skipped/missing không PASS; không dùng green run SHA khác.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI06-CI-BE | CI-BE; GitHub Actions + Gradle | Workflow BE; dependency service theo config | 1. Xác nhận điều kiện và lưu version/config.<br>2. Đối chiếu test và packaging job, artifact build và SHA; xem migration nếu workflow có yêu cầu.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Test và đóng gói thành công cùng SHA; môi trường thiếu ghi BLOCKED.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |
| MAI06-CI-AI | CI-AI; GitHub Actions + Pytest + build | Workflow AI; dependency/FFmpeg theo config | 1. Xác nhận điều kiện và lưu version/config.<br>2. Đối chiếu pytest, lint/packaging theo workflow thật; kiểm output package/container.<br>3. Ghi actual từng kiểm tra, file/log và kết luận có nguồn. | 1. Thiếu điều kiện bắt buộc → BLOCKED, không dùng artifact khác run.<br>2. Test và đóng gói theo hợp đồng CI thành công; không bắt lint nếu SRS/workflow không quy định.<br>3. Có artifact kiểm chứng và phạm vi loại trừ rõ. |

### 5.2. Phạm vi đo và số liệu lịch sử

| Công cụ | Phạm vi | Kết quả hiện có | Giới hạn |
| --- | --- | --- | --- |
| Lighthouse | 136 audit/68 target,2 browser | Accessibility mean94,02;min79;max100 | Không phải coverage tất cả trạng thái hoặc %Usability |
| Vitest | 178fileFE toàn src | Statements56,29%;branches50,33%;functions47,98%;lines57,50% | 29 file dòng thực thi chưa phủ; không áp80% toàn FE từ SRS |
| Vitest | 4 file FE trọng yếuSRS | 16/16 cặp file × metric>=80% | Không thay hồi quy/CI đúngrelease |
| JaCoCo | BE partial | Line54,70%;branch50,78%;1730 test/113 FAIL/40 SKIP | 27 Docker thiếu;2 DB refused;84 context threshold chưa tới assertion |
| coverage.py | AI app | Statement74,72%;branch62,70%;181 PASS / 13 SKIP | Không đổi percent_covered72,14 thành line%; thiếu FFmpeg/FFprobe ở skip liên quan |
| SonarQube | FE/BE/AI dự kiến | UNAVAILABLE localhost:9000 | Không có rating/duplication/QualityGate hợp lệ |
| CI/setup/migration | Release | NOT_VERIFIED | Thiếu SHA và bộ evidence đủ điều kiện |

Sonar phải lưu version server/scanner, project và branch, SHA, include/exclude/test/generated code, report coverage import và raw measures. Chỉ báo metric ngôn ngữ/edition hỗ trợ; nếu không hỗ trợ thì ghi NOT_SUPPORTED, không ghi0. Rating không chuyển thành phần trăm. QualityGate và checklistMAI báo riêng.

## 6. Sáu kỹ thuật và mô hình

| ID | Kỹ thuật | Mô hình / lớp / quy tắc | Case liên quan | Expected |
| --- | --- | --- | --- | --- |
| TECH-001 | EP | class-form-capacity; below minimum; dữ liệu [-5, 0] | EP_CLS_001 | inline error and disabled submit |
| TECH-002 | EP | class-form-capacity; valid; dữ liệu [1, 50, 150] | BVA_CLS_001 | enabled submit |
| TECH-003 | EP | class-form-capacity; above maximum; dữ liệu [151, 999] | EP_CLS_002 | inline error and disabled submit |
| TECH-004 | EP | final-score-10; negative; dữ liệu [-0.1] | BVA_GRD_002 | Theo quy tắc điểm trong miền |
| TECH-005 | EP | final-score-10; valid; dữ liệu [0, 8.5, 10] | BVA_GRD_001; CEG_JRN_001 | Theo quy tắc điểm trong miền |
| TECH-006 | EP | final-score-10; over maxScore; dữ liệu [10.1] | BVA_GRD_002 | Theo quy tắc điểm trong miền |
| TECH-007 | BVA | capacity; {"domain": "capacity", "points": [0, 1, 150, 151], "cases": ["EP_CLS_001", "EP_CLS_002", "BVA_CLS_001"], "limitation": "Valid UI values do not prove class creation or persistence; see separate class CRUD tests."} | EP_CLS_001; EP_CLS_002; BVA_CLS_001 | Đối chiếu từng giá trị tại/sát biên, không chỉ title |
| TECH-008 | BVA | score; {"domain": "score", "points": [-0.1, 0, 10, 10.1], "cases": ["BVA_GRD_001", "BVA_GRD_002"], "precision": "0.1 chosen test precision; no invented fixed score increment."} | BVA_GRD_001; BVA_GRD_002 | Đối chiếu từng giá trị tại/sát biên, không chỉ title |
| TECH-009 | BVA | document-size-bytes; {"domain": "document-size-bytes", "points": [10485760, 10485761], "cases": ["BVA_UPL_001"], "scope": "Presigned URL validation, not actual binary size upload; exact/over binary storage verification is separate."} | BVA_UPL_001 | Đối chiếu từng giá trị tại/sát biên, không chỉ title |
| TECH-010 | EP+BVA | ; {"partition": "below capacity", "boundary": 0, "representative": -5, "case": "EP_CLS_001"} | GAP chưa có case | Liên kết lớp hợp lệ/không hợp lệ với biên và assertion |
| TECH-011 | EP+BVA | ; {"partition": "valid capacity", "boundary": [1, 150], "representative": 50, "case": "BVA_CLS_001"} | GAP chưa có case | Liên kết lớp hợp lệ/không hợp lệ với biên và assertion |
| TECH-012 | EP+BVA | ; {"partition": "above capacity", "boundary": 151, "representative": 999, "case": "EP_CLS_002"} | GAP chưa có case | Liên kết lớp hợp lệ/không hợp lệ với biên và assertion |
| TECH-013 | EP+BVA | ; {"partition": "valid score", "boundary": [0, 10], "representative": 8.5, "case": "BVA_GRD_001"} | GAP chưa có case | Liên kết lớp hợp lệ/không hợp lệ với biên và assertion |
| TECH-014 | EP+BVA | ; {"partition": "invalid score", "boundary": [-0.1, 10.1], "case": "BVA_GRD_002"} | GAP chưa có case | Liên kết lớp hợp lệ/không hợp lệ với biên và assertion |
| TECH-015 | DT | DT-ENROLL; {"conditions": [false, false]} | MEM_001 | add one and persist roster |
| TECH-016 | DT | DT-ENROLL; {"conditions": [true, false]} | MEM_002 | reject duplicate; roster unchanged |
| TECH-017 | DT | DT-ENROLL; {"conditions": [false, true]} | DT_CLS_001 | disable picker; reject 151st; roster unchanged |
| TECH-018 | DT | DT-ENROLL; {"conditions": [true, true], "status": "GAP_NOT_RUN"} | GAP chưa có case | reject; roster unchanged |
| TECH-019 | DT | DT-ADJUST; {"scoreValid": true, "reasonPresent": false} | DT_GRD_001 | reject and preserve previous score |
| TECH-020 | DT | DT-ADJUST; {"scoreValid": true, "reasonPresent": true} | DT_GRD_001; JOURNEY_004 | save and record exact old/new score and reason |
| TECH-021 | DT | DT-ADJUST; {"scoreValid": false, "reasonPresent": true} | SCR_005_OUT_OF_RANGE | reject without changing official score |
| TECH-022 | ST | Submission/module/grading; {"from": "NO_ATTEMPT", "event": "POST /assignments/{id}/submissions", "to": "IN_PROGRESS"} | ST_SUB_001 | Rà contract parent theo #480 trước khi áp expected enum |
| TECH-023 | ST | Submission/module/grading; {"from": "IN_PROGRESS", "event": "submit module then parent", "to": "SUBMITTED"} | ST_SUB_001 | Rà contract parent theo #480 trước khi áp expected enum |
| TECH-024 | ST | Submission/module/grading; {"from": "SUBMITTED", "event": "teacher publishes exact grade", "to": "GRADED", "gradingRecordState": "COMPLETED"} | ST_SUB_001 | Rà contract parent theo #480 trước khi áp expected enum |
| TECH-025 | ST | Submission/module/grading; {"from": "SUBMITTED", "event": "resubmit/edit module", "to": "SUBMITTED", "expected": "400/409; no mutation"} | ST_SUB_001 | Rà contract parent theo #480 trước khi áp expected enum |
| TECH-026 | CEG | Chấm bài và sử dụng tệp; {"C1": true, "C2": true, "C3": true, "C4": true, "C5": true, "expected": ["E1", "E2", "E3"], "cases": ["CEG_JRN_001", "CEG_JRN_002", "JOURNEY_004"]} | CEG_JRN_001; CEG_JRN_002; JOURNEY_004 | Theo quan hệ: E1 = C1 AND C2 AND C3 AND C4; E2 = E1 AND publication/readback succeeds; E3 = C1 AND C5 |
| TECH-027 | CEG | Chấm bài và sử dụng tệp; {"C1": true, "C2": true, "C3": false, "C4": true, "C5": true, "expected": ["reject E1"], "cases": ["BVA_GRD_002"]} | BVA_GRD_002 | Theo quan hệ: E1 = C1 AND C2 AND C3 AND C4; E2 = E1 AND publication/readback succeeds; E3 = C1 AND C5 |
| TECH-028 | CEG | Chấm bài và sử dụng tệp; {"C1": true, "C2": true, "C3": true, "C4": false, "C5": true, "expected": ["reject E1"], "cases": ["DT_GRD_001"]} | DT_GRD_001 | Theo quan hệ: E1 = C1 AND C2 AND C3 AND C4; E2 = E1 AND publication/readback succeeds; E3 = C1 AND C5 |
| TECH-029 | CEG | Chấm bài và sử dụng tệp; {"C1": true, "C2": false, "C3": true, "C4": true, "C5": true, "expected": ["reject E1"], "cases": ["GRD_016"]} | GRD_016 | Theo quan hệ: E1 = C1 AND C2 AND C3 AND C4; E2 = E1 AND publication/readback succeeds; E3 = C1 AND C5 |
| TECH-030 | CEG | Chấm bài và sử dụng tệp; {"C1": false, "C2": true, "C3": true, "C4": true, "C5": false, "expected": ["no successful publication"], "cases": [], "status": "REQUIREMENT_AND_PROCEDURE_REVIEW"} | GAP chưa có case | Theo quan hệ: E1 = C1 AND C2 AND C3 AND C4; E2 = E1 AND publication/readback succeeds; E3 = C1 AND C5 |

### 6.1. Bổ sung DT/ST/CEG xuyên vai trò

- **DT:** đúng lớp × đã công bố × đang mở × còn lượt. Ghi điều kiện, hành động, quy tắc khả thi và case tương ứng. Quyền xem đáp án theo UC032; chính sách retry thay đổi cần quyết định PM.
- **ST:** DRAFT → PUBLISHED → CLOSED → mở lại theo DEC-ASSIGN-REOPEN; chưa có lượt → đang làm → đã nộp. Phân biệt trạng thái submission cha, module và grading. Chặn sửa sau nộp và bắt đầu khi hết lượt; expected GRADED của cha cần rà tại #480.
- **CEG:** bài hợp lệ ∧ đúng quyền ∧ điểm hợp lệ ∧ lý do khi điều chỉnh → được lưu. Công bố và đọc lại thành công → Student thấy đúng kết quả. Quyền đọc ∧ tệp tồn tại → tải/phát được. Lần chấm đầu không áp dụng lý do điều chỉnh; cần cả ca mỗi nguyên nhân sai và ca thành công.
- **EP/BVA:** sĩ số <1 / 1..150 / >150 và các điểm 0/1/150/151; điểm <0 / [0,max] / >max; presign tệp 10MiB / 10MiB+1byte theo contract. Không tự đặt bước điểm 0,1 hoặc giới hạn số từ không có yêu cầu.

## 7. Hiệu năng, bảo mật và tích hợp

| Nhóm | Thủ tục kế hoạch | Điều kiện kết luận |
|---|---|---|
| Phân quyền | Phiên không đăng nhập, sai vai trò, ngoài lớp; URL trực tiếp và API; đọc/ghi entity khác | Theo UC và quyết định PM; kiểm không thay đổi hoặc lộ dữ liệu, không chỉ HTTP status |
| AI lỗi/timeout | Integration mock có kết quả cố định; lần gọi thật có kiểm soát theo contract | Phân biệt mock và live; giữ bài, thông báo hoặc chấm tay theo yêu cầu; không suy độ chính xác học thuật tuyệt đối |
| Storage | Upload, download, audio; MIME/size có nguồn; quyền truy cập; reload | Bytes/hash hoặc playback có tiến triển; presign không thay việc upload hoàn tất |
| Hiệu năng | Thu thập nguồn ngưỡng, workload, dữ liệu, môi trường và phiên bản công cụ trước khi đo | Nếu chưa có ngưỡng được duyệt chỉ báo số đo; không kế thừa API300ms/100users trong RP thành SRS |
| Đóng gói | Build/package/restart và health theo cấu hình thực | Đúng release, dependency/config đủ, log không lộ bí mật; không tự đoán route Swagger |

Các mục này thuộc master test plan; không tự bổ sung yêu cầu NFR mới vào SRS.

## 8. Đối chiếu 04.RP và 03.TP

| Mã | Nội dung báo cáo cũ | Tiêu chí đúng / cần đối chiếu | Đề xuất |
| --- | --- | --- | --- |
| USA-01 | Dễ thao tác; <=3 click | Nhãn + required + valid/empty/invalid trên 4 form | Sửa ý nghĩa mã theo SRS cuối; thay PASS cũ bằng trạng thái có evidence; không sao chép ngưỡng chưa duyệt |
| USA-02 | Nhất quán + Lighthouse96 | Loading, success/failure, disabled và chống gửi lặp | Sửa ý nghĩa mã theo SRS cuối; thay PASS cũ bằng trạng thái có evidence; không sao chép ngưỡng chưa duyệt |
| USA-03 | Loading/toast/chống lặp | Menu đúng vai trò, đường đi và quay lại | Sửa ý nghĩa mã theo SRS cuối; thay PASS cũ bằng trạng thái có evidence; không sao chép ngưỡng chưa duyệt |
| USA-04 | Nhãn/validation | Tên/icon/trạng thái nhất quán và có chữ | Sửa ý nghĩa mã theo SRS cuối; thay PASS cũ bằng trạng thái có evidence; không sao chép ngưỡng chưa duyệt |
| USA-05 | Responsive cả mobile;46/48 vẫn PASS | Không che khuất controls trên Chrome và Edge | Sửa ý nghĩa mã theo SRS cuối; thay PASS cũ bằng trạng thái có evidence; không sao chép ngưỡng chưa duyệt |
| USA-06 | Điều hướng Back | Empty/filter/reset khôi phục danh sách | Sửa ý nghĩa mã theo SRS cuối; thay PASS cũ bằng trạng thái có evidence; không sao chép ngưỡng chưa duyệt |
| MAI-01 | Cấu trúc + SonarQube Scanner8.1 | Trách nhiệm module và review thay đổi | Sửa ý nghĩa mã theo SRS cuối; thay PASS cũ bằng trạng thái có evidence; không sao chép ngưỡng chưa duyệt |
| MAI-02 | SRP / module độc lập | Flyway có phiên bản và migration trên DB sạch | Sửa ý nghĩa mã theo SRS cuối; thay PASS cũ bằng trạng thái có evidence; không sao chép ngưỡng chưa duyệt |
| MAI-03 | Git/PR count469 | Commit/PR/task/review truy vết release | Sửa ý nghĩa mã theo SRS cuối; thay PASS cũ bằng trạng thái có evidence; không sao chép ngưỡng chưa duyệt |
| MAI-04 | Có README/Swagger | Thành viên mới thiết lập hệ thống theo hướng dẫn | Sửa ý nghĩa mã theo SRS cuối; thay PASS cũ bằng trạng thái có evidence; không sao chép ngưỡng chưa duyệt |
| MAI-05 | CI regression | Hồi quy trọng yếu PASS + 16 chỉ số coverage >=80 | Sửa ý nghĩa mã theo SRS cuối; thay PASS cũ bằng trạng thái có evidence; không sao chép ngưỡng chưa duyệt |
| MAI-06 | Coverage>=80 và duplication<3% | CI test/lint/typecheck/build thành công đúng commit | Sửa ý nghĩa mã theo SRS cuối; thay PASS cũ bằng trạng thái có evidence; không sao chép ngưỡng chưa duyệt |
| DOC-UC | 36 use case | 35 UC001–UC035 | Đề xuất sửa36→35; không sửa file core trong đợt này |
| DOC-METRICS | Usability91,6%;Maintainability95,1% coverage | Tách tỷ lệ case/criteria/coverage và phiên bản | Không coi coverage95,1% là %Maintainability; kiểm mẫu số và thời điểm trước khi dùng |

## 9. Kết quả, công thức và quy tắc nghiệm thu

- KET_QUA_BANG_CHUNG giữ **29 kết quả lịch sử: 17 UI + 12 deep**. Run38 có 4 PASS / 11 FAIL / 2 BLOCKED; deep có 3 PASS / 9 FAIL. Đây không phải lượt chạy mới. #480 rà expected parent của 4 UI E2E và 6 deep; giữ FAIL cũ, chưa chuyển PASS.
- Đã thiết kế / có code / đã chạy / đã đạt là bốn trường riêng. SOURCE_PRESENT hoặc covered không đồng nghĩa đã chạy; code tham chiếu không chứng minh toàn bộ procedure mới đã có automation.
- Mỗi yêu cầu PASS khi mọi tình huống bắt buộc, áp dụng trong phạm vi yêu cầu đã chạy đạt trên cùng release. Có FAIL hợp lệ thì FAIL, đồng thời ghi phần chưa kiểm. Còn NOT_RUN hoặc BLOCKED mà không FAIL thì NOT_VERIFIED. N/A phải có nguồn và lý do.
- Tỷ lệ thực thi = (PASS + FAIL + BLOCKED đã thực sự thử chạy) / số case áp dụng. Preflight chưa thực hiện hành động kiểm không tính là đã chạy.
- Tỷ lệ case đạt = PASS / (PASS + FAIL), luôn hiển thị kèm BLOCKED và NOT_RUN; không thay kết luận nghiệm thu yêu cầu.
- Tỷ lệ tiêu chí đạt = số tiêu chí PASS / số tiêu chí áp dụng; công bố riêng phần NOT_VERIFIED. Không dùng ngưỡng chung 80% hoặc 85% thay tiêu chí từng yêu cầu. Chưa có target SHA thì không hiển thị phần trăm như chất lượng release.
- TONG_QUAN tổng hợp bằng công thức từ các bảng chi tiết. Tổng hợp case của kế hoạch mở rộng được ghi riêng; verdict SRS cần kiểm đúng phạm vi bắt buộc của SRS. Kết quả lịch sử không đi vào verdict release mới.
- Trước khi báo phủ toàn trang, phải kiểm chứng reachability, bổ sung nhánh trong component con và chốt inventory. Các state suy ra từ source là danh sách để kiểm tra, không phải tuyên bố đã liệt kê hết mọi state.

### 9.1. Chuẩn artifact

Mỗi run ghi: ID, thời gian UTC và múi giờ, source commit hoặc dirty fingerprint, build ID từng dịch vụ, OS, browser/version, viewport/config, fixture và retention, case/Qase ID, procedure hash, raw log/report/ảnh/request-response đã che bí mật. Tệp đính kèm thêm size và SHA256.

Thiếu SHA triển khai phải ghi NOT_VERIFIED; asset/ETag chỉ hỗ trợ nhận diện. Không tạo link blob GitHub giả cho file chưa commit. Nguồn gốc các file đầu vào có SHA256 trong plan-data.json.

### 9.2. Quản lý lỗi và điều kiện dừng/chạy lại

Phân loại PRODUCT / PROCEDURE / ENVIRONMENT / REQUIREMENT_PROPOSAL / EVIDENCE_GAP. FAIL cần bước tái hiện, dữ liệu, expected có nguồn, actual, artifact, phiên bản và checklist retest. BLOCKED ghi điều kiện thiếu, người phụ trách và phạm vi bị ảnh hưởng.

Dừng luồng khi fixture không cô lập, có nguy cơ ảnh hưởng dữ liệu người thật hoặc release thay đổi giữa run. Khôi phục điều kiện rồi tạo lượt chạy mới; giữ toàn bộ lịch sử trước đó. Không tự purge DB hoặc lớp ARCHIVED.

## 10. Sản phẩm bàn giao và kiểm chứng

- Một tài liệu Markdown và một workbook Excel 11 sheet. JSON, builder, ảnh xem trước và biên bản kiểm là file hỗ trợ.
- Kiểm đủ 35 UC / 175 facet, 12 NFR, 8 plan, 6 kỹ thuật; ID không trùng; case có bước, expected, nguồn và phương pháp kiểm. Qase ID chỉ điền khi đã có liên kết thực.
- Kiểm công thức bằng dữ liệu giả rồi khôi phục: PASS, FAIL, BLOCKED, NOT_RUN, N/A và target SHA. Xác minh không có lỗi công thức, đếm trùng hoặc tham chiếu sai; kiểm filter, freeze, dropdown và ảnh xem trước của 11 sheet.
- Tài liệu core, Qase/GitHub và kết quả raw giữ nguyên. DOI_CHIEU_RP chỉ đề xuất sửa 03.TP/04.RP; không tự sửa các kết luận đã công bố.

Biên bản kiểm file và công thức: [verification.json](../../../outputs/englishhub-test-plan-20261130/verification.json). Công thức được thử với thay đổi đầu vào trong Artifact Tool và kiểm cached values sau export; chưa chạy lại tính toán trong ứng dụng Microsoft Excel.
