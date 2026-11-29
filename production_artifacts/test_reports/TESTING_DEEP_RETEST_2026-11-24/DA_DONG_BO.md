# Đã cập nhật Trello, GitHub và Qase — 24/11/2026

Đã cập nhật đủ 13 thẻ, đính kèm gói ZIP có ảnh/số liệu từng thẻ. Sau góp ý của người dùng, đã sửa trực tiếp 13 bình luận cho ngắn và tự nhiên hơn, tham khảo bình luận Sprint 8; không đăng trùng bình luận. Các thẻ chưa đạt có lý do và tag người phụ trách.

- **Done (Sprint 10):** FE-95, BE-84, FE-92, FE-98, FE-99, BE-89.
- **Ongoing:** FE-94, FE-101, BE-90, FE-106, FE-83, FE-107, FE-108. Ghi riêng 4 thẻ có lỗi tái hiện và 3 thẻ chưa đủ nghiệm thu; không gọi cả 7 là lỗi chức năng.
- **Đã đăng bình luận trên 22 issue. Đóng mới 10 issue:** #350, #349, #337, #341, #376, #366, #378, #408, #209, #369. #356 đã đóng từ trước, giữ nguyên.
- **Giữ mở:** #352, #358, #338, #351, #154, #377, #368, #406, #379, #374, #375; từng bình luận nêu phần chưa đạt hoặc chưa kiểm đủ. Không đóng cả issue rộng hơn chỉ vì thẻ liên quan có phần PASS.

**[Qase run 35](https://app.qase.io/run/EAM/dashboard/35): 13 ca tổng hợp nghiệm thu thẻ, 6 PASSED / 4 FAILED / 3 BLOCKED, 0 Untested**, đã hoàn tất. Mỗi kết quả có ZIP minh chứng. Các ca tổng hợp EAM-5504 đến EAM-5516 nằm trong suite UC liên quan, được ghi là nghiệm thu QA, không bổ sung vào catalog 406 procedure Selenium và không ghi đè các run trước. Đây là đồng bộ kết quả đã chạy, không phải chạy thêm runtime.

Đã đọc lại: 13/13 thẻ đúng cột, nội dung bình luận mới khớp và có ZIP; 13/13 kết quả Qase đúng case/status/comment và có attachment; 22 thao tác issue hoàn tất, 10 issue cần đóng đều trả trạng thái closed. QQL chưa tìm ra run mới ngay nên đọc lại bằng REST `GET /v1/result/EAM?run=35` (filtered=13), không dùng tổng toàn dự án 1276 làm số ca của run.

Connector GitHub trả 403 khi ghi bình luận. Đã dùng `gh` đăng nhập tài khoản Zawn-Tsu để đăng bình luận/đóng issue; không commit hoặc push mã nguồn.

Nhật ký: [xác minh tổng hợp](SYNC_VERIFIED.json), [bình luận Trello sau chỉnh văn phong](SYNC_TRELLO_COMMENTS_UPDATED.json), [issue và URL bình luận](SYNC_GITHUB.json), [kết quả/attachment Qase](SYNC_QASE.json), [kế hoạch và phạm vi](SYNC_PLAN.json). Các báo cáo runtime trước đó giữ nguyên làm lịch sử; trạng thái tracker mới nhất theo trang này.
