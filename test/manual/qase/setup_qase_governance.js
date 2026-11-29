/**
 * EnglishHub - Qase TMS Governance Setup & Metadata Mapping
 * =========================================================
 * File: setup_qase_governance.js
 * Project: EnglishHub (Code: EAM)
 * Author: Antigravity Autonomous Agent (Pair Programming)
 * Date: 2026-11-08
 *
 * Lưu trữ định danh (IDs) và cấu trúc quản trị kiểm thử toàn diện trên Qase TMS (Free Tier)
 * tương ứng với tài liệu đặc tả yêu cầu SRS (docs/core/01.SRS.md).
 */

const QASE_GOVERNANCE_CONFIG = {
  projectCode: 'EAM',
  baseUrl: 'https://api.qase.io/v1',
  
  // 1. Môi trường kiểm thử (Environments)
  environments: [
    {
      id: 1,
      title: 'Staging Cloud Stack',
      slug: 'staging-cloud',
      host: 'https://staging.hotung9108.me',
      type: 'static',
      description: 'Môi trường tiền sản phẩm trên Cloud Server (staging.hotung9108.me), phục vụ kiểm thử tích hợp, demo và nghiệm thu.'
    },
    {
      id: 2,
      title: 'Local Docker Stack',
      slug: 'local-docker',
      host: 'http://localhost:5173',
      type: 'static',
      description: 'Môi trường container Docker cục bộ (docker-compose.dev.yml) phục vụ phát triển tính năng và kiểm thử offline.'
    }
  ],

  // 2. Các chặng mốc phát triển & bàn giao (Milestones)
  milestones: [
    {
      id: 1,
      title: 'Milestone 1: Nền tảng Tài khoản & Lớp học (UC01 - UC10)',
      status: 'active',
      description: 'Hoàn thiện luồng đăng nhập, hồ sơ cá nhân, phân quyền 3 vai trò và quản lý danh sách lớp học theo tài liệu 01.SRS.md.'
    },
    {
      id: 2,
      title: 'Milestone 2: Quản lý Bài tập 4 Kỹ năng & Trợ lý AI (UC11 - UC29)',
      status: 'active',
      description: 'Hoàn thiện khởi tạo bài tập đa kỹ năng (Đọc, Nghe, Nói, Viết), nộp bài thi, không gian làm bài và Studio chấm bài tích hợp trợ lý AI.'
    },
    {
      id: 3,
      title: 'Milestone 3: Sổ điểm, Báo cáo & Hoàn thiện Đồ án Project 1 (UC30 - UC36)',
      status: 'active',
      description: 'Hoàn thiện bảng điểm, theo dõi tiến độ, báo cáo thống kê, audit log chấm điểm, kiểm định UI/UX và nghiệm thu hoàn thành đồ án Project 1.'
    }
  ],

  // 3. Bước kiểm thử dùng chung (Shared Steps)
  sharedSteps: [
    {
      hash: '422a2ad16cfd597d5df494a465dc748ab2c6f915',
      title: '[SS-01] Đăng nhập quyền Học viên (ngo.thi.phuong@gmail.com)',
      action: "1. Mở trang web đăng nhập /login\n2. Nhập email Học viên: ngo.thi.phuong@gmail.com\n3. Nhập mật khẩu: Password123!\n4. Bấm nút 'Đăng nhập'",
      expected_result: "Đăng nhập thành công, URL chuyển hướng tới /student/dashboard, Topbar hiển thị tên 'Ngô Thị Phương'"
    },
    {
      hash: '3fc4325d1efec8c7a551659a272b24c9c1de5b00',
      title: '[SS-02] Đăng nhập quyền Giáo viên (pham.dieu.anh@gmail.com)',
      action: "1. Mở trang web đăng nhập /login\n2. Nhập email Giáo viên: pham.dieu.anh@gmail.com\n3. Nhập mật khẩu: Password123!\n4. Bấm nút 'Đăng nhập'",
      expected_result: "Đăng nhập thành công, URL chuyển hướng tới /teacher/dashboard, Topbar hiển thị tên 'Phạm Diệu Anh'"
    },
    {
      hash: '9df66dbaccead2fed3fbb335ff123269fa5d5dae',
      title: '[SS-03] Đăng nhập quyền Quản trị viên (hoang.thanh.ngan@utc-polyglot.edu.vn)',
      action: "1. Mở trang web đăng nhập /login\n2. Nhập email Quản trị viên: hoang.thanh.ngan@utc-polyglot.edu.vn\n3. Nhập mật khẩu: Password123!\n4. Bấm nút 'Đăng nhập'",
      expected_result: "Đăng nhập thành công, URL chuyển hướng tới /admin/dashboard, hiển thị đầy đủ menu quản trị hệ thống"
    },
    {
      hash: '66d630bb08e1c89db7f1862882108a1d0d527a26',
      title: '[SS-04] Đăng xuất an toàn & Xóa bộ nhớ phiên',
      action: "1. Bấm vào Avatar góc trên cùng bên phải màn hình\n2. Chọn 'Đăng xuất' (Logout)\n3. Sau khi về /login, bấm nút Back trên trình duyệt",
      expected_result: 'Token eh_access_token bị xóa khỏi Storage, điều hướng về /login. Bấm Back không xem lại được dashboard hay dữ liệu cũ.'
    }
  ],

  // 4. Kế hoạch kiểm thử chuyên biệt (Test Plans)
  testPlans: [
    {
      id: 2,
      planCode: 'TP-01',
      title: '[TP-01] Smoke Test Plan (Kiểm tra khói nhanh)',
      casesCount: 15,
      description: 'Bộ kiểm thử khói (Smoke Test Pack) gồm 15 ca tối quan trọng bao quát Đăng nhập 3 vai trò, Đăng xuất, Đổi mật khẩu, tải Dashboard và danh sách lớp/bài tập. Chạy trong 1-2 phút sau mỗi lần deploy.'
    },
    {
      id: 1,
      planCode: 'TP-02',
      title: '[TP-02] Manual UI/UX & Heuristic Usability Plan',
      casesCount: 9,
      description: 'Kế hoạch kiểm định giao diện người dùng, thẩm mỹ, công thái học, độ dễ sử dụng và tính thích ứng responsive di động trên môi trường Staging.'
    },
    {
      id: 3,
      planCode: 'TP-03',
      title: '[TP-03] Core 4-Skills & AI Evaluation Plan',
      casesCount: 28,
      description: 'Kế hoạch kiểm thử trọng tâm đồ án: Nghiệp vụ làm bài 4 kỹ năng Đọc, Nghe, Nói, Viết và luồng chấm chữa bài của Giáo viên kết hợp trợ lý AI (UC15..UC29).'
    },
    {
      id: 4,
      planCode: 'TP-04',
      title: '[TP-04] Full Regression & Acceptance Plan',
      casesCount: 53,
      description: 'Kế hoạch kiểm thử hồi quy toàn diện (Full Regression & Acceptance): Bao gồm toàn bộ luồng Selenium E2E cốt lõi của 3 vai trò, các trường hợp biên Edge Cases và 9 ca Usability phục vụ nghiệm thu đồ án.'
    }
  ],

  // 5. Cấu hình phần cứng & môi trường hiển thị (Configurations)
  configurationGroups: [
    {
      id: 1,
      title: 'Web Browsers',
      configurations: [
        { id: 1, title: 'Google Chrome' },
        { id: 2, title: 'Microsoft Edge' }
      ]
    },
    {
      id: 2,
      title: 'Display & Viewports',
      configurations: [
        { id: 3, title: 'Desktop Full HD (1920x1080)' },
        { id: 4, title: 'Mobile Portrait (375x812 - iPhone)' },
        { id: 5, title: 'Tablet Landscape (1024x768)' }
      ]
    }
  ],

  // 6. Trường dữ liệu tùy biến (Custom Fields)
  customFields: [
    {
      id: 1,
      title: 'SRS_UseCase',
      entity: 'case',
      type: 'string',
      placeholder: 'Ví dụ: UC01, UC12, UC24'
    },
    {
      id: 2,
      title: 'Automation_Layer',
      entity: 'case',
      type: 'selectbox',
      options: ['Selenium E2E', 'Manual UI/UX', 'Newman API', 'Vitest Unit']
    }
  ]
};

