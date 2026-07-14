<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Skill } from '@/types'
import { downloadByUrl } from '@/utils/download'

const props = defineProps<{ skill: Skill }>()

function onDownload(event: Event) {
  event.preventDefault()
  event.stopPropagation()
  if (!props.skill.downloadUrl) return
  downloadByUrl(props.skill.downloadUrl, `${props.skill.id}.zip`)
}
</script>

<template>
  <div class="card skill-card">
    <RouterLink class="body" :to="`/skills/${skill.id}`">
      <div class="top">
        <h3>{{ skill.name }}</h3>
        <span class="tag tag-primary">{{ skill.category }}</span>
      </div>
      <p class="desc">{{ skill.description }}</p>
      <p class="problem">解决：{{ skill.problem }}</p>
    </RouterLink>
    <div class="actions">
      <span v-if="skill.recommended" class="tag tag-primary">推荐</span>
      <span v-else class="spacer" />
      <div class="btns">
        <RouterLink class="btn btn-ghost mini" :to="`/skills/${skill.id}`">预览</RouterLink>
        <button
          v-if="skill.downloadUrl"
          class="btn btn-soft mini"
          type="button"
          @click="onDownload"
        >
          下载
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.skill-card {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  color: inherit;
}

.body {
  display: block;
  color: inherit;
}

.top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 0.75rem;
  align-items: start;
  margin-bottom: 0.55rem;
}

.top h3 {
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.top .tag {
  flex-shrink: 0;
  white-space: nowrap;
}

.desc {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.problem {
  margin-top: 0.75rem !important;
  font-size: 0.85rem !important;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
}

.spacer {
  flex: 1;
}

.btns {
  display: flex;
  gap: 0.45rem;
}

.mini {
  min-height: 34px;
  padding: 0.35rem 0.75rem;
  font-size: 0.85rem;
}
</style>
