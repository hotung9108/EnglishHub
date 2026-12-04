# Kế hoạch rà và hoàn thiện Selenium theo từng UC

Lập ngày 18/11/2026 (Asia/Saigon). Phạm vi UC001–UC035; NFR được tổng kết riêng. Mục tiêu: mỗi yêu cầu có tình huống kiểm tra rõ ràng, ca độc lập, bằng chứng thực thi và phần chưa xác minh được công khai. Không đặt chỉ tiêu số ca cho từng UC.

## Đơn vị công việc

Mỗi phiên xử lý một UC đến checkpoint bàn giao. Theo thứ tự UC001 → UC035, không bỏ qua UC ít ca. UC001 mới có tài liệu rà, chưa triển khai bổ sung. Nếu bị ngắt giữa UC, phiên sau tiếp tục UC đó, không chuyển sang UC kế tiếp chỉ vì đã có một bản đề xuất.

Một phiên ở đây là một đơn vị công việc có checkpoint, không có nghĩa hệ thống hiện đã được cấu hình tự tạo cuộc chat mới. Chưa có scheduler hoặc worker AI được thiết lập. Selenium có thể chạy bằng script; đọc đặc tả, đánh giá và sửa test cần phiên agent đang hoạt động. Không coi file kế hoạch hoặc trạng thái READY là bằng chứng công việc đang chạy nền.

Cập nhật triển khai 18/11: đã có `tools/run-uc-review.js` chạy tuần tự các UC đã CHECKED và `tools/watch-uc-review.js` chờ API tối đa 8 giờ rồi gọi runner một lượt. Đây là tiến trình Selenium, không phải worker AI tự sửa code/tạo phiên chat. Trạng thái thật ở `reports/uc-review/2026-11-18/watcher-status.json`; chỉ coi đã chạy nền sau khi xác minh PID. `npm run review:list` chỉ kiểm kê, không ghi staging. `npm run review:watch -- --hours=8` chờ API; `npm run review:run -- UC001` chạy một UC khi API sẵn sàng; `npm run review:report` dựng báo cáo. File `STOP` trong thư mục chiến dịch dừng lúc chờ hoặc tại ranh giới UC sau cleanup; không kill giữa lúc ghi fixture. Không chạy đồng thời nhiều watcher.

Runner kiểm source fingerprint trước mỗi UC và dừng nếu code đổi. Sau lỗi xác thực/fixture dùng chung, không thử đăng nhập lại hàng chục UC; giữ phần chưa chạy để xử lý. FAIL assertion của một ca vẫn cho các ca/UC khác tiếp tục. Chạy các UC chức năng không đồng nghĩa đã chạy 70 ca NFR hay hồi quy tích hợp cuối. Payload kết quả Qase được giữ local, không tự đóng run cũ hoặc tự nhập kết quả khi quota chưa được giải quyết.

## Quy trình bắt buộc cho mỗi UC

1. Chốt đầu vào: tệp/dòng đặc tả final_2, PDF đối chiếu và yêu cầu đã chốt bổ sung; catalog, mapping Qase, code test, báo cáo cũ. Ghi hash và thời điểm. Khi mâu thuẫn nguồn chưa giải quyết được, ghi rõ, không chọn kỳ vọng tùy ý.
2. Lập ma trận yêu cầu → điều kiện/dữ liệu → case hiện có → lỗ hổng. Đọc bước thực thi và assertion, không chỉ tên hoặc trạng thái PASS. Kiểm tra trùng giữa UC và NFR; case dùng chung giữ một mã chính, các UC khác tham chiếu.
3. Thiết kế bổ sung luồng chính, luồng phụ, trạng thái, vai trò, dữ liệu không hợp lệ, biên có căn cứ, lưu và đọc lại dữ liệu. Không lấy giới hạn từ code làm đặc tả. Những tình huống cần chính sách chưa có được ghi chờ làm rõ; không sinh FAIL nghiệm thu.
4. Backup đúng các tệp sắp đổi; lưu danh sách tệp/hash và diff trước chỉnh sửa. Giữ lịch sử case, mapping và report. Không ghi đè thay đổi ngoài phạm vi.
5. Sửa test sai mục tiêu/expected trước; bổ sung ca độc lập có ID bền vững. Một ca thất bại không chặn ca anh em. Fixture riêng cho thao tác thay đổi dữ liệu; các bước phụ thuộc cùng mục tiêu vẫn là một ca. Không sửa sản phẩm hoặc SRS để test xanh.
6. Chạy kiểm tra harness phù hợp: registry/catalog/traceability, chọn ca, tiếp tục sau lỗi và cleanup. Khi sửa common runner/flows, kiểm tra tất cả UC chịu ảnh hưởng trước khi tiến tiếp.
7. Preflight staging: kết nối, tài khoản test, phiên bản nếu xác định được; ghi browser/viewport/build fingerprint. Mất môi trường không được báo PASS. Không ghi token/mật khẩu vào báo cáo.
8. Chạy toàn bộ ca thuộc UC, mỗi mã một bản ghi của lượt chính. Mọi lần retry/tái hiện nằm trong thư mục lượt riêng, không thay FAIL cũ bằng PASS mới. Ca gắn nhiều UC được ghi là chạy tham chiếu để tránh đếm thành các ca khác nhau.
9. Triage FAIL: lỗi sản phẩm có căn cứ / lỗi test / môi trường-fixture / thiếu yêu cầu. Sửa lỗi test rồi chạy lại phạm vi bị ảnh hưởng với fingerprint mới. Với dấu hiệu lỗi sản phẩm, tái hiện tối thiểu và lưu request/response đã che bí mật hoặc ảnh. Không gọi mọi FAIL là bug.
10. Cleanup và đọc lại trạng thái. Phân biệt DELETED, ARCHIVED, còn tồn tại, cleanup lỗi. Lưu ID tài nguyên còn lại và lý do, không tự xóa dữ liệu thật hoặc purge database.
11. Đồng bộ định nghĩa Qase theo mapping: update mã đã có, create mã mới; ca thay thế có liên kết lịch sử, không xóa case/run cũ. Không tự phê duyệt Draft. Khi Qase giới hạn active run, giữ payload chờ, không tự đóng run cũ.
12. Xuất kết luận UC, ma trận, kết quả và evidence; kiểm tra UTF-8, tổng số, liên kết, thông tin nhạy cảm và giao diện HTML. Cập nhật checkpoint trước khi chuyển UC.

