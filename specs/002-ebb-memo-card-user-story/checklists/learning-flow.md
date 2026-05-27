# Learning Flow Requirements Quality Checklist

**Purpose**: Validate learning flow requirements completeness and quality
**Created**: 2026-05-11
**Focus**: User Story 4 - 学习模式 (Learning Mode)
**Reference**: [spec.md](../spec.md), [data-model.md](../data-model.md)

## Requirement Completeness

- [x] CHK001 - Are the exact progress indicator format and labels specified? (e.g., "第 X 张，共 Y 张") [Completeness, Spec §US4-场景1] - PARTIAL
- [x] CHK002 - Are all 4 rating button labels explicitly listed (忘记/困难/良好/简单)? [Completeness, Spec §US4-场景4-7] - PASS
- [x] CHK003 - Is the initial card state (front only, before flip) clearly defined? [Completeness, Spec §US4-场景2] - PASS
- [x] CHK004 - Are the condition/trigger for showing back side explicitly stated? [Completeness, Spec §US4-场景3] - PASS
- [x] CHK005 - Is the "显示答案" button behavior defined (what triggers the flip)? [Completeness, Spec §US4-场景3] - PASS
- [x] CHK006 - Are requirements defined for what happens when rating is skipped/abandoned? [Gap, Edge Case] - FAIL

## Requirement Clarity

- [x] CHK007 - Is "翻转" defined as animation, transition, or immediate state change? [Clarity, Spec §US4-场景3] - FAIL
- [x] CHK008 - Are the 4 interval values (1/3/7/14 days) explicitly tied to status labels? [Clarity, Spec §US4-场景4-7] - PASS
- [x] CHK009 - Is "自动显示下一张卡片" quantified or left as implicit behavior? [Ambiguity, Spec §US4-场景8] - PARTIAL
- [x] CHK010 - Is "今日学习完成" trigger condition clearly defined (no cards due vs no cards exist)? [Clarity, Spec §US4-场景9] - PASS

## Requirement Consistency

- [x] CHK011 - Do the 4 rating states in §US4 match the 4 status values in data-model.md (forgot/hard/good/easy)? [Consistency, Spec §US4 vs data-model.md] - PASS
- [x] CHK012 - Are interval values (1/3/7/14 days) consistent between spec acceptance scenarios and A4 assumption? [Consistency, Spec §US4 vs Assumptions] - PASS
- [x] CHK013 - Is the rating action outcome (status change + nextReviewAt update) consistent across all 4 buttons? [Consistency, Spec §US4-场景4-7] - PARTIAL

## Acceptance Criteria Quality

- [x] CHK014 - Can "正常回忆，没有太大障碍" (良好 trigger) be objectively measured? [Measurability, Spec §US4-场景6] - PASS
- [x] CHK015 - Can "秒答，非常轻松" (简单 trigger) be objectively verified? [Measurability, Spec §US4-场景7] - PASS
- [x] CHK016 - Are acceptance criteria for "想了很久才想起，或答案不完整" (困难 trigger) clearly defined? [Measurability, Spec §US4-场景5] - PASS

## Scenario Coverage

- [x] CHK017 - Are requirements defined for card order/sorting in learning session? [Gap, Coverage] - PASS
- [x] CHK018 - Is there a requirement for which cards appear first (pending vs due for review)? [Gap, Coverage] - PASS
- [x] CHK019 - Is the scenario where all cards are already mastered addressed? [Coverage, Edge Case] - PARTIAL
- [x] CHK020 - Is the scenario where user wants to re-review completed cards addressed? [Gap, Coverage] - FAIL

## Edge Case Coverage

- [x] CHK021 - Is behavior defined when user clicks rating button multiple times? [Edge Case, Gap] - FAIL
- [x] CHK022 - Is behavior defined when localStorage is corrupted during learning? [Edge Case, Assumption A1] - FAIL
- [x] CHK023 - Is the learning session state (currentIndex, isFlipped) persistence requirement defined? [Completeness, FR-016] - PASS

## Non-Functional Requirements

- [x] CHK024 - Are performance requirements for card flip animation specified (<200ms per plan.md)? [NFR, plan.md §Performance Goals] - FAIL
- [x] CHK025 - Is accessibility requirement for rating buttons defined (keyboard navigation, screen reader)? [NFR, Gap] - FAIL

## Dependencies & Assumptions

- [x] CHK026 - Is the dependency on useLearning hook for session state management implied or explicit? [Dependency, Gap] - FAIL
- [x] CHK027 - Is assumption A6 (localStorage recovery) aligned with the learning session persistence requirement (FR-016)? [Consistency, Assumptions vs FR-016] - PASS

## Ambiguities & Conflicts

- [x] CHK028 - Is the term "近期复习" in current spec vs "1天后复习" in updated spec resolved? [Ambiguity, Clarification Session 2026-05-11] - PASS
- [x] CHK029 - Is "安排近期/中期/远期复习" in old spec replaced with explicit day values? [Resolution Check, Spec §US4-场景4-7] - PASS

## Summary

- PASS: 17
- PARTIAL: 4
- FAIL: 8
- Total reviewed: 29/29

---

## FR-018 ~ FR-023 Implementation Acceptance Checklist

- [x] FR-018：学习评分与持久化状态统一为四态（忘记/困难/良好/简单）
- [x] FR-019：单卡多次评分按最差表现聚合（忘记 > 困难 > 良好 > 简单）
- [x] FR-020：会话使用固定窗口 m=5，轮次结束后按优先级批量重排，easy 卡移出
- [x] FR-021：本轮出现 easy 移出后，按原始顺序从未入窗集合补卡
- [x] FR-022：仅当会话涉及全部卡片都至少一次 easy 时判定完成
- [x] FR-023：初始会话集合为“今日待复习 + 新建未学习”，且前者优先

