<!-- manual-recheck-r2-20261116:BUG-02 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Tái hiện được.**

Đặt specialization fixture qua API rồi tìm đúng giáo viên trên UI: chuyên môn thật không xuất hiện; badge TESOL/IELTS vẫn hiện. Đây là lỗi dữ liệu hiển thị. Quyền giáo viên tự sửa chuyên môn vẫn là vấn đề riêng.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### teacher-specialization: REPRODUCED

Danh sách không hiển thị chuyên môn fixture; kiểm ảnh/badge TESOL/IELTS. Quyền GV tự sửa là yêu cầu riêng.

1. Admin đặt specialization khác TESOL/IELTS cho giáo viên fixture qua API.
2. Mở danh sách Giáo viên, tìm đúng email fixture, đối chiếu chuyên môn hiển thị với API.
3. Mở hồ sơ cá nhân của Giáo viên, xem trường chuyên môn có sửa được không.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\teacher-specialization` (ảnh, network và result.json; chưa đính kèm GitHub).


Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-02** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Tái hiện được.**

Đặt specialization fixture qua API rồi tìm đúng giáo viên trên UI: chuyên môn thật không xuất hiện; badge TESOL/IELTS vẫn hiện. Đây là lỗi dữ liệu hiển thị. Quyền giáo viên tự sửa chuyên môn vẫn là vấn đề riêng.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Admin đặt specialization khác TESOL/IELTS cho giáo viên fixture qua API.
2. Mở danh sách Giáo viên, tìm đúng email fixture, đối chiếu chuyên môn hiển thị với API.
3. Mở hồ sơ cá nhân của Giáo viên, xem trường chuyên môn có sửa được không.

## Kỳ vọng

- [ ] Danh sách lấy chuyên môn từ dữ liệu hồ sơ, không gán TESOL/IELTS cố định cho mọi giáo viên.

- [ ] Admin quản lý chuyên môn theo UC006; lưu xong tải lại vẫn đúng.

- [ ] Quyền Giáo viên tự sửa chuyên môn là điểm cần chốt, không tự mở quyền chỉ vì đề xuất manual.

## Kết quả thực tế và bằng chứng

Đặt specialization fixture qua API rồi tìm đúng giáo viên trên UI: chuyên môn thật không xuất hiện; badge TESOL/IELTS vẫn hiện. Đây là lỗi dữ liệu hiển thị. Quyền giáo viên tự sửa chuyên môn vẫn là vấn đề riêng.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### teacher-specialization

```json
{
  "scenario": "teacher-specialization",
  "status": "REPRODUCED",
  "sourceRun": "manual-probes-20261116",
  "startedAt": "2026-11-16T09:16:59.750Z",
  "data": {
    "teacherId": 428,
    "uiContainsActualSpecialization": false,
    "uiContainsTesol": true,
    "uiContainsIelts": false,
    "profileFields": [
      {
        "disabled": false,
        "readOnly": true
      }
    ],
    "apiSpecialization": "Business English SEL17948205808021965c1"
  },
  "url": "https://staging.hotung9108.me/teacher/profile"
}
```

## Căn cứ và giới hạn

- UC003: trang PDF **24**, trang in **22**.
- UC006: trang PDF **33**, trang in **31**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Quyết định bổ sung liên quan

Nguồn: **`đặc tả đã chốt.md`**, do người dùng cung cấp trực tiếp; SHA-256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`. Các quyết định dưới đây bổ sung/thay thế phần tương ứng của SRS và nhận định chưa chốt trong bản issue ban đầu. Nội dung liên quan được trích ngay đây để đọc được trên GitHub.

- Họ tên tối thiểu **2**, tối đa **50 ký tự** khi tạo/cập nhật hồ sơ; không áp giới hạn giả định 100 ký tự. Quyền tự sửa chuyên môn của Giáo viên vẫn chưa được tài liệu này chốt.

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-20261116\teacher-specialization`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-02 -->
<!-- manual-retest-20261116:BUG-02 -->
