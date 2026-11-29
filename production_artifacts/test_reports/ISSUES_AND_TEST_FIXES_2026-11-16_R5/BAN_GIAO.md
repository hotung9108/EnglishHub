# Issue lỗi xác nhận và sửa Selenium — R5, 16/11/2026

Đã tạo **16 issue mới**, bổ sung bước tái hiện và minh chứng vào **13 issue cũ**. Đã rà issue mở và đóng để tránh trùng; không đổi trạng thái các issue cũ ngoài phạm vi.

Các issue được đăng có căn cứ SRS và bằng chứng staging. Chỉ xác nhận triệu chứng ghi trong bình luận; không xác nhận toàn bộ suy đoán nguyên nhân hoặc mọi phản ánh trong một nhóm manual.

## Kết quả kiểm thử sau sửa

Chạy 13 ca ở R5: 9 PASS, 4 FAIL. Sửa tiếp cách kiểm CSV/thông báo rỗng rồi chạy đúng hai ca này ở R5b: 2 PASS. Kết quả mới nhất của 13 ID là **11 PASS, 2 FAIL**; đây là tổng hợp hai lượt, không phải chạy mới toàn bộ 170 ca. Giữ nguyên báo cáo lịch sử.

Hai ca GRD_008/GRD_011 còn FAIL vì một lỗi thật về cập nhật giao diện sau chấm AI. Kiểm chứng riêng chờ thêm 30 giây sau khi API có kết quả, rồi tải lại cùng trang để đối chiếu. Không biến lỗi này thành PASS bằng tự động F5. Con số 30 giây là khoảng quan sát, không phải thời hạn do SRS quy định.

22 kiểm thử cho bộ chạy, ánh xạ ca và đọc CSV đều PASS. Không sửa sản phẩm, không commit/push, không triển khai.

| Ca | Kết quả mới nhất | Điều chỉnh |
|---|---|---|
| LOGOUT_001 | PASSED | Bỏ yêu cầu toast không có trong phần chốt; kiểm token và truy cập lại trang bảo vệ. |
| USER_003 | PASSED | Xóa từ khóa bằng bàn phím và tìm lại đúng tài khoản fixture. |
| MEM_002 | PASSED | Kiểm picker loại thành viên đã có; POST trùng bị từ chối, danh sách đọc lại không đổi. |
| DO_009 | PASSED | Nhận đúng thao tác hoàn thành phần Đọc; đọc lại đáp án của đúng module. |
| DO_011 | PASSED | Kiểm audio phát được và đọc lại đáp án của đúng phần Nghe. |
| DO_019 | PASSED | Sau hết lượt, nút Xem kết quả được phép tồn tại; API không được tạo lượt thứ ba. |
| GRD_008 | FAILED | Tìm nút duyệt/từ chối đúng annotation, đối chiếu điểm API thực tế. Vẫn FAIL vì điểm chưa cập nhật; không thêm F5 để che lỗi. |
| GRD_011 | FAILED | Đọc transcript và ký hiệu phiên âm thật, không đòi chữ IPA. Vẫn FAIL vì kết quả chưa cập nhật trên trang. |
| SCR_004 | PASSED | Sửa điểm rồi Lưu mới mở hộp nhập lý do; kiểm điểm và lịch sử đọc lại. |
| SCR_005 | PASSED | Kiểm riêng điểm âm và lý do trống khi sửa điểm hợp lệ; dữ liệu phải giữ nguyên. |
| RES_010 | PASSED | Đối chiếu lớp được chọn với dòng API phía client; đọc CSV UTF-8 có BOM, tên lớp và từng chỉ số. |
| NFR_004 | PASSED | So nhãn cùng ý nghĩa thao tác; không buộc mọi loại nút Lưu có cùng tên. |
| NFR_009 | PASSED | Nhận thông báo rỗng thực tế; xóa bằng bàn phím và kiểm danh sách có dữ liệu trở lại. |

## Issue đã đăng

