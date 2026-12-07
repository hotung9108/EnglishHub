# Kết quả kiểm thử giao diện ngày 03/12/2026

> **Cập nhật sau kiểm thử:** đã đồng bộ32case và test plan11 lênQase; run39 có19case duy nhất (17procedure+2kiểm bổ sung),6PASS/7FAIL/6BLOCKED. [Bảng ID, trạng thái chưa chạy và kiểm bằng chứng](QASE_PUBLICATION.md). Những câu “chưa cập nhậtQase” phía dưới mô tả trạng thái tại lúc kiểm UI, trước lượt người dùng yêu cầu upload; lịch sử giữ nguyên.

Đã dùng Selenium mở Chrome có giao diện, dừng theo checkpoint để reviewer đọc DOM, ảnh và network; thêm thao tác khám phá bằng click/typing thật. Đã tiếp tục đủ bốn kỹ năng rồi kiểm nhóm Admin/Teacher theo phản ánh. **Chưa kiểm hết35UC, chưa sửa sản phẩm, chưa cập nhật Qase hoặc đổi kết quả cũ.** Các comment được người dùng yêu cầu đã đăng/đọc lại trong issue481.

## Môi trường và bằng chứng

- Website `https://staging.hotung9108.me`; API `https://api-staging.hotung9108.me/api/v1`.
- Chrome158.0.8127.89, headful; window yêu cầu1366×768, CSS viewport đo thực1352×619. Chưa kiểm Edge/mobile/viewport khác trong lượt này.
- Asset FE `/assets/index-0EoMi4FA.js`; ETag `W/"35c38ddc319c4d5c280949c5f3602579"`; **SHA triển khai chưa xác minh**. Local HEAD `fb6c719d27aebb1607a098c497bd2de9cf845123`, working tree dirty, không thay cho SHA staging.
- Runner SHA256 `8ed69a9a9a11a8a259586eb776aae20f29898377c54d005de53a48719e044a01`; procedure SHA256 `3bde2d66ed1cb2dad17d8ecd062685038f3db69af26410fea901defcd636df23`.
- [Run Reading](2026-12-03T07-10-56-447Z/index.html): kết thúc07:46:55UTC (14:46:55 Việt Nam). [Run16case tiếp theo](2026-12-03T07-47-11-552Z/index.html):07:47:11–08:09:56UTC (14:47:11–15:09:56 Việt Nam). JSON/PNG/network/provenance ở cùng thư mục. Bản ghi Reading có phần thực thi trước lượt hỏi đáp này; các checkpoint trước được giữ nguyên.
- Run chuẩn bị07:09 dừng trước lưu vì procedure gõ số làm actual12 thay vì2; đã giữ riêng và cleanup. Không cộng run chuẩn bị vào17case dưới.

API dùng fixture, readback, cleanup và kiểm tra chặn server; hành động tạo bài/công bố/nộp/chấm/đóng đi qua UI. Tài khoản và lớp nền của E2E chuẩn bị quaAPI; lớp805 được tạo và thêm học viên quaUI ở UI_CLASS_001. Text dùng native keyboard, file dùng native file input. Date helper hiện dùng DOM setter. Helper nghe audio Teacher có JS.play(); bằng chứng native pointer click Play Student được bổ sung riêng, không nhập nhằng hai cách kiểm.

## Kết quả17case

Tổng từ hai summary.json: **4 PASSED,7 FAILED,6 BLOCKED**. Đây là kết quả procedure theo phiên bản ghi nhận, không phải tỷ lệ yêu cầu đạt hoặc độ phủ35UC. PASS chỉ áp dụng assertion đã thực hiện; policy mới phải có retest riêng.