function printGovernanceMatrix() {
  console.log('========================================================================');
  console.log('       ENGLISHHUB - QASE TMS GOVERNANCE CONFIGURATION MATRIX             ');
  console.log('========================================================================');
  console.log(`[Project Code]        : ${QASE_GOVERNANCE_CONFIG.projectCode}`);
  console.log(`[Environments]        : ${QASE_GOVERNANCE_CONFIG.environments.length} configured`);
  QASE_GOVERNANCE_CONFIG.environments.forEach(e => console.log(`   - [ID ${e.id}] ${e.title} -> ${e.host}`));

  console.log(`\n[Milestones]          : ${QASE_GOVERNANCE_CONFIG.milestones.length} active`);
  QASE_GOVERNANCE_CONFIG.milestones.forEach(m => console.log(`   - [ID ${m.id}] ${m.title}`));

  console.log(`\n[Shared Steps]        : ${QASE_GOVERNANCE_CONFIG.sharedSteps.length} items`);
  QASE_GOVERNANCE_CONFIG.sharedSteps.forEach(s => console.log(`   - [Hash ${s.hash.slice(0, 8)}...] ${s.title}`));

  console.log(`\n[Test Plans]          : ${QASE_GOVERNANCE_CONFIG.testPlans.length} plans`);
  QASE_GOVERNANCE_CONFIG.testPlans.forEach(p => console.log(`   - [ID ${p.id}] ${p.title} (${p.casesCount} cases)`));

  console.log(`\n[Configuration Groups]: ${QASE_GOVERNANCE_CONFIG.configurationGroups.length} groups`);
  QASE_GOVERNANCE_CONFIG.configurationGroups.forEach(g => {
    console.log(`   - [Group ${g.id}] ${g.title}:`);
    g.configurations.forEach(c => console.log(`       * [Config ${c.id}] ${c.title}`));
  });

  console.log(`\n[Custom Fields]       : ${QASE_GOVERNANCE_CONFIG.customFields.length} fields`);
  QASE_GOVERNANCE_CONFIG.customFields.forEach(f => console.log(`   - [ID ${f.id}] ${f.title} (${f.type})`));
  console.log('========================================================================\n');
}

if (require.main === module) {
  printGovernanceMatrix();
}

module.exports = {
  QASE_GOVERNANCE_CONFIG,
  printGovernanceMatrix
};
