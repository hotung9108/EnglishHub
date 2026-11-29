# Ghi chú rà bằng chứng R7 — 17/11/2026

Đây là nhận xét từ ảnh/network/readback của lần chạy mới và các probe bổ sung, không phải kết luận tất cả ca Failed đều là bug sản phẩm.

| Tình huống | Bằng chứng | Diễn giải |
|---|---|---|
| PROF_005 | Network browser: PUT `/api/v1/users/me` HTTP200; GET sau đó có `phone=abcxyz` | Tái quan sát việc lưu chữ vào số điện thoại; trùng triệu chứng issue #365. UC003 bước 5 yêu cầu kiểm tính hợp lệ; không tạo issue mới |
| LOGIN_004 | UI trả “Tài khoản hoặc mật khẩu không chính xác” cho user fixture LOCKED | Đã từ chối đăng nhập; phần lý do khóa không hiển thị như expected. Trùng issue #364, không được mô tả thành “tài khoản khóa vẫn đăng nhập được” |
| CLV_003 | UC010 trong catalog/SRS, dòng phụ ghi thông báo chưa có lớp và gợi ý liên hệ người phụ trách | Expected có nguồn, không phải tự đặt thêm yêu cầu liên hệ. Cần phân biệt với một lỗi chặn xem danh sách lớp |
| GRD_008 | `ai-suggestion.json`: suggestedScore=3; ảnh `004-final.png`: “Điểm AI đề xuất -- /10”, chưa có nhận xét/annotation trên giao diện | Backend AI đã có gợi ý, UI chưa phản ánh trong khoảng chờ của test. Không mô tả thành AI không trả kết quả. Chưa kiểm tiếp nhánh Duyệt/Từ chối sau khi assertion này dừng |
| TCHR_003 | `teacher-missing-email.json`: valueMissing=true, validationMessage có nội dung, invalidEvents=0 | Chỉ đọc validationMessage không chứng minh người dùng đã nhìn thấy thông báo. Cần rà yêu cầu hướng dẫn/khả năng đi tiếp trước khi kết luận do test hay sản phẩm; chưa tự chuyển thành PASS |
| CLS_002 | `required-class-name.json`: valueMissing=true, Next disabled, invalidEvents=0 | Bước đi tiếp đã bị chặn. Assertion không thấy thông báo không được diễn giải thành “tạo được lớp không tên”; cần rà riêng yêu cầu thông báo |
| GRD_015 | Setup PUT câu hỏi correctAnswer={} bị API từ chối HTTP400 | Chưa tạo được tiền điều kiện câu hỏi thiếu đáp án. BLOCKED do fixture, chưa kiểm được hành vi tính điểm; không phải bằng chứng lỗi tính điểm |
| TC_ASSIGNMENT_45, mã cũ | Response GET thiếu maxSubmissions; PostgreSQL vẫn lưu max_submissions=3 | Assertion cũ so NaN với3; không chứng minh update không lưu. Raw FAIL giữ nguyên, chưa duyệt lại contract cũ |
| Tính điểm BUG-27 | `score-observation.json`: đúng bài 626 trả72%, tổng điểm36/tổng tối đa50 | Chưa có căn cứ bắt buộc trung bình đều bốn kỹ năng67,5%; không xác nhận bug chỉ từ khác công thức mong muốn |

Các probe reset mật khẩu và phân công giáo viên khóa có response và dữ liệu đọc lại trong `manual-priority/<probe>/result.json`. Trạng thái REPRODUCED mô tả triệu chứng; cần trích đúng yêu cầu/issue trước khi nghiệm thu lỗi. Mọi dữ liệu là fixture riêng, cleanup được ghi riêng.

Không thay đổi expected hoặc kết quả lịch sử trong lần rà này.

## Bổ sung xác minh issue #76 bằng Docker lịch sử

Ngày 17/11/2026 đã xác nhận #76 là lỗi thiếu `maxSubmissions` trong phản hồi GET, dù PostgreSQL lưu đúng giá trị 3. Kiểm tra lưu DB trong R7 không bác bỏ lỗi phản hồi này. Commit 230a50b chạy collection đạt 75 PASS/1 FAIL; commit sửa 5f01d32 đạt 76 PASS/0 FAIL. Xem [bằng chứng trước/sau](../HISTORICAL_BUG_REPLAY_2026-11-17/issues/issue-76/report.html). Không thay đổi kết quả chạy thô của R7.
