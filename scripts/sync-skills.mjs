import {
  mkdirSync,
  readdirSync,
  statSync,
  rmSync,
  existsSync,
  cpSync,
  readFileSync,
  writeFileSync,
  unlinkSync,
} from 'node:fs'
import { join, dirname, relative, extname, basename } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
import {
  buildZhDescription,
  buildZhProblem,
  buildZhScenarios,
} from './zh-brief.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const skills1Src = 'D:\\BaiduSyncdisk\\ai\\files\\skills1'
const contentSkills = join(root, 'content', 'skills')
const zipDir = join(root, 'public', 'downloads', 'skills')
const previewDir = join(root, 'public', 'skills')
const allZip = join(root, 'public', 'downloads', 'skills-all.zip')
const manifestPath = join(root, 'public', 'skills', 'manifest.json')
const skillsJsonPath = join(root, 'src', 'data', 'skills.json')
const guidePath = join(root, 'public', 'downloads', 'skills-guide.md')

/** @type {Record<string, Partial<import('../src/types').Skill>>} */
const curatedOverrides = {
  'grill-me': {
    description:
      '需求澄清 / 方案审查型 Skill。实现前像资深架构师一样追问，把想法烤透，避免理解偏差就直接开写。',
    category: '需求分析',
    tier: '精选推荐',
    problem: '需求含糊时 AI 容易直接开写，造成返工。',
    scenarios: ['大型功能开发', '新项目设计', '架构调整', '产品规划'],
    bestPractices: ['一次只确认一个关键决策', '先对齐目标再谈方案', '达成共识后再让 Agent 动代码'],
    exampleImage: '/examples/grill-me使用案例图.png',
    recommended: true,
  },
  'frontend-design': {
    description: '面向有辨识度的前端界面：UI 设计、布局、组件与 CSS 优化，避免千篇一律模板感。',
    category: '前端开发',
    tier: '精选推荐',
    problem: 'AI 生成页面同质化，缺少品牌与层次。',
    scenarios: ['后台管理系统', '工业系统界面', '数据可视化页面', '落地页'],
    bestPractices: ['先定视觉方向', '控制首屏信息密度', '动效用在层级而非装饰噪音'],
    recommended: true,
  },
  'web-artifacts-builder': {
    description: '快速生成 HTML/CSS/JS、Vue/React 组件与 Demo 页面。',
    category: '前端开发',
    tier: '精选推荐',
    recommended: true,
  },
  'canvas-design': {
    description: 'Canvas / 坐标 / 图形算法与动画，适合刻度尺、时间轴、甘特图、可视化编辑器。',
    category: '前端开发',
    tier: '精选推荐',
    recommended: true,
  },
  'webapp-testing': {
    description: '网页与 UI 自动化测试：模拟操作、检查问题、截图对比。',
    category: '测试质量',
    tier: '精选推荐',
    recommended: true,
  },
  'mcp-builder': {
    description: '创建 MCP Server，连接数据库、Git、文件系统与企业 API。',
    category: 'MCP与Agent',
    tier: '精选推荐',
    recommended: true,
  },
  'skill-creator': {
    description: '用于开发自定义 AI 技能，例如组件生成器或领域专用助手。',
    category: 'MCP与Agent',
    tier: '精选推荐',
    recommended: true,
  },
  'doc-coauthoring': {
    description: '结构化协作撰写技术文档、方案、PRD 与设计文档。',
    category: '文档写作',
    tier: '精选推荐',
    exampleImage: '/examples/dpf使用案例图.png',
    exampleDoc: '/examples/doc-coauthoring使用案例.md',
    recommended: true,
  },
  'theme-factory': {
    description: '生成 UI 主题、色彩体系和 Design Token，便于统一项目视觉。',
    category: '设计创意',
    tier: '精选推荐',
    recommended: true,
  },
  'brand-guidelines': {
    description: '整理品牌色、字体与组件规范，帮助设计系统保持一致。',
    category: '设计创意',
    tier: '精选推荐',
    recommended: true,
  },
  'algorithmic-art': {
    description: '用代码生成算法艺术、粒子效果与数学图案，适合视觉实验。',
    category: '设计创意',
    recommended: true,
  },
  'claude-api': {
    description: '面向 Claude API 开发：参数、流式输出与工具调用实践。',
    category: '后端开发',
    recommended: true,
  },
  docx: {
    description: '创建与编辑 Word 文档，适合技术方案、说明书等正式文稿。',
    category: '办公沟通',
    recommended: true,
  },
  pdf: {
    description: '创建、解析与处理 PDF，适合报告与文档产物。',
    category: '办公沟通',
    recommended: true,
  },
  pptx: {
    description: '制作演示文稿，适合项目汇报与产品介绍。',
    category: '办公沟通',
    recommended: true,
  },
  xlsx: {
    description: '处理 Excel 表格：创建、分析与报表整理。',
    category: '办公沟通',
    recommended: true,
  },
  'internal-comms': {
    description: '撰写内部沟通文案：邮件、公告、周报与通知。',
    category: '办公沟通',
    recommended: true,
  },
  'slack-gif-creator': {
    description: '为 Slack 等场景制作轻量动画表情 GIF。',
    category: '设计创意',
    recommended: true,
  },
}

