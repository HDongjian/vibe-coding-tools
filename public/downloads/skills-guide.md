# Skills 技能说明文档

> **说明：** 本文档覆盖本站精选 Skills（来源 skills1），并按分类整理。  
> 安装方式：下载对应 zip，解压到 `.cursor/skills/<skill-id>/`。  
> 也可在 [skills.sh](https://www.skills.sh/) 继续发现更多生态 Skills。

## 1. Skills 概述

Skills 是给 AI Agent 使用的专业能力扩展包。每个 Skill 通常包含 `SKILL.md`、模板、脚本和示例，用于让 AI 在特定任务中按固定流程完成工作。

## 2. 数量统计

- 合计：18
- 精选推荐：18
- 分类数：8

## 3. 分类目录

### 办公沟通（5）

| Skill | 用途 | 来源 |
|---|---|---|
| docx | 创建与编辑 Word 文档，适合技术方案、说明书等正式文稿。 | 精选 |
| internal-comms | 撰写内部沟通文案：邮件、公告、周报与通知。 | 精选 |
| pdf | 创建、解析与处理 PDF，适合报告与文档产物。 | 精选 |
| pptx | 制作演示文稿，适合项目汇报与产品介绍。 | 精选 |
| xlsx | 处理 Excel 表格：创建、分析与报表整理。 | 精选 |

### 测试质量（1）

| Skill | 用途 | 来源 |
|---|---|---|
| webapp-testing | 网页与 UI 自动化测试：模拟操作、检查问题、截图对比。 | 精选 |

### 后端开发（1）

| Skill | 用途 | 来源 |
|---|---|---|
| claude-api | 面向 Claude API 开发：参数、流式输出与工具调用实践。 | 精选 |

### 前端开发（3）

| Skill | 用途 | 来源 |
|---|---|---|
| canvas-design | Canvas / 坐标 / 图形算法与动画，适合刻度尺、时间轴、甘特图、可视化编辑器。 | 精选 |
| frontend-design | 面向有辨识度的前端界面：UI 设计、布局、组件与 CSS 优化，避免千篇一律模板感。 | 精选 |
| web-artifacts-builder | 快速生成 HTML/CSS/JS、Vue/React 组件与 Demo 页面。 | 精选 |

### 设计创意（4）

| Skill | 用途 | 来源 |
|---|---|---|
| algorithmic-art | 用代码生成算法艺术、粒子效果与数学图案，适合视觉实验。 | 精选 |
| brand-guidelines | 整理品牌色、字体与组件规范，帮助设计系统保持一致。 | 精选 |
| slack-gif-creator | 为 Slack 等场景制作轻量动画表情 GIF。 | 精选 |
| theme-factory | 生成 UI 主题、色彩体系和 Design Token，便于统一项目视觉。 | 精选 |

### 文档写作（1）

| Skill | 用途 | 来源 |
|---|---|---|
| doc-coauthoring | 结构化协作撰写技术文档、方案、PRD 与设计文档。 | 精选 |

### 需求分析（1）

| Skill | 用途 | 来源 |
|---|---|---|
| grill-me | 需求澄清 / 方案审查型 Skill。实现前像资深架构师一样追问，把想法烤透，避免理解偏差就直接开写。 | 精选 |

### MCP与Agent（2）

| Skill | 用途 | 来源 |
|---|---|---|
| mcp-builder | 创建 MCP Server，连接数据库、Git、文件系统与企业 API。 | 精选 |
| skill-creator | 用于开发自定义 AI 技能，例如组件生成器或领域专用助手。 | 精选 |

## 4. 推荐使用组合（前端场景）

```
grill-me
  ↓
frontend-design
  ↓
web-artifacts-builder / canvas-design
  ↓
webapp-testing
  ↓
skill-creator / mcp-builder
```

## 5. 安装提示

1. 在本站 Skills 页按分类浏览并预览 `SKILL.md`
2. 下载单个 zip，或下载全部打包
3. 解压到 Cursor Skills 目录后即可在对话中调用
