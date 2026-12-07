### Chốt tiêu chí thông báo mật khẩu ngày 03/12/2026 — Q6

Sau khi đã đồng ý cho phép để trống và dùng mật khẩu mặc định, người dùng xác nhận thêm: **khi tạo giáo viên thành công phải hiện hộp thoại có email + mật khẩu đã cấp, kèm nút sao chép. Placeholder ghi mật khẩu mặc định đơn lẻ chưa tính đạt.**

Retest phải kiểm dữ liệu hộp thoại đúng tài khoản vừa tạo, mật khẩu nhập tay hoặc mặc định khớp với thông tin cấp thực tế; chức năng sao chép hoạt động; đăng nhập bằng thông tin đã cấp và reload vẫn đúng identity. Không đưa mật khẩu thật vào issue/artifact công khai.

Quan sát staging hôm nay: tạo với mật khẩu trống đăng nhập được bằng mặc định; form có placeholder mặc định, snapshot sau tạo chưa ghi nhận hộp thoại cấp tài khoản. Procedure UI_TCHR_002 hiện vẫn BLOCKED theo oracle cũ về việc chờ chốt cơ chế; giữ nguyên kết quả đó và dùng comment này làm căn cứ case/retest mới, không tự chuyển PASS.

Chưa sửa sản phẩm, chưa nghiệm thu PR484.
