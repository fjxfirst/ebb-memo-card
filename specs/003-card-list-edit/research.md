# Research: 卡片列表增强 — 时间显示与编辑功能

**Date**: 2026-05-18  
**Feature**: [spec.md](spec.md)

## R1: 日期格式化方案

### Decision
使用纯 JavaScript `Date` 方法手动拼接 `yyyy-mm-dd` 格式，不引入额外日期库。

### Rationale
- 项目无 date-fns / dayjs 依赖，仅需一种固定格式
- 当前代码使用 `new Date(ts).toLocaleDateString('zh-CN')` 输出 `2026/5/18`，需改为 `2026-05-18`
- 简单的工具函数即可满足：`const pad = (n: number) => String(n).padStart(2, '0')`

### Alternatives Considered
- **`toLocaleDateString` + options**: `{ year: 'numeric', month: '2-digit', day: '2-digit' }` 在 `zh-CN` locale 下输出 `2026/05/18`（分隔符为 `/` 不满足）
- **date-fns / dayjs**: 引入额外依赖过重，仅为一个格式化函数

---

## R2: 编辑页面路由设计

### Decision
新建独立路由 `app/edit/page.tsx`，通过 URL 查询参数 `?id=<cardId>` 传递目标卡片 ID。

### Rationale
- Next.js App Router 下，`app/edit/page.tsx` 与 `app/create/page.tsx` 平行，职责清晰
- 使用查询参数（非动态路由段）简单直接，卡片 ID 为 UUID 字符串
- 编辑页面从 `useCards` 通过 ID 查找目标卡片，预填表单

### Alternatives Considered
- **复用 `app/create/page.tsx` + `?edit=id` 参数**: 会使创建页面逻辑复杂化（判断模式、切换按钮、条件加载），违背单一职责
- **动态路由 `app/edit/[id]/page.tsx`**: 可行但查询参数更简单，且不需要 `generateStaticParams`

---

## R3: 表单组件复用策略

### Decision
编辑页面（`app/edit/page.tsx`）直接内联表单，复用创建页面的 UI 结构和 Tailwind 类名，不引入共享组件。

### Rationale
- 现有 `app/create/page.tsx` 使用内联表单，未使用 `components/CardForm.tsx`
- `CardForm.tsx` 虽存在，但其 props 接口（`onSubmit(front, back, action)`、`disabledActions`）与编辑场景不完全匹配
- 编辑页面与创建页面差异点：标题不同、只有一个"保存"按钮、表单需预填值、无容量栏
- 按宪法 VIII（UI 组件复用原则），当前仅有两处表单出现且差异明显，抽取共享组件的成本/收益不划算

### Alternatives Considered
- **扩展 `CardForm.tsx`**: 需增加 `initialValues`、`mode` 等 props，改动大且 CardForm 当前未被任何页面使用
- **新建 `CardFormFields` 只抽取 textarea 部分**: 过度抽象，两个页面直接内联更清晰

---

## R4: 编辑后状态重置与会话同步

### Decision
在 `hooks/useCards.ts` 中新增 `editCard(id, front, back)` 方法，内部实现内容变更检测、状态重置和会话清理。

### Rationale
- 现有 `updateCard(id, updates)` 是通用的 Partial 更新，不包含"内容变更则重置"的业务逻辑
- 需要专用方法：比较新旧 front/back → 有变更则重置 `reviewCount=0`、`nextReviewAt=null`、`lastReviewedAt=null`、`status` 重置为初始值
- 会话清理：读取 `SessionState`，从 `allSessionCardIds`、`pendingIds`、`activeWindowIds`、`roundRatings`、`cardWorstRatings`、`easyCardIds` 中移除该卡片 ID

### Alternatives Considered
- **在编辑页面组件中组合调用 `updateCard` + 手动重置**: 业务逻辑泄漏到页面层，违反分层约束
- **修改 `updateCard` 增加 `resetStatus` 参数**: 破坏现有调用方的接口稳定性

---

## R5: CardListItem 编辑图标设计

### Decision
在 `CardListItem` 组件的操作区域（与删除按钮平行）添加编辑图标按钮，使用 lucide-react 的 `Pencil` 图标。

### Rationale
- 项目已依赖 lucide-react，`Pencil` 是编辑操作的标准图标
- 编辑按钮通过 `onEdit` 回调 prop 传递，由父组件处理路由跳转
- 布局：编辑图标和删除图标垂直排列或水平排列在卡片右侧

### Alternatives Considered
- **使用 SVG 内联图标**: 项目已有 lucide-react 依赖，应保持一致
- **整张卡片可点击进入编辑**: 与删除交互冲突，且点击区域过大容易误触