| Case | Kết quả giữ nguyên | Kết luận reviewer / giới hạn |
|---|---|---|
| UI_E2E_READING | BLOCKED | Bài2270, lượt1677→1678; banana0→apple10; câu trả lời lượt2 trống ban đầu, lượt1 giữ nguyên; cap2 và CLOSED chặn UI/server. Đáp án hiện khi còn lượt. BLOCKED riêng tại oracle parentGRADED/#480; không kết luận phải sửa BE |
| UI_E2E_LISTENING | BLOCKED | Bài2271, lượt1679→1680; audio phát qua nútUI,0→10, độc lập lượt, cap/CLOSED chặn. Cùng oracle#480 và việc hiện đáp án |
| UI_E2E_WRITING | BLOCKED | Bài2272, lượt1681→1682; tệp tải lên/tải lại đúng bytes/SHA, chấm tay7.25/10/lời phê đúng sau reload; lượt2 văn bản mới còn PENDING. Không coi lượt2 chưa chấm là đã kiểm công bố điểm lượt2 |
| UI_E2E_SPEAKING | BLOCKED | Bài2273, lượt1683→1684; uploadaudio3s, chấm tay/lời phê đúng; Student click Play native chạy; lượt2 micro giả nộp mới PENDING. Không đo chất lượng AI/phát âm |
| UI_NAV_001 | FAILED | Lối tắt Quản lý tài khoản→/admin/users, UI404. Bốn lối tắt khác và bốn KPI tới đúng đường dẫn đã kiểm. Issue472 |
| UI_ACC_001 | FAILED | Student6/Teacher3/Admin1 so với tổng API52/34/17 tại thời điểm đo; tổng103. Issue473 |
| UI_ACC_002 | FAILED | Fixture21tài khoản khớp, targetLOCKED nằm ngoài trang1; lọc chỉ thấy tài khoản khóa trên trang1, bỏ target; tổng/phân trang vẫn21, request count9→9. Lỗi dựa trên bỏ sót dữ liệu, không chỉ dựa thiếu request. Issue474 |
| UI_CLASS_001 | PASSED | Admin tạo lớp805 qua wizard, gán Teacher7149, lưu ngày03/12/2026–02/01/2027, thêm Student7155 bằng picker; Teacher/Student thấy lớp sau reload |
| UI_CLASS_002 | FAILED | Cài đặt lớp không có input ngày bắt đầu/kết thúc; chưa thể kiểm lưu ngày sửa/validation/persistence. Issue475 |
| UI_CLASS_003 | PASSED | Đóng→COMPLETED→mở ACTIVE, reload giữ trạng thái. Kho lớp riêng vẫn tồn tại; PASS này không chứng minh đạt chính sách gộp Kho mới |
| UI_TCHR_001 | PASSED | Teacher mới7170 tạo với mật khẩu nhập tay, login đúng role/email sau reload. Form còn AUDIT-GV-CODE, DTO không có teacherCode; PASS login không chứng minh đạt quyết định bỏ trường |
| UI_TCHR_002 | BLOCKED | Teacher mới tạo với mật khẩu trống đăng nhập được bằng mặc định. Placeholder có thông tin mặc định, chưa ghi nhận hộp thoại cấp tài khoản sau tạo. Oracle cũ chờ chốt được giữ nguyên; Q3/Q6 hiện đã chốt và cần procedure/retest theo nguồn mới |
| UI_STDT_001 | FAILED | Student7172 có studentCodeSTU20265408, sai STD+6số theo quyết địnhPM; login/create được không thay cho format đúng. Liên quan340 |
| UI_MEMBER_001 | FAILED | Đúng hai hàng Student7150/7152 nhưng email đều—; issue476. Assertion dừng trước reload, không ghi đã kiểm reload ở case này |
| UI_DRAFT_001 | FAILED | Bài2274 persistDRAFT nhưng card trong chi tiết lớp ghiĐã đóng; issue477 |
| UI_IDENT_001 | PASSED | Ba form đã mở; mã học viên readonly/disabled đúng về quyền nhập. MẫuSTU vẫn sai, teacherCode còn hiện; không gọi toàn bộ chính sách mã đạt |
| UI_WINDOW_001 | BLOCKED | Có hai control mở/đóng, hạn nộp đánh dấu bắt buộc. UC022 hỗ trợ điều kiện bài đang mở; chưa có chốt bỏ lịch trình. Việc có control không tự là lỗi; nhánh hết hạn theo thời gian chưa thực thi |

## Phát hiện bổ sung từ khám phá

**EXP-001 — tổng quan giả sau403:** cả bốn kỹ năng và phiên Student ngoài lớp tái hiện API từ chối nhưng FE hiện bài Writing/PUBLISHED/cap1/nút bắt đầu. Reading đã click bắt đầu→400, thử lại/readback không có submission mới. Đây là lỗi UI/error-state và khoảng trống assertion cũ; không có bằng chứng đọc được nội dung thật/vượt quyền. [Chi tiết và artifact](REVIEW_NOTES.md). Chưa tạo issue mới. Chưa thực thi nhánh ID404/reload riêng403; không lấy case404 Admin làm bằng chứng cho Student.

**Quan sát bổ sung chưa kết luận lỗi:** card Student của lớp805 ghiGiáo viên phụ trách chung chung, trong khi mở chi tiết hiện đúngSelenium teacher. Artifact `UI_CLASS_001/empty-class-visible.json`, `review-extra-42.json/png`. Cần đối chiếu yêu cầu/contract danh sách trước khi gán defect; không nhầm dữ liệu mất với cách hiển thị thiếu thông tin.

## Quyết định đã ghi GitHub và retest cần làm

1. [Ẩn đáp án trên UI khi còn được làm lại](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7371382816); chấp nhận API còn trả đáp án/DevTools đọc được. Đây là UX, không cam kết chống gian lận từ server.
2. [Được để trống mật khẩu Teacher, dùng mặc định và thông báo rõ](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7371591399).
3. [Bỏ trường mã giáo viên; gộp Kho lớp vào Quản lý lớp bằng filter](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7371601894), giữ dữ liệu/đóng/mở; không áp quyết định bỏ mã cho học viên/mã lớp.
4. [Thông báo sau tạo phải có hộp thoại email+mật khẩu và nút sao chép](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7371867402); placeholder không đủ. Chưa chốt yêu cầu ép đổi lần đầu.

Đã đăng bằnggh do GitHubMCP403 Resource not accessible by integration; từng comment đã đọc lại xác minh. Không đổi trạng thái issue, không đăng mật khẩu và không tự nghiệm thuPR484. [12case retest mới và DT/CEG](POLICY_RETEST_CASES.md) đã thiết kế; QaseID chưa tạo, procedure riêng/chạy bản sửa đều chưa có.

## Cleanup và khoảng trống còn lại

Hai run chính cleanup0lỗi, ChromeDriver đã đóng. Lớp801 và803 được đóng/lưu trữ sau gỡ thành viên sở hữu doAPI409 không cho xóa lịch sử; manifest giữ retainedFixtures, không tuyên bố xóa sạch dữ liệu. Run lớp805 không nằm trong retainedFixtures.

Chưa kiểm hết35UC/USA/MAI; chưa có kết luận NFR toàn vẹn. Chưa chạy lại Lighthouse/SonarQube/coverage/CI ở lượt này. Chưa kiểm bài nhiều module/nhiều câu/MCQ, race nhiều tab, sửa cap sau nộp, deadline bằng thời gian thực, công bố điểm lượt2 Writing/Speaking, micro vật lý hoặc AI. [Bộ test plan toàn dự án trước đó](../QASE_COVERAGE_AUDIT_20261130/TEST_PLAN_TOAN_DU_AN.md) vẫn là kế hoạch; không dùng17case thay toàn bộ phạm vi.
