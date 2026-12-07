### Kết quả bổ sung và giới hạn đối với CI
Đã đọc task OPS49/QA38 và comment PM 24/11. Bộ kiểm nội bộ audit có 54 check đạt; FE full 178 file: 1.665 PASS, 1 TODO. Đây **không phải bằng chứng CI trên candidate SHA của issue này đã hết flaky**.

Coverage đo riêng: FE line57,50%/branch50,33%; BE partial line54,70%/branch50,78% với 1.730 test, 113 FAIL,40 SKIP (27 Docker thiếu,2 DB refused,84 context-threshold không chạy tới); AI181PASS/13SKIP, statement74,72%/branch62,70%. Không phân loại113 lỗi môi trường đó là113 bug sản phẩm.

SonarQube localhost9000 không khả dụng, chưa có rating/Quality Gate; không suy rating từ coverage. Cần chạy lại CI đúng releaseSHA với môi trường đủ dependency, lưu test report/coverage/log và phân loại flaky/product/environment. Không đề nghị đóng issue bằng các số đo khác phiên bản.

Bổ sung bằng chứng, không sửa kết quả lịch sử. Kiểm UI tại staging ngày30/11/2026, chưa xác minh SHA deployment.
