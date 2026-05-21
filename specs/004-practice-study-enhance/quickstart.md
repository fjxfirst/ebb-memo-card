# Quickstart: 练习入口与学习界面操作增强

**Feature**: 004-practice-study-enhance  
**Date**: 2025-07-14

## Prerequisites

- Node.js 18+
- npm（随 Node.js 安装）

## Setup

```bash
# 克隆并切换到功能分支
git checkout 004-practice-study-enhance

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

开发服务器默认运行在 `http://localhost:3000`

## Feature Verification

### 1. 做练习入口功能

1. 访问 `http://localhost:3000/profile`（个人中心）
2. 确保有至少 1 张已学习过的卡片（在学习界面完成过评级的卡片）
3. 在卡片列表区域右上方，点击"做练习"按钮
4. **预期**：跳转到学习界面，仅显示已学习过的卡片（reviewCount > 0）

**边界测试**：
- 所有卡片均为"未学习"状态 → 点击"做练习"后提示"没有可练习的卡片"
- 无卡片 → "做练习"按钮不可见或禁用
- 已有学习会话进行中 → 点击"做练习"后当前会话作废，开始新会话

### 2. 学习界面编辑功能

1. 进入学习界面（`/study`）
2. 在翻转卡片右上方找到"编辑"按钮（Pencil 图标 + 文字）
3. 点击"编辑"按钮
4. **预期**：跳转到编辑页面，表单预填当前卡片内容
5. 修改内容后保存
6. **预期**：返回学习界面，继续当前学习会话

### 3. 学习界面删除功能

1. 在学习界面查看某张卡片
2. 点击翻转卡片右上方的"删除"按钮（Trash2 图标 + 文字）
3. **预期**：弹出删除确认对话框
4. 点击"删除"确认
5. **预期**：卡片被移除，自动显示下一张卡片
6. 删除最后一张卡片 → 显示学习完成页面

## Development Commands

```bash
# 开发模式
npm run dev

# 类型检查
npx tsc --noEmit

# lint 检查
npm run lint

# 生产构建
npm run build
```

## Key Files to Modify

| 文件 | 改动内容 |
|------|---------|
| `hooks/useStudy.ts` | 新增 `startPracticeSession()` 方法 |
| `app/profile/page.tsx` | "做练习"按钮绑定事件，引用公共 ConfirmDialog |
| `app/study/page.tsx` | 添加编辑/删除按钮，引入 ConfirmDialog |
| `app/edit/page.tsx` | 支持 `from=study` 参数，保存后返回学习界面 |
| `components/ConfirmDialog.tsx` | [新建] 从 profile 抽取的公共删除确认组件 |
| `components/StudyCardActions.tsx` | [新建] 学习界面编辑/删除操作按钮组件 |