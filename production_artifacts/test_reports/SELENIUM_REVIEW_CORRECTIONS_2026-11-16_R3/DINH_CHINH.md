# Đính chính sau phản biện bộ Selenium

Đã chạy lại 14 ca liên quan: {"PASSED": 6, "FAILED": 3, "BLOCKED": 5, "SKIPPED": 0}.

**Không dùng115 PASS của lượt R2 làm bằng chứng nghiệm thu đầy đủ.** Có8 kết quả PASS cũ bị rút giá trị nghiệm thu/bao phủ vì sai ánh xạ, còn giả định hoặc thiếu bước. ASG_009 cũ BLOCKED sai nguyên nhân. Báo cáo gốc giữ nguyên như lịch sử; đây không phải lượt chạy mới toàn170 ca.

## Từng ca

### TCHR_003: PASSED trước → FAILED sau sửa

Rút kết luận bao phủ đầy đủ từ PASS cũ: trước chỉ thử email trùng. Mới tách thiếu tên, thiếu email (hai trường bắt buộc có dấu*) và trùng email; ghi mọi nhánh rồi tổng hợp, không dừng bỏ các nhánh sau khi một nhánh lỗi.

AssertionError: Expected values to be strictly deep-equal:
+ actual - expected

+ [
+   {
+     message: 'Expected visible text /Vui lòng nhập.*email|email.*bắt buộc|email.*required|email.*hợp lệ|valid.*email/i\n' +
+       'Wait timed out after 10062ms',
+     scope: 'missing-email'
+   }
+ ]
- []


- PASSED: Login as dedicated admin fixture. 
- PASSED: Thêm giáo viên thiếu trường bắt buộc name; phải đánh dấu lỗi và không tạo tài khoản. 
- FAILED: Thêm giáo viên thiếu trường bắt buộc email; phải đánh dấu lỗi và không tạo tài khoản. TimeoutError: Expected visible text /Vui lòng nhập.*email|email.*bắt buộc|email.*required|email.*hợp lệ|valid.*email/i
Wait timed out after 10062ms
- PASSED: Thêm giáo viên trùng email khác với thiếu dữ liệu; phải báo lỗi. 
- FAILED: Tất cả nhánh thiếu dữ liệu và trùng email phải đạt; không bỏ qua nhánh lỗi. AssertionError: Expected values to be strictly deep-equal:
+ actual - expected

+ [
+   {
+     message: 'Expected visible text /Vui lòng nhập.*email|email.*bắt buộc|email.*required|email.*hợp lệ|valid.*email/i\n' +
+       'Wait timed out after 10062ms',
+     scope: 'missing-email'
+   }
+ ]
- []


Bằng chứng: test/selenium/reports/review-corrections-20261116-r3-confirmed/TCHR_003/

### CLS_003: PASSED trước → BLOCKED sau sửa

Rút PASS nghiệm thu cũ. UC008 PDF38 và file đã chốt chưa nêu rõ quy tắc ngày kết thúc≥bắt đầu. Expected còn ghi giả định/cần xác nhận; chặn PASS cho đến khi có nguồn yêu cầu.

Blocked: Expected result còn ghi giả định/cần xác nhận; chưa được phép dùng hành vi hiện tại làm PASS nghiệm thu. Cần nguồn yêu cầu đã được duyệt.

- BLOCKED: Expected result still contains an unconfirmed assumption; acceptance PASS is not permitted. 

Bằng chứng: test/selenium/reports/review-corrections-20261116-r3-confirmed/CLS_003/

### ASG_003: FAILED trước → FAILED sau sửa

Phản biện code đúng: trước chỉ kiểm Hủy. Đã bổ sung Xác nhận rồi đọc404/danh sách. Khi thực thi vẫn không tìm thấy nút Xóa; nhánh xác nhận chưa tới được, không tuyên bố đã kiểm xóa thành công.

TimeoutError: Missing action /^(Xóa bài tập|Delete Assignment)$/i
Wait timed out after 10273ms

- PASSED: Login as dedicated teacher fixture. 
- FAILED: Bấm Xóa bài có bài nộp, kiểm cảnh báo; Hủy phải giữ bài. TimeoutError: Missing action /^(Xóa bài tập|Delete Assignment)$/i
Wait timed out after 10273ms

