# Rà soát test theo UC — 18/11/2026

Mở [INDEX.html](INDEX.html): toàn bộ35 hồ sơ UC được nhúng trong một HTML tiếng Việt để đọc và gửi. Không cần mạng để đọc nội dung rà; liên kết ảnh/log gốc vẫn cần thư mục reports của workspace.

- Đã đối chiếu đủ UC001–UC035 với LaTeX final_2, PDF và tài liệu đã chốt; có danh sách ca hiện có, thay đổi và khoảng trống cụ thể cho từng UC.
- Bổ sung46 ca có code: catalog hiện334 mã,332 procedure và2 scope exclusions. Qase đã đọc lại334 mapping; định nghĩa Draft không phải PASS. Các ca còn đề xuất trong hồ sơ không được tính vào334.
- Có262 ca chức năng trong35 UC;70 ca NFR nằm ngoài hàng đợi chạy UC. Chưa chạy hồi quy tích hợp cuối trên toàn bộ334 ca.
- Kiểm tra offline41/41 đạt. Đây là kiểm tra bộ chạy/traceability/checkpoint, không phải41 chức năng sản phẩm đạt.
- Đã sửa các ca có kỳ vọng/điều kiện sai: DO_022 không dùng lịch sử sau nộp để nghiệm thu UC020 trước nộp; LOGOUT_004 không dùng xóa token thay hết hạn thật; quy tắc tên2–50, mật khẩu8 có chữ hoa và số, title200, không giới hạn nghe được dẫn đúng nguồn. Sĩ số150 đã chốt nhưng fixture biên còn thiếu, vẫn BLOCKED.

## Staging và tiến trình tự chạy

API trả HTTP530/Cloudflare Tunnel1033 trong preflight; frontend vẫn mở được. Lượt UC001 có13 PASS giao diện và22 BLOCKED; UC002 có10 BLOCKED; UC003 có23 BLOCKED. Các lượt này thuộc những fingerprint khác nhau và đã được giữ riêng. Không dùng chúng như một lượt334 ca trên baseline hiện tại; không có kết luận lỗi sản phẩm mới.

`npm run review:watch -- --hours=8` là tiến trình Selenium chờ API, không phải AI tự mở chat hoặc tự sửa code. Trạng thái thật, PID, thời điểm hết thời gian chờ ở `test/selenium/reports/uc-review/2026-11-18/watcher-status.json`. Chỉ coi đã bật sau khi xác minh PID. API sẵn sàng thì chạy các UC đã CHECKED tuần tự; FAIL ca này không bỏ ca khác. Source đổi hoặc fixture dùng chung lỗi thì dừng có checkpoint. File STOP trong thư mục chiến dịch dừng lúc chờ hoặc tại ranh giới UC sau cleanup.

Kết quả tiếp theo được lưu trong thư mục từng UC, kèm ảnh/log/cleanup và payload Qase chờ nhập; không ghi đè lịch sử. Cần triage bằng chứng sau chạy; script không tự kết luận mọi FAIL là bug. Các khoảng trống chưa triển khai và yêu cầu cần làm rõ vẫn còn trong hồ sơ, chưa được coi hoàn tất nghiệm thu.

Qase còn run27/29 đang mở theo lần đọc18/11; giữ nguyên, không tự đóng/abort và không ghi kết quả mới vào run cũ. Hạn chế quota tạo run từ đợt trước chưa được giải quyết. Tiến trình nền không có thao tác ghi Qase hay đăng issue.

## Nguồn và backup

[sources.json](sources.json) lưu hash và bản sao nguồn. [verification.json](verification.json) lưu số liệu kiểm chứng. [qase-readback.json](qase-readback.json) lưu mapping/định nghĩa đã che dữ liệu không cần thiết.

Backup trước sửa source: `D:/ki7/prj1-archive/uc-review-20261118/before-uc001.zip`, CRC đã kiểm. Không sửa frontend/backend/AI, không commit/push/merge/deploy trong đợt này.
