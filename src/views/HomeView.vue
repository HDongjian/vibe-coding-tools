<script setup lang="ts">
import { RouterLink } from 'vue-router'
import ToolCard from '@/components/ToolCard.vue'
import SkillCard from '@/components/SkillCard.vue'
import { tools, skills, prompts } from '@/utils/catalog'
import { downloadByUrl } from '@/utils/download'

const featuredTools = tools.slice(0, 3)
const popularSkills = skills.filter((item) => item.recommended).slice(0, 3)
const stats = [
  { label: 'AI 工具', value: `${tools.length}+` },
  { label: 'Skills', value: `${skills.length}+` },
  { label: 'Prompt 模板', value: `${prompts.length}+` },
]

const resources = [
  {
    title: '全部 Skills 打包',
    desc: '下载 skills1 精选 Skills 打包',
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
      <p class="eyebrow">Vibe Coding Tools</p>
      <h1>程序员的 AI 工具导航中心</h1>
      <p class="lead">
        汇总常用 AI 工具、可下载 Skills，以及来自实战文档的 Prompt 规范与使用案例。
      </p>
      <div class="hero-actions">
        <RouterLink class="btn" to="/tools">浏览 AI 工具</RouterLink>
        <RouterLink class="btn btn-soft" to="/prompts">学习 Prompt</RouterLink>
        <RouterLink class="btn btn-ghost" to="/skills">查看 Skills</RouterLink>
      </div>
    </section>

    <section class="stats" aria-label="数据概览">
      <div v-for="item in stats" :key="item.label" class="stat">
        <strong>{{ item.value }}</strong>
        <span>{{ item.label }}</span>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <h2>资料下载</h2>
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
          <span class="download-label">点击下载</span>
        </button>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <h2>推荐工具</h2>
        <RouterLink to="/tools">查看全部</RouterLink>
      </div>
      <div class="feature-grid">
        <ToolCard v-for="tool in featuredTools" :key="tool.id" :tool="tool" />
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <h2>推荐 Skills</h2>
        <RouterLink to="/skills">查看全部</RouterLink>
      </div>
      <div class="feature-grid">
        <SkillCard v-for="skill in popularSkills" :key="skill.id" :skill="skill" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  padding: 1.5rem 0 0.5rem;
  animation: rise 0.45s ease both;
}

.eyebrow {
  margin: 0 0 0.6rem;
  color: var(--primary);
  font-family: var(--mono);
  font-size: 0.85rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.hero h1 {
  margin: 0;
  font-size: clamp(2rem, 4vw + 1rem, 3rem);
  letter-spacing: -0.04em;
  line-height: 1.15;
  max-width: 12ch;
}

.lead {
  margin: 1rem 0 0;
  max-width: 36rem;
  color: var(--text-secondary);
  font-size: 1.05rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin-top: 1.4rem;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
  margin: 2rem 0 2.5rem;
  animation: rise 0.55s ease both;
}

.stat {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.stat strong {
  font-size: 1.4rem;
  font-family: var(--mono);
  letter-spacing: -0.03em;
}

.stat span {
  color: var(--text-secondary);
  font-size: 0.85rem;
}

.section {
  margin-bottom: 2.25rem;
  animation: rise 0.65s ease both;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 1rem;
}

.section-head h2 {
  margin: 0;
  font-size: 1.25rem;
}

.section-head a {
  color: var(--primary);
  font-size: 0.92rem;
  font-weight: 600;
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
  color: var(--primary);
  font-weight: 600;
  font-size: 0.88rem;
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 767px) {
  .hero h1 {
    max-width: none;
  }

  .stats {
    grid-template-columns: 1fr;
  }
}
</style>
