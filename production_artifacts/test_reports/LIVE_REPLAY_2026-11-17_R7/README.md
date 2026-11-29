# Test Summary Report — chạy lại staging và mã cũ, 17/11/2026

Trạng thái: ĐÃ CHẠY, CHỜ RÀ SOÁT NGHIỆM THU. Đây là dữ liệu thực thi mới, không ghi đè báo cáo lịch sử và không phải tái tạo toàn bộ deployment cũ của dự án.

## Phạm vi và nguồn

TP Group-04 mục 10.4; danh mục Selenium 170 case hiện hành; collection Assignments lưu từ trước; 5 lớp test backend tại commit cũ; 6 probe UI/API ưu tiên. SRS, expected và tình huống còn thiếu căn cứ được giữ đúng trạng thái BLOCKED, không sửa theo hành vi hiện tại để tăng PASS.

Staging: https://staging.hotung9108.me / https://api-staging.hotung9108.me/api/v1. Health HTTP200, bootstrap ADMIN đăng nhập được. Actuator info HTTP403, chưa xác minh deployment SHA backend/AI. HEAD source test local `ec5f9caed7c86cdba93fd2f7e8e31c2ebace2e3a` có nhiều thay đổi chưa commit; fingerprint procedure của run `1d9704bc9e6e0f1a5213562944279547d27e48d2372661913f9a57e2fe803510` mới là dấu mã kiểm thử thực thi. Không dùng HEAD này làm SHA staging. Hash bundle frontend được ghi trong `manual-priority/summary.json`.

## Kết quả thực thi mới

| Nhóm | Kết quả | Phạm vi diễn giải |
|---|---|---|
| Offline harness | 28/28 PASS | Kiểm chính bộ chạy, không phải 28 test nghiệp vụ |
| Selenium smoke | LOGIN_001 PASS | Fixture đã dọn; tệp Chrome tạm có cảnh báo EBUSY, không phải lỗi cleanup tài nguyên API |
| Selenium đầy đủ | 120 PASSED / 29 FAILED / 19 BLOCKED / 2 SKIPPED, đủ 170 ID | Hai case loại khỏi phạm vi giữ SKIPPED; Fail chưa tự là bug thật |
| Backend commit 230a50b | 59/59 PASS, 5 lớp test Auth/Class/Assignment | Chạy mới trên PostgreSQL cô lập; không phải toàn bộ test backend hay toàn bộ lịch sử dự án |
| Newman Assignments trên commit cũ | 76 Assessment: 75 PASS, 1 FAIL; 16 Support PASS; 104/105 assertion PASS | 92 item chính, 190 HTTP request gồm đăng nhập/callback. Không cộng các đơn vị này thành case duy nhất |
| Probe UI/API bổ sung | 6 tình huống | Dùng script hỗ trợ, ảnh/network và readback; không gọi là toàn bộ manual test đã được người dùng nghiệm thu |

Selenium bắt đầu `2026-11-17T07:18:07.187Z`, kết thúc `2026-11-17T07:48:49.914Z` (UTC; giao diện báo cáo hiển thị giờ Việt Nam). Mỗi case giữ bước, dữ liệu, ảnh, request/response và lỗi gốc. Lượt cũ R6: {'PASSED': 116, 'FAILED': 33, 'BLOCKED': 19, 'SKIPPED': 2}. Có 4 case đổi trạng thái; xem CSV, không cộng R6 và R7 thành tổng case riêng.

## Các trường hợp đổi trạng thái

| Case | R6 | R7 |
|---|---|---|
| USER_004 | FAILED | PASSED |
| ASG_007 | FAILED | PASSED |
| ASG_019 | FAILED | PASSED |
| DO_016 | FAILED | PASSED |

## Các assertion Selenium không đạt