Bằng chứng: test/selenium/reports/review-corrections-20261116-r3-confirmed/ASG_003/

### ASG_004: PASSED trước → PASSED sau sửa

Ca đối chứng: Writing lưu nháp, mục tiêu không thay đổi.



- PASSED: Login as dedicated teacher fixture. 
- PASSED: Mở form, nhập dữ liệu WRITING. 
- PASSED: Lưu nháp, kiểm tra danh sách và API. 

Bằng chứng: test/selenium/reports/review-corrections-20261116-r3-confirmed/ASG_004/

### ASG_005: PASSED trước → FAILED sau sửa

Rút PASS cũ: cũ tạo Speaking nháp. Mới phải tạo Reading trắc nghiệm4 lựa chọn, chọn đáp án apple, thang10, xuất bản và đối chiếu học viên thấy bài.

AssertionError: The expression evaluated to a falsy value:

  assert.ok(questions.data[0].correctAnswer?.options?.some(o=>o.content==='apple'&&o.isCorrect))


- PASSED: Login as dedicated teacher fixture. 
- PASSED: Mở form, nhập dữ liệu READING. 
- FAILED: Xuất bản, kiểm tra danh sách và API. AssertionError: The expression evaluated to a falsy value:

  assert.ok(questions.data[0].correctAnswer?.options?.some(o=>o.content==='apple'&&o.isCorrect))


Bằng chứng: test/selenium/reports/review-corrections-20261116-r3-confirmed/ASG_005/

### ASG_006: PASSED trước → PASSED sau sửa

Rút PASS cũ: cũ tạo Reading nháp. Mới upload MP3 thật, kiểm audio duration và currentTime tăng, lưu Listening và đọc lại audio READY.



- PASSED: Login as dedicated teacher fixture. 
- PASSED: Mở form, nhập dữ liệu LISTENING. 
- PASSED: Lưu nháp, kiểm tra danh sách và API. 

Bằng chứng: test/selenium/reports/review-corrections-20261116-r3-confirmed/ASG_006/

### ASG_007: PASSED trước → PASSED sau sửa

Rút PASS cũ: cũ tạo Listening hợp lệ. Mới thực sự upload file .exe chỉ chứa văn bản vô hại; kiểm thông báo từ chối và không có request audio-upload.



- PASSED: Login as dedicated teacher fixture. 
- PASSED: Chọn bài Nghe, upload file .exe vô hại; phải từ chối và không gửi audio-upload. 

Bằng chứng: test/selenium/reports/review-corrections-20261116-r3-confirmed/ASG_007/

### ASG_008: PASSED trước → BLOCKED sau sửa

Rút PASS cũ: cũ kiểm tiêu đề trống. Mục tiêu đúng là biên dung lượng audio; BLOCKED vì chưa có ngưỡng byte được phê duyệt, không lấy50MB trong UI/code làm yêu cầu đã chốt.

Blocked: UC012 yêu cầu chặn file quá dung lượng nhưng PDF Group-04 và file đã chốt không nêu ngưỡng byte tối đa cho audio. Chưa đủ dữ liệu chạy biên limit-1/limit/limit+1; không tự lấy ngưỡng từ code làm đặc tả.

- PASSED: Login as dedicated teacher fixture. 
- BLOCKED: Đối chiếu ngưỡng byte được phê duyệt để upload limit-1, limit, limit+1. Blocked: UC012 yêu cầu chặn file quá dung lượng nhưng PDF Group-04 và file đã chốt không nêu ngưỡng byte tối đa cho audio. Chưa đủ dữ liệu chạy biên limit-1/limit/limit+1; không tự lấy ngưỡng từ code làm đặc tả.

Bằng chứng: test/selenium/reports/review-corrections-20261116-r3-confirmed/ASG_008/

### ASG_009: BLOCKED trước → PASSED sau sửa

BLOCKED cũ sai nguyên nhân: tiêu đề trống khác tiêu đề quá dài. Mới bỏ trống rồi Lưu; kiểm lỗi trường bắt buộc và không tạo bài. Giới hạn tiêu đề200 không phải điều kiện chặn ca trống.



- PASSED: Login as dedicated teacher fixture. 
- PASSED: Bỏ trống tiêu đề, bấm Lưu bản nháp; kiểm lỗi bắt buộc và không có bài được tạo. 

