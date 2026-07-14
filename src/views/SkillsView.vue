<script setup lang="ts">
import { computed, ref } from 'vue'
import SkillCard from '@/components/SkillCard.vue'
import { skills } from '@/utils/catalog'

const keyword = ref('')
const category = ref('全部')

const categories = computed(() => ['全部', ...new Set(skills.map((item) => item.category))])

const filtered = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return skills.filter((item) => {
    const hitCategory = category.value === '全部' || item.category === category.value
    const hitKeyword =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.problem.toLowerCase().includes(q)
    return hitCategory && hitKeyword
  })
})
</script>

<template>
  <div class="page container">
    <div class="page-header">
      <h1>Skills 技能库</h1>
      <p>了解 Agent Skills 的用途、安装方式与适用场景，把重复工作流固化成可调用技能。</p>
    </div>

    <div class="toolbar">
      <input v-model="keyword" class="input" type="search" placeholder="搜索 Skill…" />
      <select v-model="category" class="select">
        <option v-for="item in categories" :key="item" :value="item">{{ item }}</option>
      </select>
    </div>

    <div v-if="filtered.length" class="grid-cards" style="margin-top: 1.25rem">
      <SkillCard v-for="skill in filtered" :key="skill.id" :skill="skill" />
    </div>
    <div v-else class="empty" style="margin-top: 1.25rem">没有匹配的 Skill。</div>
  </div>
</template>