| Case | Lý do công cụ ghi nhận |
|---|---|
| LOGIN_004 | AssertionError: The input did not match the regular expression /tạm khóa/temporarily locked/account is locked/iu. Input:  'Tài khoản hoặc mật khẩu không chính xác.'  |
| PROF_005 | TimeoutError: Missing validation error /điện thoại/phone/định dạng/invalid/i Wait timed out after 10204ms |
| TCHR_003 | AssertionError: Expected values to be strictly deep-equal: + actual - expected  + [ +   { +     message: 'Expected visible text /Vui lòng nhập.*email/email.*bắt buộc/email.*required/email.*hợp lệ/valid.*email/i\n' + +       'Wait timed out after 10221ms', +     scope: 'missing-email' +   } + ] - []  |
| STDT_003 | TimeoutError: Missing action /^(Chỉnh sửa/Sửa thông tin/Edit Profile/Edit)$/i Wait timed out after 10141ms |
| CLS_002 | TimeoutError: Missing validation error /tên lớp/class name/bắt buộc/required/i Wait timed out after 10211ms |
| CLS_007 | TimeoutError: Missing action /^(Đóng lớp/Kết thúc lớp/Close Class/Complete Class)$/i Wait timed out after 10475ms |
| CLV_003 | TimeoutError: Expected visible text /liên hệ/contact/i Wait timed out after 10174ms |
| ASG_002 | TimeoutError: Missing action /^(Đang mở/Open)(\s*\(?\d*\)?)?$/i Wait timed out after 10074ms |
| ASG_003 | TimeoutError: Missing action /^(Xóa bài tập/Delete Assignment)$/i Wait timed out after 10024ms |
| ASG_005 | AssertionError: The expression evaluated to a falsy value:    assert.ok(questions.data[0].correctAnswer?.options?.some(o=>o.content==='apple'&&o.isCorrect))  |
| ASG_016 | TimeoutError: Missing validation error /hạn/deadline/quá khứ/past/i Wait timed out after 10002ms |
| ASG_017 | TimeoutError: Missing visible control [role=dialog],.adm-modal,.confirm-dialog,.modal-overlay,.tad-modal-overlay Wait timed out after 10150ms |
| ASG_018 | TimeoutError: Missing validation error /hạn/deadline/past/quá hạn/i Wait timed out after 10077ms |
| ASG_021 | TimeoutError: Missing action /^(Mở lại bài tập/Mở bài tập/Reopen Assignment/Open Assignment)$/i Wait timed out after 10028ms |
| DO_010 | TimeoutError: Expected visible text /3\s*(câu/questions)/(?:còn trống/unanswered).*3/i Wait timed out after 10193ms |
| DO_013 | TimeoutError: Missing visible control [role=dialog],.adm-modal,.confirm-dialog,.modal-overlay,.tad-modal-overlay Wait timed out after 10070ms |
| DO_014 | TimeoutError: Missing visible control [role=dialog],.adm-modal,.confirm-dialog,.modal-overlay,.tad-modal-overlay Wait timed out after 10119ms |
| GRD_008 | TimeoutError: Expected visible text /(?:Điểm AI đề xuất/AI Suggested(?: Score)?)\s*:?\s*3\s*\/\s*10/i Wait timed out after 10129ms |
| GRD_011 | TimeoutError: Expected visible text /Today I would like to talk/ Wait timed out after 10069ms |
| SCR_002 | AssertionError: Gradebook must expose date filter  0 !== 2  |
| RES_001 | AssertionError: Student must be allowed to view own learning results |
| RES_002 | TimeoutError: Expected visible text /chưa.*dữ liệu/chưa.*kết quả/no data/not enough/no results/i Wait timed out after 10038ms |
| RES_006 | TimeoutError: Expected visible text /chưa.*dữ liệu/dữ liệu.*hạn chế/limited data/insufficient/not enough/i Wait timed out after 10222ms |
| RES_007 | TimeoutError: Missing action /^(Bài tập/Assignments)$/i Wait timed out after 10208ms |
| RES_008 | TimeoutError: Expected visible text /tổng số người dùng/total users/i Wait timed out after 10064ms |
| RES_009 | TimeoutError: Expected visible text /không.*dữ liệu/no.*data/i Wait timed out after 10196ms |
| NFR_001 | AssertionError: login: required indicator missing |
| NFR_006 | AssertionError: Same account status must have the same text in list/detail |
| NFR_009 | TimeoutError: Clearing the search must restore the nonempty fixture list Wait timed out after 10213ms |

Những mục Missing action/validation/dialog có thể do sản phẩm, locator, điều kiện hoặc kỳ vọng sai phiên bản. Chưa kiểm riêng đủ từng mục thì không kết luận tất cả là bug. Bảng `comparison-r6-r7.csv` có issue ứng viên theo mã case; cần đối chiếu tình huống trước khi thêm comment hoặc mở issue mới. Đợt này không tạo issue trùng và chưa cập nhật tracker.

## Kết quả probe ưu tiên và mức xác minh

| Probe | Manual BUG | Trạng thái probe | Quan sát |
|---|---|---|---|
| reset-student | BUG-01 | REPRODUCED | Đã bấm reset và ghi phản hồi UI/API; đăng nhập mật khẩu mới HTTP 401, mật khẩu cũ HTTP 200. Không mặc định UI báo thành công. |
| reset-teacher | BUG-01 | REPRODUCED | Mật khẩu mới HTTP 401; cũ HTTP 200. |
| assign-locked-teacher | BUG-07 | REPRODUCED | Giáo viên LOCKED: tạo lớp HTTP 201, đổi phụ trách HTTP 200; có dữ liệu đọc lại. |
| assignment-update-attempts | BUG-17,BUG-23 | NOT_REPRODUCED | Kiểm chứng riêng khả năng sửa max và tình huống giảm sau một lượt; việc còn0 lượt khi max=1 chưa tự là lỗi. |
| reopen-assignment-api | BUG-15 | REPRODUCED | Bài CLOSED còn hạn: gia hạn HTTP 400; mở lại HTTP 400; trạng thái đọc lại CLOSED. |
| overall-score-calculation | BUG-27 | OBSERVED | Đã tạo bộ điểm biết trước. Cần lọc đúng bài/lượt trong API; báo cáo gộp nhiều bài không được coi là điểm tổng riêng của bài này. |

REPRODUCED là tái hiện triệu chứng với dữ liệu lần này; trước khi nghiệm thu bug phải đối chiếu đúng yêu cầu đã chốt và điều kiện issue gốc. NOT_REPRODUCED không đồng nghĩa lỗi ảo. OBSERVED của tính điểm chỉ có bộ dữ liệu và report, chưa tự xác nhận công thức sai. Sáu probe là kiểm bổ sung bằng công cụ, không thay việc rà 28 nhóm manual.

Ngoài ra, PROF_005 có network UI PUT /users/me HTTP200 rồi GET đọc lại phone=abcxyz; đây là bằng chứng việc lưu chuỗi chữ vào trường điện thoại, trùng triệu chứng issue #365 đã có. Không tạo lại issue. LOGIN_004 tái ghi nhận tài khoản LOCKED bị từ chối với thông báo sai tài khoản/mật khẩu; issue #364 đã ghi nhận. Việc chặn đăng nhập và nội dung hướng dẫn được đánh giá riêng.

## Tái chạy commit cũ và một assertion gây hiểu nhầm

Đã fetch origin và tạo detached worktree `D:/ki7/prj1/.worktrees/history-api-230a50b` tại `230a50b9be71165794c5020455e037761311cd16` (26/09/2026). Commit này là ứng viên local của đợt Assignments 27/09 theo tài liệu truy vết cũ; không chứng minh đó là image staging lúc ấy. Cấu hình test mới: Java21, Gradle wrapper của commit, backend 127.0.0.1:18080, PostgreSQL riêng 127.0.0.1:15433, tài khoản và dữ liệu tổng hợp mới. Không checkout đè workspace hiện tại hoặc dùng database local chung.

