# Implementation Plan: 卡片列表增强 — 时间显示与编辑功能

**Branch**: `003-card-list-edit` | **Date**: 2026-05-18 | **Spec**: [specs/003-card-list-edit/spec.md](spec.md)
**Input**: Feature specification from `specs/003-card-list-edit/spec.md`

## Summary

为卡片列表添加 yyyy-mm-dd 格式的创建时间和下次复习时间展示，增加编辑图标入口，并实现编辑页面（复用创建页面表单布局，单个"保存"按钮）。编辑后若内容有实际变更则重置卡片为"未学习"状态，同步清理学习会话中的相关数据。

## Technical Context

**Language/Version**: TypeScript 5, React 19.2.4  
**Primary Dependencies**: Next.js 16.2.6, Tailwind CSS 4, lucide-react  
**Storage**: localStorage（通过 `utils/storage.ts` + `hooks/useStorage.ts` 统一访问）  
**Testing**: 无自动化测试框架（手动验证）  
**Target Platform**: Web 浏览器（桌面 + 移动端响应式）  
**Project Type**: web-app（Next.js 前端单体应用，无后端 API）  
**Performance Goals**: 即时交互（本地存储读写 <50ms）  
**Constraints**: 离线可用，卡组容量 ≤20 张，仅客户端 localStorage  
**Scale/Scope**: 单用户，≤20 张卡片，4 个页面路由

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| 原则 | 状态 | 说明 |
|------|------|------|
| I. API-First Architecture | ✅ N/A | 本特性纯前端 localStorage，无 API 调用 |
| II. Input Validation | ✅ Pass | FR-006 要求编辑提交时验证正面/背面不为空 |
| III. Secrets Management | ✅ N/A | 无敏感信息 |
| IV. Type Safety | ✅ Pass | 所有新增代码使用 TypeScript strict 模式 |
| V. Conventional Commits | ✅ Pass | 分支 003-card-list-edit 已就绪 |
| VI. Code Documentation | ✅ Pass | 新增代码需中文注释 |
| VII. 标识符命名规范 | ✅ Pass | 无中文标识符 |
| VIII. UI 组件复用原则 | ✅ Pass | 编辑页面复用创建页面表单布局，CardListItem 复用编辑图标 |

**GATE RESULT**: ✅ ALL PASS — 无违规项

## Project Structure

### Documentation (this feature)

```text
specs/003-card-list-edit/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output (/speckit.tasks)
```

### Source Code (repository root)

```text
app/
├── page.tsx             # 首页 — 无变更
├── create/
│   └── page.tsx         # 创建页面 — 提取共享表单布局或复用
├── edit/
│   └── page.tsx         # 新增：编辑页面（接收 ?id=xxx 查询参数）
├── study/
│   └── page.tsx         # 学习页面 — 无变更
└── profile/
    └── page.tsx         # 我的页面 — 无变更

components/
├── CardForm.tsx         # 已有 — 评估是否可复用/拓展为创建+编辑共享表单
├── CardListItem.tsx     # 修改：添加编辑图标、调整时间格式
└── ...                  # 其他组件无变更

hooks/
├── useCards.ts          # 修改：新增 updateCardWithReset 方法
└── ...                  # 其他 hooks 无变更

utils/
├── storage.ts           # 修改：新增 removeCardFromSession 辅助函数
└── ...                  # 其他 utils 无变更

types/
└── index.ts             # 无变更（Card 接口已包含所需字段）
```

**Structure Decision**: 使用现有 Next.js App Router 结构，新增 `app/edit/page.tsx` 作为编辑页面路由，通过 URL 查询参数 `?id=xxx` 传递卡片 ID。
