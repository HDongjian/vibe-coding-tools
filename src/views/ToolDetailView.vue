<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { getTool } from '@/utils/catalog'

const route = useRoute()
const tool = computed(() => getTool(String(route.params.id)))
</script>

<template>
  <div class="page container">
    <RouterLink class="back-link" to="/tools">← 返回工具库</RouterLink>

    <template v-if="tool">
      <div class="page-header">
        <div class="title-row">
          <span class="logo" aria-hidden="true">{{ tool.logo }}</span>
          <div>
            <h1>{{ tool.name }}</h1>
            <div class="meta-row">
              <span class="tag tag-primary">{{ tool.category }}</span>
              <span class="score">推荐 {{ tool.score.toFixed(1) }}</span>
              <span class="tag">{{ tool.pricing }}</span>
            </div>
          </div>
        </div>
        <p>{{ tool.description }}</p>
        <div class="toolbar">
          <a class="btn" :href="tool.website" target="_blank" rel="noopener noreferrer">访问官网</a>
        </div>
      </div>

      <section class="detail-panel">
        <h2>适用场景</h2>
        <ul>
          <li v-for="item in tool.scenarios" :key="item">{{ item }}</li>
        </ul>
      </section>

      <section class="detail-panel">
        <h2>安装方式</h2>
        <div class="mono-block">{{ tool.install }}</div>
      </section>

      <section class="detail-panel">
        <h2>使用技巧</h2>
        <ul>
          <li v-for="item in tool.tips" :key="item">{{ item }}</li>
        </ul>
      </section>

      <section class="detail-panel">
        <h2>标签</h2>
        <div class="meta-row">
          <span v-for="tag in tool.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
      </section>
    </template>

    <div v-else class="empty">未找到该工具。</div>
  </div>
</template>

<style scoped>
.title-row {
  display: flex;
  gap: 1rem;
  align-items: start;
}

.logo {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  font-size: 1.4rem;
}
</style>