## Cổng hoàn tất và cách tránh bỏ dở

Hai chiều trạng thái được theo dõi riêng:

- **Thiết kế/code:** NOT_STARTED → REVIEWING → IMPLEMENTING → CHECKED.
- **Thực thi/bàn giao:** NOT_RUN → RUNNING → TRIAGING → COMPLETE hoặc COMPLETE_WITH_GAPS.

Chỉ ghi COMPLETE khi mọi yêu cầu thuộc phạm vi đã có test hoặc loại trừ có căn cứ; code và harness đã kiểm tra; ca đủ điều kiện đã chạy; mọi kết quả có phân loại; evidence và cleanup được ghi; mapping Qase đã đối chiếu. COMPLETE không có nghĩa mọi ca đều PASS: lỗi sản phẩm được xác nhận vẫn được giữ FAILED.

COMPLETE_WITH_GAPS chỉ là checkpoint có khoảng trống công khai, không phải hoàn tất nghiệm thu UC. Mỗi khoảng trống phải có lý do, tác động, việc cần tiếp theo và điều kiện mở lại. Sau khi rà hết 35 UC phải quay lại danh sách này. Không kết thúc toàn đợt chỉ vì đã đi đến UC035.

Nếu một nhóm dữ liệu bị chặn, tiếp tục các ca độc lập của UC. Với lỗi hạ tầng lặp lại, tối đa hai lần thử phục hồi có ghi log trong phiên; không vòng lặp login hoặc tạo dữ liệu vô hạn. Có thể đi tiếp UC không phụ thuộc sau khi lưu checkpoint thiếu sót, nhưng không đánh dấu UC bị chặn là COMPLETE.

## Dữ liệu tiến độ và báo cáo

- `catalog/reviews/UCxxx.md`: yêu cầu, ma trận, quyết định giữ/sửa/thêm/ngừng, đề xuất cần xác nhận và kết luận UC.
- `catalog/reviews/progress.json`: hàng đợi và checkpoint có cấu trúc; luôn có UC hiện tại và việc tiếp theo. Không lưu secret.
- `reports/uc-review/<campaign>/<UCxxx>/<run-id>/`: dữ liệu máy chạy; không ghi đè lượt cũ.
- `production_artifacts/test_reports/<campaign>/INDEX.html`: bảng điều hướng toàn đợt; một hàng mỗi UC với số ca, trạng thái thực thi, kết quả, lỗ hổng, cleanup và Qase. Chưa tạo index này trong bước lập kế hoạch.
- Mỗi lượt ghi nguồn đặc tả, source fingerprint, thời gian bắt đầu/kết thúc, URL staging, browser và phiên bản backend nếu biết. UNKNOWN phải được giữ nguyên nếu không xác định được.
- Sau mỗi UC cập nhật tổng toàn bộ từ dữ liệu thực tế; không cộng số dự kiến vào số đã triển khai.

## Điều kiện chạy AFK

Trong một phiên agent đang hoạt động có thể lần lượt xử lý các UC và lưu checkpoint mà không cần hỏi lại các quyết định kỹ thuật thông thường. Nếu môi trường chưa rõ, ghi hạn chế và tiếp tục phần độc lập. Các chính sách nghiệp vụ còn thiếu không được tự sáng tác; gom vào danh sách cần phản hồi, không chặn toàn bộ đợt.

Để tự khởi động các phiên mới khi phiên hiện tại kết thúc cần scheduler/worker AI thực sự, có quyền truy cập workspace, môi trường và connector cần thiết, cùng cơ chế khóa để chỉ một worker ghi tại một thời điểm. Không dùng script Selenium hay Windows Task Scheduler đơn thuần như thể nó có thể tự đọc SRS và sửa code. Khi chưa thiết lập worker, checkpoint chỉ giúp tiếp tục an toàn khi một phiên được khởi động lại.

Phạm vi không gồm push/merge/deploy, sửa sản phẩm/SRS, tự đóng run Qase cũ, hoặc đăng hàng loạt issue/comment. Hồ sơ lỗi được chuẩn bị để tránh trùng; việc đăng ngoài hệ thống thực hiện theo chỉ thị phù hợp khi triển khai.

## Tổng kết cuối đợt

Sau UC035: rà lại tất cả khoảng trống, chạy hồi quy tích hợp trên một baseline code đã chốt, kiểm tra phụ thuộc chéo UC và cleanup, đối soát số ca hiện hành với Qase, xuất TSR cùng danh mục bằng chứng. Phân biệt kết quả từng UC trên các baseline khác nhau với lượt hồi quy cuối cùng; không cộng chúng thành một lượt chạy tưởng tượng.

Tiêu chí bàn giao: đủ 35 UC có hồ sơ, mọi yêu cầu có trạng thái bao phủ, không còn lỗi test đã biết bị che bằng PASS, tất cả hạn chế còn lại được liệt kê, số liệu kiểm chứng được và người khác có thể tìm/chạy lại bằng lệnh và cấu hình đã ghi.
