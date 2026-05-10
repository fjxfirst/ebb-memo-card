# Research: EBB Memo Card - 用户故事1

## Technical Decisions

### 1. Next.js 16 App Router vs Pages Router

**Decision**: Next.js 16 App Router
**Rationale**: App Router 是 Next.js 16 的推荐方案，支持 React Server Components，更好的服务端渲染支持。
**Alternatives considered**: Pages Router（已不推荐）

### 2. 状态管理方案

**Decision**: React Context + localStorage
**Rationale**: 简单的单用户应用不需要 Redux/Zustand，React Context 足够管理全局状态。
**Alternatives considered**: Redux Toolkit, Zustand, Jotai

### 3. localStorage 封装

**Decision**: 自定义 useStorage hook
**Rationale**: 需要处理序列化/反序列化，以及存储限额（20张卡片）。
**Alternatives considered**: 使用第三方库如 localforage

### 4. 响应式方案

**Decision**: Tailwind CSS 响应式断点
**Rationale**: Next.js 16 默认集成 Tailwind，支持移动优先的响应式设计。
**断点定义**:
- 智能手机: < 768px
- 平板: 768px - 1024px
- 桌面: > 1024px

### 5. 艾宾浩斯算法实现

**Decision**: 标准艾宾浩斯遗忘曲线 + 用户自评级
**间隔规则**:
- 陌生: 1天内复习
- 模糊: 3天内复习
- 掌握: 7天内复习

**Rationale**: 简化版艾宾浩斯算法适合卡片数量少（≤20）的场景。

### 6. 组件库

**Decision**: Headless UI + Tailwind CSS
**Rationale**: 提供无障碍支持的 UI 组件，与 Tailwind 良好集成。
**Alternatives considered**: shadcn/ui, Radix UI

## Data Storage Schema

```typescript
// localStorage key: 'ebb-cards'
interface Card {
  id: string;
  front: string;        // 正面内容
  back: string;         // 背面内容
  createdAt: number;    // 创建时间戳
  status: '陌生' | '模糊' | '掌握';
  nextReviewAt: number; // 下次复习时间戳
  lastReviewedAt?: number; // 上次复习时间戳
}

// localStorage key: 'ebb-study-progress'
interface StudyProgress {
  currentCardIndex: number;  // 当前卡片索引
  sessionCards: string[];     // 本次会话的卡片ID列表
  reviewedCount: number;      // 已复习卡片数
}
```

## Key Implementation Notes

1. **学习中断恢复**: 需要保存 `currentCardIndex` 和 `sessionCards` 到 localStorage
2. **卡片删除确认**: 使用原生 `confirm()` 或自定义模态框
3. **响应式断点**: 使用 Tailwind 的 `sm:`, `md:`, `lg:` 前缀