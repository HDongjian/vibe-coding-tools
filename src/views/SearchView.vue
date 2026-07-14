<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { searchAll } from '@/utils/catalog'

const route = useRoute()
const router = useRouter()
const query = ref(typeof route.query.q === 'string' ? route.query.q : '')

watch(
  () => route.query.q,
  (value) => {
    query.value = typeof value === 'string' ? value : ''
  },
)

const results = computed(() => searchAll(query.value))

const typeLabel: Record<string, string> = {
  tool: '工具',
  skill: 'Skill',
  prompt: 'Prompt',
}

function submit() {
  const q = query.value.trim()
  router.replace(q ? { name: 'search', query: { q } } : { name: 'search' })
}
</script>

<template>
  <div class="page container">
    <div class="page-header">
      <h1>全局搜索</h1>
      <p>在本地 mock 数据中搜索工具、Skills 与 Prompt。</p>
    </div>

    <form class="toolbar" @submit.prevent="submit">
      <input
        v-model="query"
        class="input"
        type="search"
        placeholder="输入关键词，例如 Cursor、TDD、Code Review"
        autofocus
      />
      <button class="btn" type="submit">搜索</button>
    </form>

    <p v-if="query.trim()" class="result-count">
      找到 <strong>{{ results.length }}</strong> 条与「{{ query.trim() }}」相关的结果
    </p>

    <div v-if="!query.trim()" class="empty" style="margin-top: 1.25rem">
      输入关键词开始搜索。也可以从导航进入各分类浏览。
    </div>

    <div v-else-if="!results.length" class="empty" style="margin-top: 1.25rem">
      没有匹配结果，换个词试试。
    </div>

    <div v-else class="results">
      <RouterLink v-for="item in results" :key="`${item.type}-${item.id}`" class="card result" :to="item.path">
        <div class="top">
          <h3>{{ item.title }}</h3>
          <span class="tag tag-primary">{{ typeLabel[item.type] }} · {{ item.category }}</span>
        </div>
        <p>{{ item.description }}</p>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.result-count {
  margin: 1rem 0 0;
  color: var(--text-secondary);
  font-size: 0.92rem;
}

.results {
  display: grid;
  gap: 0.85rem;
  margin-top: 1rem;
}

.result {
  display: block;
  color: inherit;
}

.top {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  align-items: start;
  margin-bottom: 0.45rem;
}
</style>
