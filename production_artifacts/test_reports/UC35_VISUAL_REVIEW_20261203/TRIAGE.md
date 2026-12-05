# Đối soát lượt chụp đầu và giới hạn

## PC `2026-12-03T09-25-58-021Z`

35 case đầu của35UC;132ảnh. Raw procedure:32PASSED/3FAILED. Cleanup0lỗi; schema/API có thể giữ lớp archive vì lịch sử, xem cleanup và fixture-journal của run. Triển khai chưa xác minh SHA. Chrome158; CSS1366×768 đã đo từ ảnh/checkpoints. Không đại diện mọi nhánh của35UC.

| Case / UC | Quan sát thực tế | Phân loại ở run Qase40 | Hành động tiếp |
|---|---|---|---|
| ASG_017 / UC013 | Bấm mở bài nháp; không tìm thấy modal; trang chỉnh sửa hiển thị Đang mở và Đóng nộp bài | FAIL; SRS cuối bước3–4 yêu cầu hộp xác nhận; chưa tạo defect mới từ timeout riêng | Kiểm nguồn bổ sung, thao tác độc lập và hậu điều kiện Student; giữ ảnh/log |
| GRD_008_ACCEPTED / UC025 | API có suggestedScore3; ảnh có Điểm AI đề xuất3.0/10.0 và điểm thô3/10; regex cũ chỉ nhận3/10 nên hết120giây chờ | BLOCKED do procedure; raw FAILED giữ nguyên trong artifacts/comment | Đã sửa test chấp nhận số tương đương với phần thập phân0; phải chạy lại đủ Duyệt/Từ chối/lưu, chưa chuyển PASS |
| RES_005 / UC033 | UI đã hiện nhận xét mới trong lịch sử; POST201 trả “Đã lưu đánh giá.”; test chờ “Đã lưu nhận xét” nên chưa tới bước API persistence | BLOCKED do procedure; không gọi là lỗi lưu nhận xét | Đã thay chờ câu toast bằng nội dung chính xác, đúng học viên/lớp, UI/API và reload. Cần run mới; chưa PASS |

Đây là thay đổi test, không sửa FE/BE/AI sản phẩm. Các module được import đầu process nên lượt PC đầu vẫn chạy procedure cũ; chỉnh sửa chỉ áp dụng process mới. Snapshot runner đầu được lưu cùng run. Không dùng fingerprint của bản mới thay lịch sử cũ.

Ảnh PC đầu được chụp ngay sau bước, có các trạng thái loading. Ảnh loading hợp lệ để rà UI trung gian nhưng chưa chứng minh trang đã tải xong. Runner sau bổ sung settled/fullpage cùng timeout; nếu chưa ổn định ghi NOT_VERIFIED, không tự PASS.

## Tablet thử nghiệm `2026-12-03T09-37-36-095Z`

CDP mobile=true có auto-zoom khi nội dung rộng hơn viewport. Có checkpoint thực tế1185×1706 trong profile yêu cầu820×1180; PNG vẫn820×1180pixel không chứng minh CSS viewport đúng. Một số cú bấm đã không mở đúng trang; thất bại selector sau đó chưa đủ chứng minh form không tồn tại. Không đăng các kết quả này thành lỗi sản phẩm khi chưa chạy lại cấu hình cố định và xem ảnh.

Runner mới dùng responsive viewport cố định + touch; ghi rõ chưa là thiết bị thật/Safari. Không sửa CSS/DOM để làm đẹp ảnh. Gallery so sánh ưu tiên lượt đo viewport khớp; vẫn giữ trial để truy vết.

## Qase và tính đầy đủ

Run40 có35case duy nhất và167attachment được đọc lại:35ZIP case +132PNG trực tiếp. QQL tìm kết quả còn trả0 trong khi qase_get run và qase_list result đã trả35; dùng readback từ các bản ghi thực, không gửi lại batch để tránh nhân đôi lịch sử. Endpoint GET v1/result/... không đọc được ở adapter hiện tại; qase_list hoạt động. File verification ghi riêng việc tải và kiểm hash, chỉ công bố đã xác minh đủ sau khi hoàn tất.

Case link hiện có không đồng nghĩa mọi ảnh trong chiến dịch đã lên Qase. Trial tablet, run tiếp theo và các nhánh bổ sung phải có receipt/run riêng. Giữ nguyên run38/39.

Checklist nguồn hiện trích265mục từ35spec: bước chính, nhánh phụ, hậu điều kiện; chưa review ngữ nghĩa từng mục và chưa gắn evidence từng nhánh. Mapping case cùngUC chỉ là ứng viên, không được dùng làm phần trăm coverage. Cần bổ sung quyết định PM03/12 và nhánh từ issues vào mapping cuối.

## Gián đoạn tiến trình và bộ nhớ máy chạy, khoảng15:09–15:30UTC

Các worker13:09 và E2E14:32 không còn PID hay ChromeDriver tương ứng khi kiểm lại, trong khi summary chưa cófinishedAt. Đã giữ kết quả, ghi interruption.json, dùng nhật ký fixture để recovery; không biến các case dở thànhPASS hoặc coi toàn bộ selection đã chạy.

Worker mới15:20 dùng lựa chọn các case còn thiếu và profile trênD. Tuy nhiên việc chạy đồng thời nhiều browser làm shell báo `0x800705AF`, bộ nhớ ảo không đủ. Đã đặtSTOP_AFTER_CASE cho các lượt rộng và chờ cleanup. Hai ChromeDriver tiếp tục không phản hồi ở `/sessions` sau hai lần probe cótimeout3giây; đã xác minh PID/parent thuộc đúng worker kiểm thử rồi đóng riêng cây Chrome/ChromeDriver đó để giải phóng bộ nhớ. Không suy ra lỗi sản phẩm từ các ca bị ảnh hưởng; cần chạy lại khi môi trường ổn định.

Launcher hiện chặn mở thêm worker trình duyệt khi còn worker chiến dịch đang sống. Inspector đọc handle, thời điểm tạo process và đường dẫn thực thi để tránh nhầmPID tái sử dụng. Tiếp tục tuần tự từng worker; nhiều vai trò trong cùngE2E vẫn dùng profile riêng và xác thực đúngID bằng API từ browser.

Các case mới đầu chuỗi đã đi qua Admin tạo lớp và thêm học viên bằngUI, Teacher/Student thấy chính lớp đó saureload. Trước đây việc ép đăng nhập lại và xóa storage mỗi lần quay về vai trò làm procedure gặp tranglogin trống. Bản mới quay lại browser đã đăng nhập của vai trò, kiểmID/role bằng phiên đó; chỉ đăng nhập quaUI khi profile chưa được xác thực. Chưa coi chỉnh sửa procedure là đã chạy đạt toàn bộE2E.
