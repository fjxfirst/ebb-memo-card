<!-- BEGIN:nextjs-agent-rules -->
## 🗣️ 语言要求

- **思考语言**：所有推理、分析、思考过程必须使用**简体中文**
- **回复语言**：所有回复内容必须使用**简体中文**
- **代码注释**：代码注释优先使用中文（除非是公开库需要英文）

## 📋 项目上下文

本项目是一个 Next.js 前端应用，包含以下目录结构：
- `.specify/` - Spec Kit 规范文档
- `specs/` - 功能规范
- 其他源码目录：`app/`, `components/`, `hooks/`, `utils/`, `types/`
- 路由页面位于 `app/page.tsx`、`app/create/page.tsx`、`app/study/page.tsx`、`app/profile/page.tsx`
- 本地存储键统一使用 `utils/storage.ts` 中的 `StorageKeys`：`ebb-cards`、`ebb-card-group`、`ebb-user`、`ebb-study-progress`、`ebb-session-state`
- TypeScript 路径别名为 `@/* -> ./*`（见 `tsconfig.json`）
- 常用命令（见 `package.json`）：`npm run dev`、`npm run build`、`npm run start`、`npm run lint`

## 代码生成规则
- **组件复用**：生成新的 UI 代码前，必须先扫描 `components/` 目录，确认没有可复用的现有组件（如 `CardForm`、`CardListItem`、`StudyCard`、`RatingButtons`、`Progress`）
- **重复检测**：如果生成的代码中存在重复的 UI 模式，自动提示抽取为公共组件
- **分层约束**：页面层（`app/**/page.tsx`）负责路由与页面编排；状态与业务逻辑优先放在 `hooks/`（如 `useCards`、`useStudy`、`useCardGroup`）；纯函数与存储底层访问放在 `utils/`
- **存储访问约定**：不要在页面或展示组件中直接调用 `localStorage`，统一通过 `hooks/useStorage.ts` + `utils/storage.ts` 访问
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
Current project baseline: `next@16.2.6`, `react@19.2.4`, `react-dom@19.2.4`.
<!-- END:nextjs-agent-rules -->

<!-- SPECKIT START -->
For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan
docs: specs/002-ebb-memo-card-user-story/plan.md
<!-- SPECKIT END -->
## 行为约束

**禁止操作：**
- 禁止在完成任务后自动运行 `npm run lint`
- 禁止运行 `npx eslint` 或任何 lint 相关命令
- 除非用户明确要求，否则不要执行任何代码检查命令

**只做这些：**
- 直接修改代码文件
- 描述修改内容即可
- 让用户在 IDE 中自行运行 lint
