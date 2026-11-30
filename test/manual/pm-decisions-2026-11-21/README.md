# Checklist manual bổ sung từ quyết định PM

16 tình huống độc lập, hiện **NOT_RUN**; không tính vào số Selenium PASS. Mỗi ca cần ID fixture, URL, thời điểm, ảnh/network đã che thông tin nhạy cảm, kết quả đọc lại và cleanup. Xem [cases.json](cases.json) và [quyết định nguồn](../../requirements/PM-DECISIONS-2026-11-21.md).

## PM_MAN_001 — Lưu và sửa mã lớp Admin

- Căn cứ: DEC-CLASS-CODE-POLICY
- Tiền điều kiện: Admin; lớp riêng chưa có dữ liệu thật
- Thao tác: Tạo lớp với mã tùy chỉnh riêng; tải lại; sửa sang mã mới; tải lại.
- Expected: Mã đã lưu và mã sửa được đọc lại đúng; không đổi dữ liệu lớp khác.
- Kết quả: NOT_RUN

## PM_MAN_002 — Giáo viên tùy chỉnh mã lớp

- Căn cứ: DEC-CLASS-CODE-POLICY
- Tiền điều kiện: Giáo viên được cấp quyền quản lý lớp riêng theo contract hiện hành
- Thao tác: Mở thao tác tạo/sửa mã lớp được phép của giáo viên; lưu và tải lại.
- Expected: Mã được sửa trong đúng phạm vi quyền; không tự mở rộng quyền tạo lớp ngoài contract.
- Kết quả: NOT_RUN

## PM_MAN_003 — Chặn mã lớp trùng toàn trường khi tạo

- Căn cứ: DEC-CLASS-CODE-POLICY
- Tiền điều kiện: Hai lớp riêng thuộc hai giáo viên; mã đầu đã tồn tại
- Thao tác: Tạo lớp thứ hai khác tên nhưng cùng mã; ghi request/response; đọc lại danh sách.
- Expected: Báo trùng mã rõ; không tạo lớp trùng mã, không dùng trùng tên thay cho trùng mã.
- Kết quả: NOT_RUN

## PM_MAN_004 — Chặn mã lớp trùng khi sửa

- Căn cứ: DEC-CLASS-CODE-POLICY
- Tiền điều kiện: Hai lớp riêng có hai mã khác nhau
- Thao tác: Sửa lớp B thành mã lớp A; lưu; tải lại cả hai.
- Expected: Báo lỗi trùng mã; hai lớp giữ dữ liệu trước thao tác.
- Kết quả: NOT_RUN

## PM_MAN_005 — Bảo vệ mã học viên khỏi sửa payload

- Căn cứ: DEC-STUDENT-CODE-AUTO
- Tiền điều kiện: Hai học viên riêng đã có mã STU
- Thao tác: Ghi mã và ID trước; dùng đúng endpoint cập nhật hồ sơ, gửi mã của học viên khác; đọc lại.
- Expected: Không thay đổi mã do người dùng gửi; không gây trùng mã. Không tự bắt một HTTP cụ thể khi PM chưa chốt.
- Kết quả: NOT_RUN

## PM_MAN_006 — Tìm học viên ngoài 100 bản ghi theo tên

- Căn cứ: DEC-STUDENT-PICKER-PM
- Tiền điều kiện: Tập dữ liệu riêng >100; biết thứ tự API và học viên mục tiêu ngoài trang đầu
- Thao tác: Mở picker; tìm theo tên; lưu network; chọn đúng mục tiêu và đọc roster.
- Expected: Request tìm server với tên; tìm được đúng ID ngoài trang đầu; thêm đúng người.
- Kết quả: NOT_RUN

## PM_MAN_007 — Tìm học viên ngoài 100 bản ghi theo email

- Căn cứ: DEC-STUDENT-PICKER-PM
- Tiền điều kiện: Tập dữ liệu riêng >100 và mục tiêu ngoài trang đầu
- Thao tác: Tìm email đầy đủ; kiểm request server và ID kết quả.
- Expected: Tìm được đúng học viên ngoài 100 bản ghi đầu bằng API server.
- Kết quả: NOT_RUN

## PM_MAN_008 — Tìm học viên ngoài 100 bản ghi theo mã STU

- Căn cứ: DEC-STUDENT-PICKER-PM
- Tiền điều kiện: Tập dữ liệu riêng >100; có mã thật hệ thống sinh
- Thao tác: Tìm mã STU; kiểm request server và kết quả đúng ID.
- Expected: Tìm server theo mã, không chỉ lọc danh sách 100 đã tải.
- Kết quả: NOT_RUN

