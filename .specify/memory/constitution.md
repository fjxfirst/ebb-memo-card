<!--
Sync Impact Report:
- Version change: 1.4.0 → 1.5.0 (MINOR - 新增 UI 间距规范原则)
- Modified principles: None
- Added sections: X. UI 间距规范 (Core Principles)
- Removed sections: None
- Templates requiring updates:
  - ✅ plan-template.md - 无需修改（模板不涉及具体 UI 样式规范）
  - ✅ spec-template.md - 无需修改（模板不涉及具体 UI 样式规范）
  - ✅ tasks-template.md - 无需修改（模板不涉及具体 UI 样式规范）
- Follow-up: 无
-->

# EBB Memo Card Constitution

## Project Overview

EBB Memo Card is a smart spaced repetition study tool based on the Ebbinghaus forgetting curve.

**Core Features**:
- Multi-media card input: text, images, and audio support
- Study/memory mode with card review
- Self-assessment grading: "Unfamiliar / Fuzzy / Mastered"
- Automatic spaced repetition scheduling based on Ebbinghaus intervals
- 循环刷题 until all cards are marked as mastered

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

### VI. Code Documentation
编写代码后必须补充合理的注释，具体要求如下：
1. **状态变量**：必须说明其用途，帮助理解数据流转
2. **条件判断**：必须解释判断逻辑的目的和分支条件
3. **复杂逻辑**：必须说明算法思路、边界条件处理和关键步骤
4. **注释语言**：注释必须使用中文，保持简洁清晰

**Rationale**: 清晰的注释提升代码可维护性，降低协作成本，加速新成员上手。良好的文档注释是技术债务的预防性措施。

### VII. 标识符命名规范 (NON-NEGOTIABLE)
TypeScript 代码中禁止使用中文作为以下标识符：
- 枚举（Enum）的键名和值
- 对象（Object）的键名（Key）
- 接口/类型的属性名

**错误示例**：
```typescript
enum Status {
  待处理 = 'pending',
  已完成 = 'completed'
}

const messages = {
  '错误提示': 'Something went wrong',
  '成功提示': 'Operation succeeded'
}
```

**正确示例**：
```typescript
enum Status {
  Pending = 'pending',
  Completed = 'completed'
}

const messages = {
  errorPrompt: 'Something went wrong',
  successPrompt: 'Operation succeeded'
}
```

**Rationale**: 英文标识符确保代码在国际化和团队协作中的可读性，避免字符编码问题，提升代码可维护性。

### VIII. UI 组件复用原则 (NON-NEGOTIABLE)
开发时必须遵循组件复用原则：

**识别重复 UI**：当发现两个或以上位置出现相同或相似的 UI 样式/结构时，必须抽取成公共组件

**组件抽取时机**：同一 UI 模式出现第 2 次时，就应该抽取

**组件放置位置**：
- 通用组件 → `src/components/common/`
- 领域特定组件 → 相关功能目录

**Rationale**: 避免重复代码，降低维护成本，确保 UI 一致性，加快开发速度。

### IX. UI 圆角样式规范 (NON-NEGOTIABLE)
项目中所有 UI 元素的圆角样式 MUST 统一使用 Tailwind CSS 的 `rounded-md` 类（即 `border-radius: 0.375rem`）。禁止使用其他圆角值（如 `rounded-sm`、`rounded-lg`、`rounded-full` 等），除非有明确的设计需求并经过审核批准。

**具体规则**：
1. 卡片、按钮、输入框、弹窗等组件 MUST 使用 `rounded-md`
2. 禁止在内联样式中自定义 `border-radius` 值
3. 如需例外（如头像使用 `rounded-full`），MUST 在代码注释中注明原因

**Rationale**: 统一圆角样式确保产品视觉一致性，减少设计决策成本，避免 UI 风格碎片化，提升用户体验的整体协调感。

### X. UI 间距规范 (NON-NEGOTIABLE)
页面布局间距 MUST 遵循统一标准，确保视觉节奏一致：

1. 页面最外层容器的内边距（padding）MUST 统一为 `16px`（Tailwind: `p-4`）
2. 页面内各区块之间的间距（gap/margin）MUST 统一为 `16px`（Tailwind: `gap-4` 或 `space-y-4`）
3. 禁止在页面级容器和区块间距中使用其他数值，除非有明确的设计需求并在代码注释中注明原因

**Rationale**: 统一间距标准消除布局决策的随意性，确保页面呼吸感一致，降低视觉混乱，提升产品整体质感和开发效率。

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
4. 代码注释必须遵循第六条原则（Code Documentation）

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

**Version**: 1.5.0 | **Ratified**: TODO(RATIFICATION_DATE): Initial constitution - ratification date to be determined | **Last Amended**: 2025-07-15
