# Research: 练习入口与学习界面操作增强

**Feature**: 004-practice-study-enhance  
**Date**: 2025-07-14

## Research Tasks

### R1: 做练习会话筛选逻辑 — 如何区分"已学习"卡片

**Decision**: 使用 `reviewCount > 0` 作为已学习卡片的判定条件

**Rationale**:
- 现有 `Card` 类型已包含 `reviewCount` 字段，`reviewCount === 0` 表示未学习
- 与 spec 中的假设完全一致：「非未学习卡片的判定条件为 reviewCount > 0」
- 现有 `ebbinghaus.ts` 中 `getNewCardIds()` 已使用 `reviewCount === 0` 筛选新卡片，逻辑互补
- 无需引入新字段或修改数据模型

**Alternatives considered**:
- 基于 `nextReviewAt !== null` 判定：不够准确，`nextReviewAt` 可能在编辑重置后变为 null
- 基于 `lastReviewedAt !== null` 判定：语义不够直接，且存在历史数据兼容风险
- 基于 `status` 字段判定：status 默认为 `good`，新卡片也是 `good`，无法区分

### R2: 做练习如何覆盖当前学习会话

**Decision**: 复用现有 `createSessionState()` 函数，传入仅包含已学习卡片的 ID 列表，直接覆盖 sessionState

**Rationale**:
- `createSessionState(sessionCardIds)` 已实现从卡片 ID 列表创建全新会话状态
- `useStudy.startSession(forceRestart=true)` 已支持强制重启逻辑
- 新增 `startPracticeSession()` 方法，筛选 `reviewCount > 0` 的卡片 ID 后调用 `createSessionState()`
- 覆盖时已有会话数据自动被新 sessionState 替换，无需手动清理

**Alternatives considered**:
- 在 `startSession` 中增加过滤参数：会使已有 `startSession` 接口变复杂，影响现有调用方
- 新增独立的会话管理方法：过度设计，`createSessionState` 已足够通用

### R3: 学习界面编辑按钮布局方案 — 如何不随卡片翻转

**Decision**: 将编辑/删除按钮放置在卡片容器外部的上方区域，使用 flex 布局右对齐于卡片右上方

**Rationale**:
- FR-011 要求按钮独立于卡片翻转区域，不随翻转动画消失
- 当前 `study/page.tsx` 的翻转区域是一个 `div` 容器带 `perspective` 和 `rotateY` 变换
- 将按钮组放在该容器外部（上方），通过 flex 布局右对齐，天然不受翻转影响
- 按钮样式使用图标+文字并排（Pencil + "编辑"，Trash2 + "删除"），与 CardListItem 中图标一致

**Alternatives considered**:
- 将按钮放在翻转容器内部但用 `transform: none` 隔离：CSS 复杂度高，跨浏览器兼容性风险
- 使用 CSS `pointer-events` 在翻转时切换：不满足 FR-011 "按钮不随翻转消失"的要求
- 浮动按钮 (FAB) 方案：与现有 UI 风格不一致

### R4: 编辑页面返回路径 — 从学习界面发起编辑后返回学习界面

**Decision**: 使用 URL 查询参数 `from=study` 标识来源，编辑保存后根据 `from` 参数决定返回目标

**Rationale**:
- 当前 `edit/page.tsx` 保存后硬编码 `router.replace('/')`，需要支持多来源返回
- 通过 `?id={cardId}&from=study` 传递来源参数，最小化改动
- 保存成功后：`from === 'study'` → `router.replace('/study')`，否则保持现有行为 `router.replace('/')`
- 符合 spec 假设：「保存成功的返回目标是学习界面，以保持学习流程的连续性」

**Alternatives considered**:
- 使用 `router.back()`：不可靠，用户可能通过多次导航到达编辑页
- 使用全局状态（Context/localStorage）存储来源：过度设计，URL 参数已足够
- 使用 Next.js middleware 拦截：引入不必要复杂度

### R5: 删除后会话状态同步 — 学习界面中删除卡片的处理

**Decision**: 复用现有 `removeCardFromSession()` 和 `deleteCard()`，通过 `useStudy` 的 sessionState 响应式更新驱动 UI

**Rationale**:
- `useCards.deleteCard()` 已调用 `removeCardFromSession(id)` 同步清理会话
- `removeCardFromSession()` 已处理 activeWindowIds、pendingIds、currentCardIndex 的调整
- 当所有卡片被删除时，`removeCardFromSession` 已将 `isActive` 设为 false
- `useStudy` 的 `sessionState` 通过 `useStorage` hook 响应式更新，UI 自动反映变化
- 学习界面通过 `isSessionComplete()` 和 `!isStudying` 判断展示完成页面

**Alternatives considered**:
- 新增专用的学习界面删除方法：与已有 `deleteCard` 功能重复
- 手动在学习界面刷新会话状态：`useStorage` 已通过 `storage` 事件同步

### R6: ConfirmDialog 组件抽取 — 满足 Constitution VIII

**Decision**: 将 `profile/page.tsx` 中的 `ConfirmDialog` 内联组件抽取为 `components/ConfirmDialog.tsx` 公共组件

**Rationale**:
- Constitution VIII 要求同一 UI 模式出现第 2 次时必须抽取为公共组件
- 学习界面的删除确认弹窗与个人中心的删除确认弹窗完全一致（FR-008）
- 抽取后 `profile/page.tsx` 和 `study/page.tsx` 均引用同一组件
- Props 接口：`{ onConfirm: () => void; onCancel: () => void }`

**Alternatives considered**:
- 复用已有 `Modal` 组件定制删除确认：Modal 是通用弹窗，ConfirmDialog 有专用的删除警告样式，职责不同
- 在学习界面复制一份 ConfirmDialog：违反 Constitution VIII
