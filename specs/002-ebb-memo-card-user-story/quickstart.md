# Quickstart: EBB Memo Card 用户故事1

## 基线与约束

- 唯一规格基线：`specs/002-ebb-memo-card-user-story/spec.md`
- 技术栈固定：Next.js 16.2.6、React 19.2.4
- 分层约束：页面层（app）/ hooks / utils
- 本地存储：仅通过 `hooks/useStorage.ts` + `utils/storage.ts`
- 术语：统一“轻松”（兼容历史“简单”）

## 环境准备

```bash
npm install
npm run dev
```

## 建议开发顺序

1. 首页（`app/page.tsx`）：文案与目标说明按 spec 基线实现，明确“每张卡片都选一次‘轻松’，才算完成”。
2. 创建页（`app/create/page.tsx`）：容量提示与上限拦截（20 张）。
3. 个人中心（`app/profile/page.tsx`）：游客信息、默认卡组、卡片统计。
4. 学习页（`app/study/page.tsx`）：窗口会话、评分、中断恢复。
5. hooks 与 utils：
   - hooks：`useCards.ts`、`useCardGroup.ts`、`useStudy.ts`、`useStorage.ts`
   - utils：`ebbinghaus.ts`、`studySession.ts`、`storage.ts`

## 关键验收点（摘自 spec）

- 游客可直接访问首页并进入创建页。
- 卡片支持创建、继续创建、开始学习。
- 学习评分四档：忘记/困难/良好/轻松。
- 会话完成口径：本次涉及全部卡片都至少一次“轻松”。
- 刷新后从中断位置精确恢复。
- 响应式断点：<768 / 768-1024 / >1024。

## 最小验证命令

```bash
npm run lint
npm run build
```