## PM_MAN_009 — Debounce 300ms của picker

- Căn cứ: DEC-STUDENT-PICKER-PM
- Tiền điều kiện: DevTools network ghi thời điểm gõ và request; giữ nguyên cấu hình client
- Thao tác: Gõ nhanh nhiều ký tự; dừng; đối chiếu chuỗi nhập và thời điểm request. Lặp vài lần để tách độ trễ mạng.
- Expected: Debounce cấu hình 300ms; không gửi mỗi phím. Không ép thời gian mạng đúng tuyệt đối 300ms.
- Kết quả: NOT_RUN

## PM_MAN_010 — Pagination hoặc infinite scroll của picker

- Căn cứ: DEC-STUDENT-PICKER-PM
- Tiền điều kiện: Danh sách >100 bản ghi riêng
- Thao tác: Đi qua trang/cuộn đến các mục sau100; kiểm network, ID và chọn học viên cuối.
- Expected: Có một trong hai cách; không cắt mất dữ liệu hoặc tải payload không giới hạn.
- Kết quả: NOT_RUN

## PM_MAN_011 — Lịch sử điểm còn trong sổ điểm sau xóa mềm

- Căn cứ: DEC-ASSIGNMENT-SOFT-DELETE
- Tiền điều kiện: Bài riêng đã chấm7/10; lưu ID bài nộp và ảnh điểm trước xóa
- Thao tác: Xóa mềm; mở sổ điểm giáo viên, lịch sử học viên và báo cáo có hỗ trợ; đối chiếu ID/điểm.
- Expected: Điểm và kết quả cũ được bảo lưu; không chỉ dựa trên GET grading còn200.
- Kết quả: NOT_RUN

## PM_MAN_012 — Điểm chính thang10 trên sổ điểm giáo viên

- Căn cứ: DEC-SCORE-DISPLAY-TEN
- Tiền điều kiện: Bài Reading thô17/20, điểm chuẩn8.5/10
- Thao tác: Mở sổ điểm, đối chiếu điểm chính và phần điểm thô; chụp giao diện.
- Expected: 8.5/10 là điểm chính nổi bật; điểm thô chỉ phụ theo một cách PM cho phép.
- Kết quả: NOT_RUN

## PM_MAN_013 — Điểm chính thang10 trên bảng điểm học viên

- Căn cứ: DEC-SCORE-DISPLAY-TEN
- Tiền điều kiện: Cùng bài thô17/20 và chuẩn8.5/10
- Thao tác: Học viên mở bảng điểm; đối chiếu ID bài, điểm và cách hiển thị.
- Expected: Điểm chính8.5/10, điểm thô phụ hoặc trong chi tiết.
- Kết quả: NOT_RUN

## PM_MAN_014 — Điểm chính thang10 trên báo cáo Admin

- Căn cứ: DEC-SCORE-DISPLAY-TEN
- Tiền điều kiện: Admin xem báo cáo lớp riêng có bài thô17/20
- Thao tác: Mở báo cáo; đối chiếu điểm chuẩn và điểm thô.
- Expected: Điểm chính8.5/10; không tự cấm điểm thô trong trang chi tiết.
- Kết quả: NOT_RUN

## PM_MAN_015 — Điểm chính thang10 trên kết quả bài nộp

- Căn cứ: DEC-SCORE-DISPLAY-TEN
- Tiền điều kiện: Học viên đã có bài thô17/20
- Thao tác: Mở đúng trang kết quả bài nộp, đối chiếu với phép tính17/20*10.
- Expected: Hiển thị điểm chuẩn8.5/10 nổi bật; raw score chỉ phụ.
- Kết quả: NOT_RUN

## PM_MAN_016 — Lọc ngày thực sự thay đổi đúng tập bài/điểm

- Căn cứ: DEC-GRADEBOOK-DATE-RANGE
- Tiền điều kiện: Lớp riêng có bài trong và ngoài khoảng; lưu rõ ngày trường API dùng để lọc
- Thao tác: Mở sổ điểm; ghi mặc định; chọn khoảng; đối chiếu ID hiển thị; Reset.
- Expected: Lọc đúng khoảng và Reset trả toàn bộ. Mặc định toàn bộ hoặc30ngày khi lớp nhiều bài đều được PM cho phép. Nếu chưa rõ dùng ngày giao/nộp/chấm, ghi mapping đã xác minh từ API/UI, không đoán. Không ghi PASS chỉ vì thấy2input.
- Kết quả: NOT_RUN
