# Tasks: EBB Memo Card - 用户故事1

**Input**: Design documents from `/specs/002-ebb-memo-card-user-story/`
**Prerequisites**: `plan.md` (required), `spec.md` (required), `research.md`, `data-model.md`, `quickstart.md`, `contracts/`

**Tests**: 本规格未显式要求 TDD/自动化测试先行，本任务清单以实现与手工验收为主。

**Organization**: 任务按用户故事分组，确保每个故事可独立实现与验证。

## Format: `[ID] [P?] [Story] Description`

- **[P]**: 可并行（不同文件、无前置依赖冲突）
- **[Story]**: 仅用户故事阶段使用（`[US1]` ... `[US6]`）
- 每条任务描述必须包含明确文件路径

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: 为新学习会话规则建立共享类型与纯函数基础

- [X] T001 定义四态学习模型与会话扩展类型到 `types/index.ts`
- [X] T002 [P] 补充学习间隔与评级优先级工具函数到 `utils/ebbinghaus.ts`
- [X] T003 [P] 新增窗口会话纯函数（窗口初始化/轮次重排/补卡）到 `utils/studySession.ts`
- [X] T004 [P] 更新存储键与会话状态注释约定到 `utils/storage.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: 完成所有用户故事共享的卡片选择、状态迁移与会话持久化基础能力

**⚠️ CRITICAL**: 本阶段完成前，不开始任一用户故事实现

- [X] T005 重构卡片仓储与选择器（今日待复习/新建未学习）到 `hooks/useCards.ts`
- [X] T006 [P] 实现旧会话状态到新窗口会话结构的迁移逻辑到 `hooks/useStudy.ts`
- [X] T007 [P] 重构会话持久化读写与中断恢复字段到 `hooks/useStudy.ts`
- [X] T008 对齐会话/卡片类型引用与导出到 `types/index.ts` 和 `hooks/useStudy.ts`
- [X] T009 补充会话状态兜底清理逻辑到 `hooks/useStudy.ts` 和 `utils/storage.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - 首页浏览 (Priority: P1) 🎯 MVP

**Goal**: 游客在首页理解新版学习机制（四评级 + 单次会话达成规则）并进入创建流程

**Independent Test**: 游客打开首页可看到功能介绍与教程，点击入口可进入创建页

### Implementation for User Story 1

- [X] T010 [US1] 更新首页学习说明文案（四评级与会话完成条件）到 `app/page.tsx`
- [X] T011 [US1] 校正首页学习入口文案与路由一致性到 `app/page.tsx`
- [X] T012 [US1] 对齐首页教程步骤与当前学习页交互术语到 `app/page.tsx`

**Checkpoint**: User Story 1 可独立演示与验收

---

## Phase 4: User Story 2 - 创建卡片 (Priority: P1)

**Goal**: 游客可创建卡片并被正确纳入“今日会话候选集合（新建未学习）”

**Independent Test**: 创建卡片成功后，在个人中心可见，并可进入学习会话

### Implementation for User Story 2

- [X] T013 [US2] 更新新建卡片初始学习字段（用于识别“新建未学习”）到 `hooks/useCards.ts`
- [X] T014 [US2] 对齐创建页提交/继续创建流程与会话数据准备到 `app/create/page.tsx`
- [X] T015 [US2] 对齐卡片表单校验提示与按钮态到 `components/CardForm.tsx`
- [X] T016 [US2] 补充创建成功后的学习入口行为到 `app/create/page.tsx`

**Checkpoint**: User Story 2 可独立验收，不依赖其他页面改动

---

## Phase 5: User Story 3 - 个人中心 (Priority: P1)

**Goal**: 个人中心展示“今日待复习数量”并与会话选卡规则一致

**Independent Test**: 个人中心可显示游客信息、卡组统计、卡片列表与今日待复习数量

### Implementation for User Story 3

- [X] T017 [US3] 新增“今日待复习数量”统计选择器到 `hooks/useCardGroup.ts`
- [X] T018 [US3] 更新个人中心统计面板展示今日待复习数量到 `app/profile/page.tsx`
- [X] T019 [US3] 更新卡片项展示状态与下次复习信息到 `components/CardListItem.tsx`
- [X] T020 [US3] 保持删除确认与统计刷新一致到 `components/CardListItem.tsx` 和 `app/profile/page.tsx`

**Checkpoint**: User Story 3 可独立验收，统计口径与学习会话一致

---

## Phase 6: User Story 4 - 学习模式 (Priority: P1)

