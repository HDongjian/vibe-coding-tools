<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import SkillCard from '@/components/SkillCard.vue'
import { skills } from '@/utils/catalog'
import { downloadByUrl } from '@/utils/download'

const PAGE_SIZE = 24

const keyword = ref('')
const category = ref('全部')
const visibleCount = ref(PAGE_SIZE)
const loadMoreEl = ref<HTMLElement | null>(null)

let observer: IntersectionObserver | null = null

const categoryStats = computed(() => {
  const map = new Map<string, number>()
  for (const item of skills) {
    map.set(item.category, (map.get(item.category) || 0) + 1)
  }
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name, 'zh'))
})

const categories = computed(() => [
  { name: '全部', count: skills.length },
  ...categoryStats.value,
])

const filtered = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return skills.filter((item) => {
    const hitCategory = category.value === '全部' || item.category === category.value
    const hitKeyword =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.id.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.problem.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    return hitCategory && hitKeyword
  })
})

const visibleSkills = computed(() => filtered.value.slice(0, visibleCount.value))
const hasMore = computed(() => visibleCount.value < filtered.value.length)

function resetPaging() {
  visibleCount.value = PAGE_SIZE
}

function loadMore() {
  if (!hasMore.value) return
  visibleCount.value = Math.min(visibleCount.value + PAGE_SIZE, filtered.value.length)
}

function downloadAll() {
  downloadByUrl('/downloads/skills-all.zip', 'skills-all.zip')
}

function downloadGuide() {
  downloadByUrl('/downloads/skills-guide.md', 'Skills说明文档.md')
}

function selectCategory(name: string) {
  category.value = name
}

watch([category, keyword], () => {
  resetPaging()
})

function setupObserver() {
  observer?.disconnect()
  if (!loadMoreEl.value) return
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        loadMore()
      }
    },
    { rootMargin: '240px 0px' },
  )
  observer.observe(loadMoreEl.value)
}

onMounted(async () => {
  await nextTick()
  setupObserver()
})

watch(hasMore, async () => {
  await nextTick()
  setupObserver()
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <div class="page container wide">
    <div class="page-header">
      <h1>Skills 技能库</h1>
      <p>
        已收录精选 Skills（skills1），共 {{ skills.length }} 个。可按分类浏览、预览 Markdown，并单独下载 zip 到
        <code>.cursor/skills/</code>。
      </p>
      <div class="notice">
        <strong>说明：</strong>
        当前站点仅展示 skills1 精选集合。《Skills 说明文档》按分类收录这些 Skills。若需更多生态能力，可到
        <a href="https://www.skills.sh/" target="_blank" rel="noopener">skills.sh</a>
        继续检索。
      </div>
      <div class="toolbar">
        <button class="btn" type="button" @click="downloadAll">下载全部 Skills</button>
        <button class="btn btn-ghost" type="button" @click="downloadGuide">下载说明文档</button>
      </div>
    </div>

    <div class="skills-layout">
      <aside class="category-bar" aria-label="Skills 分类">
        <h2>分类</h2>
        <button
          v-for="item in categories"
          :key="item.name"
          class="category-item"
          type="button"
          :class="{ active: category === item.name }"
          :title="item.name"
          @click="selectCategory(item.name)"
        >
          <span class="cat-name">{{ item.name }}</span>
          <span class="count">{{ item.count }}</span>
        </button>
      </aside>

      <div class="skills-main">
        <div class="toolbar sticky-tools">
          <input
            v-model="keyword"
            class="input"
            type="search"
            placeholder="搜索 Skill 名称、描述、分类…"
          />
          <select v-model="category" class="select mobile-category">
            <option v-for="item in categories" :key="item.name" :value="item.name">
              {{ item.name }}（{{ item.count }}）
            </option>
          </select>
        </div>

        <p class="result-meta">
          当前分类：<strong>{{ category }}</strong>
          · 匹配 {{ filtered.length }} 个
          · 已加载 {{ Math.min(visibleCount, filtered.length) }} 个
        </p>

        <div v-if="visibleSkills.length" class="grid-cards">
          <SkillCard v-for="skill in visibleSkills" :key="skill.id" :skill="skill" />
        </div>
        <div v-else class="empty">没有匹配的 Skill。</div>

        <div v-if="hasMore" ref="loadMoreEl" class="load-more">
          <button class="btn btn-ghost" type="button" @click="loadMore">加载更多</button>
          <span class="hint">向下滚动也会自动加载</span>
        </div>
        <p v-else-if="filtered.length" class="load-done">已全部加载</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
code {
  font-family: var(--mono);
  font-size: 0.88em;
}

.wide.container {
  width: min(100% - 2rem, 1440px);
}

.notice {
  margin-top: 0.85rem;
  padding: 0.85rem 1rem;
  border: 1px solid var(--border);
  border-left: 2px solid var(--signal);
  border-radius: 10px;
  background: color-mix(in srgb, var(--bg-elevated) 90%, transparent);
  color: var(--text-secondary);
  font-size: 0.92rem;
}

.notice a {
  color: var(--signal);
  font-weight: 600;
}

.skills-layout {
  display: grid;
  gap: 1.25rem;
}

.category-bar {
  display: none;
}

.category-bar h2 {
  margin: 0 0 0.75rem;
  font-size: 0.95rem;
}

.category-item {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.65rem;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-secondary);
  border-radius: 10px;
  padding: 0.5rem 0.65rem;
  cursor: pointer;
  text-align: left;
  font-weight: 600;
  min-height: 40px;
}

.category-item:hover {
  background: var(--bg-muted);
  color: var(--text);
}

.category-item.active {
  background: var(--signal-soft);
  color: var(--signal);
}

.cat-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.count {
  flex-shrink: 0;
  font-family: var(--mono);
  font-size: 0.78rem;
  opacity: 0.85;
  white-space: nowrap;
}

.mobile-category {
  min-width: 180px;
}

.sticky-tools {
  position: sticky;
  top: calc(var(--header-h) + 8px);
  z-index: 5;
  padding: 0.65rem 0;
  background: color-mix(in srgb, var(--bg) 88%, transparent);
  backdrop-filter: blur(8px);
}

.result-meta {
  margin: 0.35rem 0 1rem;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.load-more {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.45rem;
  margin: 1.5rem 0 0.5rem;
}

.load-more .hint,
.load-done {
  color: var(--text-secondary);
  font-size: 0.85rem;
  text-align: center;
}

.load-done {
  margin: 1.25rem 0 0;
}

@media (min-width: 960px) {
  .skills-layout {
    grid-template-columns: 260px minmax(0, 1fr);
    align-items: start;
    gap: 1.5rem;
  }

  .category-bar {
    display: block;
    position: sticky;
    top: calc(var(--header-h) + 12px);
    max-height: calc(100vh - var(--header-h) - 24px);
    overflow: auto;
    padding: 0.9rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--bg-elevated);
  }

  .mobile-category {
    display: none;
  }
}
</style>
