# Technical Documentation Taxonomy (Docs Index) - EnglishHub

Welcome to the technical documentation repository for the EnglishHub platform. All architectural specifications, operational guides, API contracts, domain models, and audit reports are cataloged within this directory.

---

## 1. Documentation Structure

```text
docs/
├── README.md                      # Documentation Index (current catalog)
├── core/                          # Fundamental Academic and Project Specifications (PI, SRS, PP, TP)
│   ├── 00.PI.md                   # Project Initiation Document
│   ├── 01.SRS.md                  # Software Requirements Specification
│   ├── 02.PP.md                   # Project Plan and Work Breakdown Structure (WBS)
│   └── 03.TP.md                   # Test Plan and Verification Strategy
├── supplements/                   # Evolution Addenda and Architecture Decision Records (ADRs)
│   ├── README.md                  # Technical Evolution Matrix
│   ├── 01.SRS_ADDENDUM.md         # Domain-Driven Design and S3 Storage Addendum
│   ├── 02.DEVOPS_DEPLOY_ADDENDUM.md # Infrastructure, Git Flow, and Mesh VPN Addendum
│   ├── 03.QA_TESTING_ADDENDUM.md  # Test Coverage Strategy and Security Scanning Addendum
│   └── adr/                       # Architecture Decision Records
│       ├── ADR-001-ddd-hexagonal-backend.md   # Modular Monolith and Hexagonal Backend
│       ├── ADR-002-s3-presigned-url-upload.md # S3-Compatible Presigned Object Ingestion
│       └── ADR-003-tailscale-mesh-vpn-cd.md   # Tailscale Mesh VPN Continuous Deployment
├── api/                           # Application Programming Interface Contracts
│   ├── api_overview_v3.md         # Comprehensive REST Endpoints Catalog (v3)
│   ├── api_v3_design.pdf          # Architectural Flow and Error Protocol Blueprints
│   ├── api_v4_design_chapter_6_submissions_answers.md # Submissions and Answers Design (v4)
│   ├── file-upload-guide-module-audio-and-submission-files.md # Audio and Document Presigned Ingestion
│   └── submission-s3-upload-guide.md # S3 Storage Integration Guide
├── database/                      # Data Persistence Layer and Relational Schemas
│   ├── database_schema_dbdiagram_v6.dbml # Visual DBML Schema Definition (v6)
│   └── database_schema_v6_description.md # Entity Relationship and Schema Data Dictionary
├── devops/                        # Infrastructure, Automation, Security, and Cloud Storage
│   ├── GITHUB_WORKFLOW_GUIDE.md   # Git Flow Strategy and GitHub Actions Pipeline Handbook
│   ├── CI_CD_GUIDE.md             # Virtual Private Server Provisioning and Deployment Guide
│   ├── CI_CD_PLAN.md              # CI/CD Architecture Blueprint
│   ├── SECRETS_AND_ENV_GUIDE.md   # Environment Secrets Matrix
│   ├── s3-config-guide.md         # S3 Object Storage Provider Configuration
│   └── HOTUNG9108_ME_SETUP_GUIDE.md # Domain, SSL, and Ingress Routing Guide
├── features/                      # Product Requirement Documents and Feature Specifications
│   ├── feature-template.md        # Standardized Feature Specification Template
│   ├── BE-76-prevent-mock-fallback-without-key.md
│   ├── BE-77-hide-draft-assignments-from-students.md
│   ├── FE-94-writing-rich-text-toolbar.md
│   ├── FE-95-reading-highlighter-and-review-tab.md
│   ├── FE-106-admin-frontend-pages-comprehensive-polish.md
│   └── FE_45_UI_UX_MODERNIZATION_SUMMARY.md
├── guidelines/                    # Engineering Standards and Multi-Agent Collaboration
│   ├── AGENT_GUIDE_VI.md          # Multi-Agent Workflow and Role Delegation Protocols
│   ├── DEVELOPER_DOCTOR_GUIDE.md  # Project Doctor and Quality Gate Verification Handbook
│   ├── TRELLO_GITHUB_CONVENTION.md# Issue, Branch, and Commit Synchronization Convention
│   └── UI_UX_DESIGN_PHILOSOPHY.md # Interface Design Guidelines and Accessibility Rules
├── setup/                         # Local Developer Environment Bootstrapping
│   ├── DEV_ENVIRONMENT_GUIDE.md   # Local SDK, Docker, and Tooling Setup Guide
│   ├── SEED_ACCOUNTS.md           # Role-Based Test Accounts and Seed Data Matrix
│   └── DATAMOCK_GUIDE.md          # Database Seeder and Migration Instructions
├── audits/                        # Quality Assurance, Gap Analyses, and Compliance Reports
│   ├── CORE_REQUIREMENTS_COMPLIANCE_AUDIT.md # SRS Functional Requirements Compliance Audit
│   ├── CORE_GAP_ANALYSIS.md       # Implementation Gaps vs Initial Specifications
│   ├── DEEP_4WAY_AUDIT_DIFFERENCES_AND_GAPS.md # 4-Way Audit (Codebase, SRS, PP, TP)
│   ├── PROJECT_COMPLETE_AUDIT_AND_BUGS.md # System-wide Defect Catalog and Remediation
│   ├── SPRINT_9_AUDIT_AND_ALIGNMENT_REPORT.md # Sprint 9 Verification and Acceptance Report
│   └── NON_FUNCTIONAL_REQUIREMENTS_AND_STAGING_PERFORMANCE.md # Staging SLA and NFR Benchmark
├── research/                      # AI Subsystem and Machine Learning Research
│   ├── AI_SERVICE_PIPELINE_RESEARCH.md # Speech-to-Text Pipeline Evaluation (Whisper STT)
│   └── WRITING_AI_PIPELINE_RESEARCH.md # LLM Automated Essay Evaluation and Scoring Rubrics
└── reports/                       # Formal Sprint Reports and Defect Discrepancy Summaries
```

