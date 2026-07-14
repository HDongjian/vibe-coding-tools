<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import MarkdownView from '@/components/MarkdownView.vue'
import { getSkill } from '@/utils/catalog'
import { downloadByUrl } from '@/utils/download'
import { fetchSkillMarkdown, loadSkillManifest } from '@/utils/skillDocs'

const route = useRoute()
const skill = computed(() => getSkill(String(route.params.id)))

const docs = ref<string[]>([])
const activeDoc = ref('')
const markdown = ref('')
const loading = ref(false)
const error = ref('')
const tab = ref<'preview' | 'info'>('preview')

function downloadSkill() {
  if (!skill.value?.downloadUrl) return
  downloadByUrl(skill.value.downloadUrl, `${skill.value.id}.zip`)
}

async function loadDocs(skillId: string) {
  loading.value = true
  error.value = ''
  markdown.value = ''
  docs.value = []
  activeDoc.value = ''

  try {
    const manifest = await loadSkillManifest()
    const list = manifest[skillId] ?? []
    docs.value = list
    activeDoc.value = list.includes('SKILL.md') ? 'SKILL.md' : list[0] || ''
    if (activeDoc.value) {
      markdown.value = await fetchSkillMarkdown(skillId, activeDoc.value)
    } else {
      error.value = '该 Skill 暂无可预览的 Markdown 文档。'
      tab.value = 'info'
    }
  } catch (e) {
    error.value = e instanceof Error ? e.message : '文档加载失败'
    tab.value = 'info'
  } finally {
    loading.value = false
  }
}

async function selectDoc(docPath: string) {
  if (!skill.value || docPath === activeDoc.value) return
  activeDoc.value = docPath
  loading.value = true
  error.value = ''
  try {
    markdown.value = await fetchSkillMarkdown(skill.value.id, docPath)
  } catch (e) {
    markdown.value = ''
    error.value = e instanceof Error ? e.message : '文档加载失败'
  } finally {
    loading.value = false
  }
}

watch(
  () => skill.value?.id,
  (id) => {
    if (id) {
      tab.value = 'preview'
      void loadDocs(id)
    }
  },
  { immediate: true },
)
</script>

<template>
  <div class="page container">
    <RouterLink class="back-link" to="/skills">← 返回 Skills</RouterLink>

    <template v-if="skill">
      <div class="page-header">
        <h1>{{ skill.name }}</h1>
        <div class="meta-row">
          <span class="tag tag-primary">{{ skill.category }}</span>
          <span v-if="skill.tier" class="tag">{{ skill.tier }}</span>
          <span v-if="skill.recommended" class="tag tag-primary">推荐</span>
        </div>
        <p>{{ skill.description }}</p>
        <div class="toolbar">
          <button
            v-if="skill.downloadUrl"
            class="btn"
            type="button"
            @click="downloadSkill"
          >
            下载 Skill（zip）
          </button>
          <a
            v-if="skill.exampleDoc"
            class="btn btn-ghost"
            :href="skill.exampleDoc"
            target="_blank"
            rel="noopener"
          >
            查看案例文档
          </a>
        </div>
      </div>

      <div class="tabs" role="tablist">
        <button
          class="tab"
          type="button"
          role="tab"
          :class="{ active: tab === 'preview' }"
          :aria-selected="tab === 'preview'"
          @click="tab = 'preview'"
        >
          文档预览
        </button>
        <button
          class="tab"
          type="button"
          role="tab"
          :class="{ active: tab === 'info' }"
          :aria-selected="tab === 'info'"
          @click="tab = 'info'"
        >
          概要信息
        </button>
      </div>

      <section v-if="tab === 'preview'" class="detail-panel preview-panel">
        <div v-if="docs.length" class="doc-nav">
          <button
            v-for="doc in docs"
            :key="doc"
            class="doc-chip"
            type="button"
            :class="{ active: doc === activeDoc }"
            @click="selectDoc(doc)"
          >
            {{ doc }}
          </button>
        </div>

        <p v-if="loading" class="status">正在加载 Markdown…</p>
        <p v-else-if="error" class="status error">{{ error }}</p>
        <MarkdownView v-else :source="markdown" />
      </section>

      <template v-else>
        <section v-if="skill.exampleImage" class="detail-panel">
          <h2>使用案例截图</h2>
          <img class="example-img" :src="skill.exampleImage" :alt="`${skill.name} 案例`" />
        </section>

        <section class="detail-panel">
          <h2>解决的问题</h2>
          <p>{{ skill.problem }}</p>
        </section>

        <section class="detail-panel">
          <h2>安装方式</h2>
          <div class="mono-block">{{ skill.install }}</div>
          <p class="hint">
            Cursor Skills 目录示例：
            <code>C:\Users\admin\.cursor\skills\{{ skill.id }}\</code>
          </p>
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
    </template>

    <div v-else class="empty">未找到该 Skill。</div>
  </div>
</template>

<style scoped>
.tabs {
  display: flex;
  gap: 0.4rem;
  margin-bottom: 1rem;
}

.tab {
  border: 1px solid var(--border);
  background: var(--bg-elevated);
  color: var(--text-secondary);
  border-radius: 999px;
  padding: 0.45rem 0.9rem;
  cursor: pointer;
  font-weight: 600;
}

.tab.active {
  background: var(--primary-soft);
  color: var(--primary);
  border-color: transparent;
}

.preview-panel {
  min-height: 240px;
}

.doc-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1rem;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid var(--border);
}

.doc-chip {
  border: 1px solid var(--border);
  background: var(--bg-muted);
  color: var(--text-secondary);
  border-radius: 999px;
  padding: 0.3rem 0.7rem;
  cursor: pointer;
  font-size: 0.82rem;
  font-family: var(--mono);
}

.doc-chip.active {
  background: var(--primary-soft);
  color: var(--primary);
  border-color: transparent;
}

.status {
  margin: 0;
  color: var(--text-secondary);
}

.status.error {
  color: var(--danger);
}

.detail-panel p {
  margin: 0;
  color: var(--text-secondary);
}

.hint {
  margin-top: 0.75rem !important;
  font-size: 0.88rem;
}

.hint code {
  font-family: var(--mono);
  font-size: 0.82rem;
}

.example-img {
  width: 100%;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--bg-muted);
}
</style>
