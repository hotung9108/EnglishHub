# Báo cáo kiểm thử lại các task trong Testing — 20/11/2026

Đã kiểm thử trực tiếp trên Staging khoảng **22:13–22:29 ngày 20/11/2026, giờ Việt Nam** và rà lại PR/bằng chứng ở lượt tiếp theo. Danh sách gồm 14 thẻ thuộc Project1 / Testing. Kết luận cập nhật: **6 task đạt kiểm tra chức năng, 4 task còn điểm chưa đạt, 4 task mới xác minh một phần**. Xem [đối chiếu PR và phân loại lại lỗi](DOI_CHIEU_PR.md).

Kết luận chỉ áp dụng cho phạm vi đã kiểm tra; chưa phải chứng nhận đầy đủ tiêu chí hoàn thành (DoD), độ bao phủ kiểm thử hoặc phê duyệt chuyển tất cả thẻ sang Done.

Giao diện: https://staging.hotung9108.me. API: https://api-staging.hotung9108.me/api/v1. Lượt CI Staging mới nhất được kiểm tra thuộc mã nguồn `8252cd6f5f5e85c1847d21a3cc6c4e66200eb33c`, sau đợt triển khai PR396. Giữ nguyên thay đổi sẵn có; không sửa sản phẩm, commit, push, bình luận Trello, chuyển thẻ hoặc ghi lên Qase.

## Kết quả từng task

