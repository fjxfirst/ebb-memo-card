# Quickstart: EBB Memo Card 开发环境

## 环境要求

- Node.js 18+
- npm 或 pnpm

## 安装步骤

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

## 项目结构（实际）

```
app/                  # Next.js App Router 页面
components/           # React 组件
hooks/                # 自定义 Hooks
utils/                # 工具函数
types/                # TypeScript 类型定义
specs/002-ebb-memo-card-user-story/  # 规格与任务文档
```

## 关键文件

| 文件 | 说明 |
|------|------|
| `types/index.ts` | Card、SessionState 等核心类型 |
| `hooks/useStorage.ts` | localStorage 封装 Hook |
| `hooks/useCards.ts` | 卡片 CRUD 与容量限制 |
| `hooks/useStudy.ts` | 窗口化学习会话状态管理 |
| `app/page.tsx` | 首页 |
| `app/study/page.tsx` | 学习页面 |

## 常用命令

```bash
npm run dev      # 启动开发服务器
npm run build    # 生产构建
npm run lint     # 运行 ESLint
```

## 验证

```bash
npm run lint     # 推荐的基础校验命令
```

## 卡片数据结构

```typescript
interface Card {
  id: string
  front: string
  back: string
  createdAt: number
  status: 'pending' | 'forgot' | 'hard' | 'good' | 'easy'
  nextReviewAt: number | null
  reviewCount: number
  lastReviewedAt: number | null
}
```

## 复习间隔

| 状态 | 间隔 |
|------|------|
| 忘记 | 1 天 |
| 困难 | 3 天 |
| 良好 | 7 天 |
| 简单 | 14 天 |