const categoryRules = [
  { category: '云与Azure', patterns: [/^azure/, /^az-/, /appinsights/, /cosmosdb/, /entra/, /fabric-/, /foundry/, /msgraph/, /dataverse/, /power-bi/, /powerbi/, /power-apps/, /power-platform/, /flowstudio/, /semantic-kernel/, /aspire/, /ef-core/, /efcore/, /dotnet/, /csharp/, /aspnet/, /fluentui/, /winui/, /nuget/, /msstore/] },
  { category: '云与AWS', patterns: [/^aws-/, /arduino-azure/] },
  { category: 'MCP与Agent', patterns: [/mcp/, /agent/, /copilot/, /declarative-agents/, /microsoft-agent/, /create-agentsmd/, /ai-team/, /ai-ready/, /structured-autonomy/, /remember/, /quasi-coder/, /harness-engineering/] },
  { category: '前端开发', patterns: [/frontend/, /react/, /vue/, /web-design/, /web-artifacts/, /canvas/, /gsap/, /penpot/, /premium-frontend/, /ui-screenshot/, /chrome-devtools/, /playwright/, /next-intl/] },
  { category: '后端开发', patterns: [/java/, /kotlin/, /spring/, /python/, /php/, /rust/, /ruby/, /swift/, /^go-/, /openapi/, /typespec/, /csharp/, /dotnet/, /aspnet/, /ef-core/, /javax/, /create-spring/] },
  { category: '测试质量', patterns: [/test/, /jest/, /junit/, /pytest/, /pester/, /scoutqa/, /breakdown-test/, /mstest/, /nunit/, /xunit/, /tunit/, /webapp-testing/, /eval-driven/, /agentic-eval/, /quality-playbook/, /doublecheck/, /eyeball/] },
  { category: 'DevOps与Git', patterns: [/github/, /^git-/, /devops/, /docker/, /containerize/, /terraform/, /dependabot/, /codespaces/, /editorconfig/, /multi-stage-dockerfile/, /batch-files/, /cli-mastery/, /import-infrastructure/] },
  { category: '数据库', patterns: [/sql/, /postgres/, /oracle/, /snowflake/, /bigquery/, /qdrant/, /pinecone/, /cosmosdb/, /datanalysis/] },
  { category: '安全合规', patterns: [/security/, /owasp/, /gdpr/, /secret/, /threat/, /audit/, /codeql/, /data-breach/, /agent-supply/, /agent-governance/] },
  { category: '文档写作', patterns: [/doc/, /readme/, /markdown/, /llms/, /tldr/, /documentation/, /comment-code/, /create-specification/, /create-implementation/, /update-specification/, /update-implementation/, /create-llms/, /update-llms/, /create-tldr/, /oo-component/] },
  { category: 'Prompt与AI', patterns: [/prompt/, /^ai-/, /boost-prompt/, /finalize-agent/, /nano-banana/, /arize/, /phoenix/, /eval/, /generate-image/, /resemble/] },
  { category: '设计创意', patterns: [/design/, /draw-?io/, /excalidraw/, /image-/, /theme/, /brand/, /algorithmic-art/, /generate-image/, /adobe/, /rhino3d/, /freecad/, /plantuml/, /slang-shader/] },
  { category: '产品与规划', patterns: [/^gtm-/, /prd/, /breakdown-/, /planning/, /architecture-blueprint/, /create-architectural/, /create-technical-spike/, /project-workflow/, /impediment/, /daily-prep/] },
  { category: '需求分析', patterns: [/grill-me/, /first-ask/, /what-context/, /acquire-codebase/, /context-map/, /mini-context/] },
  { category: '办公沟通', patterns: [/email/, /linkedin/, /meeting/, /brag-sheet/, /docx/, /pdf/, /pptx/, /xlsx/, /internal-comms/, /slack-gif/, /performance-review/, /md-to-docx/] },
  { category: '系统运维', patterns: [/linux/, /debian/, /centos/, /fedora/, /arch-linux/, /diagnose/, /triage/] },
]

function inferCategory(id) {
  const lower = id.toLowerCase()
  for (const rule of categoryRules) {
    if (rule.patterns.some((p) => p.test(lower))) return rule.category
  }
  return '其他'
}

