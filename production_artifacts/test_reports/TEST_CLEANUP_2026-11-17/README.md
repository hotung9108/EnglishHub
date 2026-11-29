# Dọn thư mục kiểm thử - 17/11/2026

Đã chuyển **61 file / 169,81 MiB** ra khỏi `test/`. Không xóa vĩnh viễn; đã lưu ZIP trước khi di chuyển và xác minh SHA-256 từng file sau khi chuyển.

## Những phần đã đưa ra backup

| Nhóm | Lý do |
|---|---|
| `black-box/`, `white-box/`, `e2e/` cũ | Chứa scaffold, test chỉ `assert.ok(true)` hoặc chấp nhận lỗi kết nối như PASS; không thuộc runner chính |
| `common/` ở root `test/` | Chỉ phục vụ các scaffold trên; không phải `selenium/common/` đang chạy |
| Hai file API `dev/auth-api.test.js`, `staging/auth-api.test.js` | Chấp nhận `status = 0`, không đủ làm bằng chứng API đạt |
| `scripts/run-tests.bat`, `run-tests.sh` | Chỉ in tiêu đề, không thực thi test |
| `performance/scenarios/login-load.js` | Chỉ in thông báo, không tạo tải hoặc kiểm tra kết quả |
| Plan/matrix, usage và summary scaffold | Mô tả bộ cũ/đường dẫn không còn dùng; đã cập nhật tài liệu chỉ dẫn bộ hiện hành |
| Bốn script xem/kiểm report cũ và các `.cache/*.mjs`, log cũ | Công cụ dùng một lần, gắn run/count cố định; giữ trong backup để truy vết |
| ZIP Selenium 113 ca, bộ cài JMeter `.tgz` | Bản xuất cũ/bộ cài đã có bản giải nén, không cần đặt trong bộ test làm việc |
| Python `__pycache__` ở ba vị trí | Bytecode có thể tạo lại từ source |

## Những phần được giữ

- 170 mã Selenium, source runner, mapping Qase, API collection và manual.
- Report lịch sử, minh chứng, TSR và fixture/ledger cleanup. Đối chiếu hash **13.267 file được bảo vệ: không thay đổi**.
- `selenium/tools/test-essay.pdf`: được kịch bản UI upload sử dụng.
- Cache có driver/runtime, audio fixture, trạng thái tài khoản và lock; không mặc nhiên coi cache là rác.
- JMeter/Sonar cài local, test plan/dữ liệu hiện có. Chỉ bộ cài nén JMeter được chuyển đi.
- `archive/`, `bugs/imports/`, `docs/review/`: còn được catalog và công cụ tìm kiếm tham chiếu.

## Kiểm tra sau dọn

- `npm run selenium:check`: **28 PASS / 0 FAIL**.
- `npm run api:check`: 8 collection / 623 request hợp lệ về JSON và số lượng; vẫn là review-only, không chứng nhận nghiệp vụ.
- SHA-256 của 61 file đã chuyển và 13.267 file được bảo vệ đều khớp.
- ZIP backup kiểm tra CRC thành công. Không chạy staging, ghi Qase hoặc sửa code sản phẩm trong đợt dọn.
- Tài liệu Selenium cũ lỗi tiếng Việt và đường dẫn đã được viết lại UTF-8, trỏ đến bộ chính.

TP chính thức vẫn có mô tả đường dẫn scaffold theo kế hoạch ban đầu, như `test/white-box/frontend/` và `test/docs/test-plan.md`. Không sửa tài liệu đã chốt để làm khớp hiện trạng; phần triển khai thực tế xem [phạm vi kiểm thử hiện hành](../../../test/docs/testing-scope.md). Đây là chênh lệch tài liệu kế hoạch, không phải đường dẫn mà runner đang import.

## Backup và khôi phục

Backup nội bộ: `D:/ki7/prj1-archive/test-cleanup-20261117/`.

- `before-cleanup.zip`: file trước khi dọn và bản trước sửa của các tài liệu.
- `moved/`: file đã chuyển, giữ đường dẫn tương đối gốc trong `test/`.
- `manifest.json`: từng file, đường dẫn cũ/mới, lý do, kích thước và SHA-256.
- `edited-before/`: tài liệu trước khi cập nhật.
- `git-status-before.txt`: trạng thái workspace trước thao tác; không commit/reset các thay đổi có sẵn.
- `Restore-Cleanup.ps1`: mặc định chỉ kiểm tra và xem trước. Chỉ thêm `-Apply` khi muốn khôi phục file; script từ chối ghi đè và không tự khôi phục tài liệu đã sửa.

```powershell
& 'D:\ki7\prj1-archive\test-cleanup-20261117\Restore-Cleanup.ps1'
```

[Danh sách file và lý do](manifest.json) · [Kết quả xác minh](verification.json) · [Bộ test chính](../../../test/README.md).
