# Data Model: EBB Memo Card 用户故事1

## Card Entity

```typescript
enum CardStatus {
  Pending = 'pending',   // 未学习
  Forgot = 'forgot',     // 忘记 - 1天后复习
  Hard = 'hard',         // 困难 - 3天后复习
  Good = 'good',         // 良好 - 7天后复习
  Easy = 'easy'          // 简单 - 14天后复习
}

interface Card {
  id: string
  front: string
  back: string
  createdAt: number
  status: CardStatus
  nextReviewAt: number | null
  reviewCount: number
  lastReviewedAt: number | null
}
```

## Interval Constants

```typescript
const INTERVALS = {
  forgot: 1 * 24 * 60 * 60 * 1000,   // 1 day
  hard: 3 * 24 * 60 * 60 * 1000,     // 3 days
  good: 7 * 24 * 60 * 60 * 1000,     // 7 days
  easy: 14 * 24 * 60 * 60 * 1000     // 14 days
}
```

## Learning Session State (Legacy v1)

```typescript
interface LearningState {
  currentIndex: number   // 当前卡片索引（用于精确恢复）
  cards: Card[]          // 当前学习的卡片列表
  isFlipped: boolean     // 卡片是否已翻转
  sessionStarted: boolean
}
```

## Session State (Current v2 Window Session)

```typescript
interface SessionState {
  version: 2
  isActive: boolean
  windowSize: number              // 固定窗口长度 m=5（不足时取 n）
  round: number                   // 当前轮次
  allSessionCardIds: string[]     // 本次会话涉及的全部卡片
  pendingIds: string[]            // 尚未进入窗口的待补卡集合
  activeWindowIds: string[]       // 当前窗口中的卡片队列
  currentCardIndex: number        // 当前窗口卡片索引
  roundRatings: Record<string, CardStatus>     // 本轮评级记录
  cardWorstRatings: Record<string, CardStatus> // 会话期内最差评级聚合
  easyCardIds: string[]           // 至少一次被评为 easy 的卡片 ID
}
```

### Completion Rule

- 会话仅在 `allSessionCardIds` 中所有卡片均出现在 `easyCardIds` 时完成（FR-022）
- `roundRatings` 用于轮次结束时重排（忘记 > 困难 > 良好）并移出 easy 卡片

## State Transitions

### Card Lifecycle

```
[创建卡片]
    │
    ▼
status = 'pending', nextReviewAt = null
    │
    ▼ [首次学习选择评级]
    │
status = 'forgot' | 'hard' | 'good' | 'easy'
nextReviewAt = now + INTERVALS[status]
    │
    ▼ [下次复习时间到达]
    │
从对应状态重新评级
```

### Rating Actions

| Action | Next Status | Next Review Interval |
|--------|-------------|---------------------|
| 点击「忘记」 | Forgot | now + 1 day |
| 点击「困难」 | Hard | now + 3 days |
| 点击「良好」 | Good | now + 7 days |
| 点击「简单」 | Easy | now + 14 days |

### Worst-Rating Aggregation in a Session

同一张卡在单次会话可被多次评分，最终间隔按最差表现决定：

`forgot > hard > good > easy`

## Storage

- **Storage Key**: `cards` (localStorage)
- **Format**: JSON array of Card objects
- **Constraints**: Maximum 20 cards per group
- **Session Storage Key**: `sessionState` (localStorage)
- **Session Format**: `SessionState` (versioned, current version=2)

## Validation Rules

1. `id`: Non-empty string, UUID format recommended
2. `front`: Non-empty string, max 1000 characters
3. `back`: Non-empty string, max 5000 characters
4. `createdAt`: Valid timestamp (Date.now())
5. `status`: One of CardStatus enum values
6. `nextReviewAt`: `null` for pending, valid timestamp otherwise
7. `reviewCount`: Non-negative integer
8. `lastReviewedAt`: `null` for never reviewed, valid timestamp otherwise

## Card Group (Optional v2)

For future expansion, a card group concept:
```typescript
interface CardGroup {
  id: string
  name: string
  cardIds: string[]
  maxCapacity: 20
  usedCapacity: number
}
```

**Note**: v1 only supports single default group.
