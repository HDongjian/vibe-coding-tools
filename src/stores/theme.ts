import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export type ThemeMode = 'light' | 'dark'

function getSystemTheme(): ThemeMode {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function readStoredTheme(): ThemeMode | null {
  const value = localStorage.getItem('vct-theme')
  return value === 'light' || value === 'dark' ? value : null
}

export const useThemeStore = defineStore('theme', () => {
  const theme = ref<ThemeMode>(readStoredTheme() ?? getSystemTheme())
  const userOverride = ref(readStoredTheme() !== null)

  function applyTheme(mode: ThemeMode) {
    document.documentElement.setAttribute('data-theme', mode)
  }

  function setTheme(mode: ThemeMode) {
    theme.value = mode
    userOverride.value = true
    localStorage.setItem('vct-theme', mode)
  }

  function toggle() {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  function syncWithSystem() {
    if (!userOverride.value) {
      theme.value = getSystemTheme()
    }
  }

  applyTheme(theme.value)

  watch(theme, (mode) => applyTheme(mode), { immediate: true })

  if (typeof window !== 'undefined') {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncWithSystem)
  }

  return { theme, toggle, setTheme }
})
