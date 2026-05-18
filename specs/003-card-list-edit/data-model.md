# Data Model: 卡片列表增强 — 时间显示与编辑功能

**Date**: 2026-05-18  
**Feature**: [spec.md](spec.md)

## Existing Entities (无变更)

### Card

已有接口完全满足本特性需求，无需新增字段。

```typescript
interface Card {
  id: string;               // UUID，唯一标识
  front: string;            // 正面内容（问题/提示）
  back: string;             // 背面内容（答案/详解）
  createdAt: number;        // 创建时间戳（毫秒）— 展示用，格式化为 yyyy-mm-dd
  status: CardStatus;       // 学习状态：'forgot' | 'hard' | 'good' | 'easy'
  nextReviewAt: number | null;  // 下次复习时间戳 — 展示用，格式化为 yyyy-mm-dd；null 表示未学习
  reviewCount: number;      // 复习次数 — 编辑重置为 0
  lastReviewedAt: number | null; // 上次复习时间戳 — 编辑重置为 null
}
```

**编辑重置规则**：当 `front` 或 `back` 内容发生实际变更时：
- `status` → 初始值 `'good'`（与新建卡片一致）
- `reviewCount` → `0`
- `nextReviewAt` → `null`
- `lastReviewedAt` → `null`

### SessionState

已有接口，编辑卡片时需从以下字段中移除该卡片 ID：

```typescript
interface SessionState {
  // 需清理的字段：
  allSessionCardIds: string[];     // 移除编辑的卡片 ID
  pendingIds: string[];            // 移除编辑的卡片 ID
  activeWindowIds: string[];       // 移除编辑的卡片 ID
  roundRatings: Record<string, CardStatus>;    // 删除该 ID 的键
  cardWorstRatings: Record<string, CardStatus>; // 删除该 ID 的键
  easyCardIds: string[];           // 移除编辑的卡片 ID
}
```

## New Interfaces

### CardListItemProps（更新）

```typescript
interface CardListItemProps {
  card: Card;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;    // 新增：编辑回调
}
```

### 日期格式化工具函数

```typescript
// utils/date.ts（新文件）
function formatDate(timestamp: number): string;
// 输入: 毫秒时间戳
// 输出: 'yyyy-mm-dd' 格式字符串（如 '2026-05-18'）
```

### editCard 方法（hooks/useCards.ts 新增）

```typescript
// 编辑卡片：更新内容，若内容有变更则重置学习状态并清理会话
function editCard(id: string, front: string, back: string): boolean;
// 返回: true 表示保存成功，false 表示卡片未找到
```

## State Transitions

```
[任意已学习状态] --编辑(内容变更)--> [未学习]
  status: forgot/hard/good/easy  →  good (初始值)
  reviewCount: N                 →  0
  nextReviewAt: timestamp        →  null
  lastReviewedAt: timestamp      →  null

[任意状态] --编辑(内容未变更)--> [状态不变]
  所有字段保持不变
```

## Validation Rules

| 字段 | 规则 | 来源 |
|------|------|------|
| front | 非空，trim 后长度 > 0 | FR-006 |
| back | 非空，trim 后长度 > 0 | FR-006 |
| id | 必须在当前卡片列表中存在 | Edge Case |
