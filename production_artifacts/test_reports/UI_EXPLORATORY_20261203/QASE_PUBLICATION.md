# Đồng bộ Qase để kiểm lại — 03/12/2026

**Đã đọc lại32/32case trên Qase.** Không nhân bản17case cũ và không sửa kết quả run38. Nguồn có thể thực hiện lại bằng tiếng Việt: [JSON32case trong test/manual](../../../test/manual/qase/ui-exploratory-20261203.json), [payload và receipt cuối](qase-publication/verification-readback.json).

- [Test plan11 — bộ32case để tạo lượt kiểm mới](https://app.qase.io/plan/EAM/11).
- [Suite321 —17case giữ ID8017–8033](https://app.qase.io/project/EAM?view=1&suite=321).
- [Suite322 —15case bổ sung ID8034–8048](https://app.qase.io/project/EAM?view=1&suite=322).
- [Run39 — kết quả thực thi ngày03/12, đã hoàn tất và đọc lại](https://app.qase.io/run/EAM/dashboard/39): **19case duy nhất,6PASS/7FAIL/6BLOCKED,0untested**. Gồm17procedure và2kiểm bổ sung Reading rỗng/Play native. Không phải chạy lại sản phẩm khi upload.

13case còn lại chưa chạy đầy đủ:12case theo quyết định mới và1case quan sát tên giáo viên cần nguồn expected. Các case này ở plan nhưng không được tự ghi PASS/SKIP trong run39.

Definition8023/8024 đã làm rõ để kiểm thủ công theo chốt mới: tạo/login không đòi teacherCode hoặc gọi chính sách mật khẩu là chưa chốt nữa. Hai case được đánh dấu To be automated vì procedure cũ vẫn cần bỏ selector mã và oracle BLOCKED vô điều kiện trước lần tự động tiếp theo. Không đổi result đã chạy theo code/hash cũ và không tuyên bố automation bản definition mới đã đạt.

## ID và phạm vi ca mới

| ID nội bộ | Qase | Phạm vi / trạng thái thực thi |
|---|---|---|
| DEC03-ANS-01 |[8034](https://app.qase.io/case/EAM-8034)|Ẩn đáp án khi còn làm lại; chưa chạy đầy đủ bản sửa|
| DEC03-ANS-02 |[8035](https://app.qase.io/case/EAM-8035)|Hết lượt, hiện đáp án/chặn lượt mới/lịch sử; chưa chạy đầy đủ chính sách mới|
| DEC03-ANS-03 |[8036](https://app.qase.io/case/EAM-8036)|Đóng/hết hạn/mở lại; chưa chạy đủ các nhánh|
| DEC03-ANS-04 |[8037](https://app.qase.io/case/EAM-8037)|Lượt không giới hạn; chưa chạy|
| DEC03-ANS-05 |[8038](https://app.qase.io/case/EAM-8038)|Loading/lỗi dữ liệu không làm hiện đáp án sớm; chưa chạy|
| DEC03-PWD-01 |[8039](https://app.qase.io/case/EAM-8039)|Mật khẩu nhập tay, hộp thoại/copy/login; chưa kiểm đủ hộp thoại/copy|
| DEC03-PWD-02 |[8040](https://app.qase.io/case/EAM-8040)|Mật khẩu trống dùng mặc định, hộp thoại/copy/login; chưa kiểm đủ chính sách mới|
| DEC03-PWD-03 |[8041](https://app.qase.io/case/EAM-8041)|Tạo lỗi không báo cấp tài khoản thành công; chưa chạy|
| DEC03-TCODE-01 |[8042](https://app.qase.io/case/EAM-8042)|Bỏ mã giáo viên và hồi quy tạo/login; chưa chạy bản sửa|
| DEC03-ARCH-01 |[8043](https://app.qase.io/case/EAM-8043)|Gộp Kho vào Quản lý lớp; chưa chạy bản sửa|
| DEC03-ARCH-02 |[8044](https://app.qase.io/case/EAM-8044)|Đóng/mở sau gộpKho, giữ quyền/lịch sử; chưa chạy đầy đủ bản sửa|
| DEC03-ERR-01 |[8045](https://app.qase.io/case/EAM-8045)|Tổng quan giả sau403/404; đã quan sát một phần, chưa chạy đủ404/reload403|
| EXP03-READ-EMPTY |[8046](https://app.qase.io/case/EAM-8046)|Reading1câu/tất cảrỗng, kiểm khám phá; PASS trong phạm vi ghi rõ|
| EXP03-AUDIO-PLAY |[8047](https://app.qase.io/case/EAM-8047)|Student bấm Play native; PASS trên audio mẫu3giây|
| OBS03-CLASS-TEACHER |[8048](https://app.qase.io/case/EAM-8048)|Tên giáo viên card/chi tiết; UC010/USA-04; chưa đủ nguồn expected cho card|

Mỗi case có tiền điều kiện/dữ liệu, bước và expected từng bước, hậu điều kiện, nguồn yêu cầu/quyết định, trạng thái thiết kế/code/chạy/đạt và bằng chứng. Có DT/CEG cho điều kiện xem đáp án, EP rỗng/hợp lệ, BVA theo cap và ST; không tuyên bố đã chạy đủ sáu kỹ thuật toàn dự án.

## Bằng chứng và lịch sử

18góiZIP đã upload, liên kết vào case/result tương ứng. Đã tải lại đủ18/18 và kiểm bytes/SHA256; [receipt tải xuống](qase-publication/verification.json). Gói tài liệu lúc upload là snapshot; tài liệu hiện tại và receipt cuối là nguồn mới nhất. Mapping UC010 cho8048 đã được đính chính ở definition cloud/source; snapshot đầu trước đính chính được giữ để truy vết.

API dedicated ghi batch báo success nhưng readback chưa có kết quả. Sau đối chiếu chuyển APIv1; batch được xử lý chậm và một kiểm ghi đơn tạo thêm **một bản ghi Reading trùng kỹ thuật**. Giữ lại, ghi chú rõ không phải execution mới: hash`c42260d538edf229b83926c77442c3ccc0c9c87e`; canonical cùng execution là`af401fc0337a967b7f4279a3f622527eb19ba5b8`. Run có20dòng lịch sử nhưng chỉ19case duy nhất; mẫu số/tỷ lệ không đếm trùng. Không xóa lịch sử hoặc thay FAIL/BLOCKED để làm đẹp kết quả.

Run38 sau upload vẫn4PASS/11FAIL/2BLOCKED. Run39 hoàn tất trạng tháifailed, đúng các case thất bại. Timestamp kết thúc run Qase là lúc hoàn tất nhập báo cáo, không thay thời gian kiểm UI07:10:56–08:09:56UTC trong artifacts. SHA triển khai vẫnNOT_VERIFIED.

Không sửa sản phẩm, không cập nhật/đóng issue GitHub ở lượt upload này. Các policy mới vẫn cần retest đúng bản triển khai;32case không đại diện phủ toàn bộ35UC hoặc NFR.

## Lần kiểm tiếp theo

Tạo run mới từ plan11, ghi build/SHA hoặc dấu nhận diện triển khai và cấu hình thực tế. Dùng fixture mới cùng quan hệ vai trò/lớp; không dùng ID đã cleanup làm tiền điều kiện. Chạy theo steps, đọc lại dữ liệu/reload, đính kèm actual/ảnh/network đã che bí mật. Ghi FAIL/BLOCKED riêng nếu thiếu nhánh, môi trường, procedure hoặc expected; không sửa run39 để thay kết quả bản mới.
