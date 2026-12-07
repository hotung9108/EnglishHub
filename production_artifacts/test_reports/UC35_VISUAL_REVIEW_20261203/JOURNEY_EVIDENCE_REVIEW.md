# Đối soát bằng chứng E2E xuyên vai trò

Chỉ liệt kê các lượt E2E đã kết thúc trong hàng đợi tuần tự. Số bước assertion đạt không thay kết luận toàn case; ảnh đúng kích thước không thay review nội dung ảnh. Chưa chứng minh mọi luồng của 35 UC.

| Cấu hình | Case | Kết quả | Bước đã ghi đạt/tổng | Ảnh | Trạng thái có identity và ảnh |
|---|---|---|---:|---:|---:|
| pc | [UI_E2E_READING](pc-2026-12-03T15-57-36-962Z/UI_E2E_READING/execution.json) | BLOCKED | 19/19 | 77 | 14 |
| pc | [UI_E2E_LISTENING](pc-2026-12-03T15-57-36-962Z/UI_E2E_LISTENING/execution.json) | BLOCKED | 19/19 | 79 | 15 |
| pc | [UI_E2E_WRITING](pc-2026-12-03T15-57-36-962Z/UI_E2E_WRITING/execution.json) | BLOCKED | 19/19 | 83 | 17 |
| pc | [UI_E2E_SPEAKING](pc-2026-12-03T15-57-36-962Z/UI_E2E_SPEAKING/execution.json) | BLOCKED | 19/19 | 83 | 17 |
| tablet | [UI_E2E_READING](tablet-2026-12-03T16-07-14-104Z/UI_E2E_READING/execution.json) | BLOCKED | 19/19 | 77 | 14 |
| tablet | [UI_E2E_LISTENING](tablet-2026-12-03T16-07-14-104Z/UI_E2E_LISTENING/execution.json) | BLOCKED | 19/19 | 79 | 15 |
| tablet | [UI_E2E_WRITING](tablet-2026-12-03T16-07-14-104Z/UI_E2E_WRITING/execution.json) | BLOCKED | 19/19 | 83 | 17 |
| tablet | [UI_E2E_SPEAKING](tablet-2026-12-03T16-07-14-104Z/UI_E2E_SPEAKING/execution.json) | BLOCKED | 19/19 | 83 | 17 |
| mobile | [UI_E2E_READING](mobile-2026-12-03T16-17-16-597Z/UI_E2E_READING/execution.json) | FAILED | 13/14 | 38 | 2 |
| mobile | [UI_E2E_LISTENING](mobile-2026-12-03T16-17-16-597Z/UI_E2E_LISTENING/execution.json) | FAILED | 13/14 | 38 | 2 |
| mobile | [UI_E2E_WRITING](mobile-2026-12-03T16-17-16-597Z/UI_E2E_WRITING/execution.json) | FAILED | 13/14 | 38 | 2 |
| mobile | [UI_E2E_SPEAKING](mobile-2026-12-03T16-17-16-597Z/UI_E2E_SPEAKING/execution.json) | FAILED | 13/14 | 38 | 2 |
| mobile | [UI_E2E_READING](mobile-2026-12-04T02-38-13-082Z/UI_E2E_READING/execution.json) | BLOCKED | 23/23 | 91 | 15 |
| mobile | [UI_E2E_LISTENING](mobile-2026-12-04T02-38-13-082Z/UI_E2E_LISTENING/execution.json) | FAILED | 6/7 | 13 | 0 |
| mobile | [UI_E2E_WRITING](mobile-2026-12-04T02-38-13-082Z/UI_E2E_WRITING/execution.json) | BLOCKED | 19/19 | 85 | 18 |
| mobile | [UI_E2E_SPEAKING](mobile-2026-12-04T02-38-13-082Z/UI_E2E_SPEAKING/execution.json) | BLOCKED | 19/19 | 85 | 18 |
| mobile | [UI_E2E_LISTENING](mobile-2026-12-04T02-50-13-908Z/UI_E2E_LISTENING/execution.json) | BLOCKED | 19/19 | 81 | 16 |

Toàn bộ trạng thái được lập chỉ mục đã kiểm file tồn tại, viewport CSS và kích thước ảnh viewport khớp cấu hình; ảnh fullpage và dữ liệu trạng thái tồn tại. Xem [metadata và liên kết từng ảnh](journey-evidence-review.json). Chưa gọi đó là review trực quan toàn bộ.

Các ca BLOCKED bởi oracle trạng thái cha #480 giữ nguyên kết quả. Quan sát Reading lộ đáp án khi còn lượt được ghi riêng tại [Qase EAM-8034](https://app.qase.io/case/EAM-8034) và [GitHub #481](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7384695277); chưa chạy đầy đủ mọi biến thể của EAM-8034.

Mobile: bốn ca FAILED procedure tại bước tìm nút Xuất bản bài tập; ảnh cho thấy thanh thao tác tràn ngang. Chưa xác minh nút có thể được tiếp cận bằng cuộn ngang hoặc bàn phím, nên chưa kết luận lỗi sản phẩm. Các bước Student nộp, Teacher chấm và Student làm lại chưa được thực thi trong bốn ca mobile này.

Commit triển khai chưa xác minh. Tablet/mobile là mô phỏng viewport/touch Chrome. Việc hoàn tất các checkpoint E2E không đại diện toàn bộ nhánh SRS, ngoại lệ hay sáu kỹ thuật.
