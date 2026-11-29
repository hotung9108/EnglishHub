# Kiểm thử kỹ lại các thẻ Testing — 21/11/2026

> **Bổ sung sau khi đối chiếu đầy đủ PR:** xem [phần thành viên thực sự đã làm và phần đã nghiệm thu](../PR_COMPLETION_AUDIT_2026-11-21/README.md). Nhãn chưa đạt dưới đây phản ánh điểm lỗi tìm thấy trên sản phẩm, không tự kết luận người thực hiện chưa hoàn thành phạm vi PR. Đặc biệt, phần403/phân trang của BE-86 đã đạt; checkbox là lỗi có trước PR380. PR326 đã làm quản lý thành viên và bị gắn vào thẻ Excel. FE-102 đã hoàn thành text/0byte theo PR, còn thiếu yêu cầu tài liệu bổ sung.

## Kết luận

Đã lấy lại danh sách Trello và kiểm thử trực tiếp trên Staging từ khoảng **20:11 đến 20:28, ngày 21/11/2026, giờ Việt Nam**. Có **13 thẻ đang ở Testing**, thay vì 14 thẻ như lượt trước; BE-84 không còn trong cột này.

Kết luận theo phạm vi chức năng của từng thẻ: **7 thẻ đạt các kiểm tra đã chạy, 5 thẻ còn điểm chưa đạt, 1 thẻ mới xác minh một phần**. Nhãn đạt không thay thế việc nghiệm thu toàn bộ DoD/coverage của PR.

Đã mở rộng kiểm thử so với lượt trước: biên API reset mật khẩu, điện thoại và phân quyền; điểm tổng hợp có đủ bốn kỹ năng và làm tròn; nộp bài ba kỹ năng đến xác nhận cuối; đổi giáo viên và lưu lịch học; danh sách trên 100 học viên; tệp Writing rỗng/nội dung ngắn; hai lần Docker build có kiểm soát.

Không thay đổi sản phẩm, commit/push, bình luận/chuyển thẻ Trello hoặc ghi kết quả lên Qase.

## Kết quả từng thẻ

