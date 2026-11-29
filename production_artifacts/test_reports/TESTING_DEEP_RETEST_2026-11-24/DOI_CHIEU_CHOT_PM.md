# Đối chiếu chốt cuối của PM — 24/11/2026

Đã đọc bình luận trên **13 thẻ Testing, 27 issue và 14 PR** liên quan. [Nguồn đã đọc](PM_SOURCES.json) giữ nội dung để đối chiếu. Ưu tiên quyết định nghiệp vụ rõ ràng mới nhất; không coi thông báo merge/deploy hoặc approve không có nội dung là thay đổi đặc tả. Các giờ dưới đây theo Việt Nam (UTC+7).

## Những chốt mới thay đổi cách nghiệm thu

| Phần | Chốt cuối và căn cứ | Ảnh hưởng đến retest |
|---|---|---|
| Mã học viên #340 | PM chốt **STD + 6 chữ số**, ví dụ STD000001; tự sinh, duy nhất; trùng trả 409. [24/11, 22:32:37](https://github.com/hotung9108/EnglishHub/issues/340#issuecomment-7136204380). | Thay kỳ vọng định dạng STU + năm của ngày 21/11. Không đánh trượt vì khác STU2026. Chưa có phép kiểm runtime mới theo định dạng STD trong lượt đọc bình luận này. |
| Mã lớp #343 | Được nhập mã dễ nhớ theo quy ước hoặc để trống để hệ thống tự sinh mã duy nhất. [24/11, 22:32:40](https://github.com/hotung9108/EnglishHub/issues/343#issuecomment-7136205886). | Không bắt mọi mã phải theo mẫu ENG-2026-XXXX; vẫn kiểm duy nhất và cả hai nhánh nhập/để trống. |
| Điểm #360 | Trung bình 4 kỹ năng thang 10 được xử lý qua BE-85/PR391; **giữ cột điểm thô để minh bạch, đối soát**. [24/11, 22:32:51](https://github.com/hotung9108/EnglishHub/issues/360#issuecomment-7136211231). | Không coi sự tồn tại của cột raw score là lỗi. Vẫn phải kiểm công thức, dữ liệu và điểm chuẩn thang 10; lời xác nhận của PM không thay phép kiểm runtime. |
| Lọc thời gian sổ điểm #372 | PM xác nhận triển khai qua **FE-105/PR405**, đã merge, sẵn sàng Staging QA. [24/11, 22:33:10](https://github.com/hotung9108/EnglishHub/issues/372#issuecomment-7136219490). | Gắn đúng PR thực hiện, không chỉ tìm trong FE-106/PR412. Vẫn kiểm từ ngày/đến ngày, mặc định và reset; chưa tự đánh PASS từ bình luận. |

## Chốt vẫn còn hiệu lực

- **BE-84:** cho giảm giới hạn xuống dưới số lượt đã dùng, bảo lưu bài/điểm cũ, chặn lượt mới khi đã hết giới hạn. [PM #352](https://github.com/hotung9108/EnglishHub/issues/352#issuecomment-7056379569). Kết quả PASS hiện tại đã dùng đúng chốt này.
- **FE-99:** chuyên môn lấy từ API; Admin sửa, Giáo viên chỉ xem. Bình luận PM ngày 21/11 trên [thẻ FE-99](https://trello.com/c/8ayt4tUB), mã bình luận `6b010af94ea83945546539ea`. Phép kiểm quyền hiện tại phù hợp.
- **Xóa mềm FE-101 và phần liên quan FE-106:** được xóa bài đã có lượt nộp, nhưng phải cảnh báo và giữ kết quả/điểm cho **báo cáo, sổ điểm, đối soát**, không chỉ giữ bản ghi trong DB. [PM #351, 21/11 10:07](https://github.com/hotung9108/EnglishHub/issues/351#issuecomment-7056380619). PM cho phép hoàn thiện modal ở FE-106. Chưa tìm thấy chốt mới bỏ yêu cầu này: lỗi báo cáo rỗng sau xóa vẫn chưa đạt, cần phối hợp Frontend/Backend, không quy toàn bộ nguyên nhân cho PR388.
- **FE-106:** PM chấp nhận bỏ AdminSettings, chỉnh menu/redirect và dashboard trong [PR412](https://github.com/hotung9108/EnglishHub/pull/412#issuecomment-7118569579). Không đánh lỗi vì thiếu màn cài đặt toàn cục đã được bỏ khỏi phạm vi.
- **Mật khẩu mới trùng mật khẩu cũ:** PM yêu cầu cả thông báo inline phía giao diện và Backend trả 400 bằng kiểm tra hash. [PM #406](https://github.com/hotung9108/EnglishHub/issues/406#issuecomment-7091248520). FE-107 phụ trách giao diện; BE-91 phụ trách Backend. PASS giao diện không chứng nhận BE-91 hoàn thành.

## Giới hạn cần giữ trong kết luận

Chốt tổng hợp trên [thẻ FE-106](https://trello.com/c/DRDZd30S), bình luận `6b010af837f84a51b033aa9c` ngày 21/11, còn gồm **mã học viên, mã lớp, StudentPicker tìm kiếm server/debounce 300 ms/phân trang khi trên 100 học viên, hiển thị điểm, lọc thời gian sổ điểm**. Các chốt mới ở bảng trên thay thế hoặc làm rõ phần tương ứng. Báo cáo runtime đã kiểm KPI/CSV/route/responsive, **chưa kiểm đủ cả năm nhóm theo chốt PM mới nhất**; không gọi toàn bộ FE-106 PASS kể cả sau khi sửa responsive.

Đối với **FE-83 (CSV/XLSX)** và **BE-90 (presigned/multipart)**: đã đọc issue gốc và thảo luận PR418/PR399. Có lượt approve nhưng nội dung review trống; chưa tìm thấy bình luận PM rõ ràng thay tiêu chí định dạng/kiến trúc. Giữ kết luận chênh lệch phạm vi, không tự biến thành lỗi chức năng hoặc PASS toàn bộ.

Phần empty-state Giáo viên của FE-107 chưa có quyết định PM loại bỏ; giữ kết quả thiếu hướng dẫn liên hệ. FE-94 và các nhánh AI FE-108 cũng chưa có quyết định mới miễn yêu cầu đã kiểm.

**Lượt này chỉ đọc và đối chiếu quyết định, không chạy thêm runtime, không đăng bình luận hay chuyển trạng thái.** Kết quả thực nghiệm và ảnh vẫn theo [báo cáo kiểm kỹ](README.md). Những mục chưa kiểm theo chốt mới phải giữ trạng thái chưa đủ bằng chứng.
