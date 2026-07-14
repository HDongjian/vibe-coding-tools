<script setup lang="ts">
import { RouterLink } from 'vue-router'
import ToolCard from '@/components/ToolCard.vue'
import SkillCard from '@/components/SkillCard.vue'
import { tools, skills, prompts } from '@/utils/catalog'
import { downloadByUrl } from '@/utils/download'

const featuredTools = tools.slice(0, 3)
const popularSkills = skills.filter((item) => item.recommended).slice(0, 3)
const stats = [
  { label: 'tools', value: `${tools.length}+`, tip: 'AI 工具' },
  { label: 'skills', value: `${skills.length}+`, tip: 'Skills' },
  { label: 'prompts', value: `${prompts.length}+`, tip: 'Prompt 模板' },
]

const resources = [
  {
    title: '全部 Skills 打包',
    desc: '下载 精选 Skills 打包',
    action: () => downloadByUrl('/downloads/skills-all.zip', 'skills-all.zip'),
  },
  {
    title: 'Skills 说明文档',
    desc: 'skills1 分类目录与使用说明',
    action: () => downloadByUrl('/downloads/skills-guide.md', 'Skills说明文档.md'),
  },
  {
    title: 'Prompt 规范',
    desc: 'AI 软件开发通用提示词规范',
    action: () => downloadByUrl('/downloads/prompts-guide.md', 'AI软件开发通用词提示词规范.md'),
  },
  {
    title: 'AI 使用技巧',
    desc: 'Codex / Cockpit / Skills 路径速查',
    action: () => downloadByUrl('/downloads/ai-tips.md', 'ai使用技巧.md'),
  },
]
</script>

<template>
  <div class="page container">
    <section class="hero">
      <div class="hero-panel">
        <div class="hero-chrome" aria-hidden="true">
          <span class="dot" />
          <span class="dot" />
          <span class="dot" />
          <span class="path">~/vibe-coding-tools</span>
        </div>
        <p class="eyebrow">
          <span class="pulse" aria-hidden="true" />
          system online · developer toolkit
        </p>
        <h1>
          <span class="brand-line">Vibe Coding Tools</span>
          <span class="cursor" aria-hidden="true" />
        </h1>
        <p class="lead">
          给程序员用的 AI 工具导航台：查工具、下 Skills、复制 Prompt，把 AI 编码工作流装进同一处。
        </p>
        <div class="hero-actions">
          <RouterLink class="btn" to="/tools">浏览 AI 工具</RouterLink>
          <RouterLink class="btn btn-soft" to="/prompts">打开 Prompt 库</RouterLink>
          <RouterLink class="btn btn-ghost" to="/skills">安装 Skills</RouterLink>
        </div>
        <p class="prompt-line" aria-hidden="true">
          <span class="prompt-prefix">$</span> open skills --preview --download
          <span class="cursor thin" />
        </p>
      </div>
    </section>

    <section class="stats" aria-label="数据概览">
      <div v-for="(item, index) in stats" :key="item.label" class="stat" :style="{ '--i': index }">
        <span class="stat-label">{{ item.label }}</span>
        <strong>{{ item.value }}</strong>
        <span class="stat-tip">{{ item.tip }}</span>
      </div>
    </section>

    <section class="section" style="--i: 0">
      <div class="section-head">
        <h2><span class="hash">#</span> 资料下载</h2>
      </div>
      <div class="resource-grid">
        <button
          v-for="item in resources"
          :key="item.title"
          class="card resource-card"
          type="button"
          @click="item.action"
        >
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
          <span class="download-label">download →</span>
        </button>
      </div>
    </section>

    <section class="section" style="--i: 1">
      <div class="section-head">
        <h2><span class="hash">#</span> 推荐工具</h2>
        <RouterLink to="/tools">查看全部 →</RouterLink>
      </div>
      <div class="feature-grid">
        <ToolCard v-for="tool in featuredTools" :key="tool.id" :tool="tool" />
      </div>
    </section>

    <section class="section" style="--i: 2">
      <div class="section-head">
        <h2><span class="hash">#</span> 推荐 Skills</h2>
        <RouterLink to="/skills">查看全部 →</RouterLink>
      </div>
      <div class="feature-grid">
        <SkillCard v-for="skill in popularSkills" :key="skill.id" :skill="skill" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  padding: 0.5rem 0 0.25rem;
  animation: boot 0.55s ease both;
}

.hero-panel {
  position: relative;
  border: 1px solid var(--border);
  border-radius: 14px;
  background:
    linear-gradient(180deg, color-mix(in srgb, var(--bg-elevated) 88%, transparent), var(--bg-elevated));
  padding: 1.15rem 1.2rem 1.35rem;
  overflow: hidden;
  box-shadow: var(--shadow);
}

