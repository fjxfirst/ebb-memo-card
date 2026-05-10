# Feature Specification: EBB Memo Card

**Feature Branch**: `001-ebb-memo-card`
**Created**: 2026-05-10
**Status**: Draft
**Input**: "构建一个艾宾浩斯记忆卡片功能的工具网站。\n1. 支持**文本 / 图片 / 音频**多媒介卡片录入 → 学习记忆模式 → 按「陌生 / 模糊 / 掌握」分级 → 自动按艾宾浩斯间隔安排复习 → 循环刷题直到全部卡片标记为掌握\n2. 响应式页面，可以在不同尺寸的终端设备上完美呈现。"

## User Scenarios & Testing

### User Story 1 - Card Creation and Management (Priority: P1)

As a user, I want to create memory cards with text, images, or audio content so that I can build my personalized study material library.

**Why this priority**: Without cards, nothing else works. Core feature for building study content.

**Independent Test**: Can be fully tested by creating cards with all three media types, editing them, and deleting them - delivers a functional card library.

**Acceptance Scenarios**:

1. **Given** I am on the card creation screen, **When** I enter text content and save, **Then** I see the card in my library with correct text displayed.
2. **Given** I am on the card creation screen, **When** I upload an image and save, **Then** the image is stored and displayed correctly on the card.
3. **Given** I am on the card creation screen, **When** I record or upload audio and save, **Then** the audio plays back correctly on the card.
4. **Given** I have existing cards, **When** I edit a card, **Then** the changes are persisted.
5. **Given** I have existing cards, **When** I delete a card, **Then** the card is removed from my library.

---

### User Story 2 - Study Session (Priority: P1)

As a user, I want to enter a study session and review cards so that I can learn and memorize the content.

**Why this priority**: The core learning loop - users need to actually study cards.

**Independent Test**: Can be fully tested by starting a study session, being shown cards, and completing the session - delivers the core learning experience.

**Acceptance Scenarios**:

1. **Given** I have cards in my library, **When** I start a study session, **Then** I am shown cards that are due for review based on the Ebbinghaus schedule.
2. **Given** I am viewing a card in study mode, **When** I reveal the answer, **Then** the full card content including answer is displayed.
3. **Given** I am viewing a card in study mode, **When** I rate myself as "陌生" (Unfamiliar), **Then** the card is scheduled for imminent re-review.
4. **Given** I am viewing a card in study mode, **When** I rate myself as "模糊" (Fuzzy), **Then** the card is scheduled for review within a medium interval.
5. **Given** I am viewing a card in study mode, **When** I rate myself as "掌握" (Mastered), **Then** the card is scheduled for a longer interval.

---

### User Story 3 - Mastery Progress (Priority: P2)

As a user, I want to track my progress toward mastering all cards so that I can see my learning achievement.

**Why this priority**: Provides motivation and feedback on learning progress.

**Independent Test**: Can be fully tested by studying cards until some are marked mastered and checking the progress indicator.

**Acceptance Scenarios**:

1. **Given** I am in a study session, **When** I rate a card, **Then** my session progress is updated (e.g., "3 of 10 cards reviewed").
2. **Given** I have mastered some cards, **When** I view my library, **Then** I can see which cards are mastered vs. still learning.
3. **Given** I have mastered all cards in my library, **When** I start a study session, **Then** I am informed that all cards are mastered and no review is needed.

---

### User Story 4 - Responsive Experience (Priority: P2)

As a user, I want the application to display well on any device size so that I can study on my phone, tablet, or computer.

**Why this priority**: Ensures accessibility across devices - study tools need to work anywhere.

**Independent Test**: Can be fully tested by accessing the application from devices of different screen sizes and verifying layout adapts correctly.

**Acceptance Scenarios**:

1. **Given** I am using a smartphone, **When** I access the application, **Then** the layout adapts to fit the narrow screen with readable text and touch-friendly controls.
2. **Given** I am using a tablet, **When** I access the application, **Then** the layout uses the medium screen efficiently with appropriate spacing.
3. **Given** I am using a desktop computer, **When** I access the application, **Then** the layout uses the wide screen with comfortable reading widths.

---

### Edge Cases

- What happens when there are no cards in the library? Show empty state with guidance to create first card.
- What happens when all cards in a session are rated "掌握" (Mastered)? End session and show completion message.
- What happens if audio fails to load during study? Show error message and allow skip or retry.
- What happens when user tries to create a card with no content? Validate and show error message.
- What happens when user tries to rate a card without seeing the answer first? Prevent rating until answer is revealed.

## Requirements

### Functional Requirements

- **FR-001**: System MUST allow users to create cards with text content
- **FR-002**: System MUST allow users to create cards with image content (upload from device)
- **FR-003**: System MUST allow users to create cards with audio content (record or upload from device)
- **FR-004**: System MUST allow users to edit existing cards
- **FR-005**: System MUST allow users to delete cards
- **FR-006**: System MUST provide a study mode where cards due for review are presented one at a time
- **FR-007**: System MUST allow users to reveal the answer on a card during study
- **FR-008**: System MUST allow users to rate cards as "陌生 / 模糊 / 掌握" after seeing the answer
- **FR-009**: System MUST schedule the next review based on Ebbinghaus intervals: shorter for "陌生", medium for "模糊", longer for "掌握"
- **FR-010**: System MUST present cards in a loop until all due cards are reviewed in the session
- **FR-011**: System MUST show mastery progress indicating how many cards are mastered vs. still learning
- **FR-012**: System MUST adapt layout responsively for mobile, tablet, and desktop screen sizes

### Key Entities

- **Card**: Represents a memory card with content (text, image, audio) and metadata (created date, next review date, mastery level)
- **StudySession**: Represents a single study session with cards reviewed and ratings given
- **User**: Represents the study user (for future multi-user support - single user in v1)

## Success Criteria

### Measurable Outcomes

- **SC-001**: Users can create a card with text, image, or audio content in under 2 minutes
- **SC-002**: Study session displays cards in an easy-to-read format on all device sizes (verified via responsive layout check)
- **SC-003**: Cards rated "陌生" appear again within 1 day
- **SC-004**: Cards rated "模糊" appear again within 3 days
- **SC-005**: Cards rated "掌握" appear again within 7 days or longer
- **SC-006**: Progress indicator accurately shows percentage of mastered cards
- **SC-007**: Users can complete a full study session (review all due cards) without experiencing errors or crashes

## Assumptions

- **A1**: Audio recording will use browser's native MediaRecorder API
- **A2**: Image upload will accept common formats: JPG, PNG, GIF, WebP
- **A3**: Audio upload will accept common formats: MP3, WAV, OGG, WebM
- **A4**: Ebbinghaus intervals are based on standard forgetting curve: ~20min, 1day, 2days, 4days, 7days, 15days, 30days (adjusted by self-rating)
- **A5**: Single user mode - no authentication required for v1
- **A6**: All data stored locally in browser (localStorage/IndexedDB) - no backend for v1
- **A7**: Study session ends when all due cards have been reviewed at least once