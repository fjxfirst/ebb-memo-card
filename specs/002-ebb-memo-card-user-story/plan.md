# Implementation Plan: EBB Memo Card - 用户故事1

**Branch**: `002-ebb-memo-card-user-story` | **Date**: 2026-05-12 | **Spec**: `specs/002-ebb-memo-card-user-story/spec.md`  
**Input**: Feature specification from `specs/002-ebb-memo-card-user-story/spec.md` (唯一规格基线)

## Summary

在单游客模式下交付首页浏览、卡片创建、个人中心、学习会话、容量限制与响应式布局。技术上沿用 Next.js App Router，按页面层（`app/`）→ hooks 层（`hooks/`）→ utils 层（`utils/`）分层实现；本地持久化统一通过 `hooks/useStorage.ts` 调用 `utils/storage.ts`；学习评级文案统一为“轻松”，并兼容历史“简单”映射。

## Technical Context

**Language/Version**: TypeScript 5（strict）  
**Primary Dependencies**: Next.js 16.2.6, React 19.2.4, React DOM 19.2.4, eslint-config-next 16.2.6  
**Storage**: 浏览器 localStorage（键由 `utils/storage.ts` 统一定义，经 `hooks/useStorage.ts` 读写）  
**Testing**: ESLint + 手工验收（按 spec.md 的用户故事与验收场景）  
**Target Platform**: 现代浏览器（移动端/平板/桌面）  
**Project Type**: Next.js 前端 Web 应用（无后端 API）  
**Performance Goals**: 首屏可交互快速加载；常规卡片操作本地响应（感知即时）  
**Constraints**: 
- 必须以 `specs/002-ebb-memo-card-user-story/spec.md` 为唯一需求基线
- 术语统一使用“轻松”，并兼容历史“简单”
- 分层约束：页面层/ hooks / utils
- 本地存储约束：仅通过 `hooks/useStorage.ts` + `utils/storage.ts`
**Scale/Scope**: 单游客、单默认卡组、最多 20 张卡、单次会话窗口 m=5（n<5 时 m=n）

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Pre-Phase 0

- I. API-First Architecture: **PASS (N/A in this scope)**。本特性范围为纯前端本地模式，无前后端通信边界，不引入伪 API。
- II. Input Validation & Sanitization: **PASS**。在创建/编辑/删除/评分输入流程定义显式校验规则。
- III. Secrets Management: **PASS**。本特性不涉及密钥；保持无敏感信息硬编码。
- IV. Type Safety: **PASS**。TypeScript strict + eslint-config-next。
- V. Conventional Commits: **PASS**。按规范提交。
- VI. Code Documentation: **PASS**。复杂逻辑与状态/分支补充中文注释。
- VII. 标识符命名规范: **PASS**。代码标识符使用英文，中文仅用于文案。
- VIII. UI 组件复用原则: **PASS**。重复 UI 达到 2 处时抽取公共组件。

**Gate Result**: PASS

### Post-Phase 1 Re-check

- 研究与设计文档均已保持本地前端边界、类型安全、输入约束与分层约束。
- 数据模型和契约文档已统一“轻松”术语，并定义“简单→轻松”兼容映射。

**Gate Result**: PASS

## Project Structure

### Documentation (this feature)

```text
specs/002-ebb-memo-card-user-story/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── README.md
└── tasks.md
```

### Source Code (repository root)

```text
app/
├── page.tsx
├── create/
├── profile/
└── study/

components/
hooks/
├── useStorage.ts
├── useCards.ts
├── useCardGroup.ts
└── useStudy.ts

utils/
├── storage.ts
├── ebbinghaus.ts
└── studySession.ts

types/
specs/
```

**Structure Decision**: 使用单体 Next.js 应用结构；业务编排在页面层，状态与持久化交互在 hooks 层，纯算法与存储适配在 utils 层。

## Phase 0: Research Output

- 产物：`specs/002-ebb-memo-card-user-story/research.md`
- 已解析技术与术语不确定项，形成可执行决策。

## Phase 1: Design & Contracts Output

- 产物：
  - `specs/002-ebb-memo-card-user-story/data-model.md`
  - `specs/002-ebb-memo-card-user-story/contracts/README.md`
  - `specs/002-ebb-memo-card-user-story/quickstart.md`
- Agent context：已更新 `.github/copilot-instructions.md` 的计划引用。

## Complexity Tracking

无额外复杂度豁免。
