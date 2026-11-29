# Bộ test dùng chung - chuẩn bị source ngày 17/11/2026

## Kết quả

- Đưa ba thư mục `test/selenium/admin`, `teacher`, `student` cũ khỏi khu source.
- 1.427 file report Admin chuyển nguyên trạng sang `test/selenium/reports/legacy-roles/admin/`.
- 23 file cấu hình/cache/fixture/Postman còn lại giữ tại backup riêng; tổng 1.450 file có SHA-256 sau chuyển khớp trước chuyển.
- Không đổi 170 ID, 168 procedure hoặc mapping Qase. Helper vai trò trong `common/flows/support/` vẫn giữ nguyên.
- Mẫu `.env.example` có URL API và tài khoản QA Admin trống; bỏ biến QA29/QA30 của bộ cũ.
- Git loại `.env`, cache, report, fixture private và source audit cũ trước migration khỏi phần chia sẻ; chỉ giữ README chỉ dẫn của source archive đó.

## Kiểm tra như thành viên mới

Đã sao chép đúng **214 file source/tài liệu test mà Git nhận**, không có `.env`/cache/report, vào thư mục kiểm tra độc lập ngoài repository:

- Cài bằng lockfile: `npm ci --ignore-scripts --no-audit --no-fund` thành công.
- `npm run check`: 28 PASS, 0 FAIL.
- `node run.js --list`: 170 case, 168 procedure, 2 case loại phạm vi.
- `npm run api:check`: 8 collection / 623 request hợp lệ; vẫn là review-only, không chạy API.
- Không phát hiện JWT literal trong file text thuộc phần source được chia sẻ. Các mật khẩu giả phục vụ ca âm không bị đổi thành tài khoản thật.
- `git diff --check -- .gitignore test` không có lỗi whitespace; cảnh báo LF/CRLF là thông báo chuẩn hóa line ending của Git.

Kiểm tra trên không thay thế một lượt chạy nghiệp vụ trên staging. Đợt này không chạy staging, không ghi Qase và không commit/push.

## Bắt đầu sau khi lấy code

Đọc [TEAM_SETUP](../../../test/docs/TEAM_SETUP.md). Source chính theo `cases/<chức năng>/<UC>/`; vai trò là bộ lọc/fixture, không có ba bộ runner riêng nằm cạnh nhau.

Report và TSR được bàn giao riêng, không ép đưa dữ liệu local vào Git. Trang report đã cập nhật: 84 run đọc được theo schema hiện hành, 32 cảnh báo summary lịch sử không hỗ trợ. Report gốc vẫn được giữ; không sửa schema hoặc số liệu để bỏ cảnh báo.

## Sao lưu và đối chiếu

Backup ngoài repository: `D:/ki7/prj1-archive/team-test-layout-20261117/`.

- `legacy-role-folders-private.zip`: bản gốc ba thư mục và bản trước sửa của các cấu hình/tài liệu.
- `legacy-private/`: credential và trạng thái cũ, không chia sẻ lên Git.
- `role-migration-manifest.json`: đường dẫn cũ/mới, kích thước, SHA-256 từng file.
- `shareable-source-manifest.json`: danh sách source đã dùng kiểm tra cài đặt sạch.
- `test-source-for-team.zip`: gói source test theo danh sách Git, không kèm credential/report local.
- `verification.json`: kết quả xác minh.

[Bản đồ đường dẫn cho nhóm](../../../test/docs/history/legacy-role-layout.md) · [Kết quả kiểm tra](verification.json).

Workspace còn các thay đổi có sẵn của những đợt trước. Cần chọn và review phần thay đổi định đưa lên Git; không coi biên bản này là phê duyệt toàn bộ repository.
