# Kiểm chứng độc lập 3 ca FAILED gần nhất — 16/11/2026

Phạm vi: TCHR_003, ASG_003, ASG_005 của đợt đính chính R3. Không phải xác minh lại toàn bộ 38 FAIL của báo cáo cũ hoặc chạy lại 170 ca. Staging: https://staging.hotung9108.me; API: https://api-staging.hotung9108.me/api/v1.

Kết quả: cả ba có vấn đề tái hiện được trong phạm vi dưới đây. Hai lỗi ảnh hưởng soạn/xóa bài; một lỗi thiếu phản hồi nhập liệu. Không kết luận hệ thống cho phép tạo giáo viên thiếu email, không kết luận xóa làm mất dữ liệu và không quy lỗi mất ký tự cho PostgreSQL/backend.

Phương pháp: mở Chrome có giao diện; dùng WebDriver gửi click/phím Ctrl+A, Backspace, ký tự và Tab; AI đọc ảnh và dữ liệu API độc lập với assertion của các case cũ. Không dùng UI.fill hoặc DOM setter để nhập nội dung đáp án. JavaScript chỉ cuộn trang/đọc trạng thái; helper select dùng dropdown. Tài khoản, lớp, bài và bài nộp đều do lượt kiểm tra tạo riêng qua API. Đây là kiểm chứng có hỗ trợ tự động; không phải thao tác tay hoàn toàn vì phiên không có công cụ điều khiển desktop trực tiếp. Không sửa sản phẩm, không sửa kết quả lịch sử, chưa đăng issue.

| Ca | Kết luận đã kiểm chứng | Đề xuất giao việc |
|---|---|---|
| ASG_005 | Nhập apple vào lựa chọn A của câu trắc nghiệm Reading mới nhưng hiển thị pple; lưu nháp và mở lại vẫn pple. B, C, D giữ đúng banana, orange, pear. | P1 đề xuất: sửa lỗi mất ký tự đầu lựa chọn trắc nghiệm; kiểm tra thêm các nhánh đổi đáp án đúng. |
| ASG_003 | Giáo viên sở hữu bài có bài nộp không thấy thao tác xóa bài ở danh sách, chi tiết hoặc chỉnh sửa. | Bổ sung/khôi phục thao tác xóa theo UC011; tiếp tục kiểm tra Hủy/Xác nhận khi đã có đường vào. Gộp vào BUG-16 / issue #351, tránh issue trùng. |
| TCHR_003 | Email trống làm nút Tiếp theo disabled, Enter cũng không qua bước. Không có đánh dấu lỗi phát sinh hoặc lời nhắc bổ sung email sau tương tác. | P2 đề xuất: phản hồi rõ trường email thiếu theo UC006. Không đặt tiêu đề “tạo được giáo viên thiếu email”. |

## ASG_005 — mất ký tự trong đáp án

Nguồn yêu cầu: PDF Group-04, UC012, trang PDF 50 / trang in 48: soạn nội dung, câu hỏi, đáp án, lưu nháp hoặc xuất bản; nội dung được kiểm tra và lưu. Bảo toàn nội dung người dùng nhập là căn cứ của lỗi này; không phụ thuộc một ngưỡng tự giả định.

Bước tái hiện:
1. Giáo viên mở Giao bài tập mới trong lớp phụ trách; giữ riêng module Đọc.
2. Nhập tiêu đề, đoạn văn “An apple is a fruit. Daily practice helps students.”; thêm câu Trắc nghiệm “Which fruit is mentioned?”.
3. Gõ A=apple, B=banana, C=orange, D=pear bằng bàn phím. A hiển thị pple, các ô khác đúng.
4. Chọn A làm đáp án đúng, lưu bản nháp. Bài thử #468.
5. GET câu hỏi trả options[0].content=pple, isCorrect=true; mở lại màn chỉnh sửa thấy pple.

Đối chứng: sau khi mở lại, chọn B đúng rồi sửa A=apple, A giữ đủ apple; chọn A lại vẫn thấy apple trong form. Đây chỉ là đối chứng giao diện, chưa lưu lần sửa đối chứng. Không gọi đây là cách sửa hoàn chỉnh. Ảnh trước khi chọn đáp án không có radio được đánh dấu; tên tệp thăm dò “default-correct-A” không chứng minh A đang được chọn.

Bằng chứng: [ảnh gõ bàn phím](evidence/mcq-keyboard.png), [ảnh mở lại](evidence/mcq-reopened.png), [đối chứng](evidence/mcq-comparison.png), [quan sát và API đọc lại](evidence/mcq-observations.json). Thời gian 19:56–19:57 ngày 16/11/2026, UTC+7.

Giới hạn: đợt này xác nhận đường lưu nháp; không tuyên bố đã kiểm chứng lại trọn luồng xuất bản và học viên làm bài. Mất ký tự xảy ra trước lưu nên chưa có căn cứ nói backend làm biến đổi đáp án. Các lỗi cũ do thang điểm nhập thành 1010 không được dùng làm bằng chứng.

## ASG_003 — thiếu thao tác xóa bài có bài nộp

