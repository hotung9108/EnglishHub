# Sáu kỹ thuật trong kiểm thử UI xuyên vai trò

Đây là phần bổ sung cho [TECHNIQUES.md](TECHNIQUES.md), không thay thế bằng chứng EP/BVA đã chạy và không tuyên bố toàn bộ miền đầu vào được phủ. Dữ liệu thực thi nằm trong [UI_MANUAL_CASES.md](UI_MANUAL_CASES.md). FAIL cuối luồng không xóa các checkpoint đã quan sát, nhưng cũng không biến luồng thành PASS.

| Kỹ thuật | Mô hình và dữ liệu | Ca/bằng chứng |
|---|---|---|
| EP | Trong lớp / ngoài lớp; DRAFT / PUBLISHED / CLOSED; còn lượt / hết lượt; mật khẩu nhập tay / để trống | Bốn `UI_E2E_*`, `UI_TCHR_001/002`. Các lớp dữ liệu có expected riêng theo nguồn yêu cầu. |
| BVA | Với cap=2: dùng 0, 1, 2 lượt; yêu cầu lượt thứ 3 sau 2 lượt bị từ chối, số bản ghi giữ nguyên | `retake-initial-state`, `two-independent-attempts`, `attempt-cap-server` trong từng E2E. Ngưỡng sĩ số 1/150 và tệp 10 MiB giữ bằng chứng ở TECHNIQUES cũ. |
| EP+BVA | Miền đã công bố, đúng lớp, đang mở: used=0/1/2; miền ngoài lớp hoặc CLOSED bị từ chối độc lập với used | Bốn E2E; không gộp “ngoài lớp” với “hết lượt” để che nguyên nhân từ chối. |
| DT | Bảng điều kiện khả thi bên dưới; kiểm cả UI và server, hậu điều kiện không tạo thêm lượt | Draft/outsider/cap/closed checkpoints; không tự coi thiếu request là lỗi nếu kết quả vẫn đúng. |
| ST | Assignment: DRAFT→PUBLISHED→CLOSED; submission: chưa có→IN_PROGRESS→SUBMITTED→GRADED; lượt 2 có ID riêng | Kiểm trạng thái bài, timestamps, ID và dữ liệu lưu. GRADED phải phân biệt trạng thái parent với trạng thái grading COMPLETED. |
| CEG | Publish AND membership AND open AND remaining attempts → được tạo lượt; submit AND grading completed → kết quả chính thức nhất quán | Đồ thị và checkpoints bên dưới. Hai kỹ năng tự chấm dùng đáp án sai `banana`, sau khi xem đáp án `apple` mới làm lượt 2; chấm tay dùng 7.25/10 và lời phê chính xác. |

## Bảng quyết định

`—` là điều kiện không ảnh hưởng trong quy tắc, không phải một ca đã chạy riêng cho mọi tổ hợp.

| Quy tắc | Công bố | Thành viên lớp | Đang mở | Còn lượt | Kỳ vọng |
|---|---|---|---|---|---|
| R1 | Không (DRAFT) | Có | — | Có | Không thấy trong danh sách; truy cập trực tiếp bị từ chối |
| R2 | Có | Không | Có | Có | Không truy cập được bài/lượt của lớp khác |
| R3 | Có | Có | Có | Có | Tạo lượt độc lập; dữ liệu và trạng thái đúng |
| R4 | Có | Có | Có | Không | Không có nút tạo lượt hữu hiệu; server từ chối; không thêm bản ghi |
| R5 | Có | Có | Không (CLOSED) | Có | Cấm tạo lượt; không thêm bản ghi |

## Lược đồ nhân quả

```mermaid
flowchart LR
  P[Đã công bố] --> AND1{AND}
  M[Thuộc lớp] --> AND1
  O[Bài đang mở] --> AND1
  R[Còn lượt] --> AND1
  AND1 --> A[Tạo lượt độc lập]
  A --> S[Nộp đúng nội dung và tệp]
  S --> AND2{AND}
  G[Chấm chính thức COMPLETED] --> AND2
  AND2 --> E[Điểm, lời phê và trạng thái nhất quán]
  E --> C[Xem bài chữa theo UC032]
  C --> AND1
```

UC032 yêu cầu đáp án sau khi có kết quả chấm chính thức; UC022 cho làm lại nếu còn lượt và bài đang mở. Muốn cấm xem đáp án cho tới khi hết lượt cần quyết định nghiệp vụ bổ sung. Không dùng hành vi sau chấm này để kết luận lỗi rò rỉ trước chấm. Các response câu hỏi thực tế trước chấm được lưu riêng tại `answers-before-marking.json`.
