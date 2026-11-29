# Sao lưu và chuyển thư mục tạm ra ngoài PRJ1

Ngày 17/11/2026. Phạm vi: các thư mục làm việc tạm dưới `D:/ki7/prj1`, không gồm thư mục hệ thống hoặc `D:/tmp`.

Đã chuyển 10 thư mục, 38.549 file, 5.184.215.040 byte (khoảng 5,18 GB / 4,83 GiB) sang:

`D:/ki7/prj1-archive/cleanup-20261117/moved/`

Gồm `prj1/tmp`, `test/selenium/tmp` và 8 thư mục Chrome temp/profile còn sót trong các lượt chạy Selenium. Không xóa vĩnh viễn dữ liệu.

## Sao lưu và kiểm tra

- `D:/ki7/prj1-archive/cleanup-20261117/backup.zip`: bản sao trước khi chuyển, đã đối chiếu SHA256 toàn bộ 38.549 file.
- `manifest.json`: đường dẫn cũ → mới, kích thước và hash từng file.
- `moves-completed.json`: nhật ký PowerShell chuyển từng thư mục, sau khi xác minh đường dẫn nguồn/đích và không có Chrome/Edge dùng các profile được chọn.
- `verification.json`: kết luận đối chiếu lại file sau chuyển; đây là dấu xác nhận hoàn tất.
- `inventory-after.json`: kiểm tra lại workspace chỉ còn 4 thư mục tên tmp thuộc source LaTeX được giữ chủ đích.
- Kiểm tra bộ Selenium sau chuyển: `npm run check` đạt 28/28, không chạy staging.

## Các mục giữ lại

4 thư mục `reports/tmp` trong `overleaf_reports/{reports,final/reports,final_2/reports}` và `outputs/OVERLEAF_SRS_PP_TP_2026-11-13/TP/EDIT/reports` chứa các phần LaTeX đang được `\input{reports/tmp/...}` tham chiếu. Không di chuyển vì có thể làm hỏng tài liệu đặc tả.

Code ứng dụng, case theo UC, ảnh minh chứng, summary/log API, HTML báo cáo, credential .env của bộ chạy, dependency, Git worktree và các backup trước đó giữ nguyên. Các file không có dấu hiệu là dữ liệu tạm không bị tự động dọn chỉ vì nằm ngoài repository.

## Tra cứu và khôi phục

Mở `D:/ki7/prj1-archive/cleanup-20261117/README.md`. Dữ liệu trong `moved/` giữ cây đường dẫn tương đối cũ. Có thể chuyển ngược theo manifest hoặc giải nén backup vào thư mục riêng. Không ghi đè nếu đường dẫn nguồn đã được tạo lại.

Archive chứa profile/cookie và dữ liệu làm việc cũ; giữ riêng, không đưa nguyên gói lên Git. Bản README workspace có liên kết tới nơi lưu trữ mới. Đợt này không commit/push và không thay kết quả test lịch sử.
