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
    <span class="glyph" aria-hidden="true">{{ themeStore.theme === 'dark' ? 'SUN' : 'NIGHT' }}</span>
  </button>
</template>

<style scoped>
.theme-toggle {
  min-width: 40px;
  height: 40px;
  padding-inline: 0.55rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--bg-elevated);
  color: var(--text-secondary);
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: border-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
}

.glyph {
  font-family: var(--mono);
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.theme-toggle:hover {
  border-color: var(--signal);
  color: var(--signal);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--signal) 20%, transparent);
}
</style>
