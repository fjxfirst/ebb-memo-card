# Research: EBB Memo Card 用户故事1

## 决策 1：规格基线与范围约束

**Decision**: 仅以 `specs/002-ebb-memo-card-user-story/spec.md` 作为规划与设计基线。  
**Rationale**: 避免多源需求冲突，确保验收口径唯一。  
**Alternatives considered**: 叠加 page_update 草稿（放弃，因将删除且会引入歧义）。

## 决策 2：技术栈与运行边界

**Decision**: 沿用 Next.js 16.2.6 + React 19.2.4 + TypeScript strict 的纯前端实现。  
**Rationale**: 与现有仓库依赖一致，支持 App Router 与响应式页面需求；单游客模式无需后端。  
**Alternatives considered**: 增加后端 API（放弃，超出当前用户故事范围）。

## 决策 3：分层架构

**Decision**: 严格采用页面层（`app/`）→ hooks 层（`hooks/`）→ utils 层（`utils/`）分层。  
**Rationale**: 页面负责展示与交互编排；hooks 负责状态与业务流程；utils 负责纯函数和基础设施封装，降低耦合。  
**Alternatives considered**: 页面直接操作 localStorage（放弃，破坏可维护性与复用性）。

## 决策 4：本地存储接入模式

**Decision**: localStorage 访问统一走 `hooks/useStorage.ts` + `utils/storage.ts`。  
**Rationale**: 统一键管理、序列化/反序列化与 SSR 安全判断，避免重复与不一致。  
**Alternatives considered**: 各功能 Hook 自行读写 localStorage（放弃，容易产生键名和容错不一致）。

## 决策 5：评级术语与兼容映射

**Decision**: 用户可见术语统一使用“轻松”；历史“简单”值在读取时映射为“轻松”，后续写入只使用“轻松”语义对应档位。  
**Rationale**: 满足 FR-024 与澄清结论，保证历史数据无损兼容。  
**Alternatives considered**: 同时展示“简单/轻松”（放弃，会造成认知分裂）。

## 决策 6：学习会话算法口径

**Decision**: 采用固定窗口 m=5（n<5 时 m=n），每轮全量评分后按“忘记>困难>良好”重排，标记“轻松”的卡移出并按原顺序补入新卡；会话完成条件为“会话涉及全部卡片至少一次轻松”。  
**Rationale**: 直接对应 FR-020/021/022/023，且与“今日学习完成”文案一致。  
**Alternatives considered**: 每次评分即时重排（放弃，不符合“按轮重排”约束）。

## 决策 7：验证策略

**Decision**: 以 ESLint + 基于 spec 验收场景的手工测试作为本阶段验证方式。  
**Rationale**: 仓库当前无成熟自动化测试基建，先保证需求一致性与可交付性。  
**Alternatives considered**: 立即补齐 E2E/单测全覆盖（放弃，本阶段成本高且不阻塞计划输出）。
