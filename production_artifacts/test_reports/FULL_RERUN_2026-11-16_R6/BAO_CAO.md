# Chạy lại toàn bộ Selenium — R6

Hoàn tất **170/170 ca**. Kết quả: **116 PASS, 33 FAIL, 19 BLOCKED, 2 SKIPPED**.

Bắt đầu: 2026-11-16T15-08-42-217Z. Kết thúc: 2026-11-16T15:43:16.446Z. Môi trường: https://staging.hotung9108.me.

Chạy bằng bộ test sau sửa R5; không sửa mã test giữa lượt chạy. Kết quả FAIL là kết quả tự động, cần đối chiếu ảnh/log/API trước khi kết luận một lỗi sản phẩm mới. BLOCKED không đồng nghĩa sản phẩm lỗi; SKIPPED phải đọc lý do loại khỏi phạm vi.

Mã băm bộ kiểm thử: `a6ca849125393111172f9cf9adc9a699f62990ac025bd530da5cee254cb00ca2`. Danh sách mã băm từng tệp được giữ trong summary.json. Chưa ánh xạ chắc chắn bản staging sang commit triển khai.

Các điểm cần cập nhật trong bộ test: PROF_004 vẫn dựa vào biên tên 100 ký tự trong khi đã chốt 2–50; PROF_009/PROF_010 vẫn tự BLOCK vì chính sách mật khẩu dù đã chốt tối thiểu 8 ký tự, có chữ hoa và số; MEM_004 vẫn báo thiếu giới hạn dù đã chốt 150 học viên/lớp; DO_012 cần đối chiếu quyết định không giới hạn số lần nghe. Không yêu cầu người dùng chốt lại các quyết định đã có và không tính các điểm này là lỗi sản phẩm. USER_004 gặp trang nội dung trống khi đợi ô tìm kiếm; chưa đủ bằng chứng gọi là lỗi lọc vai trò. ASG_018 bị stale element nên chưa có kết luận nghiệp vụ từ lượt này. GRD_015 bị chặn ở bước tạo dữ liệu câu hỏi do API 400; cần kiểm tra payload fixture trước khi kết luận về tính điểm.

## So với lượt đầy đủ trước

R2: 115 PASS, 38 FAIL, 15 BLOCKED, 2 SKIPPED. Hai lượt khác phiên bản bộ kiểm thử nên chênh lệch trạng thái không tự chứng minh sản phẩm đã được sửa hoặc phát sinh hồi quy.

Có 22 ca đổi trạng thái:

| Ca | R2 | R6 | Nội dung |
|---|---|---|
| LOGOUT_001 | FAILED | PASSED | Đăng xuất thành công |
| USER_003 | FAILED | PASSED | Tìm kiếm không có kết quả → thông báo + xóa điều kiện |
| USER_004 | PASSED | FAILED | Lọc theo vai trò |
| TCHR_003 | PASSED | FAILED | Thêm giáo viên thiếu dữ liệu bắt buộc / trùng liên lạc |
| CLS_003 | PASSED | BLOCKED | Ngày kết thúc TRƯỚC ngày bắt đầu (ngoài biên) bị từ chối |
| MEM_002 | FAILED | PASSED | Thêm học viên đã có trong lớp |
| ASG_005 | PASSED | FAILED | Tạo bài tập Đọc trắc nghiệm có đáp án + thang điểm |
| ASG_007 | PASSED | FAILED | Upload tệp sai định dạng (.exe) cho bài Nghe |
| ASG_008 | PASSED | BLOCKED | Tệp âm thanh tại biên dung lượng (limit-1, limit, limit+1) |
| ASG_009 | BLOCKED | PASSED | Thiếu tiêu đề bắt buộc |
| ASG_010 | PASSED | BLOCKED | Số lần làm tối đa = -1 |
| ASG_011 | FAILED | BLOCKED | Số lần làm tối đa = 0 |
| ASG_019 | PASSED | FAILED | Mở → Khóa bài tập; HV không nộp mới được |
| DO_009 | FAILED | PASSED | Bài Đọc: trả lời đủ và lưu |
| DO_011 | FAILED | PASSED | Bài Nghe: phát audio + chọn đáp án |
| DO_016 | PASSED | FAILED | Mất mạng khi nộp |
| DO_019 | FAILED | PASSED | Làm lại: lần = max-1, = max (nút bị vô hiệu) |
| DO_023 | PASSED | BLOCKED | Nhãn trạng thái: Chưa làm → Đang làm → Đã nộp → Đang chấm → Đã chấm |
| SCR_004 | FAILED | PASSED | Điều chỉnh điểm kèm lý do; lưu lịch sử |
| SCR_005 | FAILED | PASSED | Điều chỉnh điểm ngoài khoảng / thiếu lý do |
| RES_010 | FAILED | PASSED | Xuất báo cáo |
| NFR_004 | FAILED | PASSED | Nút hành động Lưu/Hủy/Xóa/Sửa có tên gọi thống nhất giữa các màn |

