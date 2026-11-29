# Trang tìm kiếm và trình bày báo cáo Selenium

Mở [mục lục báo cáo](../../../test/selenium/reports/index.html). Trang HTML dùng offline qua file://, không cần server hoặc tải thư viện mạng.

## Đã triển khai

- Chọn lượt chạy; lọc ngày Việt Nam, mã/tên case, UC/chức năng và trạng thái. URL hash giữ lựa chọn để quay lại cùng bộ lọc trên máy.
- Thống kê của lượt đang chọn, không cộng lượt chạy lại thành một tỷ lệ PASS chung. Mục lục hiện đọc được 82 summary với 1.599 bản ghi kết quả lịch sử, không phải 1.599 case khác nhau.
- 19 summary cũ sai/khác định dạng hoặc không đọc được có thông báo bỏ qua. Không sửa, suy diễn hoặc chuyển chúng thành PASS.
- Mở ảnh minh chứng, phóng to, mở execution/báo cáo gốc. Không sao chép network/API log vào mục lục.
- Chế độ trình bày ẩn thông tin kỹ thuật phụ nhưng giữ thời điểm, trạng thái, incomplete và cleanup. Print/PDF xuất toàn bộ các ca khớp bộ lọc, không chỉ 50 dòng đầu; PDF là bảng kết quả, ảnh xem trong HTML.
- Tạo bản HTML độc lập: giữ toàn bộ kết quả một lượt và nhúng tối đa ảnh cuối mỗi case. Không cần giữ cấu trúc thư mục cũ để mở bản này. Không có link tới log gốc trong bản gửi đi.
- Runner cập nhật mục lục sau khi kết thúc; consolidate cũng cập nhật. Có thể sinh lại bất kỳ lúc nào mà không chạy staging.

## Cấu trúc dữ liệu

```text
test/selenium/reports/
├── index.html                 Trang tra cứu chung, sinh tự động
├── catalog.json               Metadata được chọn để tra cứu
├── exports/
│   └── <tên-lượt>-<hash>.html  Một file độc lập để trình bày/gửi
└── <lượt-chạy>/               Kết quả và ảnh gốc, giữ nguyên
    ├── index.html
    ├── summary.json
    ├── cleanup.json
    └── <case-id>/
        ├── execution.json
        ├── *.png
        └── *.json
```

Đợt này tạo sẵn [bản độc lập R6](../../../test/selenium/reports/exports/full-rerun-20261116-r6-d09393.html): 170 kết quả, 166 case có ảnh cuối. Đây là kết quả lịch sử 16/11/2026, không phải kết quả vừa chạy lại. Các case không có ảnh không được tạo minh chứng giả.

## Lệnh dùng lại

Tại `test/selenium/`:

```powershell
npm run reports:build
npm run reports:export -- --run=full-rerun-20261116-r6
```

Không có `--run` thì exporter chọn lượt đầy đủ mặc định. Kết quả HTML ở `reports/exports/`; mở, chọn bộ lọc và bấm Chế độ trình bày. Lệnh build/export không chạy browser, tạo fixture hoặc ghi Qase.

## Kiểm tra

- Offline suite: 28/28 PASS.
- Chrome mở file local: kiểm số R6, tìm mã, lọc UC/trạng thái, mở ảnh, chế độ trình bày, đủ 170 dòng khi in, ảnh nhúng bản độc lập và không có console error.
- Test catalog kiểm bảo toàn summary gốc, nhận diện partial run, mismatch số đếm, loại link ảnh ngoài reports, không đưa testData thô vào mục lục, escape payload script.
- Ảnh giao diện: `portal-desktop.png`; kết quả browser: `browser-check.json`.
- Không chạy test sản phẩm trên staging; không ghi Qase, không thay kết quả lịch sử, không commit/push.
