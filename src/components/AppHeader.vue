<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import ThemeToggle from '@/components/ThemeToggle.vue'

const route = useRoute()
const router = useRouter()
const query = ref(typeof route.query.q === 'string' ? route.query.q : '')

const links = [
  { to: '/', label: '首页', match: (path: string) => path === '/' },
  { to: '/tools', label: '工具', match: (path: string) => path.startsWith('/tools') },
  { to: '/skills', label: 'Skills', match: (path: string) => path.startsWith('/skills') },
  { to: '/prompts', label: 'Prompt', match: (path: string) => path.startsWith('/prompts') },
]

const currentPath = computed(() => route.path)

function onSearch() {
  const q = query.value.trim()
  router.push(q ? { name: 'search', query: { q } } : { name: 'search' })
}
</script>

<template>
  <header class="header">
    <div class="container header-inner">
      <RouterLink class="brand" to="/">
        <span class="brand-mark" aria-hidden="true">V</span>
        <span class="brand-text">
          <strong>Vibe Coding Tools</strong>
          <small>程序员的 AI 工具导航中心</small>
        </span>
      </RouterLink>

      <nav class="nav desktop-only" aria-label="主导航">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="nav-link"
          :class="{ active: link.match(currentPath) }"
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <form class="search desktop-only" @submit.prevent="onSearch">
        <label class="sr-only" for="global-search">搜索</label>
        <input
          id="global-search"
          v-model="query"
          class="input"
          type="search"
          placeholder="搜索工具 / Skills / Prompt"
        />
        <button class="btn" type="submit">搜索</button>
      </form>

      <div class="header-actions">
        <RouterLink class="btn btn-ghost mobile-search" to="/search" aria-label="打开搜索">
          搜索
        </RouterLink>
        <ThemeToggle />
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 20;
  backdrop-filter: blur(12px);
  background: color-mix(in srgb, var(--bg) 82%, transparent);
  border-bottom: 1px solid var(--border);
  min-height: var(--header-h);
}

.header-inner {
  min-height: var(--header-h);
  display: flex;
  align-items: center;
  gap: 1rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  min-width: 0;
}

.brand-mark {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background: linear-gradient(145deg, var(--primary), var(--accent));
  color: #fff;
  font-weight: 700;
  flex-shrink: 0;
}

.brand-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.brand-text strong {
  font-size: 0.98rem;
  letter-spacing: -0.02em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.brand-text small {
  color: var(--text-secondary);
  font-size: 0.72rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nav {
  display: flex;
  gap: 0.25rem;
  margin-left: 0.5rem;
}

.nav-link {
  padding: 0.45rem 0.7rem;
  border-radius: 8px;
  color: var(--text-secondary);
  font-weight: 500;
  font-size: 0.92rem;
}

.nav-link:hover,
.nav-link.active {
  color: var(--primary);
  background: var(--primary-soft);
}

.search {
  display: flex;
  gap: 0.5rem;
  margin-left: auto;
  flex: 1;
  max-width: 420px;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-left: auto;
}

.desktop-only {
  display: none;
}

.mobile-search {
  padding-inline: 0.75rem;
}

@media (min-width: 900px) {
  .desktop-only {
    display: flex;
  }

  .mobile-search {
    display: none;
  }

  .header-actions {
    margin-left: 0;
  }

  .brand-text small {
    display: block;
  }
}

@media (max-width: 899px) {
  .brand-text small {
    display: none;
  }
}
</style>