## Cleanup

Đã xóa 132 tài nguyên; 1 tài nguyên giữ ARCHIVED; 0 tài nguyên chưa xử lý. Số lỗi cleanup: 0.

ARCHIVED vẫn còn tồn tại, không đồng nghĩa DELETED. Các lớp này bị API từ chối xóa do dữ liệu lịch sử; xem fixture-journal.json và cần người quản lý môi trường quyết định chính sách lưu/xóa. Không xóa trực tiếp database.

- class ID 172: API refuses deletion of related historical data (409); class closed after owned members removed

## Toàn bộ kết quả

| Ca | Kết quả | Nội dung | Lý do |
|---|---|---|---|
| LOGIN_001 | PASSED | Đăng nhập thành công (email đúng, mật khẩu đúng, tài khoản hoạt động) |  |
| LOGIN_002 | PASSED | Email đúng, mật khẩu sai |  |
| LOGIN_003 | PASSED | Email chưa đăng ký |  |
| LOGIN_004 | FAILED | Tài khoản bị khóa | AssertionError: The input did not match the regular expression /tạm khóa/temporarily locked/account is locked/iu. Input:  'Tài khoản hoặc mật khẩu không chính xác.'  |
| LOGIN_005 | PASSED | Để trống cả hai trường |  |
| LOGIN_006 | PASSED | Chỉ trống email |  |
| LOGIN_007 | PASSED | Chỉ trống mật khẩu |  |
| LOGIN_008 | PASSED | Email sai định dạng - thiếu @ |  |
| LOGIN_009 | PASSED | Email sai định dạng - thiếu tên miền |  |
| LOGIN_010 | PASSED | Email có khoảng trắng đầu/cuối |  |
| LOGIN_011 | PASSED | Email viết hoa/thường khác nhau |  |
| LOGIN_012 | PASSED | Mật khẩu phân biệt hoa/thường |  |
| LOGIN_013 | PASSED | Mật khẩu rất dài (256 ký tự) |  |
| LOGIN_014 | PASSED | Mật khẩu 1 ký tự |  |
| LOGIN_015 | PASSED | SQL Injection tại trường email |  |
| LOGIN_016 | PASSED | XSS tại trường email |  |
| LOGIN_017 | PASSED | Nhấn Enter để đăng nhập |  |
| LOGIN_018 | PASSED | Mật khẩu được che; nút hiện/ẩn mật khẩu (nếu có) |  |
| LOGIN_019 | PASSED | Nút đăng nhập bị vô hiệu hóa khi đang xử lý |  |
| LOGIN_020 | PASSED | Trường nhập có nhãn hiển thị, placeholder không thay nhãn |  |
| LOGIN_021 | PASSED | Truy cập trang yêu cầu đăng nhập khi chưa xác thực |  |
| LOGIN_022 | PASSED | Duy trì phiên sau khi tải lại trang |  |
| LOGIN_023 | PASSED | Đăng nhập Giáo viên điều hướng đúng không gian |  |
| LOGIN_024 | PASSED | Đăng nhập Học viên điều hướng đúng không gian |  |
| LOGIN_025 | PASSED | Đăng nhập Quản lý điều hướng đúng không gian |  |
| LOGOUT_001 | PASSED | Đăng xuất thành công |  |
| LOGOUT_002 | PASSED | Xóa thông tin xác thực trên trình duyệt sau đăng xuất |  |
| LOGOUT_003 | PASSED | Nút Back sau đăng xuất không vào lại được trang nội bộ |  |
| LOGOUT_004 | PASSED | Phiên hết hạn tự chuyển về đăng nhập |  |
| LOGOUT_005 | PASSED | Đăng xuất ở tab này, tab kia gọi API |  |
| PROF_001 | PASSED | Hiển thị thông tin cá nhân hiện tại |  |
| PROF_002 | PASSED | Cập nhật họ tên hợp lệ |  |
| PROF_003 | PASSED | Họ tên để trống |  |
| PROF_004 | BLOCKED | Họ tên tại biên độ dài tối đa (giả định 100: 99/100/101 ký tự) | Blocked: Excel giả định 100 ký tự; UC003 không quy định max 100. Cần chốt giới hạn trước khi khẳng định 99/100 pass, 101 fail. |
| PROF_005 | FAILED | Số điện thoại sai định dạng | TimeoutError: Missing validation error /điện thoại/phone/định dạng/invalid/i Wait timed out after 10203ms |
| PROF_006 | PASSED | XSS trong họ tên |  |
| PROF_007 | PASSED | Đổi mật khẩu hợp lệ |  |
| PROF_008 | PASSED | Mật khẩu cũ sai |  |
| PROF_009 | BLOCKED | Mật khẩu mới 7 ký tự (biên tối thiểu 8 - giả định) | Blocked: Excel giả định tối thiểu 8 ký tự, UC003 không chốt độ dài/chính sách độ mạnh. Abc1234 không đủ làm oracle từ SRS. |
| PROF_010 | BLOCKED | Mật khẩu mới 8 ký tự (biên tối thiểu 8 - giả định) | Blocked: Excel giả định mật khẩu 8 ký tự Abc12345 hợp lệ; SRS không chốt chính sách độ mạnh. Cần xác nhận trước khi đổi expected. |
| PROF_011 | PASSED | Mật khẩu mới không khớp xác nhận |  |
| PROF_012 | BLOCKED | Mật khẩu mới trùng mật khẩu cũ | Blocked: Excel cho phép từ chối hoặc ghi nhận; SRS không quy định cấm trùng mật khẩu cũ. Chưa có Expected Result xác định. |
| USER_001 | PASSED | Hiển thị danh sách tài khoản + ô tìm kiếm + bộ lọc |  |
| USER_002 | PASSED | Tìm kiếm theo email có kết quả |  |
| USER_003 | PASSED | Tìm kiếm không có kết quả → thông báo + xóa điều kiện |  |
| USER_004 | FAILED | Lọc theo vai trò | TimeoutError: Missing visible control main input.adm-search-input Wait timed out after 10162ms |
| USER_005 | PASSED | Tạo tài khoản hợp lệ |  |
| USER_006 | PASSED | Tạo tài khoản trùng email |  |
| USER_007 | PASSED | Tạo tài khoản thiếu trường bắt buộc |  |
| USER_008 | PASSED | Email sai định dạng khi tạo |  |
| USER_009 | PASSED | Sửa thông tin tài khoản |  |
| USER_010 | PASSED | Hủy thao tác tạo/sửa |  |
| USER_011 | PASSED | Khóa tài khoản rồi đăng nhập bằng tài khoản đó |  |
| USER_012 | PASSED | Mở khóa tài khoản rồi đăng nhập lại |  |
| USER_013 | PASSED | Phân trang / dữ liệu lớn |  |
| RBAC_001 | PASSED | Đổi vai trò Học viên → Giáo viên |  |
| RBAC_002 | PASSED | Quản lý tự tước quyền quản trị của chính mình |  |
| RBAC_003 | PASSED | Giáo viên truy cập URL quản trị |  |
| RBAC_004 | PASSED | Học viên truy cập URL giảng dạy (tạo bài tập) |  |
| RBAC_005 | PASSED | IDOR: Học viên A xem bài làm của Học viên B qua URL/ID |  |
| RBAC_006 | PASSED | API từ chối khi thiếu/giả token |  |
| TCHR_001 | PASSED | Xem danh sách giáo viên + tìm kiếm/lọc |  |
| TCHR_002 | PASSED | Thêm giáo viên hợp lệ |  |
| TCHR_003 | FAILED | Thêm giáo viên thiếu dữ liệu bắt buộc / trùng liên lạc | AssertionError: Expected values to be strictly deep-equal: + actual - expected  + [ +   { +     message: 'Expected visible text /Vui lòng nhập.*email/email.*bắt buộc/email.*required/email.*hợp lệ/valid.*email/i\n' + +       'Wait timed out after 10072ms', +     scope: 'missing-email' +   } + ] - []  |
| TCHR_004 | PASSED | Khóa/Mở khóa giáo viên |  |
| STDT_001 | PASSED | Thêm học viên hợp lệ |  |
| STDT_002 | PASSED | Trùng mã học viên hoặc email |  |
| STDT_003 | FAILED | Sửa thông tin học viên | TimeoutError: Missing action /^(Chỉnh sửa/Sửa thông tin/Edit Profile/Edit)$/i Wait timed out after 10225ms |
| STDT_004 | PASSED | Tìm kiếm học viên không có kết quả |  |
| CLS_001 | PASSED | Tạo lớp mới hợp lệ và gán giáo viên phụ trách |  |
| CLS_002 | FAILED | Tạo lớp thiếu tên | TimeoutError: Missing validation error /tên lớp/class name/bắt buộc/required/i Wait timed out after 10162ms |
| CLS_003 | BLOCKED | Ngày kết thúc TRƯỚC ngày bắt đầu (ngoài biên) bị từ chối | Blocked: Expected result còn ghi giả định/cần xác nhận; chưa được phép dùng hành vi hiện tại làm PASS nghiệm thu. Cần nguồn yêu cầu đã được duyệt. |
| CLS_004 | PASSED | Ngày kết thúc BẰNG ngày bắt đầu (đúng biên) |  |
| CLS_005 | PASSED | Ngày kết thúc SAU ngày bắt đầu 1 ngày (trong biên) |  |
| CLS_006 | PASSED | Phân công giáo viên bị khóa/không khả dụng |  |
| CLS_007 | FAILED | Đóng lớp rồi mở lại | TimeoutError: Missing action /^(Đóng lớp/Kết thúc lớp/Close Class/Complete Class)$/i Wait timed out after 10035ms |
| CLS_008 | PASSED | Sửa thông tin lớp |  |
| MEM_001 | PASSED | Thêm học viên vào lớp |  |
| MEM_002 | PASSED | Thêm học viên đã có trong lớp |  |
| MEM_003 | PASSED | Xóa học viên có xác nhận; hủy xác nhận |  |
| MEM_004 | BLOCKED | Sĩ số tối đa: max-1, max, max+1 (nếu có giới hạn) | Blocked: Excel ghi nếu có giới hạn; UC009 không quy định giá trị max hoặc quan hệ với metadata Sĩ số. Cần xác nhận giới hạn trước khi sinh dữ liệu biên. |
| MEM_005 | PASSED | Giáo viên chỉ quản lý lớp mình phụ trách |  |
| CLV_001 | PASSED | Học viên chỉ thấy lớp mình tham gia |  |
| CLV_002 | PASSED | Giáo viên chỉ thấy lớp mình phụ trách |  |
| CLV_003 | FAILED | Chưa thuộc lớp nào | TimeoutError: Expected visible text /liên hệ/contact/i Wait timed out after 10206ms |
| ASG_001 | PASSED | Lọc bài tập theo kỹ năng (Nghe/Nói/Đọc/Viết) |  |
| ASG_002 | FAILED | Lọc theo trạng thái mở/đóng + tìm từ khóa | TimeoutError: Missing action /^(Đang mở/Open)(\s*\(?\d*\)?)?$/i Wait timed out after 10036ms |
| ASG_003 | FAILED | Xóa bài tập đã có học viên nộp | TimeoutError: Missing action /^(Xóa bài tập/Delete Assignment)$/i Wait timed out after 10234ms |
| ASG_004 | PASSED | Tạo bài tập Viết hợp lệ và lưu nháp |  |
| ASG_005 | FAILED | Tạo bài tập Đọc trắc nghiệm có đáp án + thang điểm | AssertionError: The expression evaluated to a falsy value:    assert.ok(questions.data[0].correctAnswer?.options?.some(o=>o.content==='apple'&&o.isCorrect))  |
| ASG_006 | PASSED | Tạo bài tập Nghe tải file âm thanh hợp lệ |  |
| ASG_007 | FAILED | Upload tệp sai định dạng (.exe) cho bài Nghe | TimeoutError: Missing visible control .assignment-edit-header select Wait timed out after 10134ms |
| ASG_008 | BLOCKED | Tệp âm thanh tại biên dung lượng (limit-1, limit, limit+1) | Blocked: UC012 yêu cầu chặn file quá dung lượng nhưng PDF Group-04 và file đã chốt không nêu ngưỡng byte tối đa cho audio. Chưa đủ dữ liệu chạy biên limit-1/limit/limit+1; không tự lấy ngưỡng từ code làm đặc tả. |
| ASG_009 | PASSED | Thiếu tiêu đề bắt buộc |  |
| ASG_010 | BLOCKED | Số lần làm tối đa = -1 | Blocked: Ô nhập chuẩn hóa -1 thành 1; chưa đưa được giá trị âm/0 qua bước Lưu. Không dùng một giá trị khác để kết luận ca này đạt hoặc sản phẩm có lỗi. |
| ASG_011 | BLOCKED | Số lần làm tối đa = 0 | Blocked: Ô nhập chuẩn hóa 0 thành 1; chưa đưa được giá trị âm/0 qua bước Lưu. Không dùng một giá trị khác để kết luận ca này đạt hoặc sản phẩm có lỗi. |
| ASG_012 | PASSED | Số lần làm tối đa = 1 |  |
| ASG_013 | PASSED | Số lần làm tối đa = 2 |  |
| ASG_014 | BLOCKED | Số lần làm tối đa = 1000 | Blocked: Expected result còn ghi giả định/cần xác nhận; chưa được phép dùng hành vi hiện tại làm PASS nghiệm thu. Cần nguồn yêu cầu đã được duyệt. |
| ASG_015 | BLOCKED | Điểm tối đa / điểm từng câu: âm, 0, thập phân, quá lớn | Blocked: Excel ghi chỉ chấp nhận giá trị hợp lệ nhưng chưa định nghĩa quy tắc cho 0/0.5/1000. UC012 không chốt giới hạn này. |
| ASG_016 | FAILED | Hạn nộp ở quá khứ | TimeoutError: Missing validation error /hạn/deadline/quá khứ/past/i Wait timed out after 10018ms |
| ASG_017 | FAILED | Nháp → Mở bài tập (có hộp xác nhận) | TimeoutError: Missing visible control [role=dialog],.adm-modal,.confirm-dialog,.modal-overlay,.tad-modal-overlay Wait timed out after 10085ms |
| ASG_018 | FAILED | Mở bài khi hạn nộp đã qua | StaleElementReferenceError: stale element reference: stale element not found in the current frame   (Session info: chrome=157.0.8103.52) |
| ASG_019 | FAILED | Mở → Khóa bài tập; HV không nộp mới được | TimeoutError: Missing visible control .teacher-hero-actions select Wait timed out after 10133ms |
| ASG_020 | PASSED | Hủy xác nhận khóa |  |
| ASG_021 | FAILED | Khóa → Mở lại | TimeoutError: Missing action /^(Mở lại bài tập/Mở bài tập/Reopen Assignment/Open Assignment)$/i Wait timed out after 10172ms |
| ASG_022 | PASSED | HV không thấy bài ở trạng thái Nháp |  |
| DO_001 | PASSED | Xem chi tiết bài tập |  |
| DO_002 | PASSED | Xem bài đã khóa / chưa mở |  |
| DO_003 | PASSED | Làm bài Viết: nhập nội dung và lưu |  |
| DO_004 | BLOCKED | Giới hạn số từ Viết: min-1, min, max, max+1 | Blocked: UC016 yêu cầu hiển thị word count limit nhưng không chốt min/max số từ; Excel cũng ghi xác nhận limit. Cần cấu hình bài mẫu có giới hạn được phê duyệt. |
| DO_005 | PASSED | Tải tệp bài viết sai định dạng |  |
| DO_006 | PASSED | Bài Nói: ghi âm → nghe lại → lưu |  |
| DO_007 | PASSED | Ghi âm lại sau khi hủy bản tạm |  |
| DO_008 | PASSED | Từ chối quyền micro |  |
| DO_009 | PASSED | Bài Đọc: trả lời đủ và lưu |  |
| DO_010 | FAILED | Chưa trả lời hết: cảnh báo số câu trống | TimeoutError: Expected visible text /3\s*(câu/questions)/(?:còn trống/unanswered).*3/i Wait timed out after 10001ms |
| DO_011 | PASSED | Bài Nghe: phát audio + chọn đáp án |  |
| DO_012 | BLOCKED | Giới hạn số lượt nghe: lần 1, lần cuối, lần cuối+1 | Blocked: Excel ghi nếu bật giới hạn; UC019 không quy định max lượt nghe và API cấu hình module hiện không có giới hạn. Cần quy tắc/cấu hình được phê duyệt. |
| DO_013 | FAILED | Nộp bài: hộp thoại xác nhận → Xác nhận | TimeoutError: Missing visible control [role=dialog],.adm-modal,.confirm-dialog,.modal-overlay,.tad-modal-overlay Wait timed out after 10111ms |
| DO_014 | FAILED | Nộp bài: Hủy xác nhận | TimeoutError: Missing visible control [role=dialog],.adm-modal,.confirm-dialog,.modal-overlay,.tad-modal-overlay Wait timed out after 10099ms |
| DO_015 | PASSED | Nhấn nộp bài hai lần liên tiếp |  |
| DO_016 | FAILED | Mất mạng khi nộp | TimeoutError: Missing visible control .overview-cta-btn Wait timed out after 10142ms |
| DO_017 | SKIPPED | Hết giờ tự động thu bài | Không có chức năng tự nộp khi hết giờ; loại khỏi phạm vi kiểm thử theo xác nhận của người dùng. |
| DO_018 | PASSED | Sau khi nộp, số lần làm tăng 1; bài trắc nghiệm được chấm sơ bộ |  |
| DO_019 | PASSED | Làm lại: lần = max-1, = max (nút bị vô hiệu) |  |
| DO_020 | PASSED | Làm lại khi bài đã bị khóa |  |
| DO_021 | PASSED | Lịch sử các lần nộp hiển thị đúng |  |
| DO_022 | PASSED | Xem lại bài làm sau khi nộp |  |
| DO_023 | BLOCKED | Nhãn trạng thái: Chưa làm → Đang làm → Đã nộp → Đang chấm → Đã chấm | Blocked: Đã nộp và giáo viên chấm thật, API COMPLETED; chưa xác lập được tiền điều kiện riêng cho nhãn SUBMITTED, GRADING. UI hiện Chờ chấm trong khi API PENDING; mở màn chấm chưa chứng minh đã chuyển sang trạng thái Đang chấm. Cần chốt ánh xạ trạng thái/trigger; không dùng nhãn cuối để cho toàn bộ ca PASS. |
| GRD_001 | PASSED | Chấm thủ công hợp lệ |  |
| GRD_002 | PASSED | Nhập điểm -0.1 (thang tối đa 10 - giả định) |  |
| GRD_003 | PASSED | Nhập điểm 0 (thang tối đa 10 - giả định) |  |
| GRD_004 | PASSED | Nhập điểm 10 (thang tối đa 10 - giả định) |  |
| GRD_005 | PASSED | Nhập điểm 10.1 (thang tối đa 10 - giả định) |  |
| GRD_006 | PASSED | Điểm không phải số |  |
| GRD_007 | BLOCKED | Nhận xét trống | Blocked: Excel Expected Result ghi hành vi theo quy định (ghi nhận); UC024 chưa chốt nhận xét trống có được lưu không. |
| GRD_008 | FAILED | AI hỗ trợ chấm Viết: highlight lỗi, giải thích, điểm đề xuất | TimeoutError: Expected visible text /(?:Điểm AI đề xuất/AI Suggested(?: Score)?)\s*:?\s*3\.5\s*\/\s*10/i Wait timed out after 10031ms |
| GRD_009 | PASSED | AI chậm/gián đoạn → cho chấm thủ công / gửi lại |  |
| GRD_010 | BLOCKED | AI với bài viết rỗng/rất ngắn/ngôn ngữ khác | Blocked: Excel yêu cầu phản hồi hợp lý nhưng không định nghĩa tiêu chí đánh giá. Cần bài mẫu 1 từ/tiếng Việt và oracle nội dung AI trước khi tự động kết luận. |
| GRD_011 | FAILED | AI hỗ trợ chấm Nói: transcript + IPA + điểm đề xuất | TimeoutError: Expected visible text /Today I would like to talk/ Wait timed out after 10179ms |
| GRD_012 | SKIPPED | Ghi âm chất lượng kém/nhiều tạp âm | Không có đặc tả xử lý audio nhiễu; loại khỏi phạm vi kiểm thử theo xác nhận của người dùng. |
| GRD_013 | PASSED | Chấm tự động Đọc: 0 đúng / một phần / tất cả đúng |  |
| GRD_014 | BLOCKED | Chấm tự động Nghe: điền từ khớp/ không khớp hoa-thường, khoảng trắng | Blocked: UC028 nói so với đáp án chuẩn nhưng không nêu trim/case folding. Excel ghi nhất quán với quy ước mà chưa cung cấp quy ước. |
| GRD_015 | BLOCKED | Bài Đọc/Nghe chưa có đáp án chuẩn | Error: PUT /questions/267: HTTP 400 {"error":"correctAnswer phải là {\"options\": [...]} cho MULTIPLE_CHOICE hoặc {\"correctAnswer\": \"...\"} cho SHORT_ANSWER."} |
| GRD_016 | PASSED | GV không chấm được bài của lớp không phụ trách |  |
| SCR_001 | PASSED | Học viên chỉ thấy điểm của mình |  |
| SCR_002 | FAILED | Giáo viên xem điểm cả lớp; lọc theo bài/khoảng thời gian | AssertionError: Gradebook must expose date filter  0 !== 2  |
| SCR_003 | PASSED | Bài chưa chấm hiển thị 'Đang chấm' |  |
| SCR_004 | PASSED | Điều chỉnh điểm kèm lý do; lưu lịch sử |  |
| SCR_005 | PASSED | Điều chỉnh điểm ngoài khoảng / thiếu lý do |  |
| RES_001 | FAILED | Học viên xem kết quả học tập (biểu đồ, TB kỹ năng, % hoàn thành) | AssertionError: Student must be allowed to view own learning results |
| RES_002 | FAILED | Chưa có bài được chấm | TimeoutError: Expected visible text /chưa.*dữ liệu/chưa.*kết quả/no data/not enough/no results/i Wait timed out after 10003ms |
| RES_003 | PASSED | Xem bài chữa: đáp án, nhận xét GV, lỗi AI |  |
| RES_004 | PASSED | Không xem được bài chữa khi chưa chấm |  |
| RES_005 | PASSED | Giáo viên đánh giá năng lực học viên |  |
| RES_006 | FAILED | Học viên mới thiếu dữ liệu | TimeoutError: Expected visible text /chưa.*dữ liệu/dữ liệu.*hạn chế/limited data/insufficient/not enough/i Wait timed out after 10007ms |
| RES_007 | FAILED | Theo dõi tiến độ lớp: % hoàn thành, chưa nộp, nộp muộn | TimeoutError: Missing action /^(Bài tập/Assignments)$/i Wait timed out after 10304ms |
| RES_008 | FAILED | Dashboard Quản lý hiển thị chỉ số tổng | TimeoutError: Expected visible text /tổng số người dùng/total users/i Wait timed out after 10189ms |
| RES_009 | FAILED | Lọc theo thời gian không có dữ liệu | TimeoutError: Expected visible text /không.*dữ liệu/no.*data/i Wait timed out after 10138ms |
| RES_010 | PASSED | Xuất báo cáo |  |
| NFR_001 | FAILED | Biểu mẫu có nhãn, trường bắt buộc, thông báo lỗi bằng chữ | AssertionError: login: required indicator missing |
| NFR_002 | PASSED | Phản hồi trạng thái thao tác (loading/thành công/lỗi) |  |
| NFR_003 | PASSED | Điều hướng bằng menu và nút quay lại |  |
| NFR_004 | PASSED | Nút hành động Lưu/Hủy/Xóa/Sửa có tên gọi thống nhất giữa các màn |  |
| NFR_005 | BLOCKED | Biểu tượng của cùng hành động giống nhau giữa các màn | Blocked: Chưa đủ biểu tượng /Sửa/Edit/i ở ba danh sách để so sánh. Cần checklist thủ công hoặc chốt lại các màn có cùng hành động; không suy ra icon thiếu là icon không nhất quán. |
| NFR_006 | FAILED | Nhãn trạng thái nghiệp vụ cùng ý nghĩa thì hiển thị giống nhau | AssertionError: Same account status must have the same text in list/detail |
| NFR_007 | PASSED | Trạng thái có chữ mô tả, không chỉ phân biệt bằng màu |  |
| NFR_008 | PASSED | Hiển thị đúng trên Chrome & Edge, zoom 100% |  |
| NFR_009 | FAILED | Danh sách rỗng có thông báo + xóa điều kiện lọc | TimeoutError: Clearing the search must restore the nonempty fixture list Wait timed out after 10133ms |

## Tệp gốc

- [HTML bộ chạy](D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/reports/full-rerun-20261116-r6/index.html)
- [JSON kết quả](D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/reports/full-rerun-20261116-r6/summary.json)
- [Nhật ký fixture và cleanup](D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/reports/full-rerun-20261116-r6/fixture-journal.json)
