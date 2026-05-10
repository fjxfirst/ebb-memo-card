---

description: "Task list for EBB Memo Card - 用户故事1"
---

# Tasks: EBB Memo Card - 用户故事1

**Input**: Design documents from `/specs/002-ebb-memo-card-user-story/`
**Prerequisites**: plan.md, spec.md, data-model.md, research.md, quickstart.md

**Tests**: Tests are NOT included - feature specification does not explicitly request tests.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Next.js App Router**: `app/`, `components/`, `hooks/`, `types/`, `utils/`
- Paths shown below follow the project structure from plan.md

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create TypeScript type definitions in types/index.ts for Card, CardGroup, User, StudyProgress entities
- [X] T002 [P] Configure Tailwind CSS responsive breakpoints in tailwind.config.ts (sm: 768px, md: 1024px)
- [X] T003 [P] Configure ESLint and TypeScript strict mode in next.config.ts

**Checkpoint**: Project structure ready for development

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T004 Create storage utility in utils/storage.ts with localStorage get/set/remove functions
- [X] T005 [P] Create UUID generator utility in utils/uuid.ts
- [X] T006 Create Ebbinghaus interval calculator in utils/ebbinghaus.ts with interval logic: 陌生(1天), 模糊(3天), 掌握(7天)
- [X] T007 Create useStorage custom hook in hooks/useStorage.ts for localStorage operations
- [X] T008 [P] Create useCards custom hook in hooks/useCards.ts for Card CRUD operations (create, read, update, delete)
- [X] T009 Create useStudy custom hook in hooks/useStudy.ts for study session management and progress tracking
- [X] T010 Create useCardGroup custom hook in hooks/useCardGroup.ts for CardGroup management with 20-card capacity limit

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - 首页浏览 (Priority: P1) 🎯 MVP

**Goal**: 游客可以在不登录的情况下访问首页，阅读功能介绍和使用教程

**Independent Test**: 游客访问首页，可以看到功能介绍和教程，点击引导入口进入创建卡片页面

### Implementation

- [X] T011 [P] [US1] Create homepage layout in app/page.tsx with hero section, feature introduction, and usage tutorial
- [X] T012 [US1] Add navigation component with "创建卡片" button linking to /create page
- [X] T013 [US1] Add responsive styling with Tailwind for mobile/tablet/desktop views

**Checkpoint**: 首页可以正常访问，游客可以浏览功能介绍并点击引导入口

---

## Phase 4: User Story 2 - 创建卡片 (Priority: P1)

**Goal**: 游客可以创建纯文本记忆卡片，包含正面和背面内容

**Independent Test**: 游客创建卡片后，可以在个人中心看到新创建的卡片

### Implementation

- [X] T014 [P] [US2] Create CardForm component in components/CardForm.tsx with front/back text inputs
- [X] T015 [US2] Add input validation: front (non-empty, max 1000 chars), back (non-empty, max 2000 chars)
- [X] T016 [US2] Create create page at app/create/page.tsx with CardForm and "继续创建"/"开始学习" buttons
- [X] T017 [US2] Integrate useCards hook for saving cards to localStorage
- [X] T018 [US2] Display card count in create page (e.g., "已使用：12/20")

**Checkpoint**: 游客可以成功创建卡片，并选择继续创建或开始学习

---

## Phase 5: User Story 3 - 个人中心 (Priority: P1)

**Goal**: 游客可以在个人中心查看卡组和卡片列表

**Independent Test**: 游客进入个人中心，可以看到用户名"游客"、卡组名称、卡片数量和列表

### Implementation

- [X] T019 [P] [US3] Create CardListItem component in components/CardListItem.tsx for displaying card preview
- [X] T020 [US3] Create profile page at app/profile/page.tsx showing user name, card group info, and card list
- [X] T021 [US3] Add card deletion with confirmation dialog (FR-017)
- [X] T022 [US3] Display mastered count vs total count for the card group

**Checkpoint**: 个人中心可以正确显示卡组和卡片信息，游客可以删除卡片

---

## Phase 6: User Story 4 - 学习模式 (Priority: P1)

**Goal**: 游客可以进行学习，查看卡片正面、翻转查看背面、根据记忆情况评级

