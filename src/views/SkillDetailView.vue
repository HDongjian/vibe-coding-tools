<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { getSkill } from '@/utils/catalog'

const route = useRoute()
const skill = computed(() => getSkill(String(route.params.id)))
</script>

<template>
  <div class="page container">
    <RouterLink class="back-link" to="/skills">← 返回 Skills</RouterLink>

    <template v-if="skill">
      <div class="page-header">
        <h1>{{ skill.name }}</h1>
        <div class="meta-row">
          <span class="tag tag-primary">{{ skill.category }}</span>
        </div>
        <p>{{ skill.description }}</p>
      </div>

      <section class="detail-panel">
        <h2>解决的问题</h2>
        <p>{{ skill.problem }}</p>
      </section>

      <section class="detail-panel">
        <h2>安装方式</h2>
        <div class="mono-block">{{ skill.install }}</div>
      </section>

      <section class="detail-panel">
        <h2>使用方法</h2>
        <div class="mono-block">{{ skill.usage }}</div>
      </section>

      <section class="detail-panel">
        <h2>适用场景</h2>
        <ul>
          <li v-for="item in skill.scenarios" :key="item">{{ item }}</li>
        </ul>
      </section>

      <section class="detail-panel">
        <h2>最佳实践</h2>
        <ul>
          <li v-for="item in skill.bestPractices" :key="item">{{ item }}</li>
        </ul>
      </section>
    </template>

    <div v-else class="empty">未找到该 Skill。</div>
  </div>
</template>

<style scoped>
.detail-panel p {
  margin: 0;
  color: var(--text-secondary);
}
</style>
