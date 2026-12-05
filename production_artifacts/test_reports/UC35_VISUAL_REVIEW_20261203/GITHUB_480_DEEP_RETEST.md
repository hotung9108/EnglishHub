### Bổ sung kiểm thử sâu ngày04/12/2026 — không đổi lịch sử FAIL

Đã review sáu procedure `CEG_JRN_001/002`, `ST_SUB_001`, `JOURNEY_004`, `BVA_GRD_001`, `DT_GRD_001`. Assertion cũ trong `exactStudentResult()` buộc enum parent `GRADED` và dừng trước các kiểm tra sau đó. Hiện đã lập danh sách11lượt lịch sử có **đúng callsite và actual SUBMITTED/expected GRADED**; giữ nguyên rawFAILED, phân loại riêng ORACLE_REVIEW_REQUIRED. Không áp dụng phân loại này cho mọi lỗi có chữ GRADED hoặc mọi FAIL của sáuID.

Procedure mới:

- Kiểm đúng Student/assignment/submission/submissionModule, gradingCOMPLETED, điểm thô và feedback; reload rồi đối soát lại UI/API.
- Ghi parent actual riêng, tiếp tục audio/histories còn lại. Runner giữ BLOCKED cuối ca nếu oracle chưa chốt; nếu một assertion nghiệp vụ sau đó lỗi thì vẫnFAILED.
- Phát audio bằng cú bấm control native Chrome, quan sát duration/currentTime, không dùng JavaScript `.play()` để thay thao tác đang kiểm.

Đã chạy20kiểm tra nội bộ cho helper/runner, bao gồm giữBLOCKED sau checkpoint cuối và không cheFAIL phát sinh sau oracle. Đây là kiểm tra framework, không phải20caUI hay35UC.

Lượt UI `pc-2026-12-04T03-08-35-302Z` đã được công bố tại [Qase run51](https://app.qase.io/run/EAM/dashboard/51),42ảnh/3ZIP; đọc lại3kết quả và tải lại kiểmbyte/hash đủ3ZIP:

- EAM-8001 Speaking: Teacher/Student phát audio native, chấm8.5/feedback và xem lại saureload; cuối caBLOCKED#480. Một tham chiếu JSON trạng thái Teacher bị ghi đè do nhãn lặp; ảnh và named-state riêng vẫn giữ nhưng không tuyên bố toàn bộmetadatađạt. Đã sửa lưu stateJSONbất biến cho lượt sau.
- EAM-8004: đã vượt assertion parent và tới auditAdmin. FAIL mới do procedure chưa bấm **Xem lịch sử sửa điểm** để mởdrawer; APIđã lưu đúng6→7.5 và lýdo. Đã sửa procedure mở đúngGR-id, kiểmhànglịch sử rồi reload/mở lại; chưa chạy lại bản sửa, không gọi đây là sản phẩm mất audit log.
- EAM-5623: rawFAILdùng expectedAPI400/422 trước chốtQ8; giữ lịch sử. [Q8 mới](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7399880481) chỉ yêu cầuUIchặn, ghi giới hạnAPI; chưa chuyển rawFAILthànhPASS.

Chưa có quyết định/contract mới về enumparent, chưa sửa sản phẩm và chưa xác minh SHAtriển khai. Bằng chứng có asset/Chrome/viewport/thời gian/procedurehash trongZIP; không coi một lượt E2E đại diện mọi nhánh UC.
