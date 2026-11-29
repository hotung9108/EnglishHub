<!-- manual-recheck-r2-20261116:BUG-18 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Không tái hiện trong ca đã thử.**

Xuất CSV từ trang tiến độ lớp đã tải file thật, có BOM UTF-8, header và tên học viên fixture. Chưa kiểm nút xuất tại từng trang bài; đề xuất đặt nút nhanh trên danh sách vẫn là cải tiến riêng. Không kết luận issue cũ#154 đã hết ở mọi route.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### teacher-csv-export: NOT_REPRODUCED

Đã tải CSV thật, ghi BOM/header và đối chiếu fixture. Không tự suy ra nút xuất ở mọi màn đều hoạt động.

1. Giáo viên chủ lớp mở tiến độ/bảng điểm lớp fixture.
2. Bấm Xuất CSV, đợi file trong thư mục tải xuống riêng tối đa30 giây.
3. Đọc bytes BOM/header và đối chiếu tên học viên fixture trong file.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\teacher-csv-export` (ảnh, network và result.json; chưa đính kèm GitHub).


Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-18** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Không tái hiện trong ca đã thử.**

Xuất CSV từ trang tiến độ lớp đã tải file thật, có BOM UTF-8, header và tên học viên fixture. Chưa kiểm nút xuất tại từng trang bài; đề xuất đặt nút nhanh trên danh sách vẫn là cải tiến riêng. Không kết luận issue cũ#154 đã hết ở mọi route.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Giáo viên chủ lớp mở tiến độ/bảng điểm lớp fixture.
2. Bấm Xuất CSV, đợi file trong thư mục tải xuống riêng tối đa 30 giây.
3. Đọc bytes BOM/header và đối chiếu tên học viên fixture trong file.

## Kỳ vọng

- [ ] Dùng #154 đang OPEN cho lỗi đã có: không tạo file tải xuống; issue này theo dõi khác biệt về truy cập nhanh/định dạng của manual.

- [ ] Chốt vị trí nút, định dạng và các cột theo yêu cầu được duyệt; AD11 có xuất kết quả nhưng không chỉ định CSV.

- [ ] File đúng dữ liệu/phạm vi và đọc được tiếng Việt; cần file thật trước khi khẳng định lỗi font/header.

## Kết quả thực tế và bằng chứng

Xuất CSV từ trang tiến độ lớp đã tải file thật, có BOM UTF-8, header và tên học viên fixture. Chưa kiểm nút xuất tại từng trang bài; đề xuất đặt nút nhanh trên danh sách vẫn là cải tiến riêng. Không kết luận issue cũ#154 đã hết ở mọi route.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### teacher-csv-export

```json
{
  "scenario": "teacher-csv-export",
  "status": "NOT_REPRODUCED",
  "sourceRun": "manual-probes-followup-20261116",
  "startedAt": "2026-11-16T09:23:09.840Z",
  "data": {
    "files": [
      "Bang_Diem_SEL17948208775870af88a-Main-764ad4.csv"
    ],
    "bytes": 240,
    "utf8Bom": true,
    "header": "﻿Mã học viên,Họ và tên,Bài nộp,Writing,Speaking,Reading,Listening,Điểm trung bình,Trạng thái",
    "containsStudent": true
  },
  "url": "https://staging.hotung9108.me/teacher/classes/91"
}
```

## Căn cứ và giới hạn

- UC029: trang PDF **94**, trang in **92**.
- UC035: trang PDF **112**, trang in **110**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/154

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-followup-20261116\teacher-csv-export`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-18 -->
<!-- manual-retest-20261116:BUG-18 -->
