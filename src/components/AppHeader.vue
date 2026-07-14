<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import ThemeToggle from '@/components/ThemeToggle.vue'

const route = useRoute()
const router = useRouter()
const query = ref(typeof route.query.q === 'string' ? route.query.q : '')

const links = [
  { to: '/', label: 'home', match: (path: string) => path === '/' },
  { to: '/tools', label: 'tools', match: (path: string) => path.startsWith('/tools') },
  { to: '/skills', label: 'skills', match: (path: string) => path.startsWith('/skills') },
  { to: '/prompts', label: 'prompts', match: (path: string) => path.startsWith('/prompts') },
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
        <span class="brand-mark" aria-hidden="true">&gt;_</span>
        <span class="brand-text">
          <strong>Vibe Coding Tools</strong>
          <small>dev toolkit / ai workflow</small>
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
        <span class="search-prefix" aria-hidden="true">/</span>
        <input
          id="global-search"
          v-model="query"
          class="input"
          type="search"
          placeholder="search tools · skills · prompts"
        />
        <button class="btn" type="submit">run</button>
      </form>

      <div class="header-actions">
        <RouterLink class="btn btn-ghost mobile-search" to="/search" aria-label="打开搜索">
          search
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
  backdrop-filter: blur(14px);
  background: color-mix(in srgb, var(--bg) 78%, transparent);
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
  width: 38px;
  height: 38px;
  border-radius: 9px;
  display: grid;
  place-items: center;
  background: var(--bg-elevated);
  border: 1px solid color-mix(in srgb, var(--signal) 45%, var(--border));
  color: var(--signal);
  font-family: var(--mono);
  font-size: 0.78rem;
  font-weight: 600;
  flex-shrink: 0;
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--signal) 12%, transparent);
}

.brand-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.brand-text strong {
  font-family: var(--display);
  font-size: 0.98rem;
  letter-spacing: -0.02em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.brand-text small {
  color: var(--text-secondary);
  font-size: 0.7rem;
  font-family: var(--mono);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nav {
  display: flex;
  gap: 0.2rem;
  margin-left: 0.5rem;
}

.nav-link {
  padding: 0.4rem 0.7rem;
  border-radius: 7px;
  color: var(--text-secondary);
  font-weight: 500;
  font-size: 0.82rem;
  font-family: var(--mono);
  letter-spacing: 0.02em;
  transition: background 0.15s ease, color 0.15s ease;
}

.nav-link:hover,
.nav-link.active {
  color: var(--signal);
  background: var(--signal-soft);
}

.search {
  display: flex;
  gap: 0.45rem;
  margin-left: auto;
  flex: 1;
  max-width: 440px;
  align-items: center;
  position: relative;
}

.search-prefix {
  position: absolute;
  left: 0.75rem;
  z-index: 1;
  color: var(--signal);
  font-family: var(--mono);
  pointer-events: none;
}

.search .input {
  padding-left: 1.55rem;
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
