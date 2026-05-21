# Data Model: 练习入口与学习界面操作增强

**Feature**: 004-practice-study-enhance  
**Date**: 2025-07-14

## Entities

### Card（卡片） — 已有实体，无修改

```typescript
interface Card {
  id: string;                    // UUID，唯一标识
  front: string;                 // 正面内容（问题）
  back: string;                  // 背面内容（答案）
  createdAt: number;             // 创建时间戳
  status: CardStatus;            // 学习评级：'forgot' | 'hard' | 'good' | 'easy'
  nextReviewAt: number | null;   // 下次复习时间戳
  reviewCount: number;           // 复习次数，0 表示未学习，>0 表示已学习
  lastReviewedAt: number | null; // 最近复习时间戳
}
```

**本功能相关字段**:
- `reviewCount`: "做练习"筛选条件，`reviewCount > 0` 判定为已学习卡片

**Validation Rules**:
- `front` / `back`: trim 后不能为空（已有验证）
- `reviewCount`: 非负整数（已有约束）

### SessionState（学习会话状态） — 已有实体，无修改

```typescript
interface SessionState {
  version: 2;                                    // 数据版本号
  isActive: boolean;                             // 会话是否活跃
  windowSize: number;                            // 滑动窗口大小（默认 5）
  round: number;                                 // 当前轮次
  allSessionCardIds: string[];                   // 本次会话所有卡片 ID
  pendingIds: string[];                          // 等待进入窗口的卡片 ID
  activeWindowIds: string[];                     // 当前活动窗口中的卡片 ID
  currentCardIndex: number;                      // 当前展示卡片在窗口中的索引
  roundRatings: Record<string, CardStatus>;      // 本轮评分记录
  cardWorstRatings: Record<string, CardStatus>;  // 各卡片历史最差评分
  easyCardIds: string[];                         // 已掌握（评为 easy）的卡片 ID
  completedStats?: CompletedStats;               // 完成统计（会话结束后）
}
```

**本功能相关行为**:
- "做练习"创建新会话时，`allSessionCardIds` 仅包含 `reviewCount > 0` 的卡片 ID
- 删除卡片时，通过 `removeCardFromSession()` 从所有数组字段中移除该卡片
- 所有卡片被删除后，`isActive` 自动设为 false

### CompletedStats（完成统计） — 已有实体，无修改

```typescript
interface CompletedStats {
  easyCount: number;  // 本次会话掌握的卡片数
  total: number;      // 本次会话总卡片数
}
```

## Relationships

```
Card (1) ──── (*) SessionState.allSessionCardIds
  │                    │
  │ reviewCount > 0    │ "做练习"仅选取已学习卡片
  │                    │
  └────────────────────┘

SessionState.activeWindowIds ⊂ SessionState.allSessionCardIds
SessionState.pendingIds ⊂ SessionState.allSessionCardIds
SessionState.easyCardIds ⊂ SessionState.allSessionCardIds
```

## State Transitions

### "做练习"会话生命周期

```
[个人中心] ──点击"做练习"──> [筛选 reviewCount > 0 的卡片]
                                      │
                         ┌─ 0 张卡片 ─┤─ >0 张卡片 ─┐
                         │             │              │
                    [提示无可练习]  [覆盖当前会话]  [createSessionState()]
                                                     │
                                              [学习界面 - 活跃会话]
                                                     │
                                    ┌── 编辑 ── [编辑页面] ── 保存 ── 返回学习界面
                                    │
                                    ├── 删除 ── [确认弹窗]
                                    │              │
                                    │    ┌─ 取消 ──┘── 确认 ──┐
                                    │    │                     │
                                    │  [继续学习]     [removeCardFromSession]
                                    │                          │
                                    │               ┌─ 还有卡片 ─┤─ 无卡片 ─┐
                                    │               │            │          │
                                    │          [展示下一张]      │   [会话结束]
                                    │                            │
                                    └── 评级 ── [正常学习流程] ──┘
```

### 编辑后卡片状态变化

| 场景 | 内容变更 | 在活跃会话中 | 结果 |
|------|---------|-------------|------|
| 内容未修改 | ❌ | — | 无变化，返回学习界面继续 |
| 内容修改 | ✅ | ✅ 是 | 仅更新内容，保留学习状态，卡片留在会话中 |
| 内容修改 | ✅ | ❌ 否 | 重置为未学习（reviewCount=0），从会话中移除 |

## New Components (UI)

### ConfirmDialog（公共组件）

从 `profile/page.tsx` 抽取，无新字段。

```typescript
interface ConfirmDialogProps {
  onConfirm: () => void;  // 确认回调
  onCancel: () => void;   // 取消回调
}
```

### StudyCardActions（学习界面操作按钮）

```typescript
interface StudyCardActionsProps {
  onEdit: () => void;    // 编辑按钮点击回调
  onDelete: () => void;  // 删除按钮点击回调
}
```

## No Schema Migrations Required

本功能不修改任何数据模型的结构，完全复用现有 `Card` 和 `SessionState` 接口。localStorage 中的数据格式无需迁移。
