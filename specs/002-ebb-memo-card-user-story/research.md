# Research: EBB Memo Card 用户故事1

## 1. Next.js 16 App Router 最佳实践

**Decision**: 使用 App Router (app/) 目录结构，页面组件使用 React Server Components (RSC)

**Rationale**:
- Next.js 16 推荐 App Router 作为默认方案
- 简化数据获取和布局组件
- 支持流式渲染和 Suspense

**Alternatives considered**:
- Pages Router (pages/) - 已不推荐，仅用于向后兼容

---

## 2. localStorage 数据持久化策略

**Decision**: 使用 `localStorage` 直接存储 JSON，结合自定义 Hook `useLocalStorage` 封装

**Rationale**:
- 简单直接，适合单用户场景
- 避免了 IndexedDB 的复杂性
- 自定义 Hook 可以统一处理序列化/反序列化和错误处理

**Implementation Pattern**:
```typescript
// 使用 useLocalStorage hook 管理卡片数据
const [cards, setCards] = useLocalStorage<Card[]>('cards', [])
```

**Alternatives considered**:
- IndexedDB - 过于复杂，不需要事务支持
- 第三方库 (zustand/persist) - 增加依赖，简单场景不需要

---

## 3. React 状态管理方案

**Decision**: 使用 `useState` + `useReducer` 组合，不引入全局状态管理库

**Rationale**:
- 单游客场景，状态复杂度有限
- `useReducer` 适合管理卡片学习的复杂状态流转（评级、进度）
- 避免引入 Redux/Zustand 等额外依赖

**State Structure**:
```typescript
interface LearningState {
  currentIndex: number      // 当前卡片索引
  cards: Card[]            // 卡片列表
  isFlipped: boolean       // 是否已翻转
  sessionStarted: boolean  // 会话是否已开始
}
```

**Alternatives considered**:
- Context API - 适合跨组件共享，但不是所有状态都需要全局
- Zustand/Jotai - 增加依赖，简单场景过度设计

---

## 4. 艾宾浩斯间隔算法实现

**Decision**: 固定间隔表，替换策略（第一版）

**Interval Map**:
| Status | Interval (ms) | Label |
|--------|--------------|-------|
| forgot | 1 day | 忘记 |
| hard | 3 days | 困难 |
| good | 7 days | 良好 |
| easy | 14 days | 简单 |

**Algorithm**:
```typescript
const INTERVALS = {
  forgot: 1 * 24 * 60 * 60 * 1000,
  hard: 3 * 24 * 60 * 60 * 1000,
  good: 7 * 24 * 60 * 60 * 1000,
  easy: 14 * 24 * 60 * 60 * 1000
}

function calculateNextReview(status: ReviewStatus): number {
  return Date.now() + INTERVALS[status]
}
```

---

## 5. TypeScript 类型定义

**Decision**: 统一使用英文标识符，遵循 Constitution 第七条

```typescript
enum CardStatus {
  Pending = 'pending',   // 未学习
  Forgot = 'forgot',     // 忘记
  Hard = 'hard',         // 困难
  Good = 'good',         // 良好
  Easy = 'easy'          // 简单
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

---

## 6. 响应式布局实现

**Decision**: 使用 Tailwind CSS 响应式断点

**Breakpoints** (来自 Clarifications):
- smartphone: <768px
- tablet: 768px-1024px
- desktop: >1024px

**Implementation**: Tailwind 默认断点前缀 `sm:`, `md:`, `lg:`

---

## Research Summary

所有技术决策已确认，无 NEEDS CLARIFICATION 项。项目使用 Next.js 16 App Router + TypeScript + localStorage，适合单游客前端应用场景。