| Issue | Xử lý | Nội dung |
|---|---|---|
| [#336](https://github.com/hotung9108/EnglishHub/issues/336#issuecomment-6918604909) | Bổ sung bình luận | Cấp lại mật khẩu |
| [#337](https://github.com/hotung9108/EnglishHub/issues/337#issuecomment-6918606670) | Bổ sung bình luận | Chuyên môn giáo viên |
| [#338](https://github.com/hotung9108/EnglishHub/issues/338#issuecomment-6918608537) | Bổ sung bình luận | Chỉnh sửa hồ sơ |
| [#341](https://github.com/hotung9108/EnglishHub/issues/341#issuecomment-6918609832) | Bổ sung bình luận | Khóa hiển thị thành Nghỉ phép |
| [#342](https://github.com/hotung9108/EnglishHub/issues/342#issuecomment-6918611229) | Bổ sung bình luận | Gán giáo viên bị khóa |
| [#344](https://github.com/hotung9108/EnglishHub/issues/344#issuecomment-6918612684) | Bổ sung bình luận | Đổi giáo viên phụ trách |
| [#346](https://github.com/hotung9108/EnglishHub/issues/346#issuecomment-6918614261) | Bổ sung bình luận | Giáo viên thêm học viên bị403 |
| [#347](https://github.com/hotung9108/EnglishHub/issues/347#issuecomment-6918615650) | Bổ sung bình luận | Không tìm học viên ngoài100 đầu |
| [#348](https://github.com/hotung9108/EnglishHub/issues/348#issuecomment-6918617109) | Bổ sung bình luận | Giao diện chuyển lớp |
| [#349](https://github.com/hotung9108/EnglishHub/issues/349#issuecomment-6918618662) | Bổ sung bình luận | Mở/khóa bài tập |
| [#350](https://github.com/hotung9108/EnglishHub/issues/350#issuecomment-6918620138) | Bổ sung bình luận | Mở lại bài CLOSED |
| [#351](https://github.com/hotung9108/EnglishHub/issues/351#issuecomment-6918621720) | Bổ sung bình luận | Xóa bài tập và dòng SRS |
| [#356](https://github.com/hotung9108/EnglishHub/issues/356#issuecomment-6918623232) | Bổ sung bình luận | Nộp rỗng/câu chưa trả lời |
| [#364](https://github.com/hotung9108/EnglishHub/issues/364) | Tạo mới | [FE/BE][Auth] Tài khoản LOCKED chỉ nhận thông báo sai mật khẩu, thiếu lý do tạm khóa |
| [#365](https://github.com/hotung9108/EnglishHub/issues/365) | Tạo mới | [FE/BE][Profile] Số điện thoại lưu được chữ abcxyz và báo cập nhật thành công |
| [#366](https://github.com/hotung9108/EnglishHub/issues/366) | Tạo mới | [FE][Class Validation] Tên lớp trống bị chặn nhưng không có hướng dẫn lỗi bằng chữ |
| [#367](https://github.com/hotung9108/EnglishHub/issues/367) | Tạo mới | [FE][Classes] Thiếu đường Đóng/Mở lại lớp học trên giao diện quản lý |
| [#368](https://github.com/hotung9108/EnglishHub/issues/368) | Tạo mới | [FE][Student Classes] Danh sách lớp rỗng thiếu gợi ý liên hệ theo UC010 |
| [#369](https://github.com/hotung9108/EnglishHub/issues/369) | Tạo mới | [FE][Assignments] Danh sách bài tập thiếu bộ lọc trạng thái mở/đóng |
| [#370](https://github.com/hotung9108/EnglishHub/issues/370) | Tạo mới | [FE][Reading Editor] Gõ apple vào lựa chọn A thành pple và lưu sai nội dung đáp án |
| [#371](https://github.com/hotung9108/EnglishHub/issues/371) | Tạo mới | [FE][Student Submission] Bài Reading một module tự nộp toàn bộ mà không có xác nhận/Hủy |
| [#372](https://github.com/hotung9108/EnglishHub/issues/372) | Tạo mới | [FE][Gradebook] Sổ điểm lớp thiếu bộ lọc khoảng thời gian theo UC029 |
| [#373](https://github.com/hotung9108/EnglishHub/issues/373) | Tạo mới | [FE/BE][Student Analytics] Học viên bị từ chối quyền xem kết quả học tập cá nhân |
| [#374](https://github.com/hotung9108/EnglishHub/issues/374) | Tạo mới | [FE/BE][Admin Reports] Báo cáo tổng thiếu tổng người dùng, tổng bài nộp và phổ điểm |
| [#375](https://github.com/hotung9108/EnglishHub/issues/375) | Tạo mới | [FE][Admin Reports] Lọc thời gian không có bài vẫn thiếu giải thích và gợi ý mở rộng bộ lọc |
| [#376](https://github.com/hotung9108/EnglishHub/issues/376) | Tạo mới | [FE][Login Accessibility] Email và mật khẩu thiếu dấu nhận biết trường bắt buộc |
| [#377](https://github.com/hotung9108/EnglishHub/issues/377) | Tạo mới | [FE][Teacher Validation] Email trống bị chặn nhưng không đánh dấu lỗi hoặc yêu cầu bổ sung |
| [#378](https://github.com/hotung9108/EnglishHub/issues/378) | Tạo mới | [FE][Student Evaluation] Hồ sơ học viên chưa có bài thiếu nhắc dữ liệu đánh giá còn hạn chế |
| [#379](https://github.com/hotung9108/EnglishHub/issues/379) | Tạo mới | [FE][AI Grading] Chấm AI xong nhưng điểm và bản chép lời chỉ hiện sau khi tải lại trang |

## Bằng chứng, dữ liệu thử và giới hạn

- [Gói minh chứng công khai trên GitHub](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/f6ba2efa5cce341768ac4c48c5b45daadab9c0e6/verified-bugs-evidence-20261116-r5.zip): JSON, ảnh, SHA256 và ZIP; mật khẩu/token được che.
- Staging: https://staging.hotung9108.me. Chưa ánh xạ chắc chắn bundle triển khai sang commit; source local chỉ giúp điều tra, không thay bằng chứng staging.
- SRS: PDF Group-04 và “đặc tả đã chốt.md” do người dùng cung cấp. Từng issue ghi trang yêu cầu và mã băm nguồn.
- Các nhận định chưa đủ bằng chứng, chưa tái hiện hoặc chỉ là cải tiến không được đăng bổ sung dưới dạng lỗi đã xác nhận. Không tự đóng issue cũ chỉ vì một lần chưa tái hiện.
- ARCHIVED vẫn là dữ liệu còn lưu, không đồng nghĩa DELETED. Không xóa trực tiếp database để dọn fixture.

| Lượt | Đã xóa | Lớp giữ ARCHIVED | Lỗi cleanup |
|---|---:|---|---:|
| false-fail-corrections-20261116-r5 | 22 | 166 | 0 |
| false-fail-corrections-20261116-r5b | 13 | 168 | 0 |
| issue-proof-res006-20261116-r5 | Xem fixture-journal.json | Không | 0 |
| issue-proof-res006-20261116-r5-stable | Xem fixture-journal.json | 164 | 0 |
| ai-refresh-stable-20261116-r5 | Xem fixture-journal.json | 170 | 0 |

Cần người quản lý môi trường quyết định chính sách lưu/xóa các lớp ARCHIVED. Các ID bài/lớp trong minh chứng là dữ liệu lịch sử đã cleanup; khi retest cần tạo fixture tương đương.

## Nguồn chạy

- [false-fail-corrections-20261116-r5](D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/reports/false-fail-corrections-20261116-r5/summary.json)
- [false-fail-corrections-20261116-r5b](D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/reports/false-fail-corrections-20261116-r5b/summary.json)
- [ai-refresh-stable-20261116-r5](D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/reports/ai-refresh-stable-20261116-r5/summary.json)
- [issue-proof-res006-20261116-r5-stable](D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/reports/issue-proof-res006-20261116-r5-stable/summary.json)
