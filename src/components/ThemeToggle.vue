<script setup lang="ts">
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()
</script>

<template>
  <button
    class="theme-toggle"
    type="button"
    :aria-label="themeStore.theme === 'dark' ? '切换到浅色模式' : '切换到暗色模式'"
    @click="themeStore.toggle()"
  >
    <span aria-hidden="true">{{ themeStore.theme === 'dark' ? '☀' : '☾' }}</span>
  </button>
</template>

<style scoped>
.theme-toggle {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--bg-elevated);
  color: var(--text);
  cursor: pointer;
  display: grid;
  place-items: center;
}

.theme-toggle:hover {
  border-color: var(--primary);
  color: var(--primary);
}
</style>