Bằng chứng: test/selenium/reports/review-corrections-20261116-r3-confirmed/ASG_009/

### ASG_010: PASSED trước → BLOCKED sau sửa

Rút PASS cũ: cũ xóa đề Writing. Mới nhập maxSubmissions=-1 thật; ghi giá trị thực tế. Nếu UI chuẩn hóa thành1, không giả vờ đã gửi-1 qua bước lưu hoặc kết luận sản phẩm sai.

Blocked: Ô nhập chuẩn hóa -1 thành 1; chưa đưa được giá trị âm/0 qua bước Lưu. Không dùng một giá trị khác để kết luận ca này đạt hoặc sản phẩm có lỗi.

- PASSED: Login as dedicated teacher fixture. 
- BLOCKED: Nhập số lần làm tối đa -1, bấm Lưu và kiểm lỗi số nguyên ≥1. Blocked: Ô nhập chuẩn hóa -1 thành 1; chưa đưa được giá trị âm/0 qua bước Lưu. Không dùng một giá trị khác để kết luận ca này đạt hoặc sản phẩm có lỗi.

Bằng chứng: test/selenium/reports/review-corrections-20261116-r3-confirmed/ASG_010/

### ASG_011: FAILED trước → BLOCKED sau sửa

Sửa helper nhập số và ghi rõ chuẩn hóa0→1. Bỏ assertion tự đặt rằng UI bắt buộc giữ nguyên0; ca chưa đạt điều kiện dữ liệu đầu vào thì BLOCKED.

Blocked: Ô nhập chuẩn hóa 0 thành 1; chưa đưa được giá trị âm/0 qua bước Lưu. Không dùng một giá trị khác để kết luận ca này đạt hoặc sản phẩm có lỗi.

- PASSED: Login as dedicated teacher fixture. 
- BLOCKED: Nhập số lần làm tối đa 0, bấm Lưu và kiểm lỗi số nguyên ≥1. Blocked: Ô nhập chuẩn hóa 0 thành 1; chưa đưa được giá trị âm/0 qua bước Lưu. Không dùng một giá trị khác để kết luận ca này đạt hoặc sản phẩm có lỗi.

Bằng chứng: test/selenium/reports/review-corrections-20261116-r3-confirmed/ASG_011/

### ASG_012: PASSED trước → PASSED sau sửa

Đối chứng helper số: cấu hình đúng1 rồi đọc dữ liệu lưu.



- PASSED: Login as dedicated teacher fixture. 
- PASSED: Tạo nháp với số lần tối đa 1; đọc lại đúng số. 

Bằng chứng: test/selenium/reports/review-corrections-20261116-r3-confirmed/ASG_012/

### ASG_013: PASSED trước → PASSED sau sửa

Đối chứng helper số: cấu hình đúng2 rồi đọc dữ liệu lưu.



- PASSED: Login as dedicated teacher fixture. 
- PASSED: Tạo nháp với số lần tối đa 2; đọc lại đúng số. 

Bằng chứng: test/selenium/reports/review-corrections-20261116-r3-confirmed/ASG_013/

### DO_023: PASSED trước → BLOCKED sau sửa

Rút kết luận bao phủ đủ chuỗi trạng thái từ PASS cũ. Mới dùng Writing để giữ quyền chấm của giáo viên; nộp thật, mở màn chấm, lưu điểm7/10 và xác nhận COMPLETED/Đã có điểm. Chưa thiết lập được trigger riêng cho Đang chấm thì BLOCKED toàn ca, không dùng nhãn cuối để PASS mọi giai đoạn.

Blocked: Đã nộp và giáo viên chấm thật, API COMPLETED; chưa xác lập được tiền điều kiện riêng cho nhãn SUBMITTED, GRADING. UI hiện Chờ chấm trong khi API PENDING; mở màn chấm chưa chứng minh đã chuyển sang trạng thái Đang chấm. Cần chốt ánh xạ trạng thái/trigger; không dùng nhãn cuối để cho toàn bộ ca PASS.

