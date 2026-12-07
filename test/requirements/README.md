# Sổ yêu cầu đã chốt cho kiểm thử EnglishHub

> Cập nhật 24/11/2026: ưu tiên chốt PM mới về mã học viên STD + 6 chữ số, mã lớp nhập hoặc tự sinh, cột điểm thô và FE-105/PR405. Xem [đối chiếu và nguồn](../../production_artifacts/test_reports/TESTING_DEEP_RETEST_2026-11-24/DOI_CHIEU_CHOT_PM.md). Chốt yêu cầu không đồng nghĩa đã kiểm PASS runtime.

> **Căn cứ SRS mới nhất:** [PDF cuối người dùng chỉ định ngày21/11/2026](FINAL-SRS-2026-11-21.md), SHA-256 `7b2b92db8f68632632afa4e59c05ce0b314bf3bbd397812f4ebeb78e6265bdb2`. UC021 đã bỏ tự nộp hết giờ; UC026 vẫn có cảnh báo tạp âm. Các bản PDF/final_2 và báo cáo phía dưới là nguồn lịch sử nếu khác bản cuối. Giữ các quyết định bổ sung đã chốt ở phần tương ứng.

Cập nhật: 2026-11-20T20:57:31.589844+07:00. Nguồn máy đọc: [approved.json](approved.json). Xem [báo cáo có toàn bộ nguồn](../../production_artifacts/test_reports/APPROVED_REQUIREMENTS_2026-11-20/index.html).

Đã lập chỉ mục 126 issue, 270 PR, 276 thẻ và 827 bình luận Trello. Các source đã đóng do nhầm/không thực hiện được giữ riêng trong kiểm kê, không tự trở thành yêu cầu.

## Quy trình trước khi viết hoặc sửa test

1. Tra ID/UC/chức năng trong approved.json hoặc dùng `node find.mjs <từ khóa>`.
2. Đọc quyết định và nguồn issue/PR/Trello, gồm comment nghiệm thu mới nhất; xác định phiên bản source đang kiểm.
3. Khi sửa lỗi đã được chốt nhưng SRS chưa cập nhật, dùng quyết định đó cho đúng hành vi và phiên bản; không chỉ đọc PDF rồi báo chưa chốt.
4. Gắn `requirementDecisionIds` vào case. Giữ thiếu fixture/procedure là việc triển khai test.
5. Chỉ gửi câu hỏi nghiệp vụ cho những điểm còn mâu thuẫn có bằng chứng sau khi tra lịch sử. Danh sách hiện có ở [PENDING.md](PENDING.md). Kịch bản ngoài yêu cầu giữ exploratory, không tự tạo yêu cầu mới.

## Phân biệt quyết định và trạng thái triển khai

- `DECIDED`: có căn cứ đã chốt; xem ngày, PR merge và phần ghi chú. Không đồng nghĩa deployment hiện tại đã PASS.
- `DECIDED_IMPLEMENTATION_PENDING`: yêu cầu/task đã có nhưng phần triển khai còn chờ.
- `BASELINE_SRS`: nội dung nền final_2; quyết định bổ sung có thể thay phần tương ứng.
- Trạng thái issue CLOSED, thẻ Done hoặc PR MERGED riêng lẻ không thay cho việc đọc nội dung quyết định/closure. Ví dụ issue21 bác expected cũ về logout, issue33 là báo nhầm.
- Local HEAD hiện tại cũ hơn origin/develop/staging. Đọc refs trong approved.json; không đồng nhất kết quả local ngày20/11 với source mới vừa merge.

## Quyết định bổ sung

### DEC-AUTH-EMAIL-SPACE — Đăng nhập: từ chối khoảng trắng đầu/cuối

Email có whitespace đầu hoặc cuối phải trả HTTP 400, không cấp access/refresh token; không tự trim để đăng nhập. Email chuẩn vẫn hoạt động. Phạm vi này không tự đổi casing hoặc khoảng trắng giữa email.

UC: UC001. Trạng thái: DECIDED. Phiên bản: PR270, merge 2205 fb 0; fix 9904761; QA retest 09/11/2026.

- " a@example.com", "a@example.com ", " a@example.com " →400, không token.
- a@example.com + mật khẩu đúng → đăng nhập đúng tài khoản.

Nguồn: [issue:262](https://github.com/hotung9108/EnglishHub/issues/262), [pr:270](https://github.com/hotung9108/EnglishHub/pull/270), [card:I07v8xfI](https://trello.com/c/I07v8xfI)

### DEC-AUTH-CONTENT-TYPE — Login: sai Content-Type trả 415

Thiếu hoặc sai Content-Type của login được xử lý 415, không 500.

UC: UC001. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Thiếu Content-Type hoặc text/plain →415.

Nguồn: [issue:20](https://github.com/hotung9108/EnglishHub/issues/20), [pr:135](https://github.com/hotung9108/EnglishHub/pull/135)

### DEC-LOGOUT-REFRESH — Logout thu hồi refresh token, không đòi access token còn hạn

Quyết định trong issue 21 bác kỳ vọng logout bắt buộc 401 vì access token hết hạn; logout xử lý thu hồi refresh token. Phân biệt với truy cập tài nguyên bảo vệ bằng token hết hạn.

UC: UC002. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Logout với access token hết hạn không tự là bug; kiểm refresh token bị thu hồi.
- GET tài nguyên bảo vệ bằng phiên hết hạn là ca khác.

Nguồn: [issue:21](https://github.com/hotung9108/EnglishHub/issues/21)

### DEC-LOGOUT-NO-TOAST — Đăng xuất không bắt buộc toast

Đăng xuất đúng là đủ; không yêu cầu thông báo thành công.

UC: UC002. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Về login, xóa phiên đúng → không fail chỉ vì thiếu toast.

Nguồn: [user:confirmed](../../production_artifacts/test_reports/APPROVED_REQUIREMENTS_2026-11-20/index.html#source-user-confirmed)

### DEC-NAME-LENGTH — Họ tên 2–50 ký tự

Họ tên tối thiểu 2, tối đa 50 ký tự.

UC: UC003, UC004, UC006, UC007. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Biên 1/2/50/51 ký tự.

Nguồn: [user:confirmed](../../production_artifacts/test_reports/APPROVED_REQUIREMENTS_2026-11-20/index.html#source-user-confirmed)

### DEC-PASSWORD-COMPLEXITY — Mật khẩu tạo/đổi:8 ký tự, chữ hoa và số

Mật khẩu tạo hoặc đổi tối thiểu 8 ký tự, có chữ hoa và chữ số. Không tự thêm ký tự đặc biệt hoặc chữ thường bắt buộc. Câu về trùng mật khẩu được giữ riêng ở PENDING-PASSWORD-COMPARE.

UC: UC003, UC004. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Abcdef 12 đạt phần độ dài/thành phần; thiếu chữ hoa hoặc thiếu số bị từ chối.

Nguồn: [user:confirmed](../../production_artifacts/test_reports/APPROVED_REQUIREMENTS_2026-11-20/index.html#source-user-confirmed), [issue:336](https://github.com/hotung9108/EnglishHub/issues/336)

### DEC-ADMIN-RESET — Admin reset mật khẩu là API thật

Chỉ ADMIN reset; server sinh mật khẩu 16 ký tự, hash BCrypt; mật khẩu mới dùng ngay, mật khẩu cũ và refresh token cũ không còn dùng được. Reset không mở khóa tài khoản; không yêu cầu email gửi mật khẩu.

UC: UC004. Trạng thái: DECIDED. Phiên bản: Merge 45 a 3438, backend contract; UI cần kiểm task FE92 riêng.

- Teacher/Student gọi reset →403; Admin tự reset →400; tài khoản xóa/mất →404.

Nguồn: [pr:335](https://github.com/hotung9108/EnglishHub/pull/335), [card:KLVLfq2Z](https://trello.com/c/KLVLfq2Z)

### DEC-LOCKED-LOGIN — Tài khoản khóa phải nhận lý do tạm khóa

Từ chối tài khoản LOCKED với thông báo phù hợp, không chỉ báo sai mật khẩu cho mọi nguyên nhân.

UC: UC001. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- LOCKED đúng mật khẩu → không đăng nhập, có lý do khóa.

Nguồn: [issue:364](https://github.com/hotung9108/EnglishHub/issues/364), [pr:393](https://github.com/hotung9108/EnglishHub/pull/393)

### DEC-PHONE-VALIDATION — Phone từ chối chuỗi chữ và giữ dữ liệu cũ

Phone abcxyz không được lưu thành công; trả lỗi và không làm mất giá trị hợp lệ trước đó. Không suy tất cả quy tắc phone chỉ từ lỗi sáu chữ cái.

UC: UC003. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Nhập abcxyz → báo lỗi; GET/reload vẫn giữ phone hợp lệ cũ.

Nguồn: [issue:365](https://github.com/hotung9108/EnglishHub/issues/365), [pr:395](https://github.com/hotung9108/EnglishHub/pull/395)

### DEC-PHONE-MAX20 — Phone dài hơn 20 ký tự bị validation

Chuỗi phone quá 20 ký tự phải bị từ chối 400 trước persistence, không gây 500.

UC: UC003. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- 21 ký tự →400, không ghi dở.

Nguồn: [issue:228](https://github.com/hotung9108/EnglishHub/issues/228)

### DEC-ADMIN-ROLE — Tạo ADMIN giữ đúng vai trò

ADMIN là vai trò tạo tài khoản hợp lệ; lựa chọn vai trò ở UI phải khớp payload và dữ liệu đọc lại.

UC: UC004, UC005. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Chọn ADMIN → role ADMIN, không tự thành STUDENT.

Nguồn: [issue:195](https://github.com/hotung9108/EnglishHub/issues/195), [issue:196](https://github.com/hotung9108/EnglishHub/issues/196)

### DEC-CLASS-CAPACITY — Sĩ số lớp tối đa 150

Tối đa 150 học viên/lớp.

UC: UC009. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- 148→149 và 149→150 hợp lệ;150→151 bị chặn, đọc lại vẫn 150.

Nguồn: [user:confirmed](../../production_artifacts/test_reports/APPROVED_REQUIREMENTS_2026-11-20/index.html#source-user-confirmed), [issue:348](https://github.com/hotung9108/EnglishHub/issues/348)

### DEC-CLASS-NAME150 — Tên lớp:151 ký tự bị từ chối

Lịch sử issue 68 đã nghiệm thu từ chối tên lớp 151 ký tự 400. Không nhầm giới hạn tên lớp 150 với tiêu đề bài tập 200.

UC: UC008. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Tên lớp 151 →400.

Nguồn: [issue:68](https://github.com/hotung9108/EnglishHub/issues/68)

### DEC-CLASS-DUPLICATE — Tên lớp trùng bị từ chối

Tạo lớp trùng tên với lớp hiện có bị từ chối 400 theo retest issue 71.

UC: UC008. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Tạo tên QA đã tồn tại →400.

Nguồn: [issue:71](https://github.com/hotung9108/EnglishHub/issues/71)

### DEC-CLASS-LOCKED-TEACHER — Không gán giáo viên LOCKED vào lớp

Tạo/cập nhật có teacherId LOCKED →400 và giữ nguyên lớp; teacher đã xóa/mất profile →404; ACTIVE được gán. Không gửi teacherId trong update không bị quy tắc này chặn nhầm.

UC: UC008. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Gửi lại đúng ID giáo viên hiện tại nhưng đã LOCKED vẫn 400.

Nguồn: [issue:342](https://github.com/hotung9108/EnglishHub/issues/342), [pr:381](https://github.com/hotung9108/EnglishHub/pull/381)

### DEC-CLASS-CHANGE-TEACHER — Đổi giáo viên lớp đã tạo

Admin có thao tác đổi giáo viên phụ trách lớp, hiển thị dữ liệu giáo viên hiện tại và lưu lại lựa chọn hợp lệ.

UC: UC008. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Đổi từGV A sangGV B ACTIVE → đọc lại teacherId B.

Nguồn: [issue:344](https://github.com/hotung9108/EnglishHub/issues/344), [pr:392](https://github.com/hotung9108/EnglishHub/pull/392)

### DEC-CLASS-SCHEDULE — Lịch học được hiển thị từ dữ liệu thật

Theo bản sửa FE100, hiển thị/chỉnh lịch lớp đúng dữ liệu đã lưu; không coi mô tả lịch dạng chuỗi tự nó là lỗi.

UC: UC008. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Mở lớp có lịch → form lịch phản ánh dữ liệu hiện tại.

Nguồn: [issue:345](https://github.com/hotung9108/EnglishHub/issues/345), [pr:392](https://github.com/hotung9108/EnglishHub/pull/392)

### DEC-CLASS-LIFECYCLE — Có đường đóng/mở lớp

Giao diện quản lý lớp phải có thao tác đóng/mở và thể hiện trạng thái đã đổi.

UC: UC008. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Đóng lớp → reload vẫn đóng; mở lại → reload vẫn mở.

Nguồn: [issue:367](https://github.com/hotung9108/EnglishHub/issues/367), [pr:393](https://github.com/hotung9108/EnglishHub/pull/393)

### DEC-ENROLL-PERMISSIONS — Phân quyền quản lý thành viên lớp

Giữ quyết định API lịch sử: quyền đọc/ghi danh theo vai trò và quan hệ với lớp; không coi mọi 403 là lỗi. Teacher không được thao tác quản trị thêm/xóa thành viên nếu contract route không cho phép.

UC: UC009. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Học viên ngoài lớp xem thành viên →403; thao tác thêm/xóa trái quyền →403.

Nguồn: [issue:63](https://github.com/hotung9108/EnglishHub/issues/63), [issue:64](https://github.com/hotung9108/EnglishHub/issues/64), [issue:66](https://github.com/hotung9108/EnglishHub/issues/66), [pr:380](https://github.com/hotung9108/EnglishHub/pull/380)

### DEC-STUDENT-PICKER-PAGING — Tra cứu học viên không giới hạn 100 đầu

Picker/search phải tìm được học viên hợp lệ ngoài 100 bản ghi đầu; có phân trang hoặc tìm đúng qua backend.

UC: UC007, UC009. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Fixture ở sau trang đầu vẫn tìm và chọn đúng được.

Nguồn: [issue:347](https://github.com/hotung9108/EnglishHub/issues/347), [pr:380](https://github.com/hotung9108/EnglishHub/pull/380)

### DEC-STUDENT-TRANSFER — Điều chuyển lớp là luồng đã có

Admin chọn lớp đích hợp lệ và chuyển học viên; cập nhật sĩ số/danh sách hai lớp. Phân biệt việc luồng chuyển hoạt động với giới hạn 150 chưa được retest trong cùng lần.

UC: UC009. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Chuyển A→B: A giảm 1, B tăng 1; không chọn lại lớp hiện tại.

Nguồn: [issue:348](https://github.com/hotung9108/EnglishHub/issues/348), [pr:325](https://github.com/hotung9108/EnglishHub/pull/325)

### DEC-ASSIGN-TITLE200 — Tiêu đề bài tối đa 200

Tiêu đề bắt buộc và tối đa 200 ký tự.

UC: UC012. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- 199/200 hợp lệ;201 bị từ chối, không ghi mất tiêu đề cũ.

Nguồn: [user:confirmed](../../production_artifacts/test_reports/APPROVED_REQUIREMENTS_2026-11-20/index.html#source-user-confirmed), [issue:354](https://github.com/hotung9108/EnglishHub/issues/354)

### DEC-ASSIGN-DRAFT-HIDDEN — Học viên không đọc bài DRAFT

Danh sách/dashboard/chi tiết và route bảo vệ không để học viên xem DRAFT; quyền giáo viên/Admin theo contract.

UC: UC011, UC015. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Student cùng lớp mở URL DRAFT trực tiếp → không thấy nội dung bài.

Nguồn: [pr:322](https://github.com/hotung9108/EnglishHub/pull/322), [doc:docs/features/BE-77-hide-draft-assignments-from-students.md](https://github.com/hotung9108/EnglishHub/blob/ec5f9caed7c86cdba93fd2f7e8e31c2ebace2e3a/docs/features/BE-77-hide-draft-assignments-from-students.md)

### DEC-ASSIGN-REOPEN — CLOSED có thể mở lại với hạn hợp lệ

CLOSED→PUBLISHED được phép khi hạn hiệu lực sau hiện tại và sau openAt; có thể gửi closeAt mới cùng request. Lưu hạn và trạng thái cùng giao dịch; không đổi bài nộp/điểm cũ.

UC: UC013. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Bài CLOSED quá hạn: gửi hạn mới tương lai +PUBLISHED → mở lại; hạn cũ quá khứ →400.

Nguồn: [issue:350](https://github.com/hotung9108/EnglishHub/issues/350), [pr:394](https://github.com/hotung9108/EnglishHub/pull/394), [card:fkBfHScD](https://trello.com/c/fkBfHScD)

### DEC-ATTEMPT-CONFIG — Lượt làm theo bài, không hardcode 3

Dùng maxSubmissions của bài từ API; số lượt còn lại và nút làm lại dựa dữ liệu đó.

UC: UC015, UC022. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Bài cap 2 → không hiển thị cap 3 và không cho lượt 3.

Nguồn: [user:confirmed](../../production_artifacts/test_reports/APPROVED_REQUIREMENTS_2026-11-20/index.html#source-user-confirmed), [issue:173](https://github.com/hotung9108/EnglishHub/issues/173), [pr:141](https://github.com/hotung9108/EnglishHub/pull/141)

### DEC-ATTEMPT-UI-1-10 — UI stepper số lượt 1–10 theo PR390

Bản FE103 dùng stepper min 1/max 10. Đây là giới hạn điều khiển UI của bản sửa, không tự biến thành giới hạn trên backend mọi endpoint.

UC: UC012. Trạng thái: DECIDED. Phiên bản: Áp dụng từ merge 42 b 6682; backend contract tách riêng.

- UI giảm tại 1 hoặc tăng tại 10 không vượt biên; nhập âm/0 nếu tự chuẩn hóa thì kiểm giá trị thực sự gửi/lưu.

Nguồn: [pr:390](https://github.com/hotung9108/EnglishHub/pull/390)

### DEC-ATTEMPT-UPDATE-CAP — Giảm cap không thấp hơn số lượt đã làm

> **ĐÃ BỊ THAY THẾ** bởi DEC-ATTEMPT-LOWER-AFTER-SUBMIT: PM ngày 21/11 cho phép giảm dưới số lượt đã làm, giữ nguyên bài và điểm cũ. Đoạn sau là lịch sử, không dùng làm expected hiện hành.

Khi giảm cap hoặc từ null sang số, cap phải >= số lượt lớn nhất một học viên đã có, tính cả IN_PROGRESS. Giá trị thập phân/số mũ bị từ chối ở PUT theo PR394.

UC: UC012, UC022. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Đã có 2 lượt: giảm cap 1 →400; cap 2 được phép; cap 3 tăng được; payload 1.5 →400, các field khác không ghi dở.

Nguồn: [issue:352](https://github.com/hotung9108/EnglishHub/issues/352), [issue:358](https://github.com/hotung9108/EnglishHub/issues/358), [pr:394](https://github.com/hotung9108/EnglishHub/pull/394), [card:fkBfHScD](https://trello.com/c/fkBfHScD)

### DEC-MODULE-MAX-SCORE — Thang điểm module>=0.01

Create/UpdateModuleRequest.maxScore là số>=0.01; không tự giới hạn cứng 100 hoặc chỉ cho số nguyên. Case variant maximumScore cần ánh xạ sang đúng field maxScore.

UC: UC012. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- -1/0 → từ chối;0.5 hợp lệ về miền số;1000 không tự trở thành lỗi chỉ vì lớn.

Nguồn: [doc:docs/api/EnglishHub_API_docs _v2.md](https://github.com/hotung9108/EnglishHub/blob/ec5f9caed7c86cdba93fd2f7e8e31c2ebace2e3a/docs/api/EnglishHub_API_docs%20_v2.md)

### DEC-QUESTION-SCORE — Điểm câu hỏi>=0

Create/UpdateQuestionRequest.score là số>=0. Không áp nhầm luật maxScore module cho score câu.

UC: UC012. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- -1 → từ chối;0 và 0.5 không bị từ chối chỉ vì miền số;1000 kiểm độc lập quy tắc tổng điểm nếu có nguồn.

Nguồn: [doc:docs/api/EnglishHub_API_docs _v2.md](https://github.com/hotung9108/EnglishHub/blob/ec5f9caed7c86cdba93fd2f7e8e31c2ebace2e3a/docs/api/EnglishHub_API_docs%20_v2.md)

### DEC-QUESTION-CORRECT-ANSWER — Đáp án chuẩn bắt buộc, đúng shape/type

Cấu trúc correctAnswer phải đúng questionType; thiếu/mismatch hoặc null phần tử phải validation 4 xx, không 500. Không tạo bài không đáp án bằng payload sai rồi coi là ca chấm hợp lệ.

UC: UC012, UC027, UC028. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- MULTIPLE_CHOICE dùng options đúng shape; SHORT_ANSWER dùng correctAnswer; thiếu đáp án → validation.

Nguồn: [doc:docs/api/EnglishHub_API_docs _v2.md](https://github.com/hotung9108/EnglishHub/blob/ec5f9caed7c86cdba93fd2f7e8e31c2ebace2e3a/docs/api/EnglishHub_API_docs%20_v2.md), [issue:223](https://github.com/hotung9108/EnglishHub/issues/223), [issue:226](https://github.com/hotung9108/EnglishHub/issues/226)

### DEC-ANSWER-NORMALIZE — Đáp án ngắn: trim và không phân biệt hoa/thường

Quy tắc đã có ở task engine chấm: so khớp đáp án ngắn không phân biệt hoa/thường và trim khoảng trắng. Code merged AnswerTextNormalizer còn NFC và gộp khoảng trắng; giữ dấu câu. Không dùng quy tắc email login cho đáp án.

UC: UC027, UC028. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Đáp án apple: apple, Apple và" apple " cùng khớp; không tự bỏ dấu câu.

Nguồn: [card:oNKuBTI2](https://trello.com/c/oNKuBTI2), [pr:94](https://github.com/hotung9108/EnglishHub/pull/94)

### DEC-ANSWER-CAMELCASE — Response đáp án dùng camelCase

GET submission-module dùng correctAnswer/options[].isCorrect theo contract; trước chấm vẫn ẩn đáp án chuẩn. Không đổi DB chỉ để chuẩn hóa response.

UC: UC027, UC028, UC032. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Không trả correct_answer/is_correct tại đường dẫn contract sau chấm.

Nguồn: [issue:263](https://github.com/hotung9108/EnglishHub/issues/263), [pr:270](https://github.com/hotung9108/EnglishHub/pull/270)

### DEC-GRADING-PRECISION — Điểm thập phân linh hoạt, chuẩn hóa dấu phẩy

Issue 215 đã nghiệm thu step=any; chấp nhận thập phân như 9.25 và chuẩn hóa dấu phẩy thành dấu chấm. Không ép bước 0.5.

UC: UC024. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- 9.25 và 9,25 được xử lý theo cùng giá trị, trong thang điểm hợp lệ.

Nguồn: [issue:215](https://github.com/hotung9108/EnglishHub/issues/215), [pr:287](https://github.com/hotung9108/EnglishHub/pull/287), [card:lI5FRt3U](https://trello.com/c/lI5FRt3U)

### DEC-GRADING-DYNAMIC-SCALE — Điểm chấm theo thang module

Max điểm lấy từ module/snapshot, không hardcode 10 cho tất cả bài.

UC: UC024. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Module 20 điểm:18 hợp lệ;21 vượt thang.

Nguồn: [pr:318](https://github.com/hotung9108/EnglishHub/pull/318), [card:M2O14pG1](https://trello.com/c/M2O14pG1)

### DEC-GRADING-DRAFT — Lưu nháp không hoàn tất chấm

Lưu bản nháp nhận xét vào bộ nhớ local theo module; không gọi hoàn tất chấm, không chuyển COMPLETED. Đọc retest mới hơn mô tả task cũ còn hỏi cần API nháp.

UC: UC024. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Bấm Lưu bản nháp → không có request hoàn tất, reload còn nháp đúng module.

Nguồn: [issue:212](https://github.com/hotung9108/EnglishHub/issues/212), [pr:287](https://github.com/hotung9108/EnglishHub/pull/287), [card:lI5FRt3U](https://trello.com/c/lI5FRt3U)

### DEC-GRADING-FEEDBACK — Nhận xét chính thức được lưu và đọc lại

Sau hoàn tất chấm phải hiển thị nhận xét chính thức đã lưu. Contract finalFeedback là string; chưa có yêu cầu chặn riêng chỉ vì rỗng, không tự bắt buộc giống note chỉnh điểm.

UC: UC024, UC032. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Lưu nhận xétA → mở lại vẫnA; phân biệt nháp với chính thức.

Nguồn: [issue:151](https://github.com/hotung9108/EnglishHub/issues/151), [doc:docs/api/EnglishHub_API_docs_eng.md](https://github.com/hotung9108/EnglishHub/blob/ec5f9caed7c86cdba93fd2f7e8e31c2ebace2e3a/docs/api/EnglishHub_API_docs_eng.md)

### DEC-GRADE-ADJUST-AUDIT — Sửa điểm có lý do và lịch sử

Luồng điều chỉnh điểm có note/lý do bắt buộc và cập nhật audit; phân biệt lý do điều chỉnh với nhận xét bài thông thường.

UC: UC030. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Điều chỉnh điểm không có lý do bị chặn; có lý do → lưu và có lịch sử đúng bài.

Nguồn: [pr:328](https://github.com/hotung9108/EnglishHub/pull/328), [pr:332](https://github.com/hotung9108/EnglishHub/pull/332)

### DEC-REVIEW-PRESUBMIT — Review trước nộp đã được duyệt và triển khai

Có tổng hợp tiến độ module/câu đã làm chưa làm; quay lại sửa và xác nhận nộp toàn bộ. Không dùng lịch sử sau nộp thay ca review trước nộp.

UC: UC020, UC021. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Hai module: xem lại khi parent IN_PROGRESS; quay lại sửa; chưa tự hoàn tất bài.

Nguồn: [issue:359](https://github.com/hotung9108/EnglishHub/issues/359), [pr:332](https://github.com/hotung9108/EnglishHub/pull/332), [pr:387](https://github.com/hotung9108/EnglishHub/pull/387), [card:tber9Vpp](https://trello.com/c/tber9Vpp)

### DEC-SUBMIT-MODULE-ONLY — Nộp module không tự nộp toàn bài

Nộp một module giữ parent IN_PROGRESS, trở về overview; cho review/sửa module, kể cả nghe lại/ghi lại Speaking.

UC: UC016, UC017, UC018, UC019, UC021. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Nộp Reading trong bàiReading+Writing → Writing vẫn làm được, parent chưa hoàn tất.

Nguồn: [issue:355](https://github.com/hotung9108/EnglishHub/issues/355), [pr:387](https://github.com/hotung9108/EnglishHub/pull/387)

### DEC-FINAL-SUBMIT-CONFIRM — Nộp toàn bộ có xác nhận/Hủy

Tại overview, nộp cuối có hộp thoại xác nhận; Hủy giữ lượt đang làm, xác nhận mới chốt bài.

UC: UC021. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Một module hay nhiều module đều không bỏ qua bước xác nhận nộp toàn bộ.

Nguồn: [issue:371](https://github.com/hotung9108/EnglishHub/issues/371), [pr:387](https://github.com/hotung9108/EnglishHub/pull/387)

### DEC-SUBMIT-ERROR — Không báo thành công khi submit lỗi

Submit module hoặc final submit lỗi thì không báo hoàn thành, không xóa nháp hoặc tạo kết quả giả.

UC: UC021. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- API 400/500 ở module/final → báo lỗi và giữ nội dung để sửa/thử lại.

Nguồn: [issue:184](https://github.com/hotung9108/EnglishHub/issues/184), [issue:207](https://github.com/hotung9108/EnglishHub/issues/207), [issue:208](https://github.com/hotung9108/EnglishHub/issues/208)

### DEC-WRITING-TEXT-PERSIST — Nội dung Writing phải được lưu

Nộp text-only không làm mất bài luận; đọc lại đúng văn bản của học viên.

UC: UC016. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Nộp đoạnA → reload/result/backend đọc lại cóA.

Nguồn: [issue:174](https://github.com/hotung9108/EnglishHub/issues/174), [issue:205](https://github.com/hotung9108/EnglishHub/issues/205)

### DEC-WRITING-DOCUMENT-PERSIST — Tệp Writing được lưu và đọc được

Upload thành công phải gắn storageKey với bài nộp, xem/tải lại đúng tệp. Không báo upload/nộp thành công nếu không lưu.

UC: UC016. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Nộp DOCX/PDF hợp lệ → bài có document storageKey và tải đúng tệp.

Nguồn: [issue:175](https://github.com/hotung9108/EnglishHub/issues/175), [pr:301](https://github.com/hotung9108/EnglishHub/pull/301), [pr:308](https://github.com/hotung9108/EnglishHub/pull/308)

### DEC-SPEAKING-AUDIO-PERSIST — Bản ghi âm được gắn vào đúng bài

Chỉ cho nộp khi có bản ghi/tệp audio hợp lệ; lưu audioStorageKey và phát lại được, kể cả lúc bản ghi chưa stop phải xử lý đúng.

UC: UC017. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Nộp bản ghi→ giáo viên/học viên nghe đúng audio; chưa có audio không cho hoàn tất.

Nguồn: [issue:176](https://github.com/hotung9108/EnglishHub/issues/176), [issue:183](https://github.com/hotung9108/EnglishHub/issues/183), [pr:274](https://github.com/hotung9108/EnglishHub/pull/274)

### DEC-QUIZ-RENDER — Trắc nghiệm hiển thị nội dung và ID thật

Hiển thị nội dung options, không chỉA/B/C/D; SHORT_ANSWER dùng ô nhập. Payload dùng questionId/optionId thật, không ánh xạA→1 tùy ý.

UC: UC018, UC019. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Option cóID 42 vẫn gửi 42; SHORT_ANSWER không hiện options giả.

Nguồn: [issue:177](https://github.com/hotung9108/EnglishHub/issues/177), [issue:182](https://github.com/hotung9108/EnglishHub/issues/182), [pr:268](https://github.com/hotung9108/EnglishHub/pull/268)

### DEC-READING-EDIT-NO-LOSS — Gõ lựa chọn không mất ký tự

Sửa Reading option giữ nguyên nội dung người dùng nhập và dữ liệu lưu.

UC: UC012. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Gõapple → không thànhpple khi UI rerender; đọc lại vẫnapple.

Nguồn: [issue:370](https://github.com/hotung9108/EnglishHub/issues/370), [pr:390](https://github.com/hotung9108/EnglishHub/pull/390)

### DEC-STUDENT-GRADE-IDENTITY — Điểm/kết quả dùng đúng bài nộp và trạng thái

Không nhầm submissionId với assignmentId; bài đã chấm xuất hiện đúng tab/trạng thái/điểm chính thức.

UC: UC023, UC029, UC031, UC032. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Cùng assignment nhiềuattempt → mở đúng submission đã chọn.

Nguồn: [issue:178](https://github.com/hotung9108/EnglishHub/issues/178), [issue:185](https://github.com/hotung9108/EnglishHub/issues/185), [issue:186](https://github.com/hotung9108/EnglishHub/issues/186)

### DEC-APPROVED-ANNOTATIONS — Học viên xem annotation đã được duyệt

Học viên đọc bài chữa qua API được phép; không gọi route ai-suggestion chỉ dành Teacher để thay dữ liệu chữa đã duyệt.

UC: UC032. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- AnnotationACCEPTED hiển thị; annotationREJECTED không bị đưa thành nhận xét chính thức.

Nguồn: [issue:233](https://github.com/hotung9108/EnglishHub/issues/233), [pr:282](https://github.com/hotung9108/EnglishHub/pull/282)

### DEC-ACCOUNT-SEARCH — Danh sách admin tìm được dữ liệu thật

Tài khoản/học viên mới có API record phải tìm được trên UI đúng vai trò và danh tính; không tải nhầm hồ sơ người khác.

UC: UC004, UC007. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Tìm emailfixture → đúngID; mở hồ sơ cùngID đã chọn.

Nguồn: [issue:189](https://github.com/hotung9108/EnglishHub/issues/189), [issue:190](https://github.com/hotung9108/EnglishHub/issues/190), [issue:191](https://github.com/hotung9108/EnglishHub/issues/191)

### DEC-REPORT-FILTER — Báo cáo lọc đúng lớp

Chọn lớp nào thì dữ liệu báo cáo đúng lớp đó, không giữ dữ liệu lớp khác như kết quả lọc mới.

UC: UC035. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- ChọnA→ rowsA; đổiB→ rowsB hoặc empty thật.

Nguồn: [issue:193](https://github.com/hotung9108/EnglishHub/issues/193)

### DEC-ERROR-NOT-EMPTY — Phân biệt lỗi tải/quyền với danh sách rỗng

HTTP 403/lỗi tải phải hiện lỗi phù hợp, không báo lớp chưa có bài hay không có dữ liệu thành công.

UC: UC011, UC035, USA06. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- API 403 → thông báo quyền, không dùng empty state.

Nguồn: [issue:192](https://github.com/hotung9108/EnglishHub/issues/192), [issue:375](https://github.com/hotung9108/EnglishHub/issues/375)

### DEC-STUDENT-ANALYTICS — Student xem analytics của chính mình

Học viên xem dữ liệu chính mình; không có bài chấm thì empty/giới hạn dữ liệu, không bị từ chối quyền một cách sai.

UC: UC031. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Student có điểm→ xem skill/timeline; chưa có điểm→ hướng dẫn thiếu dữ liệu.

Nguồn: [issue:373](https://github.com/hotung9108/EnglishHub/issues/373), [pr:395](https://github.com/hotung9108/EnglishHub/pull/395)

### DEC-AI-PERSISTED-RESULT — AI async chỉ hoàn tất theo kết quả thật

HTTP 202 là nhận job. UI polling/cập nhật điểm và transcript khi kết quả persisted; không dùng timer 3.5 s để tự báo AI đã xong.

UC: UC025, UC026. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Job còn chạy → pending; API có kết quả hoàn tất → UI cập nhật không cần reload.

Nguồn: [issue:379](https://github.com/hotung9108/EnglishHub/issues/379), [pr:390](https://github.com/hotung9108/EnglishHub/pull/390)

### DEC-AI-NO-FAKE-FALLBACK — Thiếu key với MOCK_MODE=false trả lỗi

AI Service không tự trả điểm mock như kết quả thật khi thiếuAPIkey và MOCK_MODE=false; báo 503 để giáo viên xử lý/chấm tay.

UC: UC025, UC026. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Bỏ key ở môi trường test, mock=false →503; không lưu điểm giả.

Nguồn: [pr:313](https://github.com/hotung9108/EnglishHub/pull/313), [doc:docs/features/BE-76-prevent-mock-fallback-without-key.md](https://github.com/hotung9108/EnglishHub/blob/ec5f9caed7c86cdba93fd2f7e8e31c2ebace2e3a/docs/features/BE-76-prevent-mock-fallback-without-key.md)

### DEC-AI-WRITING20 — AI Writing ít nhất 20 từ

Phần AI dùng ngưỡng 20 từ; có chữ nhưng dưới 20 bị từ chối 422 theo contract AI nội bộ. Đừng suy quy tắc nộp bài từ bản 16/11 nếu đang kiểm bản sau FE102.

UC: UC025. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- 19 từ→không chấmAI;20/21→đủ phần độ dài.

Nguồn: [user:confirmed](../../production_artifacts/test_reports/APPROVED_REQUIREMENTS_2026-11-20/index.html#source-user-confirmed), [issue:361](https://github.com/hotung9108/EnglishHub/issues/361), [pr:301](https://github.com/hotung9108/EnglishHub/pull/301)

Điều kiện nộp text đã có quyết định mới DEC-WRITING-SUBMIT 20; hai lớp kiểm tra riêng.

### DEC-AI-DOC-EMPTY — AI trả 400 khi trích xuất tài liệu trắng

PDF/DOCX trích xuất text rỗng trả 400; có chữ nhưng dưới 20 trả 422. Không đổi thành điểm mẫu.

UC: UC025. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- PDF trắng→400; DOCX 19 từ→422.

Nguồn: [pr:301](https://github.com/hotung9108/EnglishHub/pull/301)

### DEC-AI-DOC-10MIB — AI documentUrl giới hạn 10 MiB

Tài liệu Writing AI tải qua documentUrl tối đa 10 MiB=10.485.760 bytes; vượt trả 413 DOCUMENT_TOO_LARGE. Đây không phải giới hạn audio Speaking.

UC: UC025. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- 10 MiB+1→413; lưu ý bytes body sau giải nén.

Nguồn: [pr:301](https://github.com/hotung9108/EnglishHub/pull/301)

### DEC-WRITING-SUBMIT20 — FE102: text Writing dưới 20 bị chặn trước nộp

Bản sửa FE102/PR389 chặn nộp text-only dưới 20 từ;>=20 được tiếp tục nếu các điều kiện khác hợp lệ. Khi có tệp hợp lệ, không áp cứng wordCount của ô text lên luồng tệp.

UC: UC016. Trạng thái: DECIDED. Phiên bản: Từ PR389 mergec 959 bdc 20/11/2026; promoted quaPR 396; task Testing, chưa có QA retest mới trong nguồn.

- Text 19→chặn với lý do;20/21→được tiếp tục.
- Có PDF/DOCX hợp lệ và ô text rỗng không tự bị chặn chỉ vì wordCount ô text=0.

Nguồn: [pr:389](https://github.com/hotung9108/EnglishHub/pull/389), [pr:396](https://github.com/hotung9108/EnglishHub/pull/396), [card:NUwfwIzi](https://trello.com/c/NUwfwIzi)

Quyết định triển khai mới hơn mệnh đềAI-only ngày 16/11; không dùng bản cũ làm expected cho source sau merge.

Chi tiết định dạng/min bytes/file cap còn ở các mục cần chốt do nguồn mâu thuẫn.

### DEC-UPLOAD-EMPTY — FE102 chặn tệp 0 byte

Tệp bài viết 0 bytes bị chặn ở UI, không tải lên/nộp như tệp hợp lệ.

UC: UC016. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- File 0 byte→lỗi và không upload.

Nguồn: [pr:389](https://github.com/hotung9108/EnglishHub/pull/389), [card:NUwfwIzi](https://trello.com/c/NUwfwIzi)

### DEC-SPEAKING-UPLOAD25 — Speaking nhận audio có sẵn<=25 MiB

FE91 cho chọn audio ghi sẵn bên cạnh mic, định dạngmp 3/wav/m 4 a và giới hạn 25 MB trong task, code cụ thể 25*1024*1024.

UC: UC017. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- 25 MiB+1 bị chặn; file audio hợp lệ trong giới hạn được upload và nghe lại.

Nguồn: [pr:329](https://github.com/hotung9108/EnglishHub/pull/329), [card:pJb2Pwc7](https://trello.com/c/pJb2Pwc7)

### DEC-MULTIPART10 — TaskBE 90 đã chỉ định multipart 10 MiB

TaskBE 90 chỉ định Spring multipart 10 MiB=10.485.760 bytes và xử lý FILE_TOO_LARGE/413. Task Ongoing: yêu cầu có rồi nhưng chưa được coi đã triển khai. Không áp ngưỡng này sang direct presignedPUT khi chưa có quyết định cùng phạm vi.

UC: UC012, UC016, UC017. Trạng thái: DECIDED_IMPLEMENTATION_PENDING. Phiên bản: Theo nguồn và phiên bản liên kết.

- Multipart vượt 10 MiB→lỗi phù hợp theo task; không dùng rule này kết luận S 3 directupload đã được bảo vệ.

Nguồn: [card:dFQtgh3Y](https://trello.com/c/dFQtgh3Y)

Task chưa có PR merged trong snapshot này.

### DEC-PRESIGNED-AUDIO — Audio Listening/Speaking dùng signed URL

Phát audio private qua presigned GET; giáo viên upload Listening và học viên upload bài dùng flow request URL→PUTS 3→confirm. Không dùng URL/s 3-upload tự nối cho private bucket.

UC: UC017, UC019, UC024, UC032. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Content-TypePUT khớp MIME đã ký; URLhết hạn yêu cầu URLmới.

Nguồn: [pr:311](https://github.com/hotung9108/EnglishHub/pull/311), [doc:docs/api/file-upload-guide-module-audio-and-submission-files.md](https://github.com/hotung9108/EnglishHub/blob/ec5f9caed7c86cdba93fd2f7e8e31c2ebace2e3a/docs/api/file-upload-guide-module-audio-and-submission-files.md), [doc:docs/features/FE-76-listening-prompt-and-speaking-submission-audio.md](https://github.com/hotung9108/EnglishHub/blob/ec5f9caed7c86cdba93fd2f7e8e31c2ebace2e3a/docs/features/FE-76-listening-prompt-and-speaking-submission-audio.md)

### DEC-FILE-DOWNLOAD — Giáo viên/học viên tải đúng tệp bài làm

Có thao tác tải tài liệu/audio đúng bài và dùng download URL được phép.

UC: UC024, UC032. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Nút tải→file đúng nội dung/loại, không 403 do nốiURL nội bộ.

Nguồn: [pr:310](https://github.com/hotung9108/EnglishHub/pull/310), [doc:docs/features/FE-79-download-student-submission-files.md](https://github.com/hotung9108/EnglishHub/blob/ec5f9caed7c86cdba93fd2f7e8e31c2ebace2e3a/docs/features/FE-79-download-student-submission-files.md)

### DEC-LISTEN-UNLIMITED — Không giới hạn lượt nghe

Không giới hạn số lần nghe bàiNghe; không giữ một ca fail chỉ vì nghe quáN lần vẫn được.

UC: UC019. Trạng thái: DECIDED. Phiên bản: Theo nguồn và phiên bản liên kết.

- Nghe lại nhiều lần vẫn được trong điều kiện bài hợp lệ.

Nguồn: [user:confirmed](../../production_artifacts/test_reports/APPROVED_REQUIREMENTS_2026-11-20/index.html#source-user-confirmed), [issue:354](https://github.com/hotung9108/EnglishHub/issues/354)

### DEC-OVERALL-EQUAL-WEIGHT — Điểm tổng hợp trung bình đều tỷ lệ kỹ năng

Mỗi kỹ năng quy về cùng thang rồi lấy trung bình đều. Overallthang 10 làm tròn 1 sốHALF_UP ở cuối; thiếu kỹ năng dùng số kỹ năng có dữ liệu và limitedData/missingSkills. Timeline giữ tỷ lệ% cùng phương pháp, không cộng điểm thô rồi chia tổngmax nếu trọng số các kỹ năng khác nhau.

UC: UC031, UC033. Trạng thái: DECIDED. Phiên bản: Merge 53 f 895 a; task Testing; không đồng nghĩa kết quả staging lần cũ đã đúng.

- W 18/20,S 8/10,R 6/10,L 4/10 → tỷ lệ 90,80,60,40; trung bình 67.50%; overall 6.8/10, không 72%.

Nguồn: [issue:362](https://github.com/hotung9108/EnglishHub/issues/362), [pr:391](https://github.com/hotung9108/EnglishHub/pull/391), [card:zzgibM4d](https://trello.com/c/zzgibM4d)

## Quyết định mới nhất — 20/11/2026

[Nguyên tắc đã chốt](CONFIRMED-2026-11-20.md). Quyết định này ưu tiên hơn phần lịch sử mâu thuẫn ở trên. Không còn 5 câu hỏi chờ chốt.

### DEC-WRITING-STUDENT-FILE-CAP — Writing học viên tối đa 10 MB

Tệp Writing học viên tối đa 10.000.000 byte; đúng ngưỡng được nhận, vượt 1 byte bị từ chối.

### DEC-WRITING-FILE-FORMATS — Writing nhận TXT/DOC/PDF/DOCX

Hỗ trợ TXT, DOC, PDF, DOCX; từ chối định dạng ngoài danh sách. Không lẫn TXT người dùng chọn với essay.txt tự sinh.

### DEC-WRITING-DOCUMENT-WORDS — PDF/DOCX phải có hơn 20 từ

Trích nội dung PDF/DOCX và yêu cầu >20 từ. Tệp rỗng, chỉ có ảnh không trích được chữ, 19 hoặc 20 từ bị từ chối; 21 từ đạt điều kiện nội dung. Không dùng >1 KB làm điều kiện thay thế.

### DEC-PASSWORD-NO-REUSE — Mật khẩu mới khác mật khẩu cũ

Từ chối đổi mật khẩu khi mật khẩu mới trùng mật khẩu cũ; giữ nguyên thông tin đăng nhập. Ô xác nhận phải khớp mật khẩu mới.

### DEC-TEACHER-LISTENING-FILE-CAP — Audio Listening giáo viên tối đa 50 MB

Audio giáo viên tối đa 50.000.000 byte qua presigned PUT; đúng ngưỡng được nhận, vượt 1 byte bị từ chối. Không áp dụng ngưỡng 10 MB của học viên.

## Lượt kiểm thử hoàn tất sau khi sửa test

Catalog351 ca; kết quả {'PASSED': 293, 'FAILED': 47, 'BLOCKED': 5, 'SKIPPED': 6}. 15 ca tệp Writing đã tự động hóa và chạy thật; có2 ca menu bổ sung. Xem [kết quả và lý do BLOCKED](BLOCKED-STATUS.md). Không còn lý do thiếu quyết định cho5 điểm người dùng đã chốt.

> Đính chính sau khi đọc lại file gốc: CLS_003 đã được chốt; ngoại lệ DO_017/GRD_012 chưa đủ nguồn kiểm chứng. Xem [rà lại BLOCKED/SKIPPED](SKIP-BLOCKED-REAUDIT-2026-11-20.md). Chưa chạy lại sau đính chính.

> Quyết định mới: DO_023 đã được người dùng chốt Chờ chấm/Đang chấm là một trạng thái (DEC-SUBMISSION-PENDING-LABEL). Đã sửa expected và procedure; xem lượt chạy riêng sau quyết định, không thay kết quả cũ.


## Bổ sung PM ngày 21/11/2026

Đã đọc trực tiếp các bình luận PM từ GitHub. Xem [8 nhóm quyết định và nguồn comment](PM-DECISIONS-2026-11-21.md). Bình luận PM mới thay phần expected cũ tương ứng; DO_023 vẫn theo quyết định người dùng. Các yêu cầu upload/mật khẩu mới nhất vẫn giữ. Điểm chính thang 10 là quy tắc hiển thị, không tự đổi maxScore module thành 10.

Bộ Selenium hiện có 361 ca, bổ sung 10 ca từ PM; không phải cả361 vừa chạy lại. [16 tình huống manual bổ sung](../manual/pm-decisions-2026-11-21/README.md) đang NOT_RUN, không được tính PASS.


Bàn giao cập nhật theo PM ngày 21/11/2026: [báo cáo và hướng dẫn](../../production_artifacts/test_reports/PM_HANDOFF_2026-11-21/index.html). Catalog361ca; kiểm lại17ca liên quan:7PASS/10FAILED;16manual NOT_RUN. Không thay số liệu của lượt full-suite lịch sử.


> Nguồn mới nhất: [PDF cuối chốt21/11 và đối chiếu](FINAL-SRS-2026-11-21.md). Bản mới đã bỏ timer tự nộp ởUC021; GRD_012 vẫn bắt buộc và đã khôi phục procedure. Các đoạn mâu thuẫn phía trên là lịch sử.


## Lượt đầy đủ đã hoàn tất

[361/361mã theo SRS cuối](../../production_artifacts/test_reports/FINAL_SRS_STAGING_2026-11-21/index.html):301PASS,53FAILED,3BLOCKED,4SKIPPED. SCR_002 kiểm lại sau sửa locator; chỉ một file procedure đổi so lượt đầy đủ.41/41kiểm tra nội bộ đạt. Cleanup1203DELETEDquaAPI/4ARCHIVED,0lỗi. [Lý do BLOCKED/SKIPPED hiện hành](BLOCKED-STATUS.md).

## Quyết định bổ sung ngày 04/12/2026 (Q8, Q9, Q7)

### DEC-EMPTY-DRAFT-UI-ONLY — Q8: Chỉ UI chặn xuất bản bài nháp rỗng

UI phải chặn công bố bài nháp chưa có module và giữ trạng thái `DRAFT` sau reload; API riêng cho phép `PUBLISHED` được ghi rõ là giới hạn đã chấp nhận. Nguồn: [issue:481#issuecomment-7399880481](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7399880481).

### DEC-PARENT-SUBMISSION-STATUS-OBSERVATIONAL — Q9: Trạng thái submission cha chỉ quan sát

Không bắt buộc ép `submission.status` của bản ghi cha sang `GRADED` sau khi giáo viên hoàn tất chấm điểm. Ca kiểm thử đạt khi `module.grading.status === 'COMPLETED'`, đúng định danh, điểm và nhận xét hiển thị chính xác sau reload; giá trị `submission.status` (`SUBMITTED` hoặc `GRADED`) được lưu làm bằng chứng quan sát (`parent-status-observation-480`). Giữ nguyên lịch sử FAIL/BLOCKED cũ. Nguồn: [issue:480#issuecomment-7405796391](https://github.com/hotung9108/EnglishHub/issues/480#issuecomment-7405796391).

### DEC-LISTENING-ALL-BLANK-NO-SUBMIT — Q7: Bỏ trống toàn bộ Listening chỉ cảnh báo, không cho nộp

Khi học viên chưa trả lời bất kỳ câu nào (`0/N`) ở phần Nghe (`UC019`), hệ thống chỉ hiển thị hộp thoại cảnh báo và **không cho phép nộp bài** (`IN_PROGRESS`, `submittedAt = null`). Nguồn: [issue:481#issuecomment-7405796929](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7405796929).

## Cập nhật đồng bộ Qase TMS & Minh bạch Kiểm thử ngày 07/12/2026

- **Catalog Selenium hiện hành:** `561` mã kiểm thử (`449` mã thực thi đa thiết bị PC/Tablet/Mobile trên Staging PR `#490` = `1.347` lượt chạy; `4` mã ngoài phạm vi; `16` kịch bản manual tại `test/manual/pm-decisions-2026-11-21/` giữ trạng thái `NOT_RUN`).
- **Đồng bộ Qase Cloud (`EAM`):** Đã đẩy kết quả thực thi thực tế lên `Run #66` (Automated Unit/Integration: `2.319` ca Vitest + Node API + JUnit 5 + Pytest) và `Run #67` (Multi-Device 35-UC Selenium & Suite `#320`: `452` ca), chuyển toàn bộ `[ARCHIVE]` sang `Deprecated`, kích hoạt `396` ca đang dùng ở `#191` sang `Actual`, và đồng bộ `37` Defects (`30 Resolved`, `5 Invalid`, `2 Open: #36, #37`).
- **Các xung đột chờ PM chốt:** `FE-83` (`.xlsx` vs `.csv`) và `BE-90` (Spring Multipart `413` vs S3 Presigned URL) trong `PENDING.md` đã được tổng hợp vào hồ sơ bàn giao PM `production_artifacts/pm_handoff/PM_PROJECT_TRANSPARENCY_AND_FAKE_DOD_REPORT_20261207.md`.
