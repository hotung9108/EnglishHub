# Đồng bộ cấu trúc source Selenium theo UC

Ngày 17/11/2026. Source hiện hành: `test/selenium/cases/` theo 7 nhóm chức năng, UC001–UC035 và NFR riêng. 168 procedure nằm trong 41 file `.cases.js`; DO_017 và GRD_012 vẫn chỉ là metadata ngoài phạm vi trong catalog. Những UC liên quan cùng case không nhận bản sao procedure.

## Thay đổi

- Tách mã test thực tế khỏi 18 module theo vai trò trước đây, đặt vào UC chính theo requirement trong catalog.
- Helper dùng chung ở `common/flows/`; 6 module support chứa các hàm tách từ source cũ. Vai trò vẫn là dữ liệu fixture; không đổi credential hoặc hợp nhất tài khoản.
- Cập nhật registry, mã băm source, công cụ tái hiện lỗi, chỉ mục JSON/CSV và tài liệu điều hướng.
- Giữ nguyên 170 mã local, 170 ID Qase, expected và catalog đặc tả. Không tách các tình huống biên hoặc duyệt case trong đợt này.
- Các thư mục vai trò còn trên máy chỉ chứa dữ liệu local cũ (.env/cache/fixture/report), được giữ nguyên.

## Backup

`D:/ki7/prj1/backups/selenium-before-uc-layout-20261117/source-before.zip`: 78 file source/cấu hình/tài liệu/fixture không ẩn, không gồm node_modules, reports, cache hoặc credential ẩn. `SHA256.json` đã đối chiếu toàn bộ nội dung ZIP. Dữ liệu runtime và .env giữ nguyên tại chỗ.

`catalog/source-migration.json` ghi từng mã case và đường dẫn cũ → mới. Backup còn chứa trạng thái runtime trước chuyển, script chuyển một lần và kết quả kiểm tra import. Không chạy lại script chuyển trên layout mới.

## Xác minh

- `npm run check`: 27/27 PASS (offline).
- 168 định nghĩa runtime sau chuyển có các thuộc tính/data/chuỗi function giống snapshot trước chuyển; không thiếu hoặc trùng mã.
- 170 ID Qase giữ nguyên; kiểm tra UC của source khớp suite ID trong manifest Qase.
- Kiểm tra 359 đường dẫn import tĩnh/động tồn tại trước khi dọn 12 module support rỗng không được tham chiếu.
- Fingerprint source chạy được với thư mục `cases/` mới.
- Không chạy staging, không ghi thêm lên Qase, không commit/push.

## Tra cứu

Xem `test/selenium/cases/README.md`, hoặc chạy từ `test/selenium`:

```powershell
npm run find -- ASG_009
npm run find -- --requirement=UC012
npm run find -- --role=teacher
```

Sinh lại chỉ mục: `node tools/build-case-index.js`; sinh lại tài liệu UC: `node tools/build-uc-navigation.js`. Hai lệnh không ghi lên Qase hoặc staging. Kết quả chạy lịch sử giữ nguyên đường dẫn source tại thời điểm cũ, không viết lại lịch sử.