---

## 2. Catalog Details

### 2.1 Core Specifications (`docs/core/`)
- [00.PI.md](core/00.PI.md): Project Initiation (Context, problem statement, and scope).
- [01.SRS.md](core/01.SRS.md): Software Requirements Specification (Functional requirements, business rules, and use cases).
- [02.PP.md](core/02.PP.md): Project Plan (Schedule, milestones, and work breakdown).
- [03.TP.md](core/03.TP.md): Test Plan (Quality gates, coverage targets, and test tiers).

### 2.2 System Evolution & Architecture (`docs/supplements/`)
- [README.md](supplements/README.md): Evolution alignment matrix.
- [01.SRS_ADDENDUM.md](supplements/01.SRS_ADDENDUM.md): Domain-Driven Design and S3 Presigned URL storage addendum.
- [02.DEVOPS_DEPLOY_ADDENDUM.md](supplements/02.DEVOPS_DEPLOY_ADDENDUM.md): Deployment infrastructure and Mesh VPN addendum.
- [03.QA_TESTING_ADDENDUM.md](supplements/03.QA_TESTING_ADDENDUM.md): Automated verification and TruffleHog scanner addendum.
- [Architecture Decision Records (ADRs)](supplements/adr/): Concrete engineering design decisions.

### 2.3 API Documentation (`docs/api/`)
- [api_overview_v3.md](api/api_overview_v3.md): REST endpoint catalog.
- [api_v4_design_chapter_6_submissions_answers.md](api/api_v4_design_chapter_6_submissions_answers.md): Submission and attempt management contracts.
- [file-upload-guide-module-audio-and-submission-files.md](api/file-upload-guide-module-audio-and-submission-files.md): Direct storage ingestion protocol.

### 2.4 Database Documentation (`docs/database/`)
- [database_schema_dbdiagram_v6.dbml](database/database_schema_dbdiagram_v6.dbml): DBML entity relationship code.
- [database_schema_v6_description.md](database/database_schema_v6_description.md): Schema data dictionary and constraints.

### 2.5 DevOps & Deployment (`docs/devops/`)
- [GITHUB_WORKFLOW_GUIDE.md](devops/GITHUB_WORKFLOW_GUIDE.md): Git Flow standards and 8 GitHub Actions pipelines.
- [CI_CD_GUIDE.md](devops/CI_CD_GUIDE.md): Host configuration and container orchestration.
- [s3-config-guide.md](devops/s3-config-guide.md): S3 bucket setup (AWS S3, Cloudflare R2, MinIO).

### 2.6 Quality Audits & Compliance (`docs/audits/`)
- [CORE_REQUIREMENTS_COMPLIANCE_AUDIT.md](audits/CORE_REQUIREMENTS_COMPLIANCE_AUDIT.md): Systematic check against SRS requirements.
- [DEEP_4WAY_AUDIT_DIFFERENCES_AND_GAPS.md](audits/DEEP_4WAY_AUDIT_DIFFERENCES_AND_GAPS.md): Multi-dimensional alignment audit across documentation and source code.
- [SPRINT_9_AUDIT_AND_ALIGNMENT_REPORT.md](audits/SPRINT_9_AUDIT_AND_ALIGNMENT_REPORT.md): Sprint 9 completion report.

### 2.7 AI Subsystem Research (`docs/research/`)
- [AI_SERVICE_PIPELINE_RESEARCH.md](research/AI_SERVICE_PIPELINE_RESEARCH.md): Speech-to-Text Whisper integration research.
- [WRITING_AI_PIPELINE_RESEARCH.md](research/WRITING_AI_PIPELINE_RESEARCH.md): Automated essay scoring and annotation generation research.