.hero-panel::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    110deg,
    transparent 20%,
    color-mix(in srgb, var(--signal) 8%, transparent) 45%,
    transparent 70%
  );
  transform: translateX(-120%);
  animation: sweep 4.8s ease-in-out 0.8s infinite;
  pointer-events: none;
}

.hero-chrome {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin-bottom: 1rem;
  font-family: var(--mono);
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--border);
}

.dot:nth-child(1) {
  background: #ff5f57;
}
.dot:nth-child(2) {
  background: #febc2e;
}
.dot:nth-child(3) {
  background: #28c840;
}

.path {
  margin-left: 0.55rem;
  opacity: 0.85;
}

.eyebrow {
  margin: 0 0 0.75rem;
  color: var(--signal);
  font-family: var(--mono);
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.pulse {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--signal);
  box-shadow: 0 0 0 0 color-mix(in srgb, var(--signal) 55%, transparent);
  animation: pulse 1.8s ease-out infinite;
}

.hero h1 {
  margin: 0;
  font-family: var(--display);
  font-size: clamp(2rem, 4.2vw + 1rem, 3.2rem);
  letter-spacing: -0.045em;
  line-height: 1.08;
  display: flex;
  align-items: center;
  gap: 0.15rem;
  flex-wrap: wrap;
}

.brand-line {
  background: linear-gradient(120deg, var(--text) 40%, var(--signal));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.cursor {
  width: 0.55rem;
  height: 1.05em;
  background: var(--signal);
  display: inline-block;
  animation: blink 1.05s steps(1) infinite;
  border-radius: 1px;
}

.cursor.thin {
  width: 0.42rem;
  height: 1em;
  vertical-align: text-bottom;
}

.lead {
  margin: 1rem 0 0;
  max-width: 40rem;
  color: var(--text-secondary);
  font-size: 1.05rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin-top: 1.35rem;
}

.prompt-line {
  margin: 1.25rem 0 0;
  font-family: var(--mono);
  font-size: 0.82rem;
  color: var(--text-secondary);
  opacity: 0.9;
}

.prompt-prefix {
  color: var(--signal);
  margin-right: 0.35rem;
}

.stats {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
  margin: 1.35rem 0 2.25rem;
}

.stat {
  background: color-mix(in srgb, var(--bg-elevated) 92%, transparent);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 0.95rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  animation: boot 0.55s ease both;
  animation-delay: calc(0.08s * var(--i));
}

.stat-label {
  font-family: var(--mono);
  font-size: 0.72rem;
  color: var(--signal);
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.stat strong {
  font-size: 1.55rem;
  font-family: var(--mono);
  letter-spacing: -0.03em;
}

.stat-tip {
  color: var(--text-secondary);
  font-size: 0.85rem;
}

.section {
  margin-bottom: 2.25rem;
  animation: boot 0.6s ease both;
  animation-delay: calc(0.12s + 0.06s * var(--i, 0));
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 1rem;
  gap: 1rem;
}

.section-head h2 {
  margin: 0;
  font-family: var(--display);
  font-size: 1.25rem;
  letter-spacing: -0.02em;
}

.hash {
  color: var(--signal);
  font-family: var(--mono);
  margin-right: 0.25rem;
}

.section-head a {
  color: var(--primary);
  font-size: 0.88rem;
  font-weight: 600;
  font-family: var(--mono);
}

.resource-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr;
}

.feature-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr;
}

@media (min-width: 768px) {
  .stats {
    grid-template-columns: repeat(3, 1fr);
  }

  .resource-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .feature-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.resource-card {
  text-align: left;
  cursor: pointer;
  width: 100%;
  color: inherit;
}

.resource-card .download-label {
  display: inline-block;
  margin-top: 0.85rem;
  color: var(--signal);
  font-weight: 600;
  font-size: 0.82rem;
  font-family: var(--mono);
}

@keyframes boot {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes blink {
  0%,
  45% {
    opacity: 1;
  }
  50%,
  100% {
    opacity: 0;
  }
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--signal) 55%, transparent);
  }
  70% {
    box-shadow: 0 0 0 10px transparent;
  }
  100% {
    box-shadow: 0 0 0 0 transparent;
  }
}

@keyframes sweep {
  0%,
  55% {
    transform: translateX(-120%);
  }
  75%,
  100% {
    transform: translateX(120%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-panel::after,
  .pulse,
  .cursor {
    animation: none;
  }
}
</style>
