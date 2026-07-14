<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Prompt } from '@/types'

defineProps<{ prompt: Prompt }>()
</script>

<template>
  <RouterLink class="card prompt-card" :to="`/prompts/${prompt.id}`">
    <div class="top">
      <h3>{{ prompt.title }}</h3>
      <span class="tag tag-primary">{{ prompt.category }}</span>
    </div>
    <p class="preview">{{ prompt.content }}</p>
    <div class="meta-row">
      <span v-for="tag in prompt.tags" :key="tag" class="tag">{{ tag }}</span>
    </div>
  </RouterLink>
</template>

<style scoped>
.prompt-card {
  display: block;
  color: inherit;
}

.top {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  align-items: start;
  margin-bottom: 0.55rem;
}

.preview {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  white-space: pre-wrap;
}
</style>
