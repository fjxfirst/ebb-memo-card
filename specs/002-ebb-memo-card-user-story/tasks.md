# Tasks: EBB Memo Card - 用户故事1

**Input**: Design documents from `/specs/002-ebb-memo-card-user-story/`
**Prerequisites**: plan.md, spec.md, data-model.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create project structure per implementation plan in `src/app/`, `src/components/`, `src/hooks/`, `src/utils/`, `src/types/`
- [ ] T002 [P] Configure ESLint and TypeScript in `eslint.config.mjs`, `tsconfig.json`
- [ ] T003 [P] Setup Tailwind CSS configuration in `tailwind.config.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Create CardStatus enum and Card interface in `src/types/card.ts`
- [ ] T005 [P] Create INTERVALS constants for review scheduling in `src/utils/constants.ts`
- [ ] T006 [P] Create useLocalStorage hook in `src/hooks/useLocalStorage.ts`
- [ ] T007 Create useCards hook for card CRUD operations in `src/hooks/useCards.ts`
- [ ] T008 Create useLearning hook for learning session state in `src/hooks/useLearning.ts`
- [ ] T009 Setup basic layout component in `src/components/common/Layout.tsx`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - 首页浏览 (Priority: P1) 🎯 MVP

**Goal**: 游客可以查看首页，了解记忆卡片功能的特点和使用教程

**Independent Test**: 游客可以在不登录的情况下访问首页，阅读介绍和教程内容，所有信息正确显示

### Implementation for User Story 1

- [ ] T010 [P] [US1] Create homepage layout in `src/app/page.tsx`
- [ ] T011 [P] [US1] Create Hero section component in `src/components/home/Hero.tsx`
- [ ] T012 [P] [US1] Create Features section component in `src/components/home/Features.tsx`
- [ ] T013 [P] [US1] Create Tutorial section component in `src/components/home/Tutorial.tsx`
- [ ] T014 [US1] Create CTA button component in `src/components/common/Button.tsx`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - 创建卡片 (Priority: P1)

**Goal**: 游客可以创建记忆卡片，包含正面（问题/提示）和背面（答案/详解）

**Independent Test**: 游客可以创建纯文本内容的卡片，保存后在个人中心看到新创建的卡片

### Implementation for User Story 2

- [ ] T015 [P] [US2] Create CardForm component in `src/components/card/CardForm.tsx`
- [ ] T016 [P] [US2] Create CardInput component for front/back text in `src/components/card/CardInput.tsx`
- [ ] T017 [US2] Create create page in `src/app/create/page.tsx`
- [ ] T018 [US2] Implement card creation validation (non-empty front/back, max lengths)
- [ ] T019 [US2] Implement card count validation against 20-card limit (A5)

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - 个人中心 (Priority: P1)

**Goal**: 游客可以在个人中心查看默认卡组和所有已创建的卡片列表

**Independent Test**: 游客可以在个人中心查看用户名"游客"、默认卡组"我的卡组"、卡片列表

### Implementation for User Story 3

- [ ] T020 [P] [US3] Create ProfileLayout component in `src/components/profile/ProfileLayout.tsx`
- [ ] T021 [P] [US3] Create CardGroupInfo component showing capacity (used/total) in `src/components/profile/CardGroupInfo.tsx`
- [ ] T022 [P] [US3] Create CardList component displaying all cards with front preview in `src/components/profile/CardList.tsx`
- [ ] T023 [US3] Create profile page in `src/app/profile/page.tsx`
- [ ] T024 [US3] Implement card deletion with confirmation dialog (FR-017)

**Checkpoint**: User Stories 1, 2, AND 3 should all work independently

---

## Phase 6: User Story 4 - 学习模式 (Priority: P1)

**Goal**: 游客可以学习卡片，翻转查看背面，根据记忆情况进行评级

**Independent Test**: 游客可以开始学习，看到卡片正面，翻转查看背面，根据记忆情况进行评级

### Implementation for User Story 4

- [ ] T025 [P] [US4] Create FlashCard component with flip animation in `src/components/learn/FlashCard.tsx`
- [ ] T026 [P] [US4] Create RatingButtons component with 4 states in `src/components/learn/RatingButtons.tsx`
- [ ] T027 [P] [US4] Create Progress indicator showing "第 X 张，共 Y 张" in `src/components/learn/Progress.tsx`
- [ ] T028 [US4] Create learn page in `src/app/learn/page.tsx`
- [ ] T029 [US4] Implement card flip animation on "显示答案" click
- [ ] T030 [US4] Implement rating action: update card status and nextReviewAt per INTERVALS
- [ ] T031 [US4] Implement learning progress tracking with currentIndex
- [ ] T032 [US4] Implement session persistence for exact position recovery (FR-016)

**Checkpoint**: User Stories 1-4 should all work independently

---

## Phase 7: User Story 5 - 容量限制 (Priority: P2)

**Goal**: 游客在达到20张卡片限制后，无法再创建新卡片，收到明确提示

**Independent Test**: 游客在达到20张卡片限制后，无法再创建新卡片，收到明确提示

### Implementation for User Story 5

- [ ] T033 [P] [US5] Implement card count check in useCards hook before creation
- [ ] T034 [US5] Display capacity indicator "已使用：X/20" in create page
- [ ] T035 [US5] Show error message "卡组容量已达上限（20张），请先删除一些卡片" when limit reached

**Checkpoint**: User Story 5 integrates with User Story 2 (creation validation)

---

## Phase 8: User Story 6 - 响应式布局 (Priority: P2)

**Goal**: 页面在手机、平板、桌面设备上都能正常显示和操作

**Independent Test**: 页面在手机(<768px)、平板(768px-1024px)、桌面(>1024px)上都能正常显示

### Implementation for User Story 6

- [ ] T036 [P] [US6] Apply responsive classes to homepage components
- [ ] T037 [P] [US6] Apply responsive classes to create page
- [ ] T038 [P] [US6] Apply responsive classes to profile page
- [ ] T039 [P] [US6] Apply responsive classes to learn page
- [ ] T040 [US6] Test touch-friendly controls on smartphone (<768px)

**Checkpoint**: All pages should be responsive across all breakpoints

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T041 [P] Add empty state handling when no cards exist
- [ ] T042 [P] Implement localStorage error handling
- [ ] T043 Add loading states and transitions
- [ ] T044 Add hover/focus states for accessibility
- [ ] T045 Run typecheck and lint validation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-8)**: All depend on Foundational phase completion
  - US1, US2, US3, US4 can proceed in parallel after Foundational (P1 stories)
  - US5, US6 depend on their related stories (US2 for capacity, all for responsive)
- **Polish (Phase 9)**: Depends on all desired user stories being complete

### User Story Dependencies

- **US1 (P1)**: Can start after Foundational - No dependencies on other stories
- **US2 (P1)**: Can start after Foundational - No dependencies on other stories
- **US3 (P1)**: Can start after Foundational - No dependencies on other stories
- **US4 (P1)**: Can start after Foundational - No dependencies on other stories
- **US5 (P2)**: Depends on US2 (creation validation)
- **US6 (P2)**: Applies to all pages

### Within Each User Story

- Core types/constants before components
- Components before pages
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel
- Once Foundational phase completes, all P1 user stories can start in parallel
- All components within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all components for User Story 1 together:
Task: "Create Hero section component in src/components/home/Hero.tsx"
Task: "Create Features section component in src/components/home/Features.tsx"
Task: "Create Tutorial section component in src/components/home/Tutorial.tsx"
Task: "Create CTA button component in src/components/common/Button.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add US1 → Test independently → Deploy/Demo (MVP!)
3. Add US2 → Test independently → Deploy/Demo
4. Add US3 → Test independently → Deploy/Demo
5. Add US4 → Test independently → Deploy/Demo (core learning loop complete)
6. Add US5 (capacity) → Deploy/Demo
7. Add US6 (responsive) → Deploy/Demo
8. Polish → Final release

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (homepage)
   - Developer B: User Story 2 (create card)
   - Developer C: User Story 3 (profile)
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence

---

## Summary

| Metric | Value |
|--------|-------|
| Total Tasks | 45 |
| Setup Phase | 3 |
| Foundational Phase | 6 |
| User Story 1 (P1) | 5 |
| User Story 2 (P1) | 5 |
| User Story 3 (P1) | 5 |
| User Story 4 (P1) | 8 |
| User Story 5 (P2) | 3 |
| User Story 6 (P2) | 5 |
| Polish Phase | 5 |

**Suggested MVP Scope**: Phase 1 + Phase 2 + Phase 3 (User Story 1)
**Recommended Next Step**: `/speckit.checklist` after completing US1