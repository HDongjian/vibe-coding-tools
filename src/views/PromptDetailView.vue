<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { getPrompt } from '@/utils/catalog'

const route = useRoute()
const prompt = computed(() => getPrompt(String(route.params.id)))
const copied = ref(false)

async function copyContent() {
  if (!prompt.value) return
  try {
    await navigator.clipboard.writeText(prompt.value.content)
    copied.value = true
    window.setTimeout(() => {
      copied.value = false
    }, 1600)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div class="page container">
    <RouterLink class="back-link" to="/prompts">← 返回 Prompt 库</RouterLink>

    <template v-if="prompt">
      <div class="page-header">
        <h1>{{ prompt.title }}</h1>
        <div class="meta-row">
          <span class="tag tag-primary">{{ prompt.category }}</span>
          <span v-for="tag in prompt.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
        <div class="toolbar">
          <button class="btn" type="button" @click="copyContent">
            {{ copied ? '已复制' : '一键复制' }}
          </button>
        </div>
      </div>

      <section class="detail-panel">
        <h2>模板内容</h2>
        <div class="mono-block">{{ prompt.content }}</div>
      </section>
    </template>

    <div v-else class="empty">未找到该 Prompt。</div>
  </div>
</template>