TC_ASSIGNMENT_45/Qase1541 là assertion Newman duy nhất không đạt: collection đọc `j.maxSubmissions` từ GET detail, nhưng response commit cũ không có trường này; `Number(undefined)` thành NaN. PostgreSQL riêng đọc lại `max_submissions=3`, đúng giá trị đã update. Do đó kết quả này KHÔNG chứng minh lỗi lưu số lượt làm. Khả năng API thiếu trường theo contract cũ phải xác minh riêng; raw FAIL giữ nguyên. Không sửa collection gốc hoặc xóa assertion để tạo PASS. Backend unit/integration và Newman là hai phép kiểm khác nhau, không cộng 59 với 76 thành tổng ca nghiệm thu.

PowerShell wrapper đầu báo lỗi do compiler viết warning ra stderr; Java/Gradle đã tạo XML có timestamp 17/11 và 59 test đạt. Lệnh kiểm lại BUILD SUCCESSFUL/UP-TO-DATE không được tính là một lượt test thực thi thứ hai. Chi tiết và bản Gradle HTML được lưu cùng hồ sơ historical.

## Cleanup và lưu trữ

Selenium: `{"deleted": 132, "retained": 1, "remaining": 0, "allFixturesDeleted": false, "status": "RETAINED_DATA_REQUIRES_FOLLOWUP", "retentionPolicy": "ARCHIVED classes still exist. No automatic purge or database deletion is performed. The environment owner must approve a long-term retention/purge policy."}`. Cleanup errors: 0; dữ liệu ARCHIVED còn tồn tại, không đồng nghĩa đã xóa. Xem journal để biết ID/lý do; không xóa DB để làm sạch báo cáo. Cảnh báo thư mục browser tạm: `không ghi nhận`.

Probe: cleanup errors 0, retained 1. DB commit cũ còn 5 user tổng hợp, 1 lớp, 10 bài sau cleanup collection; đã dump PostgreSQL, kiểm pg_restore --list và dừng container riêng. Đây là dữ liệu giữ để xem lại, không báo là DELETED. Backend cũ đã dừng; các container local có sẵn vẫn giữ nguyên.

Bản raw Newman/environment chứa thông tin xác thực tổng hợp nằm ngoài repo tại `D:/ki7/prj1-archive/test-history-recovery-20261117/`; báo cáo đọc được chỉ xuất bảng assertion và dữ liệu cần đối chiếu. Archive đợt chạy có manifest SHA-256. Các API log/ảnh raw có thể chứa dữ liệu staging ngoài fixture; dùng bản đã che thông tin khi gửi ra ngoài.

## Giới hạn và kết luận

Đã có một lượt Selenium đủ 170 ID và dữ liệu tái chạy thật của một commit cũ. Chưa tái dựng mọi commit/run xuyên suốt dự án; 7 nhóm API còn lại và những build cũ thiếu dữ liệu chưa được chạy lại trong đợt này. Chưa ghi kết quả R7 lên Qase hoặc thay đổi GitHub/Trello. Không sửa sản phẩm, deploy, commit hay push.

Chưa đủ căn cứ nghiệm thu toàn hệ thống: còn Fail/Blocked, build staging chưa xác minh và NFR chưa có bộ bằng chứng hoàn chỉnh cho từng tiêu chí. Dữ liệu mới dùng để rà bug, sửa test có căn cứ và tiếp tục TSR theo từng giai đoạn. Không dùng PASS của mã cũ để khẳng định staging hiện tại đạt.

## Tài liệu xem ngay

- [Selenium R7](../../../test/selenium/reports/full-rerun-20261117-r7/index.html).
- [So R6–R7](comparison-r6-r7.csv).
- [Newman mã cũ](historical-230a50b/newman-report.html), [Gradle 59 test](historical-230a50b/gradle-html/index.html).
- [Probe ưu tiên](manual-priority/summary.json), [preflight](preflight.json).

Người phê duyệt và quyết định nghiệm thu: chưa ghi nhận.
