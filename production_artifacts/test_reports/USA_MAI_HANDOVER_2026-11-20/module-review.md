# MAI-01 — Kiểm tra tổ chức module và phạm vi thay đổi

Candidate: HEAD ec5f9ca; review diff so với HEAD^1, không suy ra toàn bộ lịch sử đã được review.

| Thành phần | Vị trí | Trách nhiệm và nguồn mô tả |
|---|---|---|
| Frontend | frontend/src/pages, components/layout, contexts, api/services, utils | Trang/điều hướng, component dùng chung, trạng thái, API client và helper. README gốc, convention-fe.md. |
| Backend | backend/src/main/java/com/english_hub/core/modules | Các module auth, user, classroom, assignment, module, question, submission, grading, report, student_evaluation; các lớp application/domain/infrastructure/presentation. Convention-be.md và ADR-001. Có features/user tồn tại song song, cần chú ý khi bảo trì. |
| AI Service | ai-service/app/api, core, schemas, services, prompts | Endpoint, cấu hình, hợp đồng dữ liệu, xử lý/chấm và prompt. ai-service/README.md, convention-ai.md. |

Diff candidate chỉ có Sidebar.tsx, AdminReports.tsx, Dashboard.tsx và admin-modern.css. Đã kiểm vị trí xử lý: thay đổi điều hướng nằm ở Sidebar, trang báo cáo/dashboard gọi API qua services, helper filter ở utils, style riêng. Không phát hiện trộn Backend/AI vào FE trong diff này. Không coi đây là review tất cả quy tắc nghiệp vụ hoặc toàn bộ codebase.

SonarQube CLI phân tích thành công Java/TS/Python, dùng các metric trong sonar-measures.json để hỗ trợ ưu tiên bảo trì. Có cảnh báo phân tích thiếu coverage Python và môi trường Java/libraries; không dùng các metric làm điều kiện nghiệm thu độc lập. Không dùng Sonar để thay coverage V8 của MAI-05.
