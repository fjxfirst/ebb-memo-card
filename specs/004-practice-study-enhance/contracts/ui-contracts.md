# UI Contracts: 练习入口与学习界面操作增强

**Feature**: 004-practice-study-enhance  
**Date**: 2025-07-14

## Component Contracts

### 1. ConfirmDialog（公共删除确认弹窗）

**路径**: `components/ConfirmDialog.tsx`  
**来源**: 从 `app/profile/page.tsx` 内联组件抽取

```typescript
interface ConfirmDialogProps {
  onConfirm: () => void;
  onCancel: () => void;
}
```

**视觉规约**:
- 全屏遮罩层（`bg-black/40`）
- 居中白色圆角卡片（`max-w-sm`）
- 左侧红色警告图标（AlertTriangle）
- 标题："删除卡片"
- 描述："确定删除此卡片吗？此操作无法撤销。"
- 底部双按钮：取消（灰色边框）+ 删除（红色实心）

**行为规约**:
- 点击"删除"→ 调用 `onConfirm()`
- 点击"取消"→ 调用 `onCancel()`
- 不支持点击遮罩关闭（与现有行为一致）

---

### 2. StudyCardActions（学习界面操作按钮组）

**路径**: `components/StudyCardActions.tsx`

```typescript
interface StudyCardActionsProps {
  onEdit: () => void;
  onDelete: () => void;
}
```

**视觉规约**:
- 位置：翻转卡片容器的正上方，右对齐
- 布局：两个按钮水平并排，间距 `gap-2`
- 编辑按钮：`Pencil` 图标 + "编辑" 文字
- 删除按钮：`Trash2` 图标 + "删除" 文字
- 按钮样式：小巧紧凑（`text-sm`），灰色文字，hover 变色
- 编辑 hover：`text-indigo-600`
- 删除 hover：`text-red-500`
- 图标与 `CardListItem` 中使用的 `Pencil` 和 `Trash2` 保持一致（FR-006）

**行为规约**:
- 按钮独立于卡片翻转区域，不随翻转动画旋转或消失（FR-011）
- 卡片翻转动画进行中时按钮仍可操作
- 点击"编辑"→ 调用 `onEdit()`
- 点击"删除"→ 调用 `onDelete()`

---

### 3. "做练习"按钮（profile 页面）

**位置**: `app/profile/page.tsx` 卡片列表标题行右侧（已有占位按钮）

**行为规约**:
- 卡片列表为空时：按钮不可见（FR-004）
- 无已学习卡片时（所有卡片 reviewCount === 0）：点击后显示提示"没有可练习的卡片"（FR-003）
- 有已学习卡片时：筛选 `reviewCount > 0` 的卡片 → 覆盖当前会话 → 跳转 `/study`（FR-001, FR-002）

---

## Hook Contracts

### useStudy — 新增方法

```typescript
// 新增：做练习入口，仅选取已学习卡片启动会话
startPracticeSession(): { success: boolean; count: number }
```

**行为规约**:
- 筛选所有 `reviewCount > 0` 的卡片
- 若符合条件的卡片数为 0 → 返回 `{ success: false, count: 0 }`
- 若符合条件的卡片数 > 0 → 无条件覆盖当前会话，创建新会话 → 返回 `{ success: true, count }`
- 卡片排序：按 `nextReviewAt` 升序（优先复习到期的），再按 `createdAt` 升序

---

## Route Contracts

### /edit?id={cardId}&from={source}

**新增参数**: `from`（可选）

| `from` 值 | 保存后跳转 | 取消/返回跳转 |
|-----------|-----------|-------------|
| `study` | `/study` | `/study` |
| 其他/缺省 | `/` | 当前行为不变 |