**Independent Test**: 游客开始学习，看到卡片正面，翻转查看背面，选择评级，系统安排下次复习时间

### Implementation

- [X] T023 [P] [US4] Create StudyCard component in components/StudyCard.tsx with front/back flip animation
- [X] T024 [US4] Create RatingButtons component in components/RatingButtons.tsx with 陌生/模糊/掌握 buttons
- [X] T025 [US4] Create Progress component in components/Progress.tsx showing "第 X 张，共 Y 张" and mastered count
- [X] T026 [US4] Create study page at app/study/page.tsx integrating StudyCard, RatingButtons, Progress
- [X] T027 [US4] Implement card flip animation on "显示答案" button click
- [X] T028 [US4] Apply Ebbinghaus interval calculator when rating is selected
- [X] T029 [US4] Implement study progress tracking and "今日学习完成" state
- [X] T030 [US4] Save study session state to localStorage for interrupt recovery (FR-016)

**Checkpoint**: 学习模式完整可用，游客可以完成完整的学习流程

---

## Phase 7: User Story 5 - 容量限制 (Priority: P2)

**Goal**: 游客创建的卡片受卡组容量限制（20张），超出时禁止创建

**Independent Test**: 游客在达到20张后，无法再创建新卡片，收到明确提示

### Implementation

- [X] T031 [US5] Add capacity check in useCards hook before creating new card
- [X] T032 [US5] Display capacity warning when at 20 cards in create page
- [X] T033 [US5] Block card creation and show error message when capacity is full

**Checkpoint**: 容量限制功能正确，超出20张时阻止创建

---

## Phase 8: User Story 6 - 响应式布局 (Priority: P2)

**Goal**: 页面在手机、平板、桌面设备上都能正常显示

**Independent Test**: 使用不同尺寸设备访问时，布局正确适配

### Implementation

- [X] T034 [P] [US6] Apply Tailwind responsive classes to all page layouts (mobile-first approach)
- [X] T035 [US6] Ensure touch-friendly controls on mobile (< 768px)
- [X] T036 [US6] Optimize spacing and typography for tablet (768px-1024px)
- [X] T037 [US6] Ensure comfortable reading width on desktop (> 1024px)

**Checkpoint**: 所有页面在手机、平板、桌面浏览器上都能正常显示

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T038 [P] Add empty state UI for when no cards exist (first-time user guidance)
- [X] T039 [P] Add loading states and error handling for localStorage operations
- [X] T040 Add final responsive layout verification
- [X] T041 Run quickstart.md validation to verify all features work

**Checkpoint**: 整体功能完善，可以进行最终验证

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-8)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2)
- **Polish (Phase 9)**: Depends on all user stories being complete

### User Story Dependencies

- **US1 (P1)**: Can start after Foundational - No dependencies on other stories
- **US2 (P1)**: Can start after Foundational - No dependencies on other stories
- **US3 (P1)**: Can start after Foundational - No dependencies on other stories
- **US4 (P1)**: Can start after Foundational - No dependencies on other stories
- **US5 (P2)**: Can start after Foundational - No dependencies on other stories
- **US6 (P2)**: Can start after Foundational - No dependencies on other stories

### Within Each User Story

- Core types and hooks before UI components
- UI components before page integration
- Page integration before polish

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel
- All user story phases can be developed in parallel by different team members

---

## Parallel Example: User Story 2

```bash
# These tasks can run in parallel (different files):
Task: "Create CardForm component in components/CardForm.tsx"
Task: "Create useCards hook in hooks/useCards.ts"

# After parallel tasks complete:
Task: "Create create page at app/create/page.tsx integrating CardForm"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 (首页浏览)
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add US1 (首页浏览) → Test independently → Deploy/Demo
3. Add US2 (创建卡片) → Test independently → Deploy/Demo
4. Add US3 (个人中心) → Test independently → Deploy/Demo
5. Add US4 (学习模式) → Test independently → Deploy/Demo (核心功能完成!)
6. Add US5 (容量限制) → Test independently → Deploy/Demo
7. Add US6 (响应式布局) → Test independently → Deploy/Demo
8. Polish → Final release

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence