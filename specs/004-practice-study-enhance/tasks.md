# Tasks: 练习入口与学习界面操作增强

**Input**: Design documents from `/specs/004-practice-study-enhance/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Verify project structure and dependencies

- [X] T001 Verify project structure matches plan.md in app/, components/, hooks/, types/, utils/
- [X] T002 Verify existing dependencies (next@16.2.6, react@19.2.4, lucide-react, tailwindcss)

---

## Phase 2: Foundational (公共组件抽取)

**Purpose**: Extract shared components used by multiple user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T003 [P] Create ConfirmDialog component in components/ConfirmDialog.tsx (抽取自 profile/page.tsx)
- [X] T004 [P] Create StudyCardActions component in components/StudyCardActions.tsx (学习界面编辑/删除按钮)

---

## Phase 3: User Story 1 - 做练习入口启动定向学习 (Priority: P1) 🎯 MVP

**Goal**: 在个人中心卡片列表旁增加"做练习"入口，筛选已学习卡片启动定向复习会话

**Independent Test**: 在卡片列表中确保有已学习过的卡片，点击"做练习"，验证跳转到学习界面且仅包含非"未学习"的卡片

### Implementation for User Story 1

- [X] T005 [US1] Add startPracticeSession() method in hooks/useStudy.ts
- [X] T006 [US1] Add "做练习" button handler in app/profile/page.tsx (筛选 reviewCount > 0 的卡片)
- [X] T007 [US1] Handle no-practiceable-cards scenario (提示"没有可练习的卡片")
- [X] T008 [US1] Handle empty card list scenario (按钮不可见/禁用)

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - 学习界面编辑当前卡片 (Priority: P1)

**Goal**: 在学习界面翻转卡片右上方增加"编辑"按钮，功能与卡片列表一致

**Independent Test**: 在学习界面点击"编辑"按钮，验证跳转到编辑页面并预填当前卡片内容，保存后返回学习界面

### Implementation for User Story 2

- [X] T009 [US2] Add StudyCardActions to app/study/page.tsx with edit handler
- [X] T010 [US2] Modify app/edit/page.tsx to support from=study URL parameter for return navigation
- [X] T011 [US2] Implement return to /study when from=study after save
- [X] T012 [US3] Add delete handler in StudyCardActions to app/study/page.tsx
- [X] T013 [US3] Integrate ConfirmDialog in app/study/page.tsx for delete confirmation
- [X] T014 [US3] Handle session completion when last card is deleted (已有 removeCardFromSession 处理)

**Checkpoint**: At this point, User Stories 1, 2, AND 3 should all work independently

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Integration and UI polish

- [X] T015 [P] Verify buttons do not flip with card animation (FR-011) - StudyCardActions 位于卡片外部容器
- [X] T016 [P] Verify edit/delete button styling matches CardListItem (FR-006) - 使用相同 Pencil/Trash2 图标
- [X] T017 Run quickstart.md validation steps for all three user stories

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P1)**: Can start after Foundational (Phase 2) - Can run in parallel with US1 (different files)
- **User Story 3 (P2)**: Can start after Foundational (Phase 2) - Can run in parallel with US1/US2

### Within Each User Story

- Foundational components before user story implementation
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- T003 and T004 can run in parallel (different component files)
- US1, US2, US3 can run in parallel after Phase 2 (different page files)
- T015 and T016 can run in parallel

---

## Parallel Example: Phase 2

```bash
# Launch both foundational components in parallel:
Task: "Create ConfirmDialog component in components/ConfirmDialog.tsx"
Task: "Create StudyCardActions component in components/StudyCardActions.tsx"
```

---

## Parallel Example: User Stories

```bash
# After Phase 2 completes, all three user stories can proceed in parallel:
# US1: 做练习入口
Task: "Add startPracticeSession() method in hooks/useStudy.ts"
Task: "Add 做练习 button handler in app/profile/page.tsx"

# US2: 学习界面编辑
Task: "Add StudyCardActions to app/study/page.tsx with edit handler"
Task: "Modify app/edit/page.tsx to support from=study parameter"

# US3: 学习界面删除
Task: "Add delete handler in StudyCardActions to app/study/page.tsx"
Task: "Integrate ConfirmDialog in app/study/page.tsx"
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
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Polish phase → Final validation

---

## Key Files Summary

| 文件 | 改动 | 阶段 |
|------|------|------|
| `components/ConfirmDialog.tsx` | 新建 - 公共删除确认组件 | Phase 2 |
| `components/StudyCardActions.tsx` | 新建 - 学习界面操作按钮 | Phase 2 |
| `hooks/useStudy.ts` | 修改 - 添加 startPracticeSession() | US1 |
| `app/profile/page.tsx` | 修改 - 做练习按钮，引用 ConfirmDialog | US1 |
| `app/study/page.tsx` | 修改 - 添加编辑/删除按钮，引用 ConfirmDialog | US2, US3 |
| `app/edit/page.tsx` | 修改 - 支持 from=study 参数 | US2 |

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- No automated tests in this project - manual testing per quickstart.md
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence