# Kiểm thử giao diện có người kiểm đọc từng checkpoint — 03/12/2026

Phạm vi người dùng chốt: E2E Teacher → Student trước (Reading rồi mở rộng bốn kỹ năng), sau đó Admin. Selenium mở Chrome có giao diện; reviewer đọc DOM, request và ảnh rồi mới tiếp tục. Đây là kiểm thử khám phá có công cụ điều khiển UI, không phải lượt thao tác thủ công do người dùng thực hiện.

Môi trường staging thật; asset FE `/assets/index-0EoMi4FA.js`; SHA triển khai chưa xác minh. GitHub PR484 còn OPEN, không suy rằng các sửa đổi trong PR đã có trên staging. Không sửa sản phẩm, không ghi GitHub/Qase trong lượt này.

## Lượt chuẩn bị và procedure

- Run `2026-12-03T07-09-03-316Z`: dừng có kiểm soát trước lưu bài vì native typing có bước Backspace khiến số lượt cần nhập2 thành12. Chưa xác định đây là lỗi sản phẩm; thay cách gõ thành Ctrl+A rồi gõ giá trị trực tiếp và kiểm actual. Cleanup0lỗi, không còn fixture giữ lại.
- Run `2026-12-03T07-10-56-447Z`: native typing giữ đúng2. Teacher tạo bài Reading2270/module2348 qua UI, thang10, đáp án apple, giới hạn2; lưu DRAFT và đọc lại chính xác. Lớp801 và tài khoản tổng hợp được chuẩn bị qua API, không gọi bước chuẩn bị đó là tạo lớp quaUI.

## EXP-001 — Overview giả khi không có quyền đọc bài

**Phân loại:** sai lệch UI/error-state đã tái hiện và thiếu assertion của test cũ; chưa có bằng chứng vượt quyền hoặc lộ nội dung bài.

1. Teacher tạo Reading DRAFT2270 bằngUI.
2. Student cùng lớp tìm trên danh sách: không thấy bài.
3. Student mở URL `/student/assignments/2270/overview`: GET bài trả403, không trả title/instructions thật.
4. UI vẫn hiện “Bài tập2270”, **Writing**, **Đang mở nhận bài**, tối đa1lượt và nút **Bắt đầu làm bài(Lần1)** bật.
5. Reviewer bấm nút thật: POST `/assignments/2270/submissions` trả400, thông báo “Không thể bắt đầu làm bài tập này lúc này.” Nút trở về trạng thái có thể bấm, thông tin giả vẫn hiện.
6. Bấm “Thử lại”; GET submissions mới lúc07:13:58.749Z vẫn `data=[]`, `pagination.total=0`. Không thấy submission mới trong lần kiểm này.

**Expected có nguồn:** DEC-ASSIGN-DRAFT-HIDDEN/PR322 không cho Student đọc nháp; USA-02/03 yêu cầu phản hồi/điều hướng đúng. Các expected error-state đã chốt tại issue192 và213 hỗ trợ nguyên tắc không biến lỗi quyền/tải thành dữ liệu thành công giả. Chưa tìm issue GitHub trùng chính xác.

**Bằng chứng:** thư mục run thứ hai, `UI_E2E_READING-review-005.json/png`, `review-click-6.json/png`, `review-extra-7.json/png`, `review-click-8.json/png`. Source local `StudentAssignmentOverview.tsx:99` có nhánh fallback khi request thất bại gán statusPUBLISHED/moduleWRITING; đây là nguồn đối chiếu, chưa chứng minh SHA triển khai.

**Giới hạn/việc tiếp:** kiểm reload, Student ngoài lớp, ID không tồn tại; thêm assertion error-state/CTA vào case riêng. Checkpoint cũ PASSED chỉ chứng minh không lộ nội dung và API từ chối, không chứng minh UI từ chối được trình bày đúng. Chưa đăng issue mới hoặc đổi kết quả lịch sử.

**Bổ sung cùng run:** sau khi Teacher công bố, phiên Student ngoài lớp cũng bị API từ chối và có tổng quan giả tương tự (`UI_E2E_READING/outsider-denied.json`). Đây là phiên độc lập thứ hai của cùng sai lệch. Chưa kiểm ID không tồn tại hoặc reload riêng cho nhánh403.

## Reading — checkpoint đã quan sát

- Số lượt nhập qua bàn phím đúng2; create UI lưu bài2270/module2348, đúng lớp801 và thang10.
- DRAFT không xuất hiện danh sách Student, API đọc từ chối. Error-state UI sai như EXP-001; không gọi checkpoint này là PASS toàn diện.
- Công bố bằngUI: Student trong lớp thấy đúng title/Reading/max2; Student ngoài lớp không đọc được nội dung.
- Reviewer bắt đầu lượt1677 rồi bấm nộp khi đáp án còn rỗng: toast “Vui lòng trả lời ít nhất một câu hỏi trước khi nộp phần thi này.” Không có POST nộp module trong network tại checkpoint. Ảnh `review-click-14.png`; đây mới là trường hợp tất cả câu rỗng của fixture1câu, chưa đại diện nhánh còn vài câu bỏ trống.
- Trả lời banana, nộp quaUI; Teacher đọc đúng câu trả lời và grading AUTO COMPLETED,0/10. Student xem kết quả và reload vẫn0/10, nhãn ĐÃ CHẤM ĐIỂM/LẦN NỘP1, đáp án chính xác apple.
- Readback `parent-status-after-grade.json`: parentSUBMITTED; module1757 GRADED; gradingCOMPLETED/finalScore0/maxScore10. Không dùng enumcha làm expected chưa có nguồn (#480).
- Đã tiếp tục: lượt2 là submission1678/module1758, ô trả lời ban đầu trống; nhập apple, kết quả10/10. Lượt1 giữ banana/0đ và submittedAt cũ. `two-independent-attempts.json`, `retake-initial-state.json`, `review-extra-19.json/png`.
- Sau2lượt, overview hiển thị10/10, đủ2hàng0 và10đ, báo hết lượt; POST lượt3 trả400, tập ID submission không đổi (`attempt-cap-server.json`, checkpoint21). Nút Làm lại bài trên trang kết quả vẫn bật nhưng chỉ điều hướng về overview đã chặn; chưa coi đó là vượt cap.
- Teacher đóng bài quaUI; Student cùng lớp chưa từng làm thấy nút bị vô hiệu hóa, thông báo đã đóng; server từ chối và không tạo dữ liệu (checkpoint22/closed-server-denial.json).
- Runner kết thúc BLOCKED riêng ở oracle parentGRADED/#480, không phủ nhận các checkpoint nghiệp vụ đã kiểm hoặc đổi FAIL cũ. Chưa kết luận toàn bộUC hoặc4kỹnăng đạt.

## Mở rộng Listening / Writing / Speaking

Run `2026-12-03T07-47-11-552Z`, lớp fixture803, Teacher7149, Student7150, Student ngoài lớp7155 và Student cùng lớp chưa làm7152. Tạo nháp/công bố/nộp/chấm/đóng bằngUI; lớp và tài khoản chuẩn bị quaAPI.

| Kỹ năng | Bài / module | Lượt1 → lượt2 | Đối chiếu thực tế |
|---|---|---|---|
| Listening | 2271 /2349 |1679 →1680|Audio mẫu3giây phát qua nút UI; banana0/10 →apple10/10; ô lượt2 trống, đáp án cũ còn; cap2 và CLOSED chặn UI/server|
| Writing |2272 /2350|1681 →1682|Lượt1 tải tệp txt quaUI; giáo viên tải đúng3727bytes, SHA256 de72462beab38f8d8105a23ac71312822bc8b8611c274f9a8ddd622785a37cb8; chấm7.25/10 + lời phê; Student reload thấy7.3/10 và điểm thô7.25/10. Lượt2 nhập văn bản mới, chờ chấm; lượt1 giữ điểm. Cap/CLOSED chặn|
| Speaking |2273 /2351|1683 →1684|Lượt1 uploadaudio3giây; Teacher nhận/chấm7.25/10 + lời phê; Student reload đọc đúng. Lượt2 ghi âm bằng micro giả củaChrome, nộp mới chờ chấm, lượt1 giữ điểm. Cap/CLOSED chặn|

Tất cả3luồng còn tái hiện tổng quan giả khi draft/khác lớp bị403 (EXP-001). Reading/Listening vẫn hiện đáp án khi còn lượt theo bản hiện tại; thay đổi UX vừa chốt chưa triển khai.

Speaking có bằng chứng bổ sung `student-native-audio-playback.json`: W3C pointer click vào nútPlay của nativeaudio, currentTime0→0.080673s, paused=false, duration3s, error=null. Helper Teacher `playableAudio` có gọi JS.play(), vì vậy không dùng riêng helper đó để tuyên bố nútPlay Teacher hoạt động bằng click. Chưa đánh giá chất lượng âm thanh/giọng nói/AI hoặc micro vật lý. Date helper hiện dùng DOM setter, chưa chứng minh thao tác gõ ngày hoàn toàn native.

Ba case E2E tiếp tục BLOCKED tại oracle parentGRADED/#480; các checkpoint hành vi đã ghi không được diễn giải thành PASS toànUC. Lượt2 Writing/Speaking chưa chấm, chưa chứng minh hồi quy công bố điểm ở lượt2 hoặc so sánh hai lượt đều đã chấm. Chưa bao phủ bài nhiều module/câu hỏi, MCQ, đồng thời nhiều tab, hết hạn bằng đồng hồ hoặc cập nhật cap sau nộp.

## Quyết định người dùng

- Q1: đã chốt E2E trước, rồi Admin.
- Q2: người dùng chấp nhận ẩn đáp án trên giao diện, xử lý riêng frontend; chấp nhận API vẫn có thể trả đáp án để đọc bằng DevTools. Chính sách đã thảo luận: vẫn hiện điểm/lời phê, ẩn đáp án khi còn được làm lại, cho xem khi hết lượt hoặc bài đóng/hết hạn. Đã ghi vào [comment issue481](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7371382816), đăng bằng gh sau khi GitHub MCP trả403; đã đọc lại xác minh. Chưa sửa sản phẩm hoặc retest bản sửa; không sửa kết quả lịch sử.
- Q3: người dùng chọn cho phép mật khẩu trống khi tạo Teacher, dùng mặc định và thông báo rõ cho Admin. [Comment đã đăng/đọc lại](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7371591399). Không mặc nhiên áp chính sách reset hoặc ép đổi lần đầu.
- Q4: bỏ trường mã giáo viên; Q5: gộp Kho lớp vào Quản lý lớp qua filter, giữ lịch sử/đóng/mở. [Comment đã đăng/đọc lại](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7371601894). Đây là chốt yêu cầu, không phải nghiệm thu PR484 hoặc xác nhận runtime đã sửa.
- Q6: sau tạo Teacher phải có hộp thoại email+mật khẩu và nút sao chép; placeholder không đủ. [Comment đã đăng/đọc lại](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7371867402). Chưa sửa sản phẩm.

## Phiên đang mở và fixture

Run Reading thứ hai đã kết thúc và cleanup0lỗi. Lớp801 được đóng/lưu trữ vì API409 không cho xóa lịch sử liên quan; đã gỡ thành viên sở hữu, không tuyên bố xóa hết fixture. Các lượt tiếp theo có manifest/fixture riêng. Không có dữ liệu người học thật bị sửa trong luồng đã thực hiện.

Đợt kiểm đang tiến hành; chưa có kết luận PASS toàn luồng hoặc toàn bộ35UC.

**Cập nhật kết thúc:** run07:47 đã hoàn thành16case,4PASS/7FAIL/5BLOCKED; cộng Reading là17case,4PASS/7FAIL/6BLOCKED. Cleanup0lỗi, lớp803 giữ trạng thái lưu trữ do409/lịch sử, ChromeDriver đã đóng. Xem [bảng kết quả và giới hạn đầy đủ](EXECUTION_REVIEW.md) và [case retest theo chốt mới](POLICY_RETEST_CASES.md). Dòng trạng thái đang tiến hành phía trên là checkpoint lịch sử, không phải trạng thái cuối.
