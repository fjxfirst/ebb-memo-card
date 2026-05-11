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

## Learning Session State

```typescript
interface LearningState {
  currentIndex: number   // 当前卡片索引（用于精确恢复）
  cards: Card[]          // 当前学习的卡片列表
  isFlipped: boolean     // 卡片是否已翻转
  sessionStarted: boolean
}
```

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

## Storage

- **Storage Key**: `cards` (localStorage)
- **Format**: JSON array of Card objects
- **Constraints**: Maximum 20 cards per group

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