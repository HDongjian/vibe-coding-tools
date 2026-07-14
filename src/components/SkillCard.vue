<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Skill } from '@/types'

defineProps<{ skill: Skill }>()
</script>

<template>
  <RouterLink class="card skill-card" :to="`/skills/${skill.id}`">
    <div class="top">
      <h3>{{ skill.name }}</h3>
      <span class="tag tag-primary">{{ skill.category }}</span>
    </div>
    <p>{{ skill.description }}</p>
    <p class="problem">解决：{{ skill.problem }}</p>
  </RouterLink>
</template>

<style scoped>
.skill-card {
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

.problem {
  margin-top: 0.75rem !important;
  font-size: 0.85rem !important;
}
</style>
