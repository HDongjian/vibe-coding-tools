<script setup lang="ts">
import { computed, ref } from 'vue'
import PromptCard from '@/components/PromptCard.vue'
import { prompts } from '@/utils/catalog'
import { downloadByUrl } from '@/utils/download'

const keyword = ref('')
const category = ref('全部')

const categories = computed(() => ['全部', ...new Set(prompts.map((item) => item.category))])

const filtered = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return prompts.filter((item) => {
    const hitCategory = category.value === '全部' || item.category === category.value
    const hitKeyword =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.content.toLowerCase().includes(q) ||
      item.tags.some((tag) => tag.toLowerCase().includes(q))
    return hitCategory && hitKeyword
  })
})

function downloadGuide() {
  downloadByUrl('/downloads/prompts-guide.md', 'AI软件开发通用词提示词规范.md')
}
</script>

<template>
  <div class="page container">
    <div class="page-header">
      <h1>Prompt 提示词库</h1>
      <p>内容整理自《AI 软件开发通用提示词规范》，可复制使用，也可下载完整文档。</p>
      <div class="toolbar">
        <button class="btn btn-ghost" type="button" @click="downloadGuide">下载完整 Prompt 规范</button>
      </div>
    </div>

    <div class="toolbar">
      <input v-model="keyword" class="input" type="search" placeholder="搜索 Prompt…" />
      <select v-model="category" class="select">
        <option v-for="item in categories" :key="item" :value="item">{{ item }}</option>
      </select>
    </div>

    <div v-if="filtered.length" class="grid-cards" style="margin-top: 1.25rem">
      <PromptCard v-for="prompt in filtered" :key="prompt.id" :prompt="prompt" />
    </div>
    <div v-else class="empty" style="margin-top: 1.25rem">没有匹配的 Prompt。</div>
  </div>
</template>
