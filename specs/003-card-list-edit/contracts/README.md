# Contracts: 卡片列表增强

本特性为纯客户端前端功能，不暴露任何外部接口（无 REST API、无 CLI、无公共库接口）。

所有数据交互通过 localStorage 进行，由 `hooks/useCards.ts` 和 `utils/storage.ts` 封装。

## 内部接口约定

### editCard(id, front, back) → boolean

- **调用方**: `app/edit/page.tsx`
- **提供方**: `hooks/useCards.ts`
- **行为**: 更新卡片内容，若内容有实际变更则重置学习状态并清理会话
- **返回值**: `true` 成功 / `false` 卡片未找到

### formatDate(timestamp) → string

- **调用方**: `components/CardListItem.tsx`
- **提供方**: `utils/date.ts`
- **行为**: 将毫秒时间戳格式化为 `yyyy-mm-dd` 字符串
