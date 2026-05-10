<!--
Sync Impact Report:
- Version change: 1.0.0 → 1.1.0
- Modified principles: None
- Added sections: Project Overview
- Removed sections: None
- Templates requiring updates: None
- Deferred: RATIFICATION_DATE (TODO)
-->

# EBB Memo Card Constitution

## Project Overview

EBB Memo Card is a smart spaced repetition study tool based on the Ebbinghaus forgetting curve.

**Core Features**:
- Multi-media card input: text, images, and audio support
- Study/memory mode with card review
- Self-assessment grading: "Unfamiliar / Fuzzy / Mastered"
- Automatic spaced repetition scheduling based on Ebbinghaus intervals
-循环刷题 until all cards are marked as mastered

## Core Principles

### I. API-First Architecture (NON-NEGOTIABLE)
Frontend and backend MUST be fully separated, communicating exclusively through RESTful APIs. All API responses MUST use a unified format: `{ code, data, message }`. This ensures consistent contract between client and server.

**Rationale**: Enables independent frontend/backend development, testing, and deployment. The unified response format simplifies client-side error handling and data access patterns.

### II. Input Validation & Sanitization (NON-NEGOTIABLE)
All user input MUST be validated and sanitized before processing. No untrusted data may be trusted.

**Rationale**: Prevents injection attacks, data corruption, and undefined behavior. Critical for security.

### III. Secrets Management (NON-NEGOTIABLE)
Sensitive information including JWT keys, database passwords, and API credentials MUST be stored in environment variables and MUST never be hardcoded or committed to version control.

**Rationale**: Credentials in code risk exposure through version control history, logs, and unauthorized access.

### IV. Type Safety
The project MUST use TypeScript 5 with strict type checking enabled. ESLint configuration MUST use `eslint-config-next`. All code MUST pass type checking before merge.

**Rationale**: Catches errors at compile time, improves code quality, and documents intent through types.

### V. Conventional Commits
Git commit messages MUST follow the Conventional Commits specification: `type(scope): description`. Types include: feat, fix, docs, style, refactor, test, chore.

**Rationale**: Enables automated changelog generation and semantic versioning. Provides clear, searchable commit history.

## Technology Stack

### Runtime
- **Framework**: Next.js 16
- **Language**: TypeScript 5
- **Linting**: eslint-config-next

### Architecture Pattern
- **Client**: Next.js frontend application
- **API**: RESTful endpoints returning `{ code, data, message }`
- **Separation**: Frontend and backend fully decoupled

## Security Requirements

### Input Handling
- All user input MUST be validated using explicit type checks and schema validation
- Sanitize HTML/script output to prevent XSS
- Use parameterized queries to prevent SQL injection

### Secrets Management
- All secrets MUST be loaded from environment variables at runtime
- `.env` files MUST be in `.gitignore`
- Use `NEXT_PUBLIC_` prefix only for truly public, non-sensitive configuration

## Development Workflow

### Code Standards
1. TypeScript strict mode enabled
2. ESLint rules from `eslint-config-next` MUST pass with no errors
3. Pre-commit hooks MUST verify linting and type checking

### API Development
1. Define API contract before implementation
2. Return unified `{ code, data, message }` response format
3. Document error codes and messages

### Git Workflow
1. Feature branches following pattern: `[type]/[description]`
2. Commits MUST follow Conventional Commits
3. PRs require review before merge

## Governance

### Constitution Authority
This constitution supersedes all other project practices. All implementations, PRs, and reviews MUST verify compliance with these principles.

### Amendment Procedure
1. Proposed changes MUST be documented with rationale
2. Changes require approval through PR review
3. Version MUST be bumped following semantic versioning (MAJOR for principle changes, MINOR for additions, PATCH for clarifications)

### Compliance Verification
- All PRs/reviews MUST verify constitutional compliance
- Complexity MUST be justified against simpler alternatives
- Security-sensitive changes require explicit security review

**Version**: 1.1.0 | **Ratified**: TODO(RATIFICATION_DATE): Initial constitution - ratification date to be determined | **Last Amended**: 2026-05-10