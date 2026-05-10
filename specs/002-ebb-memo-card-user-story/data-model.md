# Data Model: EBB Memo Card - 用户故事1

## Entity Definitions

### Card (卡片)

| Field | Type | Validation | Description |
|-------|------|------------|-------------|
| id | string | UUID, required | 唯一标识符 |
| front | string | non-empty, max 1000 chars | 正面内容（问题/提示） |
| back | string | non-empty, max 2000 chars | 背面内容（答案/详解） |
| createdAt | number | timestamp, required | 创建时间 |
| status | '陌生' \| '模糊' \| '掌握' | enum, required | 掌握状态 |
| nextReviewAt | number | timestamp, required | 下次复习时间 |
| lastReviewedAt | number | timestamp, optional | 上次复习时间 |

### CardGroup (卡组)

| Field | Type | Validation | Description |
|-------|------|------------|-------------|
| id | string | UUID, required | 唯一标识符 |
| name | string | default '我的卡组' | 卡组名称 |
| maxCapacity | number | const 20 | 最大容量 |
| cardIds | string[] | array of Card.id | 包含的卡片ID列表 |
| createdAt | number | timestamp, required | 创建时间 |

### User (用户)

| Field | Type | Validation | Description |
|-------|------|------------|-------------|
| id | string | UUID, required | 唯一标识符 |
| name | string | const '游客' | 用户名（v1固定为游客） |
| cardGroupId | string | UUID, required | 关联的卡组ID |

### StudyProgress (学习进度)

| Field | Type | Validation | Description |
|-------|------|------------|-------------|
| currentCardIndex | number | >= 0 | 当前卡片索引 |
| sessionCards | string[] | array of Card.id | 本次会话卡片列表 |
| reviewedCount | number | >= 0 | 已复习数量 |
| totalCount | number | >= 0 | 总待复习数量 |

## State Transitions

### Card Status Lifecycle

```
[创建] → 陌生
   ↓
陌生 ← → 模糊 ← → 掌握
   ↑_________|_________|
         (根据评级变化)
```

### Study Session States

```
[开始学习] → [展示卡片正面] → [用户查看答案] → [用户评级] → [下一张卡片]
                                    ↓
                              [无更多卡片] → [学习完成]
```

## Storage Keys

| Key | Type | Description |
|-----|------|-------------|
| ebb-cards | Card[] | 所有卡片列表 |
| ebb-card-group | CardGroup | 卡组信息 |
| ebb-user | User | 用户信息 |
| ebb-study-progress | StudyProgress | 当前学习进度 |
| ebb-session-state | { currentCardIndex, sessionCards } | 中断恢复用 |

## Relationships

```
User (1) → (1) CardGroup (1) → (N) Card
Card (N) ← study_session (N) StudyProgress
```