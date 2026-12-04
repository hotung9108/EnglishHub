# Contributing to EnglishHub

Thank you for your interest in contributing to EnglishHub. This document outlines the development workflow, quality standards, and pull request procedures for our project.

## Development Workflow

We follow an immutable-core Git Flow model:
- `main`: Production release branch. Only updated through tested and approved releases from `staging`.
- `staging`: Pre-production validation branch for integration testing and QA verification.
- `develop`: Primary integration branch. All features and bug fixes merge into `develop`.
- `feat/<ROLE>-<NUMBER>-<slug>`: Feature branches created from `develop`.
- `fix/<ROLE>-<NUMBER>-<slug>`: Bugfix branches created from `develop`.

## Commit Message Conventions

Commit messages must adhere to the Conventional Commits specification:
```text
<type>(<scope>): <short description>
```

Common types:
- `feat`: New user-facing feature or enhancement.
- `fix`: Bug fix for an existing issue.
- `docs`: Documentation updates.
- `test`: Adding or updating test suites.
- `refactor`: Code reorganization without functional or behavioral changes.
- `chore`: Dependency updates, build configurations, or CI maintenance.

## Quality Gates and Definition of Done

A task or Pull Request is considered complete when:
1. Automated CI workflows pass completely (Backend JUnit, Frontend Vitest, TruffleHog secrets scan).
2. Code coverage satisfies project thresholds (>80% for statements, branches, functions, and lines).
3. Static analysis and linter checks pass with zero errors and zero warnings (`npm run lint`, `tsc`).
4. Pull Request template is completed with linked issues or tracking cards.
5. Code has been reviewed and approved by Tech Lead.

## Local Verification Commands

Before opening a Pull Request, run the following verification checks:

Backend tests:
```bash
cd backend
./gradlew test
```

Frontend tests and lint:
```bash
cd frontend
npm run test:ui:types
npm run test:ui
npm run lint
```
