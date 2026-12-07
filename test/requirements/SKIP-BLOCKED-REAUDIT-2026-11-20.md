# Đối chiếu lại 5 BLOCKED và 6 SKIPPED

Đọc trực tiếp `D:/tmp/đặc tả đã chốt.md`, đối chiếu approved.json và các nguồn SRS đã lưu. Đây là đính chính phân tích yêu cầu, không phải kết quả chạy lại. Báo cáo lịch sử 293 PASS / 47 FAILED / 5 BLOCKED / 6 SKIPPED được giữ nguyên và phải đọc kèm đính chính này.

| Ca | Căn cứ và kết luận sau rà lại |
|---|---|
| CLS_003 | **Đã chốt, lý do SKIP sai.** File gốc ghi “ngày kết thúc bắt buộc phải >= ngày bắt đầu”. Phải khôi phục test từ chối ngày kết thúc trước ngày bắt đầu và chạy lại. DEC-CLASS-DATE-ORDER. CLS_004 ngày bằng nhau cũng phải bỏ expected giả định. |
| DO_004_MAX_AT / MAX_ABOVE | Không thấy giới hạn số từ tối đa chung trong file đã chốt. Ngưỡng 20 là điều kiện tối thiểu, không phải tối đa. Giữ ngoài phạm vi nghiệm thu. |
| DO_017 | SRS-UC021 có tự thu bài khi hết giờ. File đã chốt không hủy quy tắc này. Ghi chú loại bỏ trong catalog chỉ dẫn chung “User confirmation in conversation”, chưa kèm trích dẫn kiểm chứng được. **Không đủ căn cứ khẳng định đã được bỏ; phải giữ yêu cầu và rà lại ngoại lệ/phần triển khai**, chưa kết luận lỗi sản phẩm từ lần chạy SKIP. |
| GRD_010_OTHER_LANGUAGE | Không thấy quyết định buộc từ chối mọi bài khác ngôn ngữ. Có thể khảo sát, không tự đặt expected từ chối. |
| GRD_012 | SRS-UC026 nêu cảnh báo chất lượng/tạp âm. File đã chốt không hủy. Ghi chú loại bỏ trong catalog chưa có trích dẫn quyết định kiểm chứng được. **Không đủ căn cứ khẳng định đã được bỏ; phải giữ yêu cầu và rà lại ngoại lệ/phần triển khai**, chưa kết luận lỗi sản phẩm từ lần chạy SKIP. |
| LOGOUT_004 | SRS-UC002 có tự chuyển về đăng nhập khi phiên hết hạn. DEC-LOGOUT-REFRESH bác kỳ vọng logout bắt buộc trả 401 khi access token hết hạn. Yêu cầu đã có; BLOCKED vì chưa có phiên hết hạn thật phù hợp, không phải cần chốt lại nghiệp vụ. |
| DO_023 | DEC-STUDENT-GRADE-IDENTITY và SRS-UC021 đã chốt trạng thái đúng sau nộp/chấm. Chưa có căn cứ buộc đủ 5 nhãn cũ xuất hiện độc lập trong mọi luồng; cần tách yêu cầu đã có khỏi giả định chuỗi nhãn. BLOCKED lịch sử là thiếu quan sát/tiền điều kiện, không phải toàn bộ yêu cầu chưa chốt. |
| GRD_015 | DEC-QUESTION-CORRECT-ANSWER đã chốt thiếu đáp án phải bị chặn validation 4xx. Quan sát API trả 400 phù hợp với nhánh tạo câu hỏi; không thay cho PASS nhánh chấm dữ liệu lỗi cũ. Nhánh legacy cần fixture riêng nếu còn thuộc phạm vi hỗ trợ. |
| NFR_005_DELETE | Yêu cầu nhất quán biểu tượng đã có; thiếu hai vị trí tương đương để so sánh. Không yêu cầu người dùng chốt lại; rà vị trí áp dụng trước khi cân nhắc không áp dụng. |
| GRD_010_SHORT | DEC-AI-WRITING20 đã chốt dưới 20 từ bị từ chối 422 tại AI contract. BLOCKED vì đối chứng hợp lệ cũng FAILED, không phải thiếu ngưỡng. Không dùng lỗi AI chung chứng minh đúng validation. |

## Việc đã cập nhật

Đã lưu bản sao UTF-8 và SHA-256 file gốc trong approved.json; bổ sung DEC-CLASS-DATE-ORDER cho CLS_003/CLS_004. Chưa sửa kết quả lịch sử, chưa chạy lại hoặc cập nhật trạng thái thực thi. Quyết định mới hơn về audio giáo viên 50 MB ưu tiên hơn câu không giới hạn trong file gốc.

> Quyết định mới: DO_023 đã được người dùng chốt Chờ chấm/Đang chấm là một trạng thái (DEC-SUBMISSION-PENDING-LABEL). Đã sửa expected và procedure; xem lượt chạy riêng sau quyết định, không thay kết quả cũ.


> Nguồn mới nhất: [PDF cuối chốt21/11 và đối chiếu](FINAL-SRS-2026-11-21.md). Bản mới đã bỏ timer tự nộp ởUC021; GRD_012 vẫn bắt buộc và đã khôi phục procedure. Các đoạn mâu thuẫn phía trên là lịch sử.