- PASSED: Login as dedicated student fixture. 
- PASSED: Ghi nhãn Chưa làm trước khi bắt đầu. 
- PASSED: Bắt đầu Writing rồi kiểm nhãn Đang làm. 
- PASSED: Nộp Writing chưa chấm; ghi riêng nhãn Đã nộp. 
- PASSED: Giáo viên mở màn chấm; kiểm riêng giai đoạn Đang chấm. 
- PASSED: Giáo viên lưu điểm7/10 thật; học viên phải thấy Đã chấm và API COMPLETED. 
- BLOCKED: Đối chiếu đủ5 giai đoạn, không chấp nhận một nhóm nhãn thay cho mọi trạng thái. Blocked: Đã nộp và giáo viên chấm thật, API COMPLETED; chưa xác lập được tiền điều kiện riêng cho nhãn SUBMITTED, GRADING. UI hiện Chờ chấm trong khi API PENDING; mở màn chấm chưa chứng minh đã chuyển sang trạng thái Đang chấm. Cần chốt ánh xạ trạng thái/trigger; không dùng nhãn cuối để cho toàn bộ ca PASS.

Bằng chứng: test/selenium/reports/review-corrections-20261116-r3-confirmed/DO_023/

## Cleanup và dữ liệu còn giữ

ARCHIVED không đồng nghĩa DELETED. Không có cleanup.errors chỉ nghĩa là không có lỗi ngoài chính sách hiện tại; không có nghĩa đã xóa sạch.

Bổ sung ASG_005: đã chạy riêng một lần nữa sau khi thêm quan sát đầu vào. [{"letter": "A", "requested": "apple", "actualAfterChange": ""}, {"letter": "B", "requested": "banana", "actualAfterChange": "banana"}, {"letter": "C", "requested": "orange", "actualAfterChange": "orange"}, {"letter": "D", "requested": "pear", "actualAfterChange": "pear"}]

Tag blocker trong catalog được cập nhật đúng mục tiêu sau lượt14 ca; mã băm từng lượt được giữ riêng.

- full-recheck-20261116-r2: {"DELETED": 130, "ARCHIVED": 1}; errors=0; allFixturesDeleted=False.
- manual-all-recheck-20261116-r2: {"DELETED": 91, "ARCHIVED": 1}; errors=0; allFixturesDeleted=False.
- agreed-extra-recheck-20261116-r2: {"DELETED": 316}; errors=0; allFixturesDeleted=True.
- review-corrections-20261116-r3: {"DELETED": 24, "ARCHIVED": 1}; errors=0; allFixturesDeleted=False.
- review-corrections-20261116-r3-teacher: {"DELETED": 14}; errors=0; allFixturesDeleted=True.
- review-corrections-20261116-r3-final: {"DELETED": 25, "ARCHIVED": 1}; errors=0; allFixturesDeleted=False.
- review-corrections-20261116-r3-verified: {"DELETED": 25, "ARCHIVED": 1}; errors=0; allFixturesDeleted=False.
- review-corrections-20261116-r3-confirmed: {"DELETED": 25, "ARCHIVED": 1}; errors=0; allFixturesDeleted=False.
- review-corrections-20261116-r3-mcq-evidence: {"DELETED": 13, "ARCHIVED": 1}; errors=0; allFixturesDeleted=False.

Lớp giữ lại: 101, 103, 118, 122, 124, 128, 132. Chi tiết và lý do trong RETAINED_FIXTURES.json.

Chưa có chính sách tự xóa dài hạn được duyệt. Chủ môi trường cần quyết định thời hạn lưu và cách xử lý dữ liệu có quan hệ lịch sử. Đợt này không tự xóa trực tiếp PostgreSQL hoặc tạo lịch purge.

## Giới hạn và thay đổi helper

Helper số cũ có thể gõ10 thành1010 trên trường điều khiển bằng React. Lượt thử Reading đầu có request modules500 nhưng dữ liệu thang điểm đã sai, nên không dùng nó để khẳng định lỗi của ca Reading hợp lệ. Các lượt thử trung gian được giữ; dùng lượt verified làm kết quả mới.

Các ca khác trong bộ170 chưa được chạy lại trên code sửa này. Không ghép PASS lịch sử vào kết quả14 ca để tạo một lượt nghiệm thu170 ca giả.

Hai mươi kiểm tra offline đã đạt; chúng bảo vệ ánh xạ và quy tắc không PASS khi expected còn giả định, không thay thế bằng chứng Selenium.