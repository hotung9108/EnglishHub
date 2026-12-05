# Sáu kỹ thuật: mô hình và bằng chứng

> **Đối chiếu GitHub bổ sung ngày 30/11:** [issue tổng hợp #482](https://github.com/hotung9108/EnglishHub/issues/482), [biên bản đăng và kiểm tra lại](GITHUB_PUBLICATION.md). Khi đọc #185, phát hiện expected bắt buộc submission cha `GRADED` cần rà lại contract; `SUBMITTED` cùng grading `COMPLETED` chưa tự chứng minh lỗi sản phẩm. Bốn E2E UI và sáu ca deep cùng nhóm giữ nguyên FAIL lịch sử, nhưng các kết luận phía dưới về “lỗi trạng thái sau chấm” là kết luận trước đối chiếu, cần đọc cùng [#480](https://github.com/hotung9108/EnglishHub/issues/480). Chưa chuyển PASS, chưa sửa sản phẩm hoặc kết quả Qase.

Nguồn máy đọc: [technique-models.json](../../../test/selenium/catalog/technique-models.json). Có mô hình không có nghĩa runtime PASS.

1. **EP:** capacity <1 / 1..150 / >150; finalScore <0 / 0..maxScore / >maxScore. Đại diện gồm invalid xa biên -5/999 và valid giữa miền.
2. **BVA:** capacity0/1/150/151; score-0.1/0/10/10.1 với fixture maxScore10; document presign10MiB/10MiB+1byte. Không áp đặt bước điểm0.1 cho sản phẩm.
3. **EP+BVA:** combinedEpBva liên kết mỗi lớp với điểm cắt biên và case thực. Valid UI chỉ chứng minh enable/validation, không thay persistence.
4. **DT:** enrollment xét đã tham gia/đủ150; điều chỉnh xét điểm hợp lệ/lý do. Hàng chưa map hoặc chưa chạy giữ GAP.
5. **ST:** NO_ATTEMPT→IN_PROGRESS→SUBMITTED→GRADED; grading record riêng là COMPLETED. Negative sửa module sau nộp phải bị từ chối. Grade-before-submit trong Qase chưa được procedure chứng minh.
6. **CEG:** nộp hợp lệ, sở hữu, điểm hợp lệ, reason và tệp tồn tại dẫn tới lưu điểm/readback/media dùng được. Truth table nêu ca positive/negative và hàng chưa có bằng chứng.

## Lược đồ nhân quả

~~~mermaid
flowchart LR
  C1["C1 Bài nộp hợp lệ"] --> A["AND"]
  C2["C2 Đúng giáo viên sở hữu"] --> A
  C3["C3 Điểm trong miền hợp lệ"] --> A
  C4["C4 Có lý do nếu điều chỉnh"] --> A
  A --> E1["E1 Cho lưu điểm"]
  E1 --> P["Công bố + đọc lại"]
  P --> E2["E2 Đúng điểm và lời phê"]
  C1 --> B["AND"]
  C5["C5 Tệp lưu tồn tại, truy cập được"] --> B
  B --> E3["E3 Phát audio / tải đúng bytes"]
~~~

C4 không áp dụng lần chấm đầu; khi đó đầu vào thỏa theo định nghĩa. E2 cần publication/readback thành công. E3 cần playback tiến triển hoặc hash byte, không chỉ có URL/thẻ audio.

## Cách đọc kết quả

“Đã thiết kế” có mô hình/case mapping; “đã có code” có procedure/assertion; “đã chạy” có raw execution; “đạt” cần đúng phiên bản và kết quả assertion/cleanup. Suite còn hàng GAP, không được tuyên bố nghiệm thu đầy đủ sáu kỹ thuật chỉ vì đủ tên EP/BVA/DT/ST/CEG.

sync-summary.json lưu latest result; README giải thích các FAIL và giới hạn deployment. Bốn case Vitest được map ở DEFINITION_DRIFT.md, không gán nhầm vào mapping Selenium.
