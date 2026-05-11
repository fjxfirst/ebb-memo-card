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

## 项目结构

```
src/
├── app/              # Next.js App Router 页面
├── components/       # React 组件
│   └── common/       # 公共组件
├── hooks/            # 自定义 Hooks
├── utils/            # 工具函数
└── types/            # TypeScript 类型定义
```

## 关键文件

| 文件 | 说明 |
|------|------|
| `src/types/card.ts` | Card 接口和 CardStatus 枚举 |
| `src/hooks/useLocalStorage.ts` | localStorage 封装 Hook |
| `src/hooks/useCards.ts` | 卡片 CRUD 操作 |
| `src/hooks/useLearning.ts` | 学习会话状态管理 |
| `src/app/page.tsx` | 首页 |
| `src/app/learn/page.tsx` | 学习页面 |

## 常用命令

```bash
npm run dev      # 启动开发服务器
npm run build    # 生产构建
npm run lint     # 运行 ESLint
npm run typecheck # 运行 TypeScript 类型检查
```

## 测试

```bash
npm run test     # 运行测试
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