# Tasks: 卡片列表增强 — 时间显示与编辑功能

**Input**: Design documents from `specs/003-card-list-edit/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Tests**: 无（项目未配置自动化测试框架，采用手动验证）

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: 创建所有用户故事共享的工具函数

- [X] T001 Create `formatDate` utility function in `utils/date.ts`
  - 输入：毫秒时间戳 `number`
  - 输出：`yyyy-mm-dd` 格式字符串（如 `2026-05-18`）
  - 使用 `Date` 方法 + `padStart(2, '0')` 实现，不引入额外依赖
  - 参考 research.md R1 决策

---

## Phase 2: User Story 1 - 卡片列表展示时间信息 (Priority: P1) 🎯 MVP

**Goal**: 用户在卡片列表中看到每张卡片的创建时间和下次复习时间，格式为 yyyy-mm-dd

**Independent Test**: 在"我的"页面查看卡片列表，确认创建时间和下次复习时间以 yyyy-mm-dd 格式正确显示，未学习的卡片显示"未学习"

### Implementation for User Story 1

- [X] T002 [US1] Update time display format in `components/CardListItem.tsx`
  - 导入 `formatDate` from `utils/date.ts`
  - 将 `createdAt` 展示从 `toLocaleDateString('zh-CN')` 改为 `formatDate(card.createdAt)`
  - 将 `nextReviewAt` 展示从描述性文本（"今日待复习"/"下次复习：日期"）改为 `formatDate(card.nextReviewAt)` 格式
  - 未学习的卡片（`reviewCount === 0` 或 `nextReviewAt === null`）保持显示"未学习"
  - 满足 FR-001、FR-002

- [X] T003 [US1] Integrate `CardListItem` component into `app/profile/page.tsx` card list
  - 将 profile 页面中 `cards.map(...)` 的内联卡片渲染替换为 `<CardListItem>` 组件
  - 传入 `card` 和 `onDelete={() => setDeletingId(card.id)}` props
  - 临时传入空 `onEdit` 占位（`onEdit={() => {}}` — 将在 US2 中实现）
  - 移除 profile 页面中不再需要的 `STATUS_LABELS` 和 `STATUS_COLORS` 常量
  - 确保删除确认弹窗功能不受影响

**Checkpoint**: 卡片列表中每张卡片显示 yyyy-mm-dd 格式的创建时间和下次复习时间

---

## Phase 3: User Story 2 - 编辑卡片内容 (Priority: P1)

**Goal**: 用户点击编辑图标，跳转编辑页面，修改卡片内容后保存并返回首页

**Independent Test**: 点击卡片编辑图标 → 跳转编辑页面 → 修改内容 → 保存 → 返回首页确认内容已更新

### Implementation for User Story 2

- [X] T004 [P] [US2] Add edit icon button and `onEdit` prop to `components/CardListItem.tsx`
  - 新增 `onEdit: (id: string) => void` prop 到 `CardListItemProps` 接口
  - 在删除按钮旁添加 Pencil 编辑图标按钮（从 lucide-react 导入 `Pencil`）
  - 编辑按钮样式与删除按钮一致（`text-gray-400 hover:text-indigo-500`）
  - 编辑按钮 `title="编辑卡片"`
  - 参考 research.md R5 决策

- [X] T005 [P] [US2] Add `editCard(id, front, back)` method to `hooks/useCards.ts`
  - 方法签名：`editCard(id: string, front: string, back: string): boolean`
  - 查找目标卡片，不存在则返回 `false`
  - 对 front/back 执行 `trim()`
  - 更新卡片的 `front` 和 `back` 字段
  - 返回 `true` 表示成功
  - 暂不含状态重置逻辑（将在 US3 T009 中增强）
  - 在 hook 返回对象中暴露 `editCard`
  - 暴露 `getCardById(id: string): Card | undefined` 辅助方法（供编辑页面预填表单）
  - 参考 data-model.md 和 contracts/README.md

- [X] T006 [US2] Create edit page in `app/edit/page.tsx`
  - 路由：`/edit?id=<cardId>`，使用 `useSearchParams()` 读取 `id` 参数
  - 调用 `useCards()` 获取 `getCardById` 和 `editCard` 方法
  - 加载时通过 `getCardById(id)` 查找卡片，未找到则显示错误提示
  - 表单布局复用 `app/create/page.tsx` 的 UI 结构（两个 textarea + Tailwind 样式）
  - 使用 `useState` 初始化 `front` 和 `back` 为卡片当前值
  - 标题改为"编辑记忆卡片"
  - 仅保留一个"保存"按钮（不显示"开始学习"按钮）
  - 不显示卡组容量栏
  - 提交验证：front/back 不为空
  - 保存成功后 `router.push('/')` 返回首页
  - 参考 research.md R2、R3 决策，满足 FR-004、FR-005、FR-006

- [X] T007 [US2] Wire up edit navigation in `app/profile/page.tsx`
  - 导入 `useRouter` from `next/navigation`
  - 创建 `handleEdit(id: string)` 函数，调用 `router.push(\`/edit?id=\${id}\`)`
  - 将 `onEdit={handleEdit}` 传入每个 `CardListItem` 组件（替换 T003 中的占位空函数）

**Checkpoint**: 可完整执行"点击编辑 → 修改内容 → 保存 → 返回首页"流程

---

## Phase 4: User Story 3 - 编辑后重置学习状态并同步数据 (Priority: P1)

**Goal**: 内容变更的卡片自动重置为"未学习"状态，并清理学习会话中的相关数据

**Independent Test**: 编辑一张已掌握的卡片（修改内容），确认状态变为"未学习"，首页"已掌握"统计数减少

### Implementation for User Story 3

- [X] T008 [P] [US3] Add `removeCardFromSession(cardId)` function to `utils/storage.ts`
  - 读取 `SessionState` from localStorage
  - 若 session 存在且包含该 cardId，从以下字段中移除：
    - `allSessionCardIds` 数组
    - `pendingIds` 数组
    - `activeWindowIds` 数组
    - `roundRatings` 对象（删除 key）
    - `cardWorstRatings` 对象（删除 key）
    - `easyCardIds` 数组
  - 若 session 不存在或不包含该 cardId，静默返回
  - 将更新后的 SessionState 写回 localStorage
  - 参考 data-model.md SessionState 清理规则

- [X] T009 [US3] Enhance `editCard` in `hooks/useCards.ts` with change detection and status reset
  - 在保存前比较新旧 `front` 和 `back` 值（trim 后比较）
  - 若内容未变更：仅更新并返回 `true`，不触发任何重置（FR-009）
  - 若内容有变更：
    - 重置 `status` → `'good'`（与新建卡片 `INITIAL_NEW_CARD_STATUS` 一致）
    - 重置 `reviewCount` → `0`
    - 重置 `nextReviewAt` → `null`
    - 重置 `lastReviewedAt` → `null`
    - 调用 `removeCardFromSession(id)` 清理学习会话（FR-010）
  - 满足 FR-007、FR-008、FR-009、FR-010

**Checkpoint**: 编辑已学习卡片后，状态重置为"未学习"，首页统计数据自动更新

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: 边界情况处理与最终验证

- [X] T010 Handle edge cases in `app/edit/page.tsx`
  - 无 `id` 参数或无效 `id`：显示"卡片不存在"提示并提供返回链接
  - 加载状态：`useCards` 的 `isLoaded` 为 false 时显示加载提示
  - 空内容提交：显示错误 Toast 提示（与创建页面一致）
  - 保存失败（卡片已被删除）：显示错误提示

- [X] T011 Run quickstart.md verification steps
  - 依次验证 quickstart.md 中的所有场景
  - 确认时间格式、编辑流程、状态重置、无变更场景均通过

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **US1 (Phase 2)**: Depends on T001 (formatDate utility)
- **US2 (Phase 3)**: T004 depends on T002 (CardListItem already updated); T005 independent; T006 depends on T005; T007 depends on T003, T006
- **US3 (Phase 4)**: T008 independent; T009 depends on T005, T008
- **Polish (Phase 5)**: Depends on all user stories complete

### User Story Dependencies

- **US1**: Independent — can start after Setup
- **US2**: T004 depends on T002 (same file); T005/T006 can start after Setup (parallel with US1)
- **US3**: Depends on US2 T005 (`editCard` method exists)

### Parallel Opportunities

- T004 and T005 can run in parallel (different files)
- T008 can run in parallel with T004–T007 (different file: `utils/storage.ts`)

### Within Each User Story

- US1: T002 → T003 (sequential: modify CardListItem first, then integrate into profile page)
- US2: T004 ‖ T005 → T006 → T007 (T004/T005 parallel, then T006, then T007)
- US3: T008 ‖ T005(wait) → T009 (T008 parallel with others, T009 after both T005 and T008)

---

## Parallel Example: Full Feature

```text
Stream A:  T001 → T002 → T003 → T004 → T007 → T010
Stream B:            T005 → T006 ↗        ↗
Stream C:            T008 ————————→ T009 ↗
                                              → T011
```

## Implementation Strategy

- **MVP Scope**: US1（Phase 2）— 仅时间格式展示，零风险，可独立交付
- **Incremental Delivery**: US1 → US2 → US3 → Polish
- **Key Risk**: 编辑页面路由与表单预填（T006）是最复杂的单任务
- **Total Tasks**: 11