| Thẻ | Kết luận | Bằng chứng mới trong lượt này |
|---|---|---|
| [QA-29](https://trello.com/c/Zbv6a6Pw) | MỘT PHẦN | 41/41 kiểm tra nội bộ của bộ chạy đạt. Catalog hiện có 361 mã, 35 UC, 4 ca ngoài phạm vi. Đã chạy lại các nhóm liên quan Testing; chưa chạy mới toàn bộ 361 mã hoặc rà hết liên kết bug. Không dùng báo cáo đầy đủ trước đó để tính thành lượt chạy mới này. |
| [FE-83 — xuất Excel](https://trello.com/c/5lLwWPCV) | CHƯA ĐẠT | Chạy riêng với giáo viên đúng lớp và bài đã có bài nộp: trang chi tiết vẫn không có nút xuất Excel. Chưa thể kiểm thời gian tải dưới 5 giây, tên tệp hoặc loading. |
| [BE-78 — reset mật khẩu](https://trello.com/c/KLVLfq2Z) | ĐẠT CHỨC NĂNG | Mật khẩu mới dùng được, mật khẩu/token cũ bị từ chối; giáo viên/học viên không được reset. Kiểm thêm: chưa đăng nhập 401, tự reset 400, id=0 trả 404, id sai kiểu 400. Reset giáo viên thành công; reset tài khoản LOCKED không mở khóa. Phản hồi có `Cache-Control: no-store`. Chưa đo trực tiếp BCrypt, audit hoặc coverage. |
| [OPS-47 — Docker cache](https://trello.com/c/Q3xhi5nD) | ĐẠT ĐO HIỆU NĂNG LOCAL | Build chính xác mã Staging trong BuildKit riêng: lần đầu **187,60 giây**, lần sau thay đổi một comment Java, giữ nguyên thư viện **27,61 giây**, giảm **85,28%**. Cả hai build thành công; log có cache thư viện được tái sử dụng và bước compile/bootJar thực sự chạy lại. Chưa chứng minh độ ổn định CI dài hạn hoặc khả năng retry trong mọi lỗi mạng. |
| [BE-83 — giáo viên khóa](https://trello.com/c/8STzw9zm) | ĐẠT CHỨC NĂNG | Tạo/cập nhật lớp với giáo viên LOCKED bị từ chối 400; giữ nguyên giáo viên cũ. ACTIVE cập nhật được. CLS_006 trên UI đạt. |
| [BE-85 — điểm bốn kỹ năng](https://trello.com/c/zzgibM4d) | ĐẠT CHỨC NĂNG | Dữ liệu độc lập: Viết 18/20, Nói 8/10, Đọc 6/10, Nghe 4/10. Điểm dòng thời gian đúng **67,5%**, API overall trả **6,8**, completedSkillCount=4, limitedData=false. Giáo viên không phụ trách bị chặn 403. Dữ liệu rỗng vẫn được kiểm riêng. |
| [BE-86 — thêm học viên/phân trang](https://trello.com/c/qfpqQYYu) | CHƯA ĐẠT HOÀN TOÀN | API và UI đã tìm được học viên ngoài 100 bản ghi đầu; nút tải thêm gọi trang 2 và 3 thành công trên danh sách 109 người. **Lỗi mới xác nhận:** bấm trực tiếp checkbox chọn học viên làm chọn rồi bỏ chọn; phải bấm vào dòng học viên mới chọn được và thêm thành công. |
| [FE-102 — Writing text/tệp](https://trello.com/c/NUwfwIzi) | CHƯA ĐẠT | Text 19 từ bị chặn; 20 và 21 từ nộp riêng phần bài được. Tệp 0 byte bị chặn. Tuy nhiên PDF/DOCX chứa **0, 19, 20 từ** vẫn được nộp hoàn tất; 21 từ hợp lệ. Tệp **TXT 30 từ bị từ chối định dạng**, dù giao diện ghi hỗ trợ TXT và quyết định bổ sung yêu cầu hỗ trợ. DOC đã được nhận trong bộ hiện có. |
| [FE-97 — nộp từng phần/toàn bài](https://trello.com/c/86BPMipV) | CHƯA ĐẠT ĐIỀU HƯỚNG; LUỒNG TRẠNG THÁI ĐẠT | Đã làm thật Đọc → Viết → ghi âm Nói; nộp từng phần giữ bài tổng mở. Sau ba phần, về overview; hủy xác nhận cuối không nộp bài; xác nhận lại ghi submittedAt và trạng thái SUBMITTED. Còn sai lệch: sau nộp Đọc lần đầu chuyển thẳng sang Viết thay vì overview theo quyết định đã chốt. Không còn lỗi P0 tự nộp toàn bài ngay sau phần đầu. |
| [FE-100 — đổi giáo viên/lịch học](https://trello.com/c/RE3LoJbN) | ĐẠT CHỨC NĂNG | Đổi giáo viên và tải lại trang vẫn đúng. Tạo lịch bằng ScheduleBuilder: T3–T5–T7, 19:30–21:00; lưu lớp và mở lại, API/giao diện giữ đúng lịch mới. |
| [BE-88 — tiến độ/điện thoại](https://trello.com/c/TEbyGCHi) | ĐẠT CHỨC NĂNG | Học viên xem bản thân 200, xem người khác 403; giáo viên chủ lớp/admin được xem, giáo viên ngoài lớp bị chặn. Kiểm tám giá trị điện thoại: chữ, 8 số, 16 số, ký tự ngăn cách bị từ chối; 9/15 số và số có tiền tố + hợp lệ được lưu. RES_001 đã đạt theo SRS cuối. |
| [FE-103 — Option A/AI realtime](https://trello.com/c/aMoGms4j) | CHƯA ĐẠT AI REALTIME | ASG_005 tạo/lưu câu Đọc trắc nghiệm đạt. Hai nhánh GRD_008 tiếp tục không hiện điểm AI dù API đã có điểm **3 và 4**. GRD_010 có trạng thái FAILED trên API nhưng UI không hiện lý do tương ứng. Không thay kỳ vọng bằng điểm cố định. |
| [FE-104 — khóa tài khoản/đóng mở lớp](https://trello.com/c/UCl2KYKo) | ĐẠT CHỨC NĂNG | Học viên, giáo viên và admin thử nghiệm bị khóa đều bị chặn đăng nhập; thông báo khóa rõ ràng. Đóng/mở lớp qua UI lưu đúng COMPLETED/ACTIVE. |

## Những lỗi cần xử lý

### 1. Xuất Excel vẫn thiếu trên trang chi tiết bài tập

Đăng nhập giáo viên chủ lớp → mở bài tập kiểm thử đã có bài nộp → trang chi tiết không có thao tác xuất Excel. Đây là lượt chạy riêng, không dùng lỗi 403 phát sinh từ kịch bản đổi giáo viên trước đó để kết luận.

[Ảnh](../../../test/selenium/reports/testing-excel-isolated-20261121/teacher-submissions-excel.png) · [Kết quả](../../../test/selenium/reports/testing-excel-isolated-20261121/summary.json).

### 2. PDF/DOCX không có chữ hoặc chưa đủ số từ vẫn nộp được

Sáu ca PDF/DOCX chứa 0, 19, 20 từ đều ghi nhận bài nộp hoàn tất. Hai ca 21 từ đạt. Phân biệt **tệp hợp lệ có 0 từ** với **tệp 0 byte**: tệp 0 byte đã bị chặn đúng, nhưng nội dung tài liệu không được kiểm theo quyết định mới.

Nguồn kỳ vọng: `DEC-WRITING-DOCUMENT-WORDS`, người dùng chốt bổ sung ngày 20/11. PR389 trước đó chỉ chặn văn bản nhập trực tiếp và tệp 0 byte; không trích nội dung PDF/DOCX.

[Kết quả biên tài liệu](../../../test/selenium/reports/testing-writing-thorough-20261121/summary.json) · [Đối chứng tệp 0 byte](../../../test/selenium/reports/testing-file-validation-final-20261121/summary.json).

### 3. TXT bị chặn dù giao diện ghi hỗ trợ

Chọn tệp `allowed-writing-thirty.txt` chứa 30 từ → thông báo: “Định dạng tệp không được hỗ trợ. Vui lòng tải lên tệp PDF hoặc DOCX.” Không có tệp được gắn vào bài. Đây là lỗi theo `DEC-WRITING-FILE-FORMATS`, không phải thiếu hộp xác nhận khi nộp.

[Thông báo được ghi lại ngay sau chọn tệp](../../../test/selenium/reports/testing-file-validation-final-20261121/txt-format-supported-after-selection.json) · [Ảnh](../../../test/selenium/reports/testing-file-validation-final-20261121/txt-format-supported-after-selection.png).

### 4. Checkbox chọn học viên tự bỏ chọn

Giáo viên → Quản lý thành viên → Thêm học viên → tìm đúng email học viên ACTIVE do lượt này tạo. Bấm trực tiếp checkbox: vẫn “Đã chọn: 0 học viên”. Bấm vào dòng chứa học viên: chọn được; xác nhận thêm vào lớp thành công và API có đúng membership.

Đã tái hiện riêng với ít dữ liệu để loại yếu tố phân trang. Mã Staging gắn `handleToggleStudent` ở cả `onClick` của dòng và `onChange` của checkbox; dấu hiệu phù hợp với việc đổi trạng thái hai lần khi sự kiện lan lên dòng. Chưa sửa sản phẩm trong lượt này.

[Trạng thái sau bấm checkbox](../../../test/selenium/reports/testing-checkbox-confirmed-20261121/teacher-checkbox-enrollment-checkbox.json) · [Ảnh](../../../test/selenium/reports/testing-checkbox-confirmed-20261121/teacher-checkbox-enrollment-after-checkbox.png) · [Thêm được bằng cách bấm dòng](../../../test/selenium/reports/testing-checkbox-confirmed-20261121/teacher-checkbox-enrollment-enrollment.json).

### 5. AI đã trả kết quả nhưng màn hình không cập nhật

Giữ kết luận lỗi hiển thị từ lượt trước: ca kiểm đọc điểm thật từ API; API đã AI_GRADED nhưng UI không hiện điểm/annotation. Hai lần chạy mới lần lượt có điểm 3 và 4. Ca AI với bài ngắn/rỗng có FAILED trên API nhưng thông báo tương ứng không xuất hiện trên UI. Nhánh duyệt/từ chối annotation chưa đi đến cuối vì bị chặn ở đây.

[Bằng chứng điểm AI](../../../test/selenium/reports/testing-regression-thorough-20261121/GRD_008_ACCEPTED/ai-suggestion.json) · [Ảnh UI](../../../test/selenium/reports/testing-regression-thorough-20261121/GRD_008_ACCEPTED/004-final.png) · [Tất cả ca hồi quy](../../../test/selenium/reports/testing-regression-thorough-20261121/summary.json).

### 6. Điều hướng sau nộp Đọc còn lệch yêu cầu

Luồng chức năng đã đi hết ba kỹ năng và xác nhận cuối. Riêng lần nộp Đọc đầu vẫn chuyển sang Viết thay vì overview. Không gọi đây là lỗi khóa toàn bài, vì bài tổng chỉ được nộp sau xác nhận cuối.

[Dữ liệu trước/sau nộp cuối](../../../test/selenium/reports/testing-extended-20261121/summary.json) · [Ảnh sau nộp Đọc](../../../test/selenium/reports/testing-extended-20261121/multimodule-final-confirmation-after-reading.png).

## Các lượt chạy dùng làm bằng chứng

Không cộng các lượt dưới đây thành số ca duy nhất: có ca kiểm tra lại hoặc cùng chức năng ở nhiều lớp API/UI. Các lượt chứa lỗi kịch bản được ghi riêng, không xem toàn bộ FAILED là lỗi sản phẩm.

| Nhóm | Kết quả | Bằng chứng |
|---|---|---|
| Hồi quy liên quan Testing | 27 mã: 20 đạt, 6 không đạt, 1 bỏ qua có căn cứ | [Kết quả](../../../test/selenium/reports/testing-regression-thorough-20261121/summary.json) |
| PDF/DOCX/TXT/DOC | 10 mã: 3 đạt, 7 không đạt; TXT được phân tích riêng bằng thông báo định dạng | [Kết quả](../../../test/selenium/reports/testing-writing-thorough-20261121/summary.json) |
| API cơ bản | 6 kiểm tra đạt; gồm BE-84 được chạy thêm như hồi quy ngoài danh sách Testing hiện tại | [Kết quả](../../../test/selenium/reports/testing-api-thorough-20261121/summary.json) |
| API biên và điểm có dữ liệu | 4 kiểm tra API đạt trong lượt đã sửa kịch bản; không dùng thất bại thao tác lịch của cùng lượt để kết luận API | [Kết quả](../../../test/selenium/reports/testing-extended-corrected-20261121/summary.json) |
| Text 19/20/21 và nộp ba kỹ năng | Hai kiểm tra này đạt chức năng; lưu riêng sai lệch điều hướng | [Kết quả](../../../test/selenium/reports/testing-extended-20261121/summary.json) |
| Đổi giáo viên + lưu lịch | Đạt trong lượt xác minh cuối | [Kết quả](../../../test/selenium/reports/testing-schedule-final-20261121/summary.json) |
| Danh sách trên 100 người | Tìm được mục tiêu ngoài trang đầu trong danh sách 106 người | [Kết quả](../../../test/selenium/reports/testing-pagination-verified-20261121/summary.json) |
| Tải thêm trang 2–3 trên UI | Cả ba trang API UI trả 200, tổng 109; tìm theo email trả đúng 1 người; lỗi tiếp theo nằm ở checkbox | [Yêu cầu mạng](../../../test/selenium/reports/testing-pagination-enrollment-20261121/teacher-picker-over-100-browser.json) |
| Checkbox và thao tác thêm | Lỗi checkbox được xác nhận; bấm dòng thêm được, API lưu đúng | [Kết quả](../../../test/selenium/reports/testing-checkbox-confirmed-20261121/summary.json) |
| Tệp 0 byte/TXT | Tệp 0 byte bị chặn; TXT hợp lệ bị từ chối | [Kết quả](../../../test/selenium/reports/testing-file-validation-final-20261121/summary.json) |
| Docker cold/warm | 187,60 → 27,61 giây, giảm 85,28%; hai build thành công | [Số đo](../../../test/selenium/reports/testing-docker-20261121/summary.json) · [log lần sau](../../../test/selenium/reports/testing-docker-20261121/warm-source-change.log) |
| Bộ chạy offline | `npm run check`: 41 đạt, 0 lỗi | Đã chạy lại sau khi mở rộng kịch bản |

DO_013/DO_014 trong bộ cũ vẫn chờ xác nhận ngay khi nộp một phần nên thất bại ở hộp thoại. Lượt kiểm ba kỹ năng mới đã thực hiện hủy/xác nhận ở đúng bước cuối và đối chiếu API. Không quy hai lỗi chờ hộp thoại này thành lỗi nộp bài mới. RES_001 đã đạt theo SRS cuối, không còn bắt SVG.

## Nguồn yêu cầu và phiên bản

- [SRS cuối ngày 21/11](../../../test/requirements/FINAL-SRS-2026-11-21.md), SHA-256 `7b2b92db8f68632632afa4e59c05ce0b314bf3bbd397812f4ebeb78e6265bdb2`.
- [Ảnh chụp danh sách thẻ](testing-cards.json) và [bình luận triển khai mới nhất](latest-comments.json).
- [Thông tin môi trường và mã băm bundle giao diện](environment.json). Nhánh Staging/CI được kiểm tra vẫn ở `8252cd6f5f5e85c1847d21a3cc6c4e66200eb33c`. Mã băm bundle là bằng chứng bản giao diện quan sát; không tự chứng nhận commit của binary Backend.
- Có lưu kết quả tra yêu cầu UC008/009/021/030/031 trong thư mục báo cáo.
- Báo cáo [361 mã đã chạy trước lượt này](../FINAL_SRS_STAGING_2026-11-21/SUMMARY.md) là bằng chứng lịch sử, không tính vào số lượt thực thi mới.

## Lỗi kịch bản đã loại khỏi kết luận sản phẩm

- Ca tự reset ban đầu nhầm tài khoản UI với chủ access token. Đã sửa dùng `pool.sessions.admin.user.id`; lượt sau trả 400 đúng.
- Một lượt chạy gộp đổi giáo viên rồi tạo bài bằng giáo viên cũ gặp 403. Đã chạy Excel độc lập trên lớp đúng chủ để xác nhận thiếu nút.
- Bộ chọn học viên ban đầu dùng thao tác nhập/selector chưa đúng ô trong modal. Đã dùng bàn phím thật, xác minh ô giữ đúng email và yêu cầu tìm kiếm server hoàn tất trước khi kết luận.
- ScheduleBuilder nằm ở bước 2 của trình tạo lớp, còn helper đi đến bước 3. Đã quay lại đúng bước, thay lịch khác mặc định, lưu và đọc lại thành công.
- Input tải tệp được ẩn theo thiết kế; đã dùng phần tử file thực tế để gửi tệp. Không gọi việc input bị ẩn là lỗi sản phẩm.
- Khi đã chọn một người, nút đổi thành “Thêm 1 học viên vào lớp”. Kịch bản cuối đã dùng đúng tên động; lỗi checkbox còn tồn tại sau khi loại vấn đề này.

Giữ nguyên bằng chứng lượt trung gian, không ghi đè thất bại thành đạt và không dùng những lượt trung gian này để tăng số lỗi sản phẩm.

## Dọn dữ liệu và giới hạn

Các runner hoàn tất được kiểm tra nhật ký cleanup. Dữ liệu do lượt này tạo được xóa qua API; lớp có lịch sử bài nộp được lưu trữ theo chính sách FixturePool và liệt kê trong `retained`/`retainedFixtures`. Không xóa trực tiếp cơ sở dữ liệu hoặc dữ liệu thật. Docker builder riêng đã được xóa thành công; không push image hoặc triển khai lại Staging.

Chưa nghiệm thu đầy đủ QA-29: chưa chạy mới toàn bộ 361 ca, chưa rà hết liên kết bug hoặc coverage CI. Kiểm hiệu năng OPS-47 là hai lần build local có kiểm soát, không chứng minh độ ổn định 100% dài hạn. Không tự chuyển thẻ sang Done từ các kết quả chức năng trong báo cáo này.
