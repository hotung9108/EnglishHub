# Chốt bộ test case EnglishHub — EH-TC-2026-11-22-v1

**Quyết định QA: chốt bản mốc bộ test hiện tại để thực thi kiểm thử và đối soát bàn giao. Không còn yêu cầu người dùng/PM xác nhận lại các nghiệp vụ đã quyết định.**

## Phạm vi đã chốt

- Catalog Selenium: 361 mã, gồm 357 ca trong phạm vi và 4 mã lịch sử ngoài phạm vi.
- Bổ sung PM: 16 tình huống có tiền điều kiện, thao tác và kết quả mong đợi riêng. Không cộng chúng vào 361 ca Selenium; không mặc định là 16 yêu cầu độc lập hoặc hoàn toàn không trùng phạm vi.
- Bản cố định: [cases-frozen.json](cases-frozen.json). Mã băm nguồn yêu cầu và mã thực thi: [manifest.json](manifest.json).
- Chốt phạm vi/kỳ vọng của các định nghĩa này; không tuyên bố bao phủ hết mọi nhánh của SRS chỉ dựa trên số ca hoặc số UC có mapping.

## Căn cứ và cách áp dụng

1. SRS PDF cuối được chỉ định ngày 21/11/2026, SHA-256 `7b2b92db8f68632632afa4e59c05ce0b314bf3bbd397812f4ebeb78e6265bdb2`: [bản đối chiếu](../../../test/requirements/FINAL-SRS-2026-11-21.md).
2. Quyết định bổ sung của người dùng và PM trong [sổ yêu cầu](../../../test/requirements/README.md), [quyết định PM](../../../test/requirements/PM-DECISIONS-2026-11-21.md), nguồn issue/PR/Trello liên kết tại từng quyết định. Nội dung quyết định được áp vào đúng phần và phiên bản; trạng thái Closed/Done không tự chứng minh sản phẩm đạt.
3. Đã tải lại bình luận PM trên issue 339, 340, 343, 347, 351, 352, 358, 360, 372 trong lượt chốt này: [nguồn hiện hành](pm-comments-current.json). Lịch sử Trello đã lưu tại `APPROVED_REQUIREMENTS_2026-11-20/evidence`; kiểm tra lại trực tiếp bình luận thẻ [QA-29](https://trello.com/c/Zbv6a6Pw) không cho phép suy thẻ đã nghiệm thu toàn bộ.
4. `pendingDecisionIds` rỗng, PENDING.md không còn câu hỏi nghiệp vụ. Tài liệu/báo cáo cũ ghi chưa chốt phải được đọc như lịch sử nếu quyết định mới đã thay thế.

## Các kỳ vọng giữ nguyên theo quyết định đã chốt

- Mã học viên tự sinh; mã lớp được tùy chỉnh và duy nhất toàn trường.
- Picker tìm qua server, debounce 300 ms và có phân trang; phải tìm được học viên ngoài 100 bản ghi đầu.
- Xóa mềm bài đã có bài nộp phải bảo lưu kết quả; được giảm giới hạn lượt nộp sau khi có bài nộp theo quy tắc đã ghi.
- Điểm chính trên các màn hình PM chỉ định là thang 10; điểm thô chỉ phụ. Không tự đổi maxScore của module thành 10.
- Sổ điểm lớp có lọc từ ngày/đến ngày và reset.
- Mật khẩu mới khác mật khẩu cũ; lớp tối đa 150 học viên; các ngưỡng/định dạng tệp theo quyết định đã ghi.

## Bốn mã ngoài phạm vi

| Mã | Căn cứ loại |
|---|---|
| DO_017 | SRS cuối bỏ tự nộp khi hết giờ |
| DO_004_MAX_AT, DO_004_MAX_ABOVE | Không có giới hạn số từ tối đa chung đã được yêu cầu |
| GRD_010_OTHER_LANGUAGE | Không có quy tắc từ chối mọi bài khác ngôn ngữ |

GRD_012 vẫn trong phạm vi vì SRS cuối còn yêu cầu cảnh báo tạp âm. Không tự đặt ngưỡng SNR làm điều kiện nghiệm thu.

## Tách trạng thái bộ test và trạng thái sản phẩm

Bộ định nghĩa được đóng băng để dùng làm mốc. FAIL là kết quả cần xử lý, BLOCKED do fixture/procedure là việc triển khai kiểm thử; cả hai không tự biến thành yêu cầu chưa chốt. Khi có sửa procedure phải lưu phiên bản mới và kết quả chạy riêng.

Sản phẩm vẫn **CHƯA ĐỦ ĐIỀU KIỆN BÀN GIAO** theo [báo cáo kiểm thử](../HANDOVER_RETEST_2026-11-22/index.html). Giữ nguyên kết quả gốc và các lượt kiểm lại riêng. LOGOUT_004 đã có kiểm bổ sung phiên hết hạn thật đạt; các giới hạn fixture còn lại không được ghi PASS. Bộ 623 request API vẫn là danh mục cần duyệt ngữ nghĩa, không được gộp thành 623 ca nghiệm thu đã chốt. Chốt bản mốc này không đồng nghĩa nghiệm thu toàn thẻ QA-29, hoàn tất đồng bộ Qase hoặc chứng nhận toàn bộ coverage/NFR.

Thay đổi yêu cầu sau bản mốc cần nguồn quyết định cụ thể. Không mở lại câu hỏi nghiệp vụ đã có đáp án chỉ vì triển khai hiện tại chưa đáp ứng. Không chỉnh kết quả lịch sử, không tự chuyển Trello Done hoặc đóng issue trong lượt chốt này.
