<script setup lang="ts">
import { computed, ref } from 'vue'
import ToolCard from '@/components/ToolCard.vue'
import { tools } from '@/utils/catalog'

const keyword = ref('')
const category = ref('全部')
const sortBy = ref<'score' | 'name'>('score')

const categories = computed(() => ['全部', ...new Set(tools.map((item) => item.category))])

const filtered = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  let list = tools.filter((item) => {
    const hitCategory = category.value === '全部' || item.category === category.value
    const hitKeyword =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.tags.some((tag) => tag.toLowerCase().includes(q))
    return hitCategory && hitKeyword
  })

  list = [...list].sort((a, b) =>
    sortBy.value === 'score' ? b.score - a.score : a.name.localeCompare(b.name, 'zh'),
  )
  return list
})
</script>

<template>
  <div class="page container">
    <div class="page-header">
      <h1>AI 工具库</h1>
      <p>按分类浏览 AI IDE、Agent 与常用开发工具，查看安装方式与使用技巧。</p>
    </div>

    <div class="toolbar">
      <input v-model="keyword" class="input" type="search" placeholder="筛选工具名称、标签…" />
      <select v-model="category" class="select">
        <option v-for="item in categories" :key="item" :value="item">{{ item }}</option>
      </select>
      <select v-model="sortBy" class="select">
        <option value="score">按推荐指数</option>
        <option value="name">按名称</option>
      </select>
    </div>

    <div v-if="filtered.length" class="grid-cards" style="margin-top: 1.25rem">
      <ToolCard v-for="tool in filtered" :key="tool.id" :tool="tool" />
    </div>
    <div v-else class="empty" style="margin-top: 1.25rem">没有匹配的工具，试试其他关键词。</div>
  </div>
</template>
