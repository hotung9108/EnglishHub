# Đối chiếu lỗi kiểm thử với các PR sửa lỗi

Đã đọc nội dung PR, phần mã thay đổi thực tế, nguồn yêu cầu và bằng chứng kiểm thử. Nhánh Staging trên GitHub vẫn ở `8252cd6f5f5e85c1847d21a3cc6c4e66200eb33c` khi kiểm tra lại. Không sửa sản phẩm hoặc chuyển thẻ Trello trong lượt rà này.

## Những điểm cần sửa trong cách hiểu báo cáo cũ

- **FE-102:** việc tệp 19–20 từ được nộp là thiếu sót so với yêu cầu bổ sung ngày 20/11, nhưng không nên diễn đạt rằng thành viên đã làm sai hoàn toàn PR #389. PR đó chủ động chỉ kiểm 20 từ cho văn bản nhập trực tiếp và cho phép đính kèm Word/PDF đi qua.
- **FE-97:** lỗi tự hoàn tất toàn bài đã được sửa. Sai lệch còn lại là đường điều hướng: chỉ chế độ sửa/xem lại trở về tổng quan; lần nộp đầu chuyển sang kỹ năng kế tiếp.
- **FE-103:** nhận định trước rằng ca AI dùng “điểm cố định” là không đúng. Test đọc `suggestion.suggestedScore` từ API. API đã có điểm nhưng giao diện chưa cập nhật là dấu hiệu lỗi sản phẩm cần giữ lại.
- **RES_001:** không tìm thấy SVG không đồng nghĩa giao diện thiếu số liệu/biểu đồ. Trang hiện dùng thanh điểm bằng `div`; điều kiện test phải kiểm dữ liệu và thanh điểm tương ứng.

## Thành viên đã sửa như thế nào?

