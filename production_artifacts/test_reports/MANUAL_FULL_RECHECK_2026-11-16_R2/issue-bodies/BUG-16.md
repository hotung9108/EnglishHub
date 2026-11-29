<!-- manual-recheck-r2-20261116:BUG-16 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Kiểm tra được một phần.**

Mở bài có bài nộp ở trang chi tiết nhưng không tìm thấy thao tác Xóa bài tập theo ảnh/log. Chưa đến bước cảnh báo ảnh hưởng và xác nhận xóa; chưa kết luận hành vi cảnh báo/backend sai. PDF UC011 đã có yêu cầu cảnh báo.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

- Auto `ASG_003`: **FAILED**. TimeoutError: Missing action /^(Xóa bài tập|Delete Assignment)$/i
Wait timed out after 10080ms

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-16** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Kiểm tra được một phần.**

Mở bài có bài nộp ở trang chi tiết nhưng không tìm thấy thao tác Xóa bài tập theo ảnh/log. Chưa đến bước cảnh báo ảnh hưởng và xác nhận xóa; chưa kết luận hành vi cảnh báo/backend sai. PDF UC011 đã có yêu cầu cảnh báo.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Tạo bài Reading fixture và một lượt nộp hợp lệ.
2. Giáo viên chủ bài mở danh sách → đúng bài → trang chi tiết.
3. Tìm nút/link Xóa bài tập; lưu ảnh và danh sách điều khiển. Do không có thao tác ở màn đã thử, chưa thực hiện được xác nhận/cảnh báo xóa.

## Kỳ vọng

- [ ] Kiểm tra các đường xóa hiện có rồi bổ sung phần thiếu theo UC011.

- [ ] Bài có bài nộp phải cảnh báo ảnh hưởng dữ liệu và yêu cầu xác nhận; Hủy giữ nguyên.

- [ ] PDF UC011 đã có ngoại lệ này, không sửa SRS với lý do chưa được đặc tả; chốt ảnh hưởng soft-delete theo contract.

## Kết quả thực tế và bằng chứng

Mở bài có bài nộp ở trang chi tiết nhưng không tìm thấy thao tác Xóa bài tập theo ảnh/log. Chưa đến bước cảnh báo ảnh hưởng và xác nhận xóa; chưa kết luận hành vi cảnh báo/backend sai. PDF UC011 đã có yêu cầu cảnh báo.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### ASG_003

```json
{
  "autoCase": "ASG_003",
  "status": "FAILED",
  "startedAt": "2026-11-16T09:11:29.432Z",
  "failedSteps": [
    {
      "step": "Thử xóa bài đã có bài nộp; phải có cảnh báo ảnh hưởng và xác nhận",
      "error": "TimeoutError: Missing action /^(Xóa bài tập|Delete Assignment)$/i\nWait timed out after 10182ms"
    }
  ],
  "mutations": []
}
```

## Căn cứ và giới hạn

- UC011: trang PDF **47**, trang in **45**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test/selenium/reports/manual-retest-20261116/ASG_003`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-16 -->
<!-- manual-retest-20261116:BUG-16 -->
