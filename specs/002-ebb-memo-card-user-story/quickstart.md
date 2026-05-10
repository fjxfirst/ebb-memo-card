# Quickstart: EBB Memo Card - 用户故事1

## 开发环境准备

### 前置要求

- Node.js 18+
- npm / yarn / pnpm

### 本地开发

```bash
# 克隆仓库
git clone <repo-url>
cd ebb-memo-card

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 http://localhost:3000 查看应用。

## 项目结构

```
ebb-memo-card/
├── app/                    # Next.js App Router
│   ├── page.tsx           # 首页
│   ├── create/            # 创建卡片
│   ├── study/             # 学习页面
│   └── profile/           # 个人中心
├── components/            # 共享组件
├── hooks/                 # 自定义 hooks
├── types/                 # TypeScript 类型
├── utils/                 # 工具函数
└── specs/                 # 功能规格文档
```

## 核心功能

### 1. 创建卡片

访问 `/create` 页面，输入正面和背面内容，点击保存。

### 2. 学习模式

访问 `/study` 页面，开始学习。首先显示卡片正面，点击"显示答案"后翻转显示背面，根据记忆情况选择"陌生/模糊/掌握"进行评级。

### 3. 个人中心

访问 `/profile` 页面，查看已创建的卡组和卡片列表。

## 数据管理

所有数据存储在浏览器 localStorage 中，键名前缀为 `ebb-`。

## 响应式断点

- 手机: < 768px
- 平板: 768px - 1024px
- 桌面: > 1024px