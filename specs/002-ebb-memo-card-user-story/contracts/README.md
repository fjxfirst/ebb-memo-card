# Contracts: EBB Memo Card 用户故事1

## Contract Scope

本特性为纯前端本地应用，无对外 HTTP API。  
因此本目录定义 **内部接口契约**：页面层与 hooks/utils 之间的数据与存储契约。

## 1) 分层调用契约

- 页面层（`app/*/page.tsx`）只调用 hooks 暴露的方法与状态。
- hooks 层可调用 utils；页面层不得直接读写 `localStorage`。
- 存储访问统一入口：`hooks/useStorage.ts` → `utils/storage.ts`。

## 2) 本地存储键契约

| Key | Type | 说明 |
|---|---|---|
| `ebb-cards` | `Card[]` | 卡片集合 |
| `ebb-card-group` | `CardGroup` | 默认卡组 |
| `ebb-user` | `User` | 游客信息 |
| `ebb-study-progress` | `StudyProgress` | 学习进度 |
| `ebb-session-state` | `SessionState` | 会话快照（中断恢复） |

## 3) 学习评级契约

- 代码档位：`forgot / hard / good / easy`
- 展示文案：`忘记 / 困难 / 良好 / 轻松`
- 兼容规则：读取历史“简单”时映射到“轻松”（代码档位 `easy`）

## 4) 会话完成契约

仅当本次会话涉及的全部卡片都至少一次被评为“轻松”时，返回“今日学习完成”。
