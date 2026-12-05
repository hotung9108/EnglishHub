# Case kiểm lại theo quyết định ngày 03/12/2026

Các case dưới là **đã thiết kế, chưa có procedure Selenium riêng, chưa chạy đầy đủ bản sửa, chưa đạt**. Đã tạo Qase ID thật8034–8045 và đưa vào [test plan11](https://app.qase.io/plan/EAM/11); xem [mapping và receipt](QASE_PUBLICATION.md). Không thay đổi kết quả lịch sử hoặc tài liệu yêu cầu core. Bản staging hiện tại chưa được chứng nhận đã chứa sửa đổi; SHA triển khai NOT_VERIFIED.

Nguồn: comment issue481 về [đáp án](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7371382816), [mật khẩu mặc định](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7371591399), [mã giáo viên/Kho lớp](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7371601894), [hộp thoại cấp tài khoản](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7371867402). Đây là chốt của người dùng trong phiên làm việc, chưa gọi là PM đã review PR484.

Mỗi lần chạy phải ghi run ID, thời gian, browser/viewport thực, asset/SHA nếu xác minh được, actual, ảnh/network đã che bí mật, defect và trạng thái riêng; API chỉ chuẩn bị/dọn dữ liệu và kiểm tra chéo.

| ID / ưu tiên | UC / tiền điều kiện và dữ liệu | Bước UI và expected | Hậu điều kiện / bằng chứng | Kỹ thuật |
|---|---|---|---|---|
| DEC03-ANS-01 / P1 | UC022/032; Reading rồi Listening, cap2, bài mở, lượt1 đã chấm, có cả MCQ và điền từ | Mở kết quả từng lượt, tab, filter và màn review; reload, đăng nhập lại. Hiện điểm/lời phê/bài đã nộp; không hiện đáp án chuẩn hoặc đánh dấu phương án đúng/giải thích chứa đáp án | Kiểm DOM render và ảnh, không chỉ CSS visibility. Ghi riêng API vẫn có thể chứa đáp án, không kiểm expected server phải giấu | DT, CEG |
| DEC03-ANS-02 / P1 | Cùng bài cap2, used1→2 | Làm lượt2 từ UI, kiểm ô trống và ID mới; nộp đủ lượt; mở lại kết quả. Được xem đáp án khi hết lượt, không có lượt3 | Giữ câu trả lời/điểm/lời phê lượt1; đúng lịch sử2lượt, server chặn lượt3 và không thêm bản ghi | ST, BVA tại cap−1/cap/cap+1 |
| DEC03-ANS-03 / P1 | Bài còn lượt, lượt đã chấm | Teacher đóng bài; Student reload kết quả; được xem đáp án, không bắt đầu lượt mới. Kiểm riêng hết hạn với thời gian có căn cứ, không thay đồng hồ môi trường dùng chung | Xác minh CLOSED/closeAt, không dùng toast đơn lẻ. Mở lại bài còn lượt phải ẩn lại đáp án chuẩn theo điều kiện hiện tại | ST, DT |
| DEC03-ANS-04 / P1 | maxSubmissions=null, bài mở, đã chấm | Mở kết quả nhiều lượt: còn làm lại không giới hạn thì chưa hiện đáp án chuẩn. Đóng bài thì hiện | Không ép null thành0 hoặc cap mặc định; giữ lịch sử | EP, DT |
| DEC03-ANS-05 / P1 | Mất request assignment/history hoặc tải chưa xong | Mở kết quả, gây lỗi tải trong môi trường kiểm soát; không suy còn0lượt từ dữ liệu thiếu, không hiện đáp án trong lúc chưa xác minh điều kiện | Ảnh/network và thông báo tải/lỗi; hồi phục tải lại tính lại điều kiện | EP, CEG |
| DEC03-PWD-01 / P1 | Admin, email mới tổng hợp, mật khẩu nhập tay hợp lệ | Tạo Teacher qua wizard. Sau thành công hiện hộp thoại email + đúng mật khẩu đã cấp; sao chép và dùng đăng nhập bằng phiên khác | Đúng identity/role sau reload; so sánh clipboard trong bộ nhớ, artifact chỉ lưu boolean khớp, không lưu mật khẩu rõ | EP, ST |
| DEC03-PWD-02 / P1 | Admin, email mới, mật khẩu rỗng | Tạo Teacher; hộp thoại hiển thị email và mật khẩu mặc định thực tế, sao chép; đăng nhập bằng thông tin được cấp | Không PASS chỉ từ placeholder/toast/2xx. Giữ kết quả tạo và kết quả thông báo thành hai assertion | EP, DT |
| DEC03-PWD-03 / P1 | Email trùng hoặc dữ liệu tạo không hợp lệ theo contract hiện hành | Tạo thất bại phải hiện lỗi đúng; không hiện hộp thoại như đã cấp tài khoản mới | Không tạo bản ghi trùng; không copy thông tin của tài khoản trước | EP, CEG |
| DEC03-TCODE-01 / P2 | Admin, Teacher mới | Mở form, qua các bước, xem xác nhận: không còn trường nhập/đòi mã giáo viên; tạo với email/mật khẩu hợp lệ | Payload không yêu cầu teacherCode; login đúng tài khoản, ID nội bộ không đổi nghĩa. Không áp case này cho studentCode/classCode | EP, hồi quy |
| DEC03-ARCH-01 / P2 | Admin có lớp ACTIVE và COMPLETED, lịch sử bài/nộp | Mở Quản lý lớp, lọc hoàn thành; thấy đúng lớp; mở chi tiết và quay lại danh sách. Menu/nút không dẫn đến Kho lớp riêng | Đối chiếu tổng/phân trang/dữ liệu trước và sau; không xóa lịch sử | DT, ST |
| DEC03-ARCH-02 / P1 | Lớp fixture có Teacher/Student, trạng thái ACTIVE | Admin đóng→lọc COMPLETED→mở lại ACTIVE; Teacher/Student reload các danh sách/chi tiết theo quyền được duyệt | Dữ liệu, membership, bài và điểm cũ còn nguyên; không suy chính sách xóa dữ liệu ARCHIVED | ST, CEG |
| DEC03-ERR-01 / P1 | UC015/022, draft hoặc Student ngoài lớp; EXP-001 | Mở URL trực tiếp, reload và phiên độc lập. API từ chối; UI hiện lỗi/quyền phù hợp, không tạo bài Writing/PUBLISHED/cap1 giả và không cho bắt đầu trên thông tin giả | Network không có nội dung thật; click/retry không tạo submission. Kiểm ID không tồn tại riêng, không gộp403với404 | EP, DT, CEG |

## Bảng quyết định hiển thị đáp án

Chỉ áp dụng với kết quả đã được phép xem/chấm xong. Quyền đọc và trạng thái công bố vẫn theo yêu cầu hiện có; thay đổi frontend không bổ sung quyền server.

| Quy tắc | Bài mở và chưa hết hạn | Còn lượt | Dữ liệu điều kiện đủ | Hiển thị đáp án chuẩn |
|---|---|---|---|---|
| R1 | Có | Có, kể cả unlimited | Có | Ẩn |
| R2 | Có | Không | Có | Hiện |
| R3 | Không: CLOSED hoặc hết hạn | Bất kỳ | Có | Hiện |
| R4 | Chưa xác minh | Chưa xác minh | Không | Chưa hiện; tải/lỗi rõ ràng |

CEG: `được xem kết quả ∧ đã chấm ∧ dữ liệu điều kiện đủ ∧ (hết lượt ∨ CLOSED ∨ hết hạn)` ⇒ hiện đáp án; còn làm lại ⇒ không render đáp án chuẩn. Cần kiểm mọi bề mặt UI, không chỉ một component. Giới hạn được chấp nhận: đáp án trong response vẫn có thể đọc qua DevTools.

EP+BVA cho form tiếp tục dùng ngưỡng hợp lệ từ SRS/approved.json; không tự đặt độ dài mật khẩu mới. Không gắn nhãn đủ sáu kỹ thuật chỉ vì tài liệu có tên kỹ thuật: các mô hình/case và run phải được liên kết riêng.
