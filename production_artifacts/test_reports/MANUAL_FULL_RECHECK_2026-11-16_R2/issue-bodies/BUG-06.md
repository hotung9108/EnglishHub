<!-- manual-recheck-r2-20261116:BUG-06 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Tái hiện được.**

API xác nhận giáo viên LOCKED nhưng danh sách hiện Nghỉ phép/On Leave. Đã mở khóa fixture sau kiểm tra. NFR_006 là kiểm nhãn tài khoản chung, chỉ là bằng chứng bổ sung.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### teacher-locked-badge: REPRODUCED

API LOCKED nhưng danh sách ghi Nghỉ phép/On Leave.

1. Admin khóa giáo viên fixture; xác nhận status LOCKED bằng API.
2. Tìm đúng email tại danh sách giáo viên, ghi nhãn trạng thái.
3. Mở khóa fixture sau khi kiểm tra.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\teacher-locked-badge` (ảnh, network và result.json; chưa đính kèm GitHub).

- Auto `NFR_006`: **FAILED**. AssertionError: Same account status must have the same text in list/detail

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-06** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Tái hiện được.**

API xác nhận giáo viên LOCKED nhưng danh sách hiện Nghỉ phép/On Leave. Đã mở khóa fixture sau kiểm tra. NFR_006 là kiểm nhãn tài khoản chung, chỉ là bằng chứng bổ sung.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Admin khóa giáo viên fixture; xác nhận status LOCKED bằng API.
2. Tìm đúng email tại danh sách giáo viên, ghi nhãn trạng thái.
3. Mở khóa fixture sau khi kiểm tra.

## Kỳ vọng

- [ ] LOCKED hiển thị đúng nghĩa bị khóa, không bị map thành On Leave/Nghỉ phép.

- [ ] ACTIVE vẫn hiển thị đúng; nhãn nhất quán giữa danh sách và chi tiết.

- [ ] Không thay đổi enum/backend chỉ để khớp nhãn FE sai.

## Kết quả thực tế và bằng chứng

API xác nhận giáo viên LOCKED nhưng danh sách hiện Nghỉ phép/On Leave. Đã mở khóa fixture sau kiểm tra. NFR_006 là kiểm nhãn tài khoản chung, chỉ là bằng chứng bổ sung.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### teacher-locked-badge

```json
{
  "scenario": "teacher-locked-badge",
  "status": "REPRODUCED",
  "sourceRun": "manual-probes-20261116",
  "startedAt": "2026-11-16T09:17:19.235Z",
  "data": {
    "id": 430,
    "apiStatus": "LOCKED",
    "uiLabel": "Nghỉ phép/On Leave"
  },
  "url": "https://staging.hotung9108.me/admin/teachers"
}
```

### NFR_006

```json
{
  "autoCase": "NFR_006",
  "status": "FAILED",
  "startedAt": "2026-11-16T09:14:23.344Z",
  "failedSteps": [
    {
      "step": "Đối chiếu nhãn trạng thái danh sách và chi tiết của tài khoản/lớp/bài",
      "error": "AssertionError: Same account status must have the same text in list/detail"
    }
  ],
  "mutations": []
}
```

## Căn cứ và giới hạn

- UC006: trang PDF **33**, trang in **31**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-20261116\teacher-locked-badge`

- `test/selenium/reports/manual-retest-20261116/NFR_006`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-06 -->
<!-- manual-retest-20261116:BUG-06 -->
