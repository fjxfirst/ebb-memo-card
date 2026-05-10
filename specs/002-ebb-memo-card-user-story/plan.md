# Implementation Plan: EBB Memo Card - 用户故事1

**Branch**: `002-ebb-memo-card-user-story` | **Date**: 2026-05-10 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-ebb-memo-card-user-story/spec.md`

## Summary

构建一个基于艾宾浩斯遗忘曲线的记忆卡片工具网站，支持游客创建纯文本卡片、进行间隔重复学习。v1版本采用纯前端本地存储方案，数据保存在localStorage中。

## Technical Context

**Language/Version**: TypeScript 5
**Primary Dependencies**: Next.js 16, React (Next.js 内置)
**Storage**: localStorage（浏览器本地存储）
**Testing**: Jest + React Testing Library（待确认）
**Target Platform**: Web（响应式：手机、平板、桌面）
**Project Type**: Web application（前端应用）
**Performance Goals**: 页面首次加载 < 3秒，操作响应 < 500ms
**Constraints**: 单游客模式、20张卡片上限、本地存储
**Scale/Scope**: 单用户，最多20张卡片/卡组

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| 检查项 | 状态 | 说明 |
|--------|------|------|
| TypeScript 5 + strict mode | ✅ Pass | Next.js 16 默认支持 TypeScript |
| eslint-config-next | ✅ Pass | 项目使用 eslint-config-next |
| Input Validation | ✅ Pass | 所有用户输入需验证 |
| Conventional Commits | ✅ Pass | 提交信息需遵循规范 |
| API-First Architecture | ⚠️ Note | v1为纯前端localStorage应用，无后端API。此原则适用于多用户场景，v1为简化版本。 |

**Violation 需要说明**: API-First Architecture 在 v1 中不适用，因为是单用户本地存储场景，无后端服务。将在多用户版本引入 API 层时满足此原则。

## Project Structure

### Documentation (this feature)

```text
specs/002-ebb-memo-card-user-story/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (if needed)
└── tasks.md             # Phase 2 output (/speckit.tasks)
```

### Source Code (repository root)

```text
app/                    # Next.js App Router pages
├── page.tsx            # 首页
├── create/             # 创建卡片页面
├── study/             # 学习页面
├── profile/           # 个人中心页面
├── components/        # 共享组件
│   ├── Card.tsx       # 卡片组件
│   ├── CardForm.tsx   # 卡片表单
│   ├── StudyCard.tsx  # 学习卡片
│   └── Progress.tsx   # 进度显示
├── hooks/             # 自定义 hooks
│   ├── useCards.ts    # 卡片 CRUD 操作
│   ├── useStudy.ts    # 学习逻辑
│   └── useStorage.ts  # localStorage 封装
├── types/              # TypeScript 类型定义
├── utils/             # 工具函数
│   ├── ebbinghaus.ts   # 艾宾浩斯间隔算法
│   └── storage.ts      # 存储工具
└── styles/            # 样式文件
```

**Structure Decision**: 基于 Next.js 16 App Router 的单页应用结构，使用 React hooks 管理状态，数据存储在 localStorage。

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|---------------------------------------|
| API-First Architecture 不适用 | v1为单用户本地存储场景，无后端服务 | 多用户场景需要 API 层，v1 为简化版本先行 |