Nguồn yêu cầu: PDF Group-04, UC011, trang PDF 47 / trang in 45, dòng sự kiện phụ: khi xóa bài đã có học viên nộp, hệ thống cảnh báo ảnh hưởng dữ liệu bài làm và yêu cầu xác nhận.

Bước tái hiện:
1. Tạo bài Reading trong lớp riêng, dùng học viên trong lớp nộp bài qua API để bảo đảm điều kiện đã có bài nộp.
2. Đăng nhập đúng giáo viên sở hữu; lọc lớp và tìm bài #467. Thẻ hiển thị đã nộp 1/2.
3. Đọc toàn bộ các nút/liên kết ở danh sách: chỉ thấy Chỉnh sửa, Quản lý bài nộp, không có Xóa bài.
4. Mở chi tiết rồi chỉnh sửa: có Đóng bài tập / Đóng nộp bài, chỉnh sửa câu hỏi; không có Xóa bài tập. Nút Xóa câu hỏi/module là chức năng khác.

Bằng chứng: [danh sách](evidence/delete-list.png), [chi tiết](evidence/delete-detail.png), [chỉnh sửa](evidence/delete-edit.png), [toàn bộ nhãn điều khiển đã đọc](evidence/ui-observations.json). Thời gian khoảng 19:54 ngày 16/11/2026, UTC+7.

Kết luận giới hạn: xác nhận thiếu đường thao tác xóa tại ba màn giáo viên đã kiểm tra. Chưa thực hiện được Hủy/Xác nhận; không có bằng chứng lỗi cảnh báo sau khi bấm Xóa hoặc lỗi xử lý DELETE. Không giả định API xóa qua cleanup chứng minh người dùng có nút xóa.

## TCHR_003 — chặn đi tiếp nhưng thiếu hướng dẫn bổ sung email

Nguồn yêu cầu: PDF Group-04, UC006, trang PDF 33 / trang in 31, dòng sự kiện phụ: thiếu dữ liệu bắt buộc hoặc trùng liên lạc thì đánh dấu trường lỗi và yêu cầu bổ sung.

Bước tái hiện:
1. Quản trị viên mở Thêm giáo viên mới; nhập tên “Independent Required Email”, mật khẩu hợp lệ; để email rỗng, focus rồi Tab.
2. Nút Tiếp theo có enabled=false, email có required=true. Vì disabled, lượt kiểm tra không ép click nút.
3. Focus lại email và Enter; vẫn ở bước 1. Không thấy lỗi mới hoặc lời nhắc yêu cầu nhập email. Dấu * vốn có vẫn hiện, không phải phản hồi lỗi phát sinh.

Bằng chứng: [ảnh sau Enter](evidence/teacher-empty-email.png), [trạng thái nút và ảnh chụp nội dung](evidence/ui-observations.json).

Kết luận: FAIL có căn cứ ở phần phản hồi của UC006. Chức năng chặn đi tiếp đang hoạt động. Đợt độc lập này chỉ rà nhánh email trống, không tái nghiệm thu toàn bộ nhánh trùng email/thiếu tên của case gộp. Chưa thử gửi API tạo tài khoản email rỗng và không kết luận máy chủ nhận dữ liệu đó.

## Dữ liệu thử, giới hạn và hướng xử lý

Cleanup các lượt hoàn tất báo không có lỗi; tài khoản/bài/membership được xử lý theo journal. Các lớp 140, 142 và 148 bị API từ chối DELETE do lịch sử liên quan, được chuyển ARCHIVED và vẫn tồn tại. Không gọi là đã xóa sạch. Lớp 140 là lượt thăm dò đầu, có kết quả cleanup được đọc trực tiếp trong phiên; journal trên đĩa đã bị lượt thăm dò kế tiếp dùng cùng thư mục ghi đè, nên không dùng thư mục đó để đếm tổng số lượt/tài nguyên. Từ các lượt sau đã đổi tên thư mục theo thời gian để tránh ghi đè. Các ảnh/log UI đính kèm là lượt còn lưu trên đĩa; phần MCQ có thư mục riêng đầy đủ. Chưa có chính sách xóa lịch sử lâu dài, không tự sửa database.

Hai lượt thăm dò ban đầu gặp click bị thanh hành động cố định che; đã cuộn phần tử vào giữa màn rồi kiểm chứng lại. Không xem các lỗi click này là lỗi sản phẩm. Không có công cụ desktop độc lập với WebDriver để loại trừ hoàn toàn khác biệt với thao tác người thật. Tuy vậy lỗi đáp án lặp lại bằng gõ ký tự, có đối chứng trường khác và dữ liệu lưu lại; mạnh hơn việc chỉ chạy lại assertion cũ.

Chưa xác định commit đang chạy trên staging. Kết luận áp dụng cho thời điểm, tài khoản và màn hình đã ghi; code local chỉ là tham khảo, không chứng minh bản triển khai. Không thay đổi báo cáo 170 ca hoặc các issue đã đóng theo yêu cầu trước.

Đề xuất thứ tự: xử lý mất ký tự ASG_005 trước; bổ sung đường xóa và xác nhận trong issue #351; sửa phản hồi email trống. Chạy lại từng tình huống sau sửa rồi mới cập nhật kết quả nghiệm thu. Ưu tiên nêu trên là đề xuất phân công, chưa phải mức độ đã thống nhất.