**Goal**: 实现单次学习会话窗口机制（m=5）、按轮重排、补卡与“全部简单才完成”

**Independent Test**: 学习页可按窗口轮次运行，满足 FR-018 ~ FR-023 的完整行为

### Implementation for User Story 4

- [X] T021 [US4] 实现会话初始集合构建（今日待复习优先 + 新建未学习）到 `hooks/useStudy.ts`
- [X] T022 [US4] 实现固定窗口 m=5（n<5 时 m=n）的队列初始化到 `hooks/useStudy.ts`
- [X] T023 [US4] 实现单卡多次评级的最差表现聚合到 `hooks/useStudy.ts`
- [X] T024 [US4] 接入轮次结束后按“忘记>困难>良好”重排到 `hooks/useStudy.ts` 和 `utils/studySession.ts`
- [X] T025 [US4] 实现“简单”移出后从未入窗集合按顺序补卡到 `hooks/useStudy.ts`
- [X] T026 [US4] 实现卡片退出会话时按最差评级计算下次复习时间到 `hooks/useStudy.ts` 和 `hooks/useCards.ts`
- [X] T027 [US4] 更新评级按钮文案与顺序（忘记/困难/良好/简单）到 `components/RatingButtons.tsx`
- [X] T028 [US4] 更新学习进度组件以展示窗口轮次信息到 `components/Progress.tsx`
- [X] T029 [US4] 更新学习页流程（翻卡、评分、轮次切换）到 `app/study/page.tsx`
- [X] T030 [US4] 实现“仅全部卡片至少一次简单才完成”到 `hooks/useStudy.ts` 和 `app/study/page.tsx`
- [X] T031 [US4] 补齐中断恢复所需的完整会话快照字段到 `hooks/useStudy.ts`

**Checkpoint**: User Story 4 可独立验收，单次学习会话规则闭环完成

---

## Phase 7: User Story 5 - 容量限制 (Priority: P2)

**Goal**: 20 张容量限制在创建流程中持续生效并给出清晰反馈

**Independent Test**: 达到 20 张后无法再创建，删除后可恢复创建

### Implementation for User Story 5

- [X] T032 [US5] 加固创建上限校验（含继续创建分支）到 `hooks/useCards.ts`
- [X] T033 [US5] 更新创建页容量提示与禁用态到 `app/create/page.tsx`
- [X] T034 [US5] 对齐容量错误文案与跳转引导到 `app/create/page.tsx`

**Checkpoint**: User Story 5 可独立验收，且不破坏 US2

---

## Phase 8: User Story 6 - 响应式布局 (Priority: P2)

**Goal**: 新学习交互在手机/平板/桌面下均可稳定操作

**Independent Test**: 各页面在 <768、768-1024、>1024 下布局与交互可用

### Implementation for User Story 6

- [X] T035 [US6] 调整学习页响应式布局与按钮触达尺寸到 `app/study/page.tsx`
- [X] T036 [P] [US6] 调整学习卡片在窄屏下的显示与翻转区域到 `components/StudyCard.tsx`
- [X] T037 [P] [US6] 调整评级按钮在移动端的排版与点击区域到 `components/RatingButtons.tsx`
- [X] T038 [P] [US6] 调整创建页与个人中心关键区块响应式间距到 `app/create/page.tsx` 和 `app/profile/page.tsx`

**Checkpoint**: User Story 6 可独立验收，核心流程触屏友好

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: 跨故事一致性、文档同步与验收留痕

