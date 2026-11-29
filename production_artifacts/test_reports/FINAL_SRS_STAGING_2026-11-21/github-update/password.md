## Vấn đề
Ca `PROF_012` gửi đổi sang đúng mật khẩu đang sử dụng và nhận HTTP 200, thông báo “Đổi mật khẩu thành công.”

## Căn cứ
Quyết định người dùng chốt ngày 20/11/2026: mật khẩu mới không được trùng mật khẩu cũ; `test/requirements/CONFIRMED-2026-11-20.md`, tra `node test/requirements/find.mjs PROF_012`. Đây là yêu cầu bổ sung, không gán thành câu nguyên văn SRS.

## Tái hiện
1. Tạo tài khoản fixture riêng ACTIVE, có mật khẩu hợp lệ đã biết.
2. Đăng nhập, mở Hồ sơ → Bảo mật/Đổi mật khẩu.
3. Điền mật khẩu hiện tại đúng; mật khẩu mới và xác nhận mới đều giống mật khẩu hiện tại.
4. Nhấn lưu và kiểm tra network PATCH `/api/v1/users/me/password`.

## Expected / Actual
- Expected: từ chối thao tác, thông báo mật khẩu mới phải khác mật khẩu hiện tại; không báo đổi thành công. BE cũng phải kiểm tra khi gọi API trực tiếp.
- Actual: PATCH trả **200**, response `{"message":"Đổi mật khẩu thành công."}`.

## Bằng chứng / chống trùng
`admin/PROF_012/browser-network-and-loading.json` và ảnh trong cùng thư mục raw report. Issue #37 là lỗi 500 khi đổi sang mật khẩu khác hợp lệ, đã đóng; không phải tình huống này. PR #88 tích hợp chức năng; PR #335 là admin reset người khác, chưa tìm thấy bản sửa chặn trùng tương ứng. Không kết luận nguyên nhân hay regression khi chưa có bằng chứng phiên bản.

## Retest
- [ ] Trùng mật khẩu bị từ chối trên UI và API.
- [ ] Đổi sang mật khẩu khác hợp lệ vẫn thành công; mật khẩu hiện tại sai bị từ chối.


## Môi trường và giới hạn bằng chứng
- Staging: https://staging.hotung9108.me ; API: https://api-staging.hotung9108.me/api/v1.
- Lượt Selenium ngày 21/11/2026; đây là bổ sung báo cáo đã chạy, không phải retest trực tiếp tại thời điểm đăng issue.
- Báo cáo: `production_artifacts/test_reports/FINAL_SRS_STAGING_2026-11-21/`; raw: `test/selenium/reports/final-srs-full-20261121/`. Artifact là đường dẫn trong workspace, chưa upload thành attachment GitHub.
- Chưa xác định commit đang deploy; không suy diễn bản staging giống source local. Fixture đã cleanup; khi tái hiện cần tạo dữ liệu tương đương mới. Không dùng tài khoản thật hay ghi mật khẩu/token trong bằng chứng.