function parseFrontmatter(raw) {
  if (!raw.startsWith('---')) {
    return { meta: {}, body: raw }
  }
  const end = raw.indexOf('\n---', 3)
  if (end < 0) return { meta: {}, body: raw }
  const fm = raw.slice(3, end).trim()
  const body = raw.slice(end + 4).trim()
  /** @type {Record<string, string>} */
  const meta = {}
  for (const line of fm.split('\n')) {
    const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (!m) continue
    let value = m[2].trim()
    if ((value.startsWith("'") && value.endsWith("'")) || (value.startsWith('"') && value.endsWith('"'))) {
      value = value.slice(1, -1)
    }
    meta[m[1]] = value
  }
  return { meta, body }
}

function firstMeaningfulParagraph(body) {
  const lines = body.split(/\r?\n/)
  const chunks = []
  let buf = []
  for (const line of lines) {
    if (line.trim().startsWith('#')) {
      if (buf.length) break
      continue
    }
    if (!line.trim()) {
      if (buf.length) {
        chunks.push(buf.join(' ').trim())
        break
      }
      continue
    }
    if (line.trim().startsWith('```') || line.trim().startsWith('- [ ]') || line.trim().startsWith('|')) {
      if (buf.length) {
        chunks.push(buf.join(' ').trim())
        break
      }
      continue
    }
    buf.push(line.trim())
  }
  if (!chunks.length && buf.length) chunks.push(buf.join(' ').trim())
  return (chunks[0] || '').replace(/\s+/g, ' ').slice(0, 180)
}

function listDirs(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir).filter((name) => statSync(join(dir, name)).isDirectory())
}

function listMarkdownFiles(dir) {
  const files = []
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    const st = statSync(full)
    if (st.isDirectory()) files.push(...listMarkdownFiles(full))
    else if (extname(name).toLowerCase() === '.md') files.push(full)
  }
  return files
}

function compress(sourcePath, zipPath) {
  if (existsSync(zipPath)) rmSync(zipPath)
  const ps = `Compress-Archive -Path '${sourcePath.replace(/'/g, "''")}\\*' -DestinationPath '${zipPath.replace(/'/g, "''")}' -Force`
  const result = spawnSync('powershell', ['-NoProfile', '-Command', ps], { encoding: 'utf8' })
  if (result.status !== 0) {
    throw new Error(`Failed to zip ${sourcePath}: ${result.stderr || result.stdout}`)
  }
}

function syncPreviewMarkdown(skillId, skillPath) {
  const targetRoot = join(previewDir, skillId)
  if (existsSync(targetRoot)) rmSync(targetRoot, { recursive: true, force: true })
  mkdirSync(targetRoot, { recursive: true })
  const mdFiles = listMarkdownFiles(skillPath)
  const docs = []
  for (const file of mdFiles) {
    const rel = relative(skillPath, file).replace(/\\/g, '/')
    const dest = join(targetRoot, rel)
    mkdirSync(dirname(dest), { recursive: true })
    cpSync(file, dest)
    docs.push(rel)
  }
  docs.sort((a, b) => {
    if (a === 'SKILL.md') return -1
    if (b === 'SKILL.md') return 1
    return a.localeCompare(b)
  })
  return docs
}

function ensureCleanDir(dir) {
  if (existsSync(dir)) rmSync(dir, { recursive: true, force: true })
  mkdirSync(dir, { recursive: true })
}

function copySkillSources() {
  ensureCleanDir(contentSkills)
  for (const name of listDirs(skills1Src)) {
    cpSync(join(skills1Src, name), join(contentSkills, name), { recursive: true })
  }
}

function buildSkillRecord(id) {
  const skillPath = join(contentSkills, id)
  const skillMdPath = join(skillPath, 'SKILL.md')
  let enDescription = ''
  let name = id
  if (existsSync(skillMdPath)) {
    const raw = readFileSync(skillMdPath, 'utf8')
    const { meta, body } = parseFrontmatter(raw)
    if (meta.name) name = meta.name
    if (meta.description) enDescription = meta.description.slice(0, 260)
    else {
      const para = firstMeaningfulParagraph(body)
      if (para) enDescription = para
    }
  }

  const override = curatedOverrides[id] || {}
  const category = override.category || inferCategory(id)
  const description =
    override.description || buildZhDescription(id, category, enDescription)

  return {
    id,
    name,
    description,
    install: `下载 zip 后解压到 .cursor/skills/${id}/`,
    usage: `在对话中说明「使用 ${id}」或调用 /${id}`,
    category,
    tier: override.tier || '精选推荐',
    problem: override.problem || buildZhProblem(category),
    scenarios: override.scenarios || buildZhScenarios(category, id),
    bestPractices: override.bestPractices || [
      '先预览 SKILL.md 了解输入输出',
      '按文档准备上下文后再执行',
      '关键结果需人工复核',
    ],
    downloadUrl: `/downloads/skills/${id}.zip`,
    exampleImage: override.exampleImage,
    exampleDoc: override.exampleDoc,
    recommended: override.recommended !== false,
    source: 'skills1',
  }
}

