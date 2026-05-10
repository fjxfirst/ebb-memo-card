# Contracts: EBB Memo Card - 用户故事1

## 外部接口

本项目为单用户前端应用，使用 localStorage 作为本地存储，**无外部 API 接口**。

### 存储接口

数据存储通过 `localStorage` API 实现，键名如下：

| Key | Data Type | Description |
|-----|-----------|-------------|
| ebb-cards | Card[] | 卡片列表 |
| ebb-card-group | CardGroup | 卡组信息 |
| ebb-user | User | 用户信息 |
| ebb-study-progress | StudyProgress | 学习进度 |
| ebb-session-state | object | 会话状态（用于中断恢复） |

详细数据结构请参见 `../data-model.md`。