| Task | Kết luận | Kết quả thực tế và giới hạn |
|---|---|---|
| [QA-29](https://trello.com/c/Zbv6a6Pw) | XÁC MINH MỘT PHẦN | Bộ kiểm tra công cụ chạy test đạt 41/41. Đã kiểm tra danh mục ca thực thi và bằng chứng Staging; chưa chạy lại toàn bộ danh mục hoặc rà từng liên kết lỗi lịch sử. |
| [FE-83 / #154](https://trello.com/c/5lLwWPCV) | CÒN LỖI | Giáo viên mở bài tập đã có bài nộp. Trang chi tiết thiếu nút xuất Excel, nên chưa thể kiểm tên tệp, trạng thái đang tải, chống bấm lặp và tải dưới 5 giây. RES_010 xuất CSV báo cáo quản trị là chức năng khác. |
| [BE-78](https://trello.com/c/KLVLfq2Z) | ĐẠT CHỨC NĂNG | Admin đặt lại mật khẩu, nhận mật khẩu mới 16 ký tự. Mật khẩu mới đăng nhập được 200; mật khẩu cũ và refresh token cũ bị từ chối 401. Giáo viên/học viên gọi reset bị từ chối 403. Chưa đo trực tiếp BCrypt, nhật ký nội bộ và tỷ lệ bao phủ. |
| [OPS-47](https://trello.com/c/Q3xhi5nD) | XÁC MINH MỘT PHẦN | Dockerfile có bộ nhớ đệm Gradle và cấu hình thử lại tải thư viện. CI Backend và triển khai mới nhất thành công; Gradle build mất 31 giây. Chưa so sánh có kiểm soát khi chưa có/đã có bộ nhớ đệm, nên chưa chứng nhận cải thiện ít nhất 60% hoặc ổn định dài hạn. |
| [BE-83 / #342](https://trello.com/c/8STzw9zm) | ĐẠT CHỨC NĂNG | Tạo/cập nhật lớp với giáo viên bị khóa bị từ chối 400; giữ nguyên giáo viên cũ. Đổi sang giáo viên ACTIVE thành công. Giao diện không cho chọn giáo viên bị khóa. |
| [BE-84 / #350, #352, #358](https://trello.com/c/fkBfHScD) | ĐẠT API | Mở lại CLOSED→PUBLISHED thành công với closeAt tương lai. Tăng lượt 2→3 được lưu; giảm thấp hơn 2 lượt đã có hoặc gửi 1.5 bị từ chối 400. ASG_021 thất bại do thiếu nút mở lại, nhưng PR394 ghi rõ giao diện này ngoài phạm vi task Backend. |
| [BE-85 / #362](https://trello.com/c/zzgibM4d) | ĐẠT TRONG PHẠM VI ĐÃ KIỂM | API tổng hợp cho giáo viên cần classId; dữ liệu rỗng có cờ limitedData. Bộ điểm độc lập: Viết 18/20, Nói 8/10, Đọc 6/10, Nghe 4/10 → tỷ lệ 90/80/60/40 và điểm dòng thời gian 67,5%, đúng kỳ vọng. Chưa kiểm riêng biên làm tròn HALF_UP của API overall có dữ liệu. |
| [BE-86 / #346, #347](https://trello.com/c/qfpqQYYu) | XÁC MINH MỘT PHẦN | API ứng viên của giáo viên trả 200; trang 1 và 2 với limit=1 khác bản ghi; tìm email thấy đúng học viên. MEM_001 thêm thành viên qua giao diện đạt. Danh sách có 30 người; chưa kiểm bộ chọn/tải thêm trên 100 học viên. |
| [FE-102 / #361](https://trello.com/c/NUwfwIzi) | CÒN LỖI | Văn bản 19 từ bị chặn, nút nộp bật với 20 từ. PDF/DOCX 19 hoặc 20 từ vẫn nộp hoàn tất; 21 từ nộp thành công. DEC-WRITING-DOCUMENT-WORDS yêu cầu PDF/DOCX hơn 20 từ, không thay bằng điều kiện cũ trên 1 KB. Chưa kiểm đầy đủ TXT và hoàn tất nộp văn bản đúng 20 từ. |
| [FE-97 / #355](https://trello.com/c/86BPMipV) | CHƯA ĐẠT ĐIỀU HƯỚNG; LỖI KHÓA TOÀN BÀI ĐÃ KHẮC PHỤC | Bài có Đọc + Viết + Nói: nộp Đọc xong, bài tổng vẫn IN_PROGRESS, chưa có submittedAt và vẫn làm được Viết. Tuy nhiên chuyển thẳng sang Viết thay vì về tổng quan theo DEC-SUBMIT-MODULE-ONLY. Không tái hiện lỗi tự nộp toàn bài; chưa kiểm xác nhận cuối cả 3 phần. |
| [FE-100 / #344, #345](https://trello.com/c/RE3LoJbN) | XÁC MINH MỘT PHẦN | Admin đổi giáo viên và lưu; teacher.id trên API đổi đúng; tải lại trang vẫn thấy giáo viên mới. Chưa kiểm chỉnh sửa/lưu lịch bằng ScheduleBuilder và tiêu chí trình bày giao diện. |
| [BE-88 / #365, #373](https://trello.com/c/TEbyGCHi) | ĐẠT CHỨC NĂNG | Học viên xem tiến độ bản thân được 200, xem người khác bị từ chối 403. PROF_005 từ chối điện thoại chứa chữ và giữ số cũ. Chưa chạy lại toàn bộ giá trị biên định dạng điện thoại. |
| [FE-103 / #370, #379](https://trello.com/c/aMoGms4j) | CÒN LỖI TỰ CẬP NHẬT AI | ASG_005 tạo/lưu câu Đọc trắc nghiệm đạt. Đính chính: ca GRD_008 đọc điểm từ API thật, không dùng điểm cố định. API đã AI_GRADED có điểm nhưng UI vẫn trống; chạy lại GRD_008_ACCEPTED tiếp tục thất bại. Mã Staging chỉ tải lại một lần sau 3500 ms, không theo dõi đến trạng thái cuối. Xem báo cáo đối chiếu PR. |
| [FE-104 / #364, #367](https://trello.com/c/UCl2KYKo) | ĐẠT CHỨC NĂNG | Đăng nhập tài khoản khóa hiển thị rõ lý do. Đóng/mở lớp qua giao diện được lưu thành COMPLETED/ACTIVE trên API. |

## Cách tái hiện các lỗi đã xác nhận

1. **FE-83:** đăng nhập Giáo viên → mở bài đã có học viên nộp → xem chi tiết. Không có nút “Xuất danh sách (Excel)”. [Ảnh chụp](../../../test/selenium/reports/testing-ui-retest-20261120-r2/teacher-submissions-excel.png).
2. **FE-102:** tại `test/selenium`, dùng tài khoản Staging chạy `node run.js WRT_PDF_WORDS_19 WRT_PDF_WORDS_20 WRT_DOCX_WORDS_19 WRT_DOCX_WORDS_20`. Chọn tệp → nộp phần bài → xác nhận toàn bài. Cả 4 ca báo `Invalid document was accepted through final assignment confirmation`: tài liệu không hợp lệ vẫn nộp hoàn tất, số bài hoàn tất thực tế 1 thay vì 0. [Bằng chứng](../../../test/selenium/reports/testing-writing-retest-20261120/summary.json).
3. **FE-97:** giáo viên mở bài Đọc + Viết + Nói → học viên trả lời Đọc → “Hoàn thành & Nộp”. Trình duyệt mở thẳng Viết; bài tổng vẫn IN_PROGRESS. Đây là sai lệch điều hướng; lỗi khóa toàn bài không tái hiện. [Dữ liệu đối chiếu](../../../test/selenium/reports/testing-ui-retest-20261120-r2/multi-module-module-readback.json), [ảnh chụp](../../../test/selenium/reports/testing-ui-retest-20261120-r2/multi-module.png).

## Các lượt chạy và bằng chứng

Trong dữ liệu gốc: **PASS/PASSED = đạt**, **FAIL/FAILED = không đạt**, **SKIP/SKIPPED = bỏ qua**, **PARTIAL = mới xác minh một phần**. Giữ nguyên mã trong JSON để đối chiếu với công cụ.

| Lượt chạy | Kết quả | Bằng chứng |
|---|---|---|
| Nhóm hồi quy liên quan | 18 ca: 10 đạt, 7 không đạt, 1 bỏ qua theo quyết định đã chốt | [Kết quả](../../../test/selenium/reports/testing-retest-20261120/summary.json) |
| API tập trung, chạy lại sau khi sửa kịch bản | 6/6 đạt | [Kết quả](../../../test/selenium/reports/testing-api-retest-20261120-r2/summary.json) |
| Giao diện tập trung, lượt chạy lại | Luồng nhiều phần bài, thông báo khóa và biên văn bản đạt; xuất Excel không đạt; bộ chọn giáo viên cần sửa cách tìm phần tử | [Kết quả](../../../test/selenium/reports/testing-ui-retest-20261120-r2/summary.json) |
| Đổi giáo viên, lượt cuối | Đạt, dữ liệu đúng sau tải lại | [Kết quả](../../../test/selenium/reports/testing-class-retest-20261120-r2/summary.json) |
| Biên số từ PDF/DOCX | 2 đạt, 4 không đạt | [Kết quả](../../../test/selenium/reports/testing-writing-retest-20261120/summary.json) |
| Câu Đọc trắc nghiệm | ASG_005 đạt | [Kết quả](../../../test/selenium/reports/testing-reading-retest-20261120/summary.json) |
| Công thức điểm 4 kỹ năng | Đối chiếu độc lập: kỳ vọng/thực tế đều 67,5% | [Kết quả](../../../test/selenium/reports/testing-score-retest-20261120/summary.json) |
| Kiểm tra số điện thoại | PROF_005 đạt | [Kết quả](../../../test/selenium/reports/testing-phone-retest-20261120/summary.json) |
| Kiểm tra công cụ chạy test, không gọi Staging | `npm run check`: 41 đạt, 0 không đạt | Đã chạy tại `test/selenium` |

**7 ca không đạt trong lượt đầu không đồng nghĩa với 7 lỗi sản phẩm đã xác nhận:**

- ASG_021 yêu cầu giao diện ngoài phạm vi BE-84.
- DO_013 chờ hộp xác nhận ngay trong luồng đã đổi sang nộp riêng từng phần.
- GRD_008_ACCEPTED/REJECTED đọc điểm từ API thật. Nhận định cũ về điểm cố định là sai; bằng chứng cho thấy lỗi tự cập nhật giao diện cần giữ lại.
- GRD_010_EMPTY/SHORT kiểm tra xử lý khi AI không chấm được, không trực tiếp kiểm tra số từ phía học viên.
- RES_001 vào được trang phân tích nhưng không tìm thấy `main svg`. Mã giao diện dùng thanh điểm bằng `div`, nên điều kiện test này cần cập nhật; không kết luận thiếu biểu đồ hay lỗi phân quyền từ việc thiếu SVG.

Đã sửa lỗi kịch bản trước khi chốt kết quả: phản hồi lớp dùng `teacher.id`, không phải `teacherId`; yêu cầu điểm tổng hợp của giáo viên cần classId. Kịch bản giao diện ban đầu tìm phần tử quá rộng hoặc chỉ tìm nút; lượt cuối chọn đúng mục và đổi giáo viên thành công. Bằng chứng cũ được giữ lại, không ghi đè kết quả không đạt thành đạt.

## Dọn dữ liệu và công việc còn lại

Các lượt đã hoàn tất đều báo **0 lỗi dọn dữ liệu**. FixturePool lưu trữ lớp có bài nộp thay vì xóa vĩnh viễn; nhật ký từng lượt ghi rõ dữ liệu kiểm thử còn giữ. Không xóa trực tiếp cơ sở dữ liệu. Một lượt kiểm tra giáo viên trung gian nằm tại `reports/testing-class-retest-20261120` của repository; bằng chứng cuối nằm tại `test/selenium/reports`.

Trước khi nghiệm thu đầy đủ, cần:

- Sửa và kiểm lại các điểm chưa đạt: xuất Excel FE-83, yêu cầu tệp mới ở FE-102, điều hướng FE-97 và tự cập nhật AI ở FE-103. Yêu cầu PDF/DOCX hơn 20 từ được chốt bổ sung ngày 20/11, không nằm trong cách kiểm tệp mà PR389 đã triển khai.
- Xác minh giao diện tự cập nhật sau khi AI chấm thành công.
- Kiểm bộ chọn với trên 100 học viên và chỉnh sửa/lưu lịch bằng ScheduleBuilder.
- Kiểm biên làm tròn trên API overall có dữ liệu.
- Đo Docker build trong cùng điều kiện khi chưa có/đã có bộ nhớ đệm.
- Bổ sung kết quả toàn bộ bộ test và độ bao phủ cho QA-29 khi nghiệm thu.

Không dùng riêng nhãn “đạt chức năng” để kết luận task đã hoàn tất toàn bộ tiêu chí Done.