function writeGuide(skills) {
  const byCategory = new Map()
  for (const skill of skills) {
    if (!byCategory.has(skill.category)) byCategory.set(skill.category, [])
    byCategory.get(skill.category).push(skill)
  }
  const categories = [...byCategory.keys()].sort((a, b) => a.localeCompare(b, 'zh'))

  let md = `# Skills 技能说明文档

> **说明：** 本文档覆盖本站精选 Skills（来源 skills1），并按分类整理。  
> 安装方式：下载对应 zip，解压到 \`.cursor/skills/<skill-id>/\`。  
> 也可在 [skills.sh](https://www.skills.sh/) 继续发现更多生态 Skills。

## 1. Skills 概述

Skills 是给 AI Agent 使用的专业能力扩展包。每个 Skill 通常包含 \`SKILL.md\`、模板、脚本和示例，用于让 AI 在特定任务中按固定流程完成工作。

## 2. 数量统计

- 合计：${skills.length}
- 精选推荐：${skills.filter((s) => s.recommended).length}
- 分类数：${categories.length}

## 3. 分类目录

`

  for (const category of categories) {
    const list = byCategory.get(category).sort((a, b) => a.id.localeCompare(b.id))
    md += `### ${category}（${list.length}）\n\n`
    md += `| Skill | 用途 | 来源 |\n|---|---|---|\n`
    for (const skill of list) {
      const desc = skill.description.replace(/\|/g, '\\|').replace(/\n/g, ' ')
      const source = '精选'
      md += `| ${skill.id} | ${desc} | ${source} |\n`
    }
    md += `\n`
  }

  md += `## 4. 推荐使用组合（前端场景）

\`\`\`
grill-me
  ↓
frontend-design
  ↓
web-artifacts-builder / canvas-design
  ↓
webapp-testing
  ↓
skill-creator / mcp-builder
\`\`\`

## 5. 安装提示

1. 在本站 Skills 页按分类浏览并预览 \`SKILL.md\`
2. 下载单个 zip，或下载全部打包
3. 解压到 Cursor Skills 目录后即可在对话中调用
`

  writeFileSync(guidePath, md, 'utf8')
}

function main() {
  const skipPack = process.env.SKIP_PACK === '1'

  if (!skipPack || !existsSync(contentSkills) || listDirs(contentSkills).length === 0) {
    console.log('syncing skill sources...')
    copySkillSources()
  } else {
    console.log('reusing existing content/skills (SKIP_PACK=1)')
  }

  const ids = listDirs(contentSkills).sort((a, b) => a.localeCompare(b))
  console.log(`skills total: ${ids.length}`)

  const skills = ids.map(buildSkillRecord)
  const cleaned = skills.map((s) => {
    const out = { ...s }
    if (!out.exampleImage) delete out.exampleImage
    if (!out.exampleDoc) delete out.exampleDoc
    delete out.source
    return out
  })
  writeFileSync(skillsJsonPath, JSON.stringify(cleaned, null, 2), 'utf8')
  writeGuide(cleaned)
  console.log(`wrote ${skillsJsonPath}`)
  console.log(`wrote ${guidePath}`)

  if (skipPack) {
    console.log('skip packing zips / preview markdown')
    return
  }

  // Clean previous downloads/previews so removed skills disappear
  ensureCleanDir(zipDir)
  ensureCleanDir(previewDir)
  if (existsSync(allZip)) unlinkSync(allZip)

  mkdirSync(zipDir, { recursive: true })
  mkdirSync(previewDir, { recursive: true })

  /** @type {Record<string, string[]>} */
  const manifest = {}
  let i = 0
  for (const id of ids) {
    i += 1
    const skillPath = join(contentSkills, id)
    compress(skillPath, join(zipDir, `${id}.zip`))
    manifest[id] = syncPreviewMarkdown(id, skillPath)
    if (i % 25 === 0 || i === ids.length) {
      console.log(`packed ${i}/${ids.length}`)
    }
  }

  if (existsSync(allZip)) unlinkSync(allZip)
  const allPs = `Compress-Archive -Path '${contentSkills.replace(/'/g, "''")}\\*' -DestinationPath '${allZip.replace(/'/g, "''")}' -Force`
  const allResult = spawnSync('powershell', ['-NoProfile', '-Command', allPs], { encoding: 'utf8' })
  if (allResult.status !== 0) {
    throw new Error(`Failed to zip all skills: ${allResult.stderr || allResult.stdout}`)
  }

  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8')
  console.log('done')
}

main()
