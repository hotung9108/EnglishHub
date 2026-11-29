# Hợp nhất phần hữu ích từ Test Reborn

Ngày 17/11/2026. Điểm bắt đầu duy nhất: [test/README.md](../../../test/README.md).

## Đã thực hiện

- Giữ nguyên bộ Selenium 170 mã theo UC và mapping Qase; không thay expected hay procedure.
- Tạo tìm kiếm offline chung: mặc định tìm 170 ca chính; chọn scope api/legacy/bugs/edges khi muốn tìm nội dung cũ.
- Nhận 8 collection API (623 request đếm đệ quy) vào `test/api/review/`, có catalog và bộ kiểm tra JSON/count offline. Tất cả NEEDS_REVIEW; chưa bật thực thi. Không nhập environment chứa credential, mapping Qase hoặc runner cũ có credential mặc định.
- Nhận và sửa mẫu báo cáo bug để ghi nguồn Group-04, mã case, build và mức xác minh.
- Lập danh sách 133 định nghĩa Selenium lấy tĩnh từ source cũ và 19 ý tưởng biên để chọn assertion/tình huống bổ sung. Đây chưa phải case đã duyệt; không cộng vào số procedure 168 hiện có. Không tự khôi phục các định nghĩa bị comment/disable.
- Lập chỉ mục 110 hồ sơ bug lịch sử với trạng thái HISTORICAL_NOT_REVERIFIED; không tạo issue mới hoặc đổi trạng thái issue cũ.
- Chuyển toàn bộ Test Reborn cũ tới `test/archive/test-reborn-20261117/`. Ở `test_reborn/` chỉ còn README dẫn về bộ chính. Archive giữ nguyên source, báo cáo, fixture, credential và junction dependency, được bỏ qua bởi Git.

## Không nhập vào runner chính

Không nhập test white-box `assert.ok(true)`, file AI chỉ có chú thích, runner song song có nhánh success không xét lỗi worker, adapter Qase dùng mapping cũ, script tải có ID/token mẫu hoặc các script HTML hardcode đường dẫn. Chúng vẫn được giữ trong archive để tham khảo, không bị mất.

Các thư mục lịch sử khác trong `test/` chưa bị di chuyển hàng loạt vì còn cần kiểm tham chiếu riêng. README mới chỉ rõ nội dung hiện hành và nội dung lịch sử. Không coi việc tổ chức thư mục là hoàn tất rà chất lượng mọi test hoặc xác minh mọi bug.

## Backup và khả năng khôi phục

`D:/ki7/prj1/backups/test-reborn-before-consolidation-20261117/test-reborn-full.zip`: 519 file, gồm báo cáo và credential local, không gồm junction node_modules. Đã đối chiếu SHA256 đủ 519 file trong ZIP trước khi chuyển; SHA256.json và git-status-before.txt nằm cạnh ZIP. Không đăng backup/archive lên Git hoặc gửi công khai.

Khôi phục: bảo toàn README chuyển hướng hiện tại, giải nén ZIP vào `test_reborn/` theo cấu trúc gốc; kiểm dependency và cấu hình trước khi chạy. Mọi đường dẫn hardcode trong source lịch sử không được tự xem là còn hợp lệ sau chuyển.

`manifest.json` ghi file được nhận, hash, nơi đến và nguồn archive. `prepare.mjs`/`finish-docs.mjs` là script chuyển một lần, không chạy lại sau khi archive đã chuyển.

## Kiểm tra

- `verify.mjs`: đủ số mục tìm kiếm, mọi đường dẫn nguồn được lập chỉ mục tồn tại, API check không thực thi, cờ --run bị từ chối, 170 ID Qase giữ nguyên. Kết quả máy đọc: `verification.json`.
- `npm --prefix test/selenium run check`: kiểm tra offline của bộ Selenium.
- Đối chiếu toàn bộ 519 hash tại vị trí archive với backup; kiểm archive được Git bỏ qua.
- Không chạy staging, API thực, tải k6 hoặc ghi Qase; không commit/push.

## Cách dùng

Từ thư mục `test/`:

```powershell
npm run find -- ASG_009
npm run find -- UC012
npm run find -- --scope=legacy "mật khẩu"
npm run find -- --scope=api
npm run find -- --scope=bugs ADM-048
npm run api:check
npm run selenium:check
```
