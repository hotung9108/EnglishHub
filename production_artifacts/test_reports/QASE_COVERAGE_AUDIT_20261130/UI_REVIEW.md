# Kiểm chứng giao diện và E2E xuyên vai trò — 30/11/2026

> **Đối chiếu GitHub bổ sung ngày 30/11:** [issue tổng hợp #482](https://github.com/hotung9108/EnglishHub/issues/482), [biên bản đăng và kiểm tra lại](GITHUB_PUBLICATION.md). Khi đọc #185, phát hiện expected bắt buộc submission cha `GRADED` cần rà lại contract; `SUBMITTED` cùng grading `COMPLETED` chưa tự chứng minh lỗi sản phẩm. Bốn E2E UI và sáu ca deep cùng nhóm giữ nguyên FAIL lịch sử, nhưng các kết luận phía dưới về “lỗi trạng thái sau chấm” là kết luận trước đối chiếu, cần đọc cùng [#480](https://github.com/hotung9108/EnglishHub/issues/480). Chưa chuyển PASS, chưa sửa sản phẩm hoặc kết quả Qase.

Đợt này dùng **Selenium điều khiển Chrome trên website staging thật**: bấm nút, đi qua wizard, đăng nhập sạch từng vai trò, tải tệp, nộp bài, chấm và reload. Không phải một lượt nghiệm thu thủ công do người thực hiện. Chưa sửa sản phẩm, chưa commit/push.

Các ca bổ sung nằm ở [Qase suite 321](https://app.qase.io/project/EAM?view=1&suite=321), ID **8017–8033**. Tổng cloud sau bổ sung là **4.505 = 4.488 cũ + 17 mới**; bộ canonical cũ vẫn 561 case. Runner bổ sung được quản lý riêng, không tự gộp chúng thành 578 case canonical.

[Qase run 38](https://app.qase.io/run/EAM/dashboard/38) đã đóng, đọc lại API xác nhận **4 PASS / 11 FAIL / 2 BLOCKED / 0 untested**, đủ 17 kết quả và 17 gói ZIP đính kèm. Đây là tổng hợp latest theo case từ các run có provenance riêng, không phải một phiên trình duyệt duy nhất. [Biên bản đối soát cloud](ui-qase-verification.json) ghi cả việc kiểm tra lại sau phản hồi của công cụ; không lấy thông báo “success” thay cho trạng thái lưu thật. 11 ca FAIL tương ứng tám nhóm sai lệch, trong đó bốn E2E cùng tái hiện lỗi trạng thái sau chấm.

Đã tải lại cả 17 ZIP từ Qase, đối chiếu đủ **8.759.350 bytes** và SHA-256 với file đã upload; [biên bản kiểm toàn vẹn download](ui-qase-download-verification.json). ZIP là snapshot bằng chứng của từng ca tại thời điểm upload; báo cáo trong repository có thêm các biên bản cloud được bổ sung sau đó.

## Kết quả và bằng chứng

Xem [case thủ công có từng bước/expected và checkpoint thực thi](UI_MANUAL_CASES.md), [kết quả máy đọc và SHA-256 artifacts](ui-audit-results.json), [toàn bộ lịch sử lượt chạy](ui-audit-history.json), [ma trận 35 UC bổ sung](ui-uc-matrix.csv) và [sáu kỹ thuật](UI_TECHNIQUES.md). Mỗi case có provenance riêng trong `ui-evidence/<case>/provenance.json`; không trộn các run thành một phiên thực thi duy nhất.

Môi trường: FE `https://staging.hotung9108.me`, API `https://api-staging.hotung9108.me/api/v1`; Chrome 158.0.8127.38, cửa sổ yêu cầu 1366×768. `window-size` là kích thước cửa sổ cấu hình, không phải cam kết CSS viewport bằng tuyệt đối 1366×768. Chưa chạy đợt UI bổ sung này trên Edge hoặc 1920×1080; không dùng nó thay cho phạm vi Lighthouse/layout đã công bố trong NFR.md.

Commit local `fb6c719d27aebb1607a098c497bd2de9cf845123` có thay đổi chưa commit; mỗi run ghi hash runner và procedure. FE giữ asset `/assets/index-0EoMi4FA.js`, Last-Modified 29/11/2026 13:56:10 UTC. **Chưa xác minh commit triển khai backend/FE**; asset/ETag không chứng minh SHA triển khai. Snapshot source chỉ lưu khi bytes khớp hash đo lúc chạy, không dựng lại phiên bản cũ bằng phỏng đoán.

## Đối chiếu từng phản ánh

| Phản ánh | Kết luận có giới hạn | Bằng chứng / hướng bổ sung sản phẩm |
|---|---|---|
| Dashboard → Quản lý tài khoản 404 | Đã tái hiện: `/admin/users`; router local khai báo `/admin/accounts`. | [Qase 8017](https://app.qase.io/case/EAM-8017), [ảnh và actual](ui-evidence/UI_NAV_001/execution.json). Khi sửa, kiểm đích và nội dung sau reload. |
| Số lượng badge vai trò sai | Đã tái hiện lấy số trên trang hiện tại: một lượt Student=6 so với tổng API=52; số thay đổi theo fixture của run, không dùng 52 như tổng cố định. | [8018](https://app.qase.io/case/EAM-8018), [oracle](ui-evidence/UI_ACC_001/role-count-oracle.json). Bỏ badge là một phương án thiết kế; sửa số theo tổng cũng cần cùng phạm vi filter. |
| Filter trạng thái FE-only | Đã tái hiện lỗi kết quả với tài khoản LOCKED được chứng minh nằm ngoài trang đầu; UI không đưa mục tiêu vào danh sách lọc. Không kết luận lỗi chỉ vì thiếu request. | [8019](https://app.qase.io/case/EAM-8019), [before/after network và mục tiêu](ui-evidence/UI_ACC_002/filter-network-delta.json). Cần phân trang và total trên tập đã lọc. |
| Mã định danh lớp thừa | Đề xuất thay đổi, chưa phải lỗi đã chốt. DEC-CLASS-CODE-POLICY cho nhập mã hoặc để tự sinh. | [8028](https://app.qase.io/case/EAM-8028), [form lớp](ui-evidence/UI_IDENT_001/identity-classes.json); giữ riêng lỗi lưu classCode #441/defect #36 đã công bố trước đợt này. |
| Kho lớp học thừa | Đề xuất; kho hiện diện được chụp. Đóng/mở lại lớp bằng UI chạy đạt và trạng thái giữ sau reload. | [8022](https://app.qase.io/case/EAM-8022), [lịch sử lớp](ui-evidence/UI_CLASS_003/class-archive.json). Không đồng nhất lưu trữ với xóa. |
| Không sửa được ngày bắt đầu/kết thúc | Đã xác nhận phần cài đặt lớp không có hai điều khiển ngày; khoảng trống so với chức năng sửa thời gian đào tạo UC008. | [8021](https://app.qase.io/case/EAM-8021), [controls thực tế](ui-evidence/UI_CLASS_002/class-settings.json). Local UpdateClassRequest chỉ có endDate; chưa xác minh DB/commit backend đang triển khai. |
| Đã hủy và hoàn thành trùng/thừa | Chưa có quyết định xóa mục Đã hủy. Cần chốt định nghĩa từng trạng thái và ảnh hưởng tới lịch sử, membership, assignment trước khi thay đổi. | [8022](https://app.qase.io/case/EAM-8022), [filter thực tế](ui-evidence/UI_CLASS_003/class-filters.json); DEC-CLASS-LIFECYCLE đã yêu cầu đóng/mở. |
| Mã giáo viên thừa | Đã nhập `AUDIT-GV-CODE` trên UI trước khi lưu. POST create không có field mã; GET chi tiết tài khoản mới cũng không có mã đã nhập. Source AddTeacher giữ code để preview nhưng không gửi payload. Đây là trường không nối dữ liệu trong luồng đã kiểm, không phải bằng chứng schema DB vật lý thiếu cột. | [8023](https://app.qase.io/case/EAM-8023), [payload UI đã che mật khẩu](ui-evidence/UI_TCHR_001/person-after-create-network.json), [đọc lại](ui-evidence/UI_TCHR_001/created-person-detail.json). Đề xuất bỏ hoặc xác định hợp đồng lưu mã; cần chốt nghiệp vụ. |
| Mật khẩu giáo viên trống → random, không thông báo | Đã kiểm tạo và đăng nhập: bản hiện tại dùng mật khẩu mặc định được ghi tại placeholder; chưa chứng minh random. Thiếu nguồn duyệt chính sách thông báo/cấp mật khẩu nên phần nghiệm thu chính sách BLOCKED. | [8024](https://app.qase.io/case/EAM-8024), [form](ui-evidence/UI_TCHR_002/person-form-before.json), [đăng nhập sau reload](ui-evidence/UI_TCHR_002/new-account-login-after-reload.json). Bí mật được che, không in lại mật khẩu. |
| Mã học viên thừa/không có DB | GET chi tiết tài khoản vừa tạo trả `studentCode`, local migration/entity có `student_profiles.student_code`. Giá trị triển khai dạng `STU2026…`, sai DEC-STUDENT-CODE-AUTO yêu cầu `STD` + 6 chữ số. Form đã readonly/disabled. Không truy cập DB trực tiếp để khẳng định schema vật lý staging. | [8025](https://app.qase.io/case/EAM-8025), [dữ liệu đọc lại](ui-evidence/UI_STDT_001/created-person-detail.json); [8028: control](ui-evidence/UI_IDENT_001/student-code-policy.json). |
| Teacher không thấy email thành viên | Đã tái hiện đúng hàng học viên fixture không chứa email của người đó. Đây là thiếu thông tin UI/Usability được người dùng phản ánh; không tự gán mọi cột là yêu cầu SRS cụ thể. | [8026](https://app.qase.io/case/EAM-8026), [actual và network](ui-evidence/UI_MEMBER_001/teacher-member-list.json). Cần lần theo response member DTO → mapping → cell. |
| DRAFT hiển thị đóng | Đã tái hiện **trong tab Danh sách Bài tập của lớp**: card đúng tiêu đề DRAFT bị hiển thị Đã đóng. Không lấy chữ Bản nháp ở dropdown làm bằng chứng card đúng. | [8027](https://app.qase.io/case/EAM-8027), [card thực tế](ui-evidence/UI_DRAFT_001/draft-row.json). Kiểm nhãn ở cả danh sách bài tập chung và danh sách trong lớp khi sửa. |
| Khoảng thời gian nộp bài thừa | Đề xuất thay đổi. UC022 chỉ cho làm lại khi bài đang mở; DEC-ASSIGN-REOPEN có openAt/closeAt. Hai control được ghi lại. | [8029](https://app.qase.io/case/EAM-8029), [form](ui-evidence/UI_WINDOW_001/submission-window.json), checkpoint CLOSED của bốn E2E. Chưa có căn cứ tự bỏ các trường. |
| Xem đáp án rồi làm lại | Đã quan sát đáp án `apple` sau lần đầu trả lời sai `banana`; lượt 2 độc lập có thể nộp `apple`. Response câu hỏi trước chấm không có correctAnswer. UC032 yêu cầu chữa bài sau chấm, UC022 cho làm lại khi còn lượt. | [8030](https://app.qase.io/case/EAM-8030), [UI sau chấm](ui-evidence/UI_E2E_READING/student-result-after-reload.json), [response trước chấm](ui-evidence/UI_E2E_READING/answers-before-marking.json), [đáp án trước làm lại](ui-evidence/UI_E2E_READING/answer-disclosure-before-retake.json). Muốn giấu tới khi hết lượt cần chốt chính sách mới. |

## Chuỗi xuyên vai trò và lỗi phát hiện thêm

Đã bấm thêm tám lối tắt/KPI Dashboard; actual URL lưu ở [other-dashboard-shortcuts](ui-evidence/UI_NAV_001/other-dashboard-shortcuts.json). Các đích được kiểm là route hợp lệ; không suy từ đó rằng nút Tạo lớp đã mở wizard hoặc mọi hành vi của trang đích đều đạt.

[Admin tạo lớp → chọn giáo viên → thêm học viên → hai vai trò thấy lớp](ui-evidence/UI_CLASS_001/execution.json) chạy qua wizard và picker thật, kiểm persistence rồi reload. Tài khoản được chuẩn bị qua API chỉ là tiền điều kiện; không dùng API thay bước tạo lớp/gán thành viên này.

Bốn luồng [Reading](ui-evidence/UI_E2E_READING/execution.json), [Listening](ui-evidence/UI_E2E_LISTENING/execution.json), [Writing](ui-evidence/UI_E2E_WRITING/execution.json), [Speaking](ui-evidence/UI_E2E_SPEAKING/execution.json) có checkpoint riêng. Chỉ nhận kết luận cho những checkpoint ghi PASSED ở execution tương ứng. Bài viết tải lên bằng UI được giáo viên tải lại và đối chiếu bytes/hash; bài nói dùng WAV fixture qua UI upload và giáo viên phát thật. Luồng này không chứng minh toàn bộ microphone, AI hoặc mọi định dạng tệp đều đạt.

WAV của lượt Speaking đầu là âm tổng hợp để kiểm upload, lưu, tải và playback; không phải dữ liệu đánh giá phát âm. Điểm chấm tay là dữ liệu kiểm thử do test nhập qua UI, không phải kết luận chất lượng phát âm hoặc độ chính xác AI.

Reading/Listening dùng đáp án sai để kiểm auto-score 0 rồi đáp án đúng ở lượt mới. Writing/Speaking dùng điểm chấm tay 7.25/10: UI chuẩn hóa hiển thị 7.3/10, điểm thô vẫn 7.25/10, feedback được kiểm chính xác. Đây là hai biểu diễn riêng, không ép chuỗi 7.25 vào vị trí điểm đã làm tròn.

Lỗi nhất quán dữ liệu: grading chính thức `COMPLETED`, module đã có điểm nhưng parent submission vẫn `SUBMITTED`. Giữ FAIL cuối luồng; không biến thành PASS vì điểm/feedback đúng. Các checkpoint giới hạn cap=2, API từ chối lượt 3, đóng bài và không tạo lượt mới phải đọc riêng trong execution. Đây là lỗi đã quan sát ở đợt trước và tái hiện lại bằng chuỗi UI, không phải một defect mới chỉ do test viết khác.

## Lịch sử procedure và giới hạn kết luận

Đường lần theo code cho từng nhóm phát hiện:

| Nhóm | Source cần đọc khi sửa | Căn cứ expected |
|---|---|---|
| Lối tắt Dashboard | [Dashboard.tsx](../../../frontend/src/pages/Dashboard.tsx), [App.tsx](../../../frontend/src/App.tsx) | SRS-UC004; router thực tế |
| Badge và status filter | [Accounts.tsx](../../../frontend/src/pages/Accounts.tsx), [useUsers.ts](../../../frontend/src/hooks/useUsers.ts), [AdminUserController.java](../../../backend/src/main/java/com/english_hub/core/modules/user/presentation/rest/AdminUserController.java) | SRS-UC004; dữ liệu fixture đa trang |
| Ngày, mã, vòng đời và kho lớp | [AddClass.tsx](../../../frontend/src/pages/AddClass.tsx), [ClassDetails.tsx](../../../frontend/src/pages/ClassDetails.tsx), [UpdateClassRequest.java](../../../backend/src/main/java/com/english_hub/core/modules/classroom/presentation/rest/dto/UpdateClassRequest.java) | SRS-UC008, DEC-CLASS-DATE-ORDER, DEC-CLASS-CODE-POLICY, DEC-CLASS-LIFECYCLE |
| Giáo viên: mã và mật khẩu trống | [AddTeacher.tsx](../../../frontend/src/pages/AddTeacher.tsx) | SRS-UC006; đề xuất policy được giữ riêng |
| Mã học viên | [AddStudent.tsx](../../../frontend/src/pages/AddStudent.tsx), [StudentProfile.java](../../../backend/src/main/java/com/english_hub/core/modules/user/infrastructure/persistence/entity/StudentProfile.java), [V1 migration](../../../backend/src/main/resources/db/migration/V1__init_schema.sql) | DEC-STUDENT-CODE-AUTO, DEC-IDENTITY-EMAIL-USERCODE |
| Email thành viên và nhãn Draft | [TeacherClassProgress.tsx](../../../frontend/src/pages/TeacherClassProgress.tsx) | SRS-UC009/UC011, DEC-ASSIGN-DRAFT-HIDDEN; phản ánh UI của người dùng |
| Cửa sổ nộp | [TeacherCreateAssignment.tsx](../../../frontend/src/pages/TeacherCreateAssignment.tsx), [StudentAssignmentOverview.tsx](../../../frontend/src/pages/StudentAssignmentOverview.tsx) | SRS-UC012/UC022, DEC-ASSIGN-REOPEN |
| Đáp án, kết quả và làm lại | [StudentSubmissionResult.tsx](../../../frontend/src/pages/StudentSubmissionResult.tsx), [SubmissionService.java](../../../backend/src/main/java/com/english_hub/core/modules/submission/application/service/SubmissionService.java) | SRS-UC022/UC032, DEC-ANSWER-CAMELCASE, DEC-STUDENT-GRADE-IDENTITY |

Các ID quyết định và nguồn PM/SRS được tra trong [sổ yêu cầu](../../../test/requirements/README.md), [approved.json](../../../test/requirements/approved.json). Procedure mới: [ui-audit.js](../../../test/selenium/common/flows/ui-audit.js); definition đồng bộ cloud: [ui-audit-manual.json](../../../test/selenium/catalog/ui-audit-manual.json).

Các lượt đầu giữ nguyên kết quả gốc: selector Khóa mơ hồ; hàng thành viên nhầm tên tab; assertion DRAFT lấy nhãn filter; đọc roster trước khi POST xong; dùng tiêu đề Dashboard không có trên trang; gọi endpoint review trước nộp nhận 400; chọn bài nộp theo thứ tự list thay vì ID; đòi audio ẩn phải visible; đòi điểm chuẩn hóa bằng điểm thô. Đây là lỗi/thiếu sót procedure, không được ghi thành lỗi sản phẩm. Các ca tương ứng đã được sửa và chạy lại, không sửa kết quả cũ.

Mã lớp, mã giáo viên, kho lớp, trạng thái hủy và khoảng thời gian nộp vẫn là các đề xuất cần đối chiếu/chốt, đúng lựa chọn của người dùng. Không xóa chức năng hoặc thay quyết định PM trong đợt kiểm thử.

Ma trận `ui-uc-matrix.csv` luôn đủ 35 dòng và tách thiết kế/code/chạy/đạt theo ca bổ sung; không thay ma trận ngữ nghĩa cũ hoặc suy 35 UC đã phủ hết từ 17 case. Điểm Lighthouse Accessibility, tỷ lệ checklist Usability, SonarQube, coverage và CI vẫn giữ riêng theo [NFR.md](NFR.md); không tạo phần trăm chất lượng từ số case PASS ở đây.

## Chạy lại

```powershell
npm --prefix test/selenium run ui:audit:list
npm --prefix test/selenium run ui:audit -- UI_NAV_001 UI_ACC_002
npm --prefix test/selenium run ui:audit -- UI_E2E_READING
npm --prefix test/selenium run ui:audit:report
npm --prefix test/selenium run check
```

Runner chỉ nhắm staging cố định; tạo fixture có journal và cleanup theo sở hữu. Các lớp đã có bài nộp có thể phải giữ ARCHIVED theo API; danh sách ở `ui-audit-history.json`, không tự purge DB. Báo cáo mới bổ sung cùng bộ hiện hành; các kết quả Lighthouse/Sonar/coverage và FAIL/BLOCKED cũ được giữ nguyên.
