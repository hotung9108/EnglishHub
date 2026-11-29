# Các phát hiện đã đối chiếu bằng chứng

Môi trường: staging, 22/11/2026, UTC+7. Dùng tài khoản/lớp/bài riêng. Runtime SHA của từng dịch vụ chưa được xác minh; đối chiếu dấu vân tay frontend trong baseline.json. Đây là báo cáo local, chưa gửi bình luận hoặc đổi trạng thái issue/thẻ.

## 1. Điểm Reading 17/20 hiển thị sai giữa các màn hình — mức ảnh hưởng cao

Căn cứ: DEC-SCORE-DISPLAY-TEN, [issue #360](https://github.com/hotung9108/EnglishHub/issues/360). Hai mươi câu, mỗi câu 1 điểm, trả lời đúng 17 câu. `maxScoreSnapshot=20`, `finalScore=17`, nên điểm chuẩn là `17/20*10=8.5`.

- Sổ điểm giáo viên: hiển thị Reading 17, trung bình lớp 17.0/10.
- Bảng điểm học viên: dòng đúng bài thử hiển thị điểm thô 17/100 và điểm chuẩn 1.7/10. Không dùng giá trị 8.5 ở thẻ tổng quan để kết luận dòng bài này đúng.
- Kết quả bài nộp: tiêu đề hiển thị 17/20, chưa có điểm chính 8.5/10 theo quyết định PM. Các đáp án 17 đúng/3 sai vẫn đúng; lỗi này không chứng minh engine chấm sai đáp án.
- Báo cáo Admin được kiểm tra riêng trong PM_MAN_014; không gộp cách trình bày tỷ lệ phần trăm với kết luận sai phép chấm.

Tái hiện: tạo Reading maxScore 20 với 20 câu 1 điểm → học viên nộp 17 đáp án đúng → chờ kết quả AUTO → mở sổ điểm lớp, dòng bài trong bảng điểm học viên và đúng trang `/student/submissions/<submissionId>`.

Bằng chứng: `test/selenium/reports/acceptance-20261122-pm-retest/PM_MAN_012..015/`, gồm score-display.json, exact-score-row.json, browser-network-and-loading.json và ảnh final. Oracle gốc ở PM_MAN_012/score-oracle.json. Người xử lý đề xuất: frontend, đối chiếu contract điểm với backend trước khi sửa. Không đổi dữ liệu điểm để làm giao diện PASS.

## 2. Xóa mềm làm sổ điểm giáo viên bỏ kết quả cũ — mức ảnh hưởng cao

Căn cứ: DEC-ASSIGNMENT-SOFT-DELETE, [issue #351](https://github.com/hotung9108/EnglishHub/issues/351).

Tái hiện: tạo Writing riêng → nộp → giáo viên chấm 7/10 → kiểm tra học viên đã có kết quả → xóa mềm bài → đăng nhập lại hai vai trò, mở sổ điểm.

- Học viên vẫn có dòng kết quả mang ID bài cũ với 7.0/10 và mở được đúng submission. Tên fallback `Bài tập kiểm tra #<id>` không tự chứng minh mất kết quả.
- Giáo viên: hàng học viên không còn điểm Writing/điểm trung bình; trung bình lớp 0.0/10 và 0 bài đã chấm.
- Không kết luận đã xóa điểm trong database; phát hiện nằm ở khả năng xem kết quả lịch sử của giáo viên.

Bằng chứng: `test/selenium/reports/acceptance-20261122-pm-retest/PM_MAN_011/`: before-soft-delete.json, preserved-submission-detail.json, after-soft-delete-teacher.json và ảnh trước/sau. Người xử lý đề xuất: frontend/backend cùng đối chiếu bộ lọc assignment bị xóa mềm trong luồng tổng hợp điểm.

## 3. Mã lớp tùy chỉnh chưa được lưu/readback — cần hoàn thiện contract

Căn cứ: DEC-CLASS-CODE-POLICY, [issue #343](https://github.com/hotung9108/EnglishHub/issues/343).

PM_MAN_001 retest đã nhập mã ở bước đầu đúng form, hoàn tất tạo lớp và đọc lại đúng ID lớp. Giá trị mã tùy chỉnh không có trong readback. Không dùng thất bại lần đầu (tìm field ở bước xác nhận) làm bằng chứng lỗi sản phẩm.

PM_MAN_002 chưa tìm thấy thao tác sửa mã lớp trong màn lớp giáo viên. Các nhánh trùng mã tạo/sửa giữ BLOCKED vì chưa dựng được hai mã đã persist hợp lệ; không tự coi gửi field chưa được contract hỗ trợ là kiểm thử uniqueness thành công.

Bằng chứng: PM_MAN_001 trong lượt `acceptance-20261122-pm-retest`, PM_MAN_002..004 trong lượt `acceptance-20261122-pm`.

## 4. Các lỗi của script đã tách khỏi lỗi sản phẩm

- PM_MAN_006: lần đầu so sai dấu `+` trong query; đã dùng URLSearchParams và retest PASS đúng tên/email ngoài 100 bản ghi đầu của candidates.
- PM_MAN_009: quan sát ba burst gõ phím, mỗi burst một request sau khoảng 300ms; retest PASS. Không cần ép thời gian mạng bằng đúng 300ms.
- PM_MAN_010: lần đầu chưa đi theo nút Tải thêm; lần hai chưa chờ trang đầu tải xong. Lượt `acceptance-20261122-pm-pagination` đã PASS, có request nhiều trang và đọc lại đúng học viên được thêm.
- PM_MAN_011: lần đầu đòi giữ nguyên tiêu đề đã xóa; đã retest theo ID bài/submission và điểm, kết luận giới hạn như mục 2.
- PM_MAN_013: giá trị trùng ở thẻ tổng quan không đủ; retest đối chiếu dòng đúng bài và phát hiện 1.7/10.
- PM_MAN_015: đường dẫn `/student/submissions/<id>/result` sai do script; đã retest đường dẫn thật, không báo trang 404 này là bug sản phẩm.

Các lượt ban đầu được giữ nguyên, không sửa trạng thái lịch sử. `manual-current.csv` chỉ đối soát kết quả cuối từng ca kèm run/procedure SHA, không phải một lượt thực thi gộp mới.
