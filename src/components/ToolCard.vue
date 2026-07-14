<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Tool } from '@/types'

defineProps<{ tool: Tool }>()
</script>

<template>
  <RouterLink class="card tool-card" :to="`/tools/${tool.id}`">
    <div class="top">
      <span class="logo" aria-hidden="true">{{ tool.logo }}</span>
      <div>
        <h3>{{ tool.name }}</h3>
        <span class="tag tag-primary">{{ tool.category }}</span>
      </div>
      <span class="score">{{ tool.score.toFixed(1) }}</span>
    </div>
    <p>{{ tool.description }}</p>
    <div class="meta-row">
      <span v-for="tag in tool.tags" :key="tag" class="tag">{{ tag }}</span>
    </div>
  </RouterLink>
</template>

<style scoped>
.tool-card {
  display: block;
  color: inherit;
}

.top {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 0.75rem;
  align-items: start;
  margin-bottom: 0.7rem;
}

.logo {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: var(--bg-muted);
  font-size: 1.1rem;
}
</style>
