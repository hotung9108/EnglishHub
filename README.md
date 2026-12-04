# EnglishHub

Automated English Assignment Management and Smart Grading Platform.

EnglishHub is an educational platform delivering assignment distribution, multi-attempt submission tracking, and hybrid teacher-AI evaluation across four language skills: Listening, Speaking, Reading, and Writing.

[![Backend CI](https://img.shields.io/github/actions/workflow/status/hotung9108/EnglishHub/ci-backend.yml?branch=develop&label=Backend%20CI&style=flat-square)](https://github.com/hotung9108/EnglishHub/actions/workflows/ci-backend.yml)
[![Frontend CI](https://img.shields.io/github/actions/workflow/status/hotung9108/EnglishHub/ci-frontend.yml?branch=develop&label=Frontend%20CI&style=flat-square)](https://github.com/hotung9108/EnglishHub/actions/workflows/ci-frontend.yml)
[![Security Scan](https://img.shields.io/github/actions/workflow/status/hotung9108/EnglishHub/security-scan.yml?branch=develop&label=Security%20Scan&style=flat-square)](https://github.com/hotung9108/EnglishHub/actions/workflows/security-scan.yml)
[![Code Coverage](https://img.shields.io/badge/Coverage->80%25-green?style=flat-square)](https://github.com/hotung9108/EnglishHub)

[Live Demo](https://app.hotung9108.me) | [Documentation](docs/README.md) | [Test Accounts](#5-test-accounts-and-seed-data) | [Contributing](CONTRIBUTING.md)

---

## 1. Project Overview

EnglishHub provides an integrated academic environment addressing assignment administration and granular evaluation. The system incorporates automated speech recognition and language analysis alongside instructor-led grading to accelerate feedback delivery while preserving pedagogical authority.

Core highlights:
- Four-Skill Coverage: Unified management of Listening, Speaking, Reading, and Writing assessments.
- Hybrid Evaluation: Machine-assisted transcription and rubric recommendations combined with teacher-verified grading.
- Architecture: Domain-Driven Design (DDD) Modular Monolith with Hexagonal Architecture (Ports and Adapters) on Spring Boot 3.3 and Java 21.
- Ingestion Protocol: Direct client-to-storage binary transmission using S3-compatible Presigned URLs.

---

## 2. System Capabilities

### 2.1 Student Examination Workspace
- Listening Modules: In-browser audio streaming with progress tracking and single-play constraints where designated.
- Speaking Modules: Browser MediaRecorder audio capture with automatic format normalization and direct cloud upload.
- Reading Modules: Passage rendering with text highlighting tools and multiple-choice or short-answer response inputs.
- Writing Modules: Rich-text submission editor supporting direct typing and binary document text extraction (PDF and DOCX formats).
- Session Auto-Recovery: Draft preservation and active attempt recovery across module switching.

### 2.2 Teacher Grading Studio
- Annotation Engine: Detailed inline annotations capturing grammar, vocabulary, pronunciation, and fluency feedback.
- Normalized Scale: Real-time score conversion to a standardized 10.0 grading scale regardless of raw point variations.
- Audio Playback & Transcript Inspection: Synchronized playback of student voice submissions with word-level speech-to-text transcripts.
- Immutable History: Detailed change logging for score adjustments and feedback iterations.

### 2.3 Administration and Access Control
- Role-Based Permissions: Independent access boundaries for Administrator, Teacher, and Student roles.
- Classroom Lifecycle: Class scheduling, capacity enforcement, and student roster administration.
- Historical Data Retention: Continued transcript and score availability for completed submissions under soft-deleted assignments.

### 2.4 AI Evaluation Engine
- Speech-to-Text Pipeline: Audio transcription and timing alignment powered by OpenAI Whisper.
- Textual Assessment: Rule-based and model-driven grammar verification and rubric suggestion models.

---

## 3. Architecture and Technology Stack

```mermaid
graph TD
    Client["Web Client (React 19 + TypeScript)"]
    Nginx["Ingress / Reverse Proxy"]
    Backend["Spring Boot 3.3 (Modular Monolith)"]
    Postgres[("PostgreSQL 16")]
    S3Storage[("S3 Object Storage (R2 / MinIO)")]
    AIService["AI Engine (FastAPI + Whisper)"]

    Client -->|HTTPS / REST| Nginx
    Nginx --> Backend
    Backend -->|Spring Data JPA| Postgres
    Backend -->|Generate Presigned URL| S3Storage
    Client -->|Direct File Upload| S3Storage
    Backend -->|Async Evaluation Event| AIService
```

| Layer | Technology | Primary Function |
| :--- | :--- | :--- |
| **Backend Core** | Java 21, Spring Boot 3.3, Spring Security | Domain boundaries, transactional operations, JWT IAM. |
| **Data Persistence** | PostgreSQL 16, Spring Data JPA, Flyway | Relational storage, schema versioning, and query performance. |
| **Binary Storage** | S3 API (AWS S3, Cloudflare R2, MinIO) | Student audio recordings, documents, and comprehension media. |
| **Frontend** | React 19, TypeScript 5, Vite, Tailwind CSS | Single-page application, responsive layout, audio recording. |
| **AI Subsystem** | Python 3.12, FastAPI, OpenAI Whisper | Speech transcription, lexical analysis, and rubric evaluation. |
| **Automation** | GitHub Actions, Docker, Docker Compose | Automated linting, test suites, container image builds, deployment. |

---

## 4. Local Deployment and Development

### 4.1 System Prerequisites
- Docker Engine 24.0+ and Docker Compose v2+
- Java Development Kit (JDK) 21
- Node.js 20.x or 22.x LTS with npm
- Git 2.40+

### 4.2 Startup via Docker Compose
To initialize the complete stack including Database, Backend, and Frontend:

```bash
git clone https://github.com/hotung9108/EnglishHub.git
cd EnglishHub
cp env.dev.example .env
docker compose -f docker-compose.dev.yml up -d
```

Service endpoints:
- Frontend Client: `http://localhost:5173`
- Backend REST API: `http://localhost:8080/api/v1`
- PostgreSQL Database: `localhost:5432`

### 4.3 Manual Developer Setup

#### Database
```bash
docker compose -f docker-compose.dev.yml up -d postgres
```

#### Backend Application
```bash
cd backend
# Linux / macOS:
./gradlew bootRun
# Windows:
.\gradlew.bat bootRun
```

#### Frontend Application
```bash
cd frontend
npm install
npm run dev
```

---

## 5. Test Accounts and Seed Data

The local database seed includes pre-configured credentials for all system roles.

> **Universal Password for seed accounts**: `Password123!`

| Role | Username / Email | Purpose |
| :--- | :--- | :--- |
| **Administrator** | `admin@englishhub.com` | User management, role delegation, classroom creation. |
| **Teacher** | `teacher@englishhub.com` | Exercise creation, module publishing, Grading Studio. |
| **Student** | `student@englishhub.com` | Exercise taking, audio recording, score review. |

See [docs/setup/SEED_ACCOUNTS.md](docs/setup/SEED_ACCOUNTS.md) for class-specific test accounts.

---

## 6. Testing and Quality Assurance

### 6.1 Backend Verification
Execute unit and integration test suites:
```bash
cd backend
./gradlew test
```

### 6.2 Frontend Verification
Run type validation, test suites with coverage thresholds, and linter:
```bash
cd frontend
npm run test:ui:types
npm run test:ui
npm run lint
npm run build
```

### 6.3 Security Audits
TruffleHog scans commit history on pull requests to prevent credential leaks.

---

## 7. Branching Strategy and Workflows

The repository uses an immutable-core Git Flow model:
- `main`: Production releases.
- `staging`: Pre-production candidate verification.
- `develop`: Integration branch for active features.
- Commit conventions follow Conventional Commits: `feat(SCOPE): message`, `fix(SCOPE): message`.

---

## 8. Documentation Index

Detailed engineering documentation is maintained in the [`docs/`](docs/) directory:
- [Core Specifications (`docs/core/`)](docs/core/): PI, SRS, Project Plan, and Test Plan.
- [Architecture & ADRs (`docs/supplements/`)](docs/supplements/): DDD design and Architecture Decision Records.
- [API Documentation (`docs/api/`)](docs/api/): API v3/v4 contracts and S3 upload specifications.
- [Database (`docs/database/`)](docs/database/): Schema definitions and DBML representations.
- [DevOps (`docs/devops/`)](docs/devops/): CI/CD deployment guides and server administration.
- [Audits & Reports (`docs/audits/`)](docs/audits/): Comprehensive audit and gap analysis reports.
- [AI Research (`docs/research/`)](docs/research/): Whisper STT and essay evaluation pipelines.