- [X] T039 [P] 同步数据模型文档（四态 + 窗口会话字段）到 `specs/002-ebb-memo-card-user-story/data-model.md`
- [X] T040 [P] 同步快速上手文档的真实目录与命令到 `specs/002-ebb-memo-card-user-story/quickstart.md`
- [X] T041 [P] 补充学习流验收清单（FR-018~FR-023）到 `specs/002-ebb-memo-card-user-story/checklists/learning-flow.md`
- [X] T042 记录实现后手工验收结果与已知限制到 `specs/002-ebb-memo-card-user-story/tasks.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: 无依赖，可立即开始
- **Phase 2 (Foundational)**: 依赖 Phase 1，阻塞全部用户故事
- **Phase 3-8 (User Stories)**: 均依赖 Phase 2 完成
- **Phase 9 (Polish)**: 依赖目标用户故事完成

### User Story Dependencies

- **US1**: 仅依赖 Foundational
- **US2**: 仅依赖 Foundational
- **US3**: 依赖 Foundational，建议在 US2 后执行以便有真实数据验证
- **US4**: 依赖 Foundational，建议在 US2 后执行
- **US5**: 依赖 US2
- **US6**: 依赖 US1~US4 基础页面稳定后执行

### Recommended Completion Order

1. Phase 1 → Phase 2
2. US1（MVP 页面入口）
3. US2（卡片创建）
4. US4（学习会话核心规则）
5. US3（统计对齐）
6. US5 → US6
7. Phase 9（文档与验收）

---

## Parallel Opportunities

- **Setup**: `T002` 与 `T003`、`T004` 可并行
- **Foundational**: `T006` 与 `T007` 可并行
- **US6**: `T036`、`T037`、`T038` 可并行
- **Polish**: `T039`、`T040`、`T041` 可并行

---

## Parallel Example: User Story 1

```bash
Task: "T010 [US1] 更新首页学习说明文案到 app/page.tsx"
Task: "T011 [US1] 校正首页学习入口文案与路由一致性到 app/page.tsx"
Task: "T012 [US1] 对齐首页教程步骤与学习术语到 app/page.tsx"
```

## Parallel Example: User Story 2

```bash
Task: "T013 [US2] 更新新建卡片初始学习字段到 hooks/useCards.ts"
Task: "T015 [US2] 对齐卡片表单校验提示与按钮态到 components/CardForm.tsx"
```

## Parallel Example: User Story 3

```bash
Task: "T017 [US3] 新增今日待复习统计选择器到 hooks/useCardGroup.ts"
Task: "T019 [US3] 更新卡片项状态与下次复习显示到 components/CardListItem.tsx"
```

## Parallel Example: User Story 4

```bash
Task: "T024 [US4] 接入轮次重排到 hooks/useStudy.ts 和 utils/studySession.ts"
Task: "T027 [US4] 更新评级按钮文案与顺序到 components/RatingButtons.tsx"
Task: "T028 [US4] 更新学习进度组件到 components/Progress.tsx"
```

## Parallel Example: User Story 5

```bash
Task: "T032 [US5] 加固创建上限校验到 hooks/useCards.ts"
Task: "T033 [US5] 更新容量提示与禁用态到 app/create/page.tsx"
```

## Parallel Example: User Story 6

```bash
Task: "T036 [US6] 调整 StudyCard 窄屏布局到 components/StudyCard.tsx"
Task: "T037 [US6] 调整评级按钮移动端排版到 components/RatingButtons.tsx"
Task: "T038 [US6] 调整 create/profile 响应式间距到 app/create/page.tsx 和 app/profile/page.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. 完成 Phase 1 + Phase 2
2. 完成 US1（Phase 3）
3. 独立验收 US1 后再进入后续故事

### Incremental Delivery

1. 完成 Setup + Foundational
2. 交付 US1（入口与认知）
3. 交付 US2（创建）
4. 交付 US4（学习核心规则）
5. 交付 US3（统计一致性）
6. 交付 US5/US6（约束与体验）
7. 完成 Polish 文档与验收

### Parallel Team Strategy

1. 全员完成 Phase 1 + Phase 2
2. 开发者 A: US2 + US5
3. 开发者 B: US4
4. 开发者 C: US1 + US3 + US6

---

## Notes

- `[P]` 仅表示文件级无冲突并行，不代表无业务依赖
- 每个用户故事均提供独立验收标准
- 本任务清单已对齐真实目录：`app/`、`components/`、`hooks/`、`utils/`、`types/`
- 避免将长期复习间隔逻辑与单次会话重排逻辑耦合在同一函数中

---

## Post-Implementation Manual Validation (T042)

- 日期：2026-05-12
- 覆盖范围：US5（T032~T034）、US6（T035~T038）与 Polish（T039~T041）
- 验证命令：`npm run lint`
- 结果：通过（无 ESLint 报错）

### 手工验收记录

1. 创建页在容量达到 20 张时，表单隐藏并展示引导至个人中心的提示。
2. 接近上限时会显示剩余容量提示；提交失败时会显示容量相关错误文案。
3. 学习页在手机/平板下的标题、卡片区与“显示答案”按钮间距和点击高度满足触屏操作。
4. 评级按钮在移动端改为 2x2 栅格，点击区域提升并保留四评级语义。
5. 个人中心统计区与操作入口在小屏下按单列展开，避免挤压。

### 已知限制

- 当前验收以 lint + 手工 UI 验证为主，尚未补充自动化 E2E 用例。

