### Quyết định bổ sung ngày 03/12/2026 — mã giáo viên và Kho lớp

Người dùng đã xác nhận:

1. **Q4: Bỏ trường mã giáo viên khỏi form tạo giáo viên.** Giữ ID tài khoản nội bộ; không bổ sung field/hợp đồng lưu teacherCode chỉ để phục vụ control này. Phạm vi không bao gồm bỏ mã học viên hoặc mã lớp đã có quyết định riêng.
2. **Q5: Gộp Kho lớp vào Quản lý lớp.** Bỏ màn/menu Kho lớp riêng, truy xuất lớp hoàn thành bằng filter trong Quản lý lớp. Giữ dữ liệu lịch sử và thao tác Đóng → COMPLETED / Mở lại → ACTIVE đã được duyệt. Không xóa dữ liệu ARCHIVED và không tự đổi trạng thái backend.

Tiêu chí retest: form/confirmation/payload không còn yêu cầu mã giáo viên; tạo tài khoản và đăng nhập vẫn đúng. Quản lý lớp truy cập được lớp hoàn thành và lịch sử đúng quyền, điều hướng không còn dẫn tới màn riêng đã bỏ; đóng/mở và quyền nhìn thấy lớp được kiểm lại sau reload bằng phiên Teacher/Student.

Đây là quyết định yêu cầu, **chưa sửa sản phẩm, chưa nghiệm thu PR484**. Các kết quả lịch sử giữ nguyên; test mới phải tham chiếu comment này.
