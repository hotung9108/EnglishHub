### Quyết định Q8 ngày 04/12/2026 — bài nháp chưa có module

Người dùng đã chốt: **“Chỉ UI chặn; ghi rõ giới hạn API.”**

Tiêu chí kiểm thử: Teacher không thể công bố bài nháp rỗng qua giao diện; control bị vô hiệu hóa hoặc validation rõ ràng, bài vẫn DRAFT sau reload. Kiểm tra API riêng chỉ ghi nhận hiện trạng và giới hạn: API có thể cho phép đổi bài không có module sang PUBLISHED. Không yêu cầu sửa backend trong phạm vi quyết định này; không đánh FAIL mới chỉ vì API cho phép.

Bằng chứng đã quan sát trên staging trong run `pc-2026-12-04T03-08-35-302Z`, case `UC013_EXT_PUBLISH_EMPTY_DRAFT_REJECTED` ([EAM-5623](https://app.qase.io/case/EAM-5623)): UI vẫn DRAFT sau thử xuất bản/reload; API PATCH riêng trả200; GET trong cleanup đọc lại PUBLISHED trước khi xóa fixture. Không suy trạng thái lưu chỉ từ HTTP200.

FAIL lịch sử dùng expected HTTP400/422 giữ nguyên, gắn giải thích oracle cũ được quyết định Q8 thay thế. Chưa coi ca mới PASS khi chưa chạy procedure/expected đã cập nhật. Không sửa sản phẩm hoặc kết quả cũ.
