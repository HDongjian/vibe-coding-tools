<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const items = [
  { to: '/', label: 'home', match: (path: string) => path === '/' },
  { to: '/tools', label: 'tools', match: (path: string) => path.startsWith('/tools') },
  { to: '/skills', label: 'skills', match: (path: string) => path.startsWith('/skills') },
  { to: '/prompts', label: 'prompts', match: (path: string) => path.startsWith('/prompts') },
]

const path = computed(() => route.path)
</script>

<template>
  <nav class="mobile-nav" aria-label="底部导航">
    <RouterLink
      v-for="item in items"
      :key="item.to"
      :to="item.to"
      class="item"
      :class="{ active: item.match(path) }"
    >
      {{ item.label }}
    </RouterLink>
  </nav>
</template>

<style scoped>
.mobile-nav {
  position: fixed;
  inset: auto 0 0 0;
  z-index: 30;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  height: var(--bottom-nav-h);
  background: color-mix(in srgb, var(--bg-elevated) 92%, transparent);
  backdrop-filter: blur(12px);
  border-top: 1px solid var(--border);
  padding-bottom: env(safe-area-inset-bottom);
}

.item {
  display: grid;
  place-items: center;
  font-size: 0.78rem;
  font-weight: 600;
  font-family: var(--mono);
  letter-spacing: 0.02em;
  color: var(--text-secondary);
}

.item.active {
  color: var(--signal);
}

@media (min-width: 900px) {
  .mobile-nav {
    display: none;
  }
}
</style>