| Nhóm lỗi | PR / người thực hiện | Cách sửa trong mã thực tế | Kết luận sau đối chiếu |
|---|---|---|---|
| Thiếu xuất Excel danh sách bài nộp | [PR #326](https://github.com/hotung9108/EnglishHub/pull/326) — Trần Tiến Sơn, `Maloque18705` | PR mang mã FE-87, sửa `TeacherClassProgress.tsx`, `TeacherClasses.tsx`, thêm `TransferStudentModal.tsx` để thêm/xóa/chuyển học viên. Không sửa chức năng xuất Excel ở `TeacherAssignmentDetails.tsx`. | Liên kết PR trên thẻ xuất Excel không chứng minh task này đã được sửa. Giao diện kiểm thử vẫn thiếu nút. [Issue #154](https://github.com/hotung9108/EnglishHub/issues/154) không có bình luận nghiệm thu bổ sung khi đọc lại. |
| Số từ Writing và tệp rỗng | [PR #389](https://github.com/hotung9108/EnglishHub/pull/389) — Trần Tiến Sơn, `Maloque18705` | `StudentAssignmentWriting.tsx` thêm `MIN_WRITING_WORDS = 20`; chỉ kiểm số từ trong nhánh `if (!uploadedFile)`. Chặn tệp 0 byte, kiểm định dạng/kích thước và chuyển cảnh báo sang Toast. Không trích chữ PDF/DOCX để đếm từ. | Đã sửa văn bản ngắn và tệp 0 byte theo phạm vi PR. Chưa đáp ứng DEC-WRITING-DOCUMENT-WORDS được người dùng chốt bổ sung ngày 20/11: PDF/DOCX phải hơn 20 từ. Bốn ca tệp 19/20 từ thất bại phản ánh khoảng trống yêu cầu này. |
| Nộp một phần làm khóa toàn bài | [PR #387](https://github.com/hotung9108/EnglishHub/pull/387) — Trần Tiến Sơn, `Maloque18705` | `useStudentQuizSubmit.ts` tách nộp phần khỏi nộp toàn bài; `StudentAssignmentOverview.tsx` thêm xác nhận cuối; các trang Đọc/Nghe/Viết/Nói hỗ trợ xem lại/sửa khi bài tổng còn IN_PROGRESS. Backend cho đọc và nộp lại phần bài trong trạng thái đó. | Lỗi khóa toàn bài không tái hiện. Tuy nhiên, ở `StudentAssignmentReading.tsx` và Listening, `isReviewMode` mới về overview; nhánh thường vẫn gọi `getSkillRoute(nextModule...)`. Vì vậy mô tả PR “nộp phần xong về tổng quan” chưa đúng cho mọi nhánh. |
| Mất chữ Option A trong trình soạn thảo | [PR #390](https://github.com/hotung9108/EnglishHub/pull/390) — Trần Tiến Sơn, `Maloque18705` | `SkillReadingEditor.tsx` và `SkillListeningEditor.tsx` cập nhật `options` và `correctAnswer` cùng một lần bằng `handleUpdateQuestionMultiple`, tránh ghi đè trạng thái. Thêm `SkillEditorOptionSync.test.tsx` kiểm lựa chọn A/B. | ASG_005 tạo/lưu câu Đọc trắc nghiệm đã đạt trên Staging. Phần sửa này có trong diff thực tế. |
| AI chấm xong nhưng màn hình chưa hiện | [PR #390](https://github.com/hotung9108/EnglishHub/pull/390), đối chiếu [PR #318](https://github.com/hotung9108/EnglishHub/pull/318) — Trần Tiến Sơn, `Maloque18705` | Mô tả PR390 nói có tự cập nhật sau 3500 ms, nhưng diff cuối của PR390 không có `TeacherSubmissionDetails.tsx`. Mã Staging hiện có `handleTriggerAiAnalyze`: gửi yêu cầu rồi `setTimeout` 3500 ms gọi `loadModuleData` đúng một lần; không lặp đến khi AI_GRADED/FAILED. Cơ chế cũ đã có từ nhóm sửa FE-82/PR318. | Nếu AI mất lâu hơn lần tải lại này, giao diện giữ dữ liệu PENDING. Bằng chứng GRD_008 cho thấy API AI_GRADED có điểm 3.5/3, nhưng giao diện còn `-- /10`, không có nhận xét. Chạy lại GRD_008_ACCEPTED tiếp tục thất bại với điểm API 3.5. Không được loại ca này thành lỗi kỳ vọng điểm cố định. |
| Mở lại bài tập và giới hạn lượt | [PR #394](https://github.com/hotung9108/EnglishHub/pull/394) — Đoàn Thái Sơn, `doanthaison2706` | Sửa trạng thái CLOSED→PUBLISHED với hạn mới, kiểm cap không thấp hơn số lượt đã có, từ chối cap thập phân và dùng khóa giao dịch. PR ghi rõ giao diện chưa có thao tác reopen. | API kiểm lại đạt. ASG_021 tìm nút giao diện thất bại không chứng minh BE-84 chưa được sửa; cần tách kiểm API khỏi phần giao diện chưa triển khai. |
| Phân quyền tiến độ học viên và điện thoại | [PR #395](https://github.com/hotung9108/EnglishHub/pull/395) — Phạm Minh Tuấn, `tuanpham21105` | Sửa `ApiRoutePolicy`, `ReportService`; thêm `PhoneValidator` và kiểm tra tương ứng ở giao diện; chỉnh menu/trang phân tích học tập. | Học viên xem bản thân được, xem người khác bị chặn; điện thoại chứa chữ bị từ chối. RES_001 thất bại ở điều kiện `main svg`, trong khi `StudentAnalytics.tsx` dùng `.analytics-radar-bar` và `.analytics-radar-fill` bằng `div`. |

## Các tệp kiểm thử bị báo lỗi cần xử lý ra sao?

| Tệp / ca | Phân loại | Hướng xử lý phù hợp |
|---|---|---|
| `test/selenium/cases/05-attempts-submissions/uc016/writing-files.cases.js` — 4 ca PDF/DOCX 19/20 từ | Chưa đáp ứng yêu cầu mới | Giữ kỳ vọng theo DEC-WRITING-DOCUMENT-WORDS; bổ sung kiểm nội dung tài liệu ở sản phẩm. Không hạ kỳ vọng chỉ để ca đạt. |
| `test/selenium/cases/05-attempts-submissions/uc021/student-attempts.cases.js:16` — DO_013 | Luồng test cần cập nhật | `confirm:true` chờ hộp xác nhận ngay khi nộp một phần. Cần kiểm phần đã nộp, bài tổng còn mở, sau đó chủ động xác nhận nộp toàn bài tại overview. |
| ASG_021 | Thiếu thao tác giao diện, API đã sửa | Giữ riêng kết quả giao diện chưa hỗ trợ; dùng kiểm API để đánh giá BE-84. |
| `test/selenium/cases/06-grading-scores/uc025/teacher-grading.cases.js:30` — GRD_008_ACCEPTED/REJECTED | Dấu hiệu lỗi tự cập nhật AI | Test đọc điểm từ API thật. Giữ lỗi khi API có điểm nhưng UI không hiện; sửa cơ chế theo dõi trạng thái AI, rồi chạy lại cả phần duyệt/từ chối annotation. |
| Cùng tệp, GRD_010_EMPTY/SHORT | Backend đã từ chối; lỗi hiển thị/trạng thái cần tách riêng | API có FAILED, finalScore không bị ghi điểm; UI không hiện thông báo khớp. Kiểm lại sau khi sửa đồng bộ trạng thái, không kết luận Backend đã chấm bài quá ngắn chỉ từ lỗi chờ UI. |
| `test/selenium/cases/07-results-reports/uc031/student-results.cases.js:24` — RES_001 | Điều kiện tìm phần tử không còn phù hợp | Thay yêu cầu bắt buộc có SVG bằng kiểm thanh điểm/giá trị theo từng kỹ năng và đối chiếu API. Chưa sửa tệp trong lượt rà này. |

## Bằng chứng và giới hạn

- [Báo cáo kiểm thử ban đầu](README.md).
- [Bằng chứng AI: API đã có điểm](../../../test/selenium/reports/testing-retest-20261120/GRD_008_ACCEPTED/ai-suggestion.json).
- [Ảnh AI vẫn chưa có kết quả trên giao diện](../../../test/selenium/reports/testing-retest-20261120/GRD_008_ACCEPTED/004-final.png).
- [Yêu cầu mạng từ trình duyệt trong ca AI](../../../test/selenium/reports/testing-retest-20261120/GRD_008_ACCEPTED/browser-network-and-loading.json).
- [Lượt chạy lại AI](../../../test/selenium/reports/pr-review-ai-20261120/summary.json).
- Thư mục [pr-review](pr-review/) lưu diff PR387/389/390/395, nội dung issue và bản mã Staging đã đọc. Mô tả PR chỉ thể hiện ý định; kết luận ở đây dựa thêm vào diff và hành vi thực tế.

Chưa sửa sản phẩm hoặc test trong lượt này. Các nhánh duyệt/từ chối annotation chưa đi đến cuối vì bị chặn ở bước giao diện không nhận kết quả AI. Không gán nguyên nhân chính xác ở mức dòng lệnh chỉ từ tiêu đề PR; cơ chế tải lại một lần là nguyên nhân phù hợp với cả mã nguồn và dấu thời gian mạng đã quan sát.
