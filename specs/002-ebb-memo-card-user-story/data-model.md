# Data Model: EBB Memo Card 用户故事1

## 1) Card

```typescript
type CardStatus = 'forgot' | 'hard' | 'good' | 'easy';

interface Card {
  id: string;
  front: string;
  back: string;
  createdAt: number;
  status: CardStatus;
  nextReviewAt: number | null;
  reviewCount: number;
  lastReviewedAt: number | null;
}
```

说明：
- `easy` 为代码值，对应 UI 文案“轻松”。
- 读取历史数据时若出现“简单”语义值，需映射到“轻松”（再落到 `easy` 档位）。

## 2) Study Session State（窗口会话）

```typescript
interface SessionState {
  version: 2;
  isActive: boolean;
  windowSize: number;                 // m=5, n<5 时 m=n
  round: number;
  allSessionCardIds: string[];        // 本次会话涉及全部卡片
  pendingIds: string[];               // 尚未进入窗口的候选卡
  activeWindowIds: string[];          // 当前窗口队列
  currentCardIndex: number;
  roundRatings: Record<string, CardStatus>;     // 本轮评分
  cardWorstRatings: Record<string, CardStatus>; // 会话期最差评分
  easyCardIds: string[];              // 至少一次被评为“轻松”的卡
}
```

## 3) CardGroup / User（单游客）

```typescript
interface CardGroup {
  id: string;
  name: string;          // 默认“我的卡组”
  maxCapacity: 20;
  cardIds: string[];
  createdAt: number;
}

interface User {
  id: string;
  name: string;          // 固定“游客”
  cardGroupId: string;
}
```

## 4) 状态流转

### 卡片评级流转

- 初始：`status` 为空学习历史（由创建后首次学习决定）。
- 评分后：`forgot | hard | good | easy` 四态之一。
- 间隔替换：
  - forgot → +1 天
  - hard → +3 天
  - good → +7 天
  - easy（轻松）→ +14 天

### 会话流转

1. 初始化候选集 = 今日待复习 + 新建未学习（各自顺序稳定）  
2. 装载窗口（最多 5 张）  
3. 本轮窗口内全部评分后统一重排：忘记 > 困难 > 良好；轻松移出  
4. 从 `pendingIds` 按原序补入等量新卡  
5. 当 `allSessionCardIds` 全量进入 `easyCardIds` 时会话完成

## 5) 验证规则

- 卡片正反面：非空字符串；建议 front ≤1000、back ≤5000。
- 容量：`cardIds.length <= 20`。
- `status` 仅允许四态代码值（forgot/hard/good/easy）。
- 时间戳字段必须为有效 number（毫秒）。
- `SessionState.version` 固定为 2，非 2 版本触发重置/迁移。

## 6) 存储映射（通过 hooks/useStorage.ts + utils/storage.ts）

- `ebb-cards` → `Card[]`
- `ebb-card-group` → `CardGroup`
- `ebb-user` → `User`
- `ebb-study-progress` → `StudyProgress`
- `ebb-session-state` → `SessionState`
