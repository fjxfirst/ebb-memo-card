# Implementation Plan: 练习入口与学习界面操作增强

**Branch**: `004-practice-study-enhance` | **Date**: 2025-07-14 | **Spec**: [specs/004-practice-study-enhance/spec.md](spec.md)
**Input**: Feature specification from `/specs/004-practice-study-enhance/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

本功能为 EBB Memo Card 添加两大能力：(1) 在个人中心卡片列表旁增加"做练习"入口，筛选所有已学习过的卡片（reviewCount > 0）启动定向复习会话，覆盖当前进行中的会话；(2) 在学习界面翻转卡片右上方并排放置"编辑"和"删除"按钮（图标+文字），功能与卡片列表一致。技术上复用现有 `useStudy`、`useCards` hooks 和 `ConfirmDialog` 组件，新增 `startPracticeSession` 方法，并重构编辑页面的返回路径以支持从学习界面发起的编辑流程。

## Technical Context

**Language/Version**: TypeScript 5, React 19, Next.js 16  
**Primary Dependencies**: next@16.2.6, react@19.2.4, lucide-react@1.16.0, tailwindcss@4  
**Storage**: localStorage（通过 `utils/storage.ts` 封装，键前缀 `ebb-`）  
**Testing**: 手动测试（项目当前无自动化测试框架）  
**Target Platform**: Web（移动端优先响应式布局）  
**Project Type**: web-app（Next.js App Router 单体应用）  
**Performance Goals**: 交互响应 < 100ms，翻转动画 60fps  
**Constraints**: localStorage 容量限制，卡片上限 20 张，纯客户端无后端  
**Scale/Scope**: 单用户本地应用，约 10 个页面/组件

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| # | Principle | Status | Notes |
|---|-----------|--------|-------|
| I | API-First Architecture | ✅ N/A | 纯客户端功能，无新 API 端点，数据通过 localStorage 管理 |
| II | Input Validation & Sanitization | ✅ PASS | 编辑功能复用已有 `editCard` 验证逻辑；"做练习"筛选基于 `reviewCount` 数值比较，无用户输入 |
| III | Secrets Management | ✅ N/A | 无敏感信息涉及 |
| IV | Type Safety | ✅ PASS | 所有新增方法和组件将使用 TypeScript 严格类型；SessionState 接口已定义 |
| V | Conventional Commits | ✅ PASS | 所有提交遵循 `feat(study):` / `feat(profile):` 格式 |
| VI | Code Documentation | ✅ PASS | 所有新增状态变量、条件判断、复杂逻辑将使用中文注释 |
| VII | 标识符命名规范 | ✅ PASS | 所有标识符使用英文命名（如 `startPracticeSession`、`StudyCardActions`） |
| VIII | UI 组件复用原则 | ✅ PASS | ConfirmDialog 将从 profile/page.tsx 抽取为公共组件复用；编辑/删除按钮在学习界面与卡片列表共享相同图标 |

**Gate Result**: ✅ ALL PASS — 无违规项，可进入 Phase 0

## Project Structure

### Documentation (this feature)

```text
specs/004-practice-study-enhance/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
app/
├── create/              # 创建卡片页面
├── edit/                # 编辑卡片页面（需修改：支持来源路由参数）
├── profile/             # 个人中心页面（需修改：添加"做练习"功能）
├── study/               # 学习界面页面（需修改：添加编辑/删除按钮）
├── globals.css
├── layout.tsx
└── page.tsx             # 首页

components/
├── CardForm.tsx
├── CardListItem.tsx     # 卡片列表项（编辑/删除按钮复用参考）
├── ConfirmDialog.tsx    # [新建] 从 profile/page.tsx 抽取的公共删除确认弹窗
├── Layout.tsx
├── Modal.tsx
├── Progress.tsx
├── RatingButtons.tsx
├── StudyCard.tsx         # 翻转卡片组件
├── StudyCardActions.tsx  # [新建] 学习界面编辑/删除操作按钮
├── StudyEntryButton.tsx
└── Toast.tsx

hooks/
├── useCardGroup.ts
├── useCards.ts           # 卡片 CRUD（已有 editCard, deleteCard）
├── useStorage.ts
└── useStudy.ts           # 学习会话管理（需修改：添加 startPracticeSession）

types/
└── index.ts              # Card, SessionState 等类型

utils/
├── date.ts
├── ebbinghaus.ts         # 学习算法（已有 getSessionCandidateIds）
├── storage.ts            # localStorage 封装（已有 removeCardFromSession）
├── studySession.ts       # 会话状态管理（已有 createSessionState）
└── uuid.ts
```

**Structure Decision**: 沿用现有 Next.js App Router 结构，新增 2 个组件文件（`ConfirmDialog.tsx`、`StudyCardActions.tsx`），修改 4 个既有文件（`profile/page.tsx`、`study/page.tsx`、`edit/page.tsx`、`useStudy.ts`）。遵循 Constitution VIII 将 ConfirmDialog 抽取为公共组件。

## Complexity Tracking

> 无违规项，无需填写。