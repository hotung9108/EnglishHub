# Khoảng trống cần đối chiếu trước khi kết luận mọi luồng

Giữ đánh giá lịch sử30/11; bằng chứng mới chỉ xác minh phạm vi nêu rõ. SCOPED_EVIDENCE không đồng nghĩa toàn bộ UC hoặc release đạt. SHA triển khai chưa xác minh.

| Mục | Đánh giá thiết kế cũ | Khoảng trống lịch sử | Bằng chứng hiện tại |
|---|---|---|---|
| UC001-PERMISSION | partial | Có chặn admin API và IDOR; chưa là ma trận tất cả tài nguyên sau login. | NOT_VERIFIED |
| UC002-PERMISSION | partial | Tab khác bị 401/403, refresh admin bị thu hồi; chưa đủ mọi endpoint/role. | NOT_VERIFIED |
| UC003-ALTERNATIVE | partial | Lỗi mật khẩu giữ form/đăng nhập cũ; chưa so nguyên giá trị mọi ô form lỗi. | NOT_VERIFIED |
| UC003-PERMISSION | partial | Kiểm hồ sơ chính chủ; chưa thử sửa hồ sơ người khác qua API. | NOT_VERIFIED |
| UC004-MAIN | partial | Có tạo/sửa/khóa/mở; reset theo DEC-ADMIN-RESET chưa có Selenium riêng. | NOT_VERIFIED |
| UC004-PERMISSION | partial | Có chặn đọc directory non-admin; chưa đủ mọi mutation quản trị. | NOT_VERIFIED |
| UC005-ALTERNATIVE | partial | Self-demotion bị disabled UI; chưa cưỡng ép API và kiểm vai trò không đổi. | NOT_VERIFIED |
| UC005-PERMISSION | partial | Có URL/API/IDOR điển hình; chưa ma trận toàn endpoint. | NOT_VERIFIED |
| UC006-MAIN | partial | Tạo/xem/khóa có kiểm; thiếu cập nhật thông tin giảng dạy theo bước3 SRS. | NOT_VERIFIED |
| UC006-PERMISSION | partial | Directory admin được bảo vệ; chưa thử mutation hồ sơ giáo viên bằng non-admin. | NOT_VERIFIED |
| UC006-POSTCONDITION | partial | Tạo/đọc có kiểm; phần cập nhật chuyên môn chưa có oracle. | NOT_VERIFIED |
| UC007-ALTERNATIVE | partial | Trùng email và mã tự sinh có kiểm; chưa kiểm collision code qua API. PM yêu cầu mã chỉ đọc thay nhập tay. | NOT_VERIFIED |
| UC007-PERMISSION | partial | Guard admin chung; chưa đủ mutation student-profile non-admin. | NOT_VERIFIED |
| UC008-MAIN | partial | Tạo/sửa có API; test mã tùy chỉnh tồn tại không đồng nghĩa issue441 đã đạt. | NOT_VERIFIED |
| UC008-ALTERNATIVE | partial | Vòng lặp kiểm teacher disabled có thể rỗng; chưa assert cảnh báo hoặc sửa sang teacher hợp lệ. | NOT_VERIFIED |
| UC008-PERMISSION | gap | Không tìm thấy ca Selenium UC008 non-admin tạo/sửa/đóng lớp; directory guard không thay mutation lớp. | SCOPED_EVIDENCE_VERIFIED_ALL_3_PROFILES; Qase 8049, 8050, 8051, 8052, 8053, 8054; Reopen permission and any additional endpoints are not verified by these six cases. |
| UC009-PERMISSION | partial | Có foreign teacher và student denied; chưa đủ mọi mode mutation/role. | NOT_VERIFIED |
| UC011-MAIN | partial | Lọc skill/status/search có kiểm; chưa đủ mọi kết hợp bộ lọc. | NOT_VERIFIED |
| UC011-PERMISSION | partial | Draft ẩn khỏi student; thiếu foreign teacher delete riêng. | NOT_VERIFIED |
| UC012-MAIN | partial | Tạo bốn kỹ năng có ca; một số input chỉ đo constraint UI, cần readback đủ module/question. | NOT_VERIFIED |
| UC012-PERMISSION | partial | Student không vào create UI; chưa ma trận POST create/module/upload mọi role. | NOT_VERIFIED |
| UC012-POSTCONDITION | partial | Có readback nhưng chưa đủ mọi thuộc tính module của bốn kỹ năng. | NOT_VERIFIED |
| UC015-ALTERNATIVE | partial | Closed CTA disabled/draft hidden; phân biệt overview chưa mở trong SRS với policy draft ẩn theo PM. | NOT_VERIFIED |
| UC016-MAIN | partial | Text nháp qua reload và file READY có kiểm; đề bài/word-limit chưa assert đủ. | NOT_VERIFIED |
| UC016-PERMISSION | partial | Quyền overview chung; chưa thử document upload/submit foreign riêng. | NOT_VERIFIED |
| UC016-STATE | partial | Draft IN_PROGRESS có kiểm; module-only transition cần ma trận đa module. | NOT_VERIFIED |
| UC017-PERMISSION | partial | Guard bài chung; chưa kiểm speaking upload URL foreign riêng. | NOT_VERIFIED |
| UC018-PERMISSION | partial | Guard overview chung; chưa thử answer API foreign riêng. | NOT_VERIFIED |
| UC019-ALTERNATIVE | gap | Không thấy Listening bỏ trống k câu và assert đúng số cảnh báo; Reading UC020 không thay được. | SCOPED_EVIDENCE_VERIFIED_ALL_3_PROFILES; Qase 8055, 8056; All-blank submission policy remains pending user decision Q7. Other alternatives need separate evidence. |
| UC019-PERMISSION | partial | Guard bài chung; chưa test answer cross-owner riêng Listening. | NOT_VERIFIED |
| UC020-MAIN | partial | Có review Reading+Writing; chưa đủ Speaking/Listening trong cùng review. | NOT_VERIFIED |
| UC020-PERMISSION | partial | Guard overview chung; chưa isolation dữ liệu review foreign cụ thể. | NOT_VERIFIED |
| UC021-MAIN | partial | Có submit/timestamp/autograde; helper mặc định chấp nhận direct result nên chưa chứng minh confirm bắt buộc mọi đường đi. | NOT_VERIFIED |
| UC022-MAIN | partial | Lượt mới độc lập; history chỉ regex timestamp, chưa so điểm/thời gian từng hàng với API. | NOT_VERIFIED |
| UC022-PERMISSION | partial | Owner submit guard chung; retry foreign chưa kiểm riêng. | NOT_VERIFIED |
| UC023-PERMISSION | partial | Foreign submission guard chung; label ngoài lớp chưa kiểm riêng. | NOT_VERIFIED |
| UC024-MAIN | partial | Chấm chính thức có persistence; rubric từng tiêu chí và đọc nội dung file trước chấm chưa đủ mọi loại. | NOT_VERIFIED |
| UC025-MAIN | partial | Gợi ý/duyệt/từ chối/override có assertion; chất lượng mọi nhóm grammar/spelling/coherence chưa có oracle chuẩn. | NOT_VERIFIED |
| UC025-PERMISSION | partial | Student denied trigger; helper cho404, thiếu positive control cùng endpoint trong ca. | NOT_VERIFIED |
| UC026-MAIN | partial | Transcript/IPA/override có assertion; fixture phải sinh lỗi phát âm thật, có thể BLOCKED. | NOT_VERIFIED |
| UC026-PERMISSION | partial | Có role/owner denied; helper cho404, chưa positive control cùng endpoint ngay ca. | NOT_VERIFIED |
| UC027-MAIN | partial | Oracle7.5 và trọng số3/7 có kiểm; bước teacher mở kết quả chưa có UI riêng. | NOT_VERIFIED |
| UC027-PERMISSION | partial | Foreign submission guard chung; teacher review riêng chưa đủ. | NOT_VERIFIED |
| UC028-MAIN | partial | Tự chấm0/5/10, MCQ/trọng số có kiểm; thiếu teacher mở kết quả nghe UI riêng. | NOT_VERIFIED |
| UC028-PERMISSION | partial | Submission guard chung; teacher review riêng chưa đủ. | NOT_VERIFIED |
| UC028-STATE | partial | listeningScore đợi finalScore khác null và assert số; chưa assert COMPLETED. | NOT_VERIFIED |
| UC029-MAIN | partial | Điểm từng hàng có kiểm; SCR_002 set/reset date không assert dữ liệu lọc. | NOT_VERIFIED |
| UC029-PERMISSION | partial | Chính chủ/foreign teacher có kiểm; chưa đủ ma trận endpoint. | NOT_VERIFIED |
| UC029-POSTCONDITION | partial | Raw chỉ header không giá trị; menu fallback nav có thể che lỗi điều hướng. | NOT_VERIFIED |
| UC031-MAIN | partial | Hai skill có oracle độc lập; chưa fixture4skill equal-weight và HALF_UP. | NOT_VERIFIED |
| UC031-POSTCONDITION | partial | Ca accessible chỉ title/bool progress; ca khác bù từng skill, chưa overall4skill. | NOT_VERIFIED |
| UC032-MAIN | partial | Answer/feedback/score đúng; download chỉ nút/HTTPS URL, audio chỉ src HTTPS chưa phát thật. | NOT_VERIFIED |
| UC033-MAIN | partial | Lưu evaluation chắc; chưa so bảng điểm/lịch sử4skill trong drawer trước đánh giá. | NOT_VERIFIED |
| UC034-MAIN | partial | %50/roster chắc; thiếu fixture late submission và phổ điểm chính xác. | NOT_VERIFIED |
| UC034-ALTERNATIVE | partial | Chỉ search student; chưa chọn assignment cụ thể và so kết quả theo SRS. | NOT_VERIFIED |
| UC034-PERMISSION | partial | Foreign teacher strong; Student kiểm body không chứa literal CSS, chưa bảo đảm không lộ roster. | NOT_VERIFIED |
| UC034-POSTCONDITION | partial | Title full API sync nhưng chỉ tên1student/table; có test roster mạnh hơn, late/distribution còn thiếu. | NOT_VERIFIED |
| UC035-MAIN | partial | Bốn metric số so snapshot; users/submissions/distribution chỉ label; thiếu oracle filter course/teacher/phổ điểm. | NOT_VERIFIED |
| UC035-PERMISSION | partial | Title gồm Teacher+Student nhưng code chỉ Teacher trên2API; thiếu Student. | NOT_VERIFIED |
| UC035-POSTCONDITION | partial | CSV đúng lớp/số liệu có so sánh; chart distribution chưa numeric oracle. | NOT_VERIFIED |

Chi tiết assertion, phạm vi còn thiếu và liên kết readback/hash trong [semantic-gap-worklist.json](semantic-gap-worklist.json).
