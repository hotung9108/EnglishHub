# Phạm vi nghiệm thu phi chức năng EnglishHub

Theo yêu cầu trực tiếp của chủ dự án ngày 20/11/2026, chỉ đánh giá USA-01..USA-06 và MAI-01..MAI-06 theo `docs/core/01.SRS.md` và `docs/core/03.TP.md`.

Không bổ sung nhóm NFR khác. Lighthouse chỉ chạy Accessibility, SonarQube chỉ dùng số liệu hỗ trợ khả năng bảo trì. Kiểm thử hồi quy chức năng được dùng làm minh chứng MAI-05, không tạo thêm nhóm nghiệm thu.

Nguồn được chọn cho vòng kiểm thử này là working tree tại thời điểm ghi manifest trên HEAD ec5f9caed7c86cdba93fd2f7e8e31c2ebace2e3a và staging hiện hành. Working tree có thay đổi chưa commit; commit triển khai staging chưa xác nhận. Hai nguồn kết quả được phân biệt và chưa được hợp nhất thành kết luận cho một release duy nhất.

Mọi yêu cầu được kết luận PASS, FAIL hoặc NOT VERIFIED theo SRS. Case PASS, coverage đủ hoặc điểm Lighthouse cao không thay thế phạm vi bắt buộc của từng yêu cầu. Lỗi assertion/fixture/công cụ được tách khỏi lỗi sản phẩm. Không tự hạ expected, coverage hoặc sửa sản phẩm để làm đẹp báo cáo.

Đầu ra: ma trận truy vết 12 NFR, kết quả chạy, Lighthouse HTML/JSON/ảnh/manifest, coverage 16 chỉ số, Backend/Flyway/Pytest logs, đối chiếu Git/PR/CI, review tài liệu/module, danh sách vấn đề và biên bản bàn giao. Hồ sơ là đánh giá QA; chưa là phê duyệt của PM hoặc giảng viên.
