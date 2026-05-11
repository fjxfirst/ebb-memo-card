<!-- BEGIN:nextjs-agent-rules -->
## 🗣️ 语言要求

- **思考语言**：所有推理、分析、思考过程必须使用**简体中文**
- **回复语言**：所有回复内容必须使用**简体中文**
- **代码注释**：代码注释优先使用中文（除非是公开库需要英文）

## 📋 项目上下文

本项目是一个 Next.js 前端应用，包含以下目录结构：
- `.specify/` - Spec Kit 规范文档
- `specs/` - 功能规范
- 其他源码目录：`.app/`, `.components/`, `.hooks/`, `.utils/` 等

## 代码生成规则
- **组件复用**：生成新的 UI 代码前，必须先扫描 `src/components/` 目录，确认没有可复用的现有组件
- **重复检测**：如果生成的代码中存在重复的 UI 模式，自动提示抽取为公共组件
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- SPECKIT START -->
For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan
docs: specs/002-ebb-memo-card-user-story/plan.md
<!-- SPECKIT END -->
