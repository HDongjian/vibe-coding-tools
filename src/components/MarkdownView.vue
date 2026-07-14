<script setup lang="ts">
import { computed } from 'vue'
import { renderMarkdown } from '@/utils/markdown'

const props = defineProps<{
  source: string
}>()

const html = computed(() => renderMarkdown(props.source || ''))
</script>

<template>
  <div class="markdown-body" v-html="html" />
</template>

<style scoped>
.markdown-body {
  color: var(--text);
  line-height: 1.7;
  font-size: 0.95rem;
  overflow-wrap: anywhere;
}

.markdown-body :deep(h1),
.markdown-body :deep(h2),
.markdown-body :deep(h3),
.markdown-body :deep(h4) {
  margin: 1.4em 0 0.6em;
  line-height: 1.3;
  letter-spacing: -0.02em;
}

.markdown-body :deep(h1) {
  font-size: 1.45rem;
}

.markdown-body :deep(h2) {
  font-size: 1.2rem;
  padding-bottom: 0.35rem;
  border-bottom: 1px solid var(--border);
}

.markdown-body :deep(h3) {
  font-size: 1.05rem;
}

.markdown-body :deep(p),
.markdown-body :deep(ul),
.markdown-body :deep(ol),
.markdown-body :deep(pre),
.markdown-body :deep(blockquote),
.markdown-body :deep(table) {
  margin: 0.75rem 0;
}

.markdown-body :deep(ul),
.markdown-body :deep(ol) {
  padding-left: 1.25rem;
}

.markdown-body :deep(li + li) {
  margin-top: 0.25rem;
}

.markdown-body :deep(a) {
  color: var(--primary);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.markdown-body :deep(code) {
  font-family: var(--mono);
  font-size: 0.86em;
  background: var(--bg-muted);
  border-radius: 6px;
  padding: 0.1em 0.35em;
}

.markdown-body :deep(pre) {
  background: var(--bg-muted);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 0.9rem 1rem;
  overflow-x: auto;
}

.markdown-body :deep(pre code) {
  background: transparent;
  padding: 0;
}

.markdown-body :deep(blockquote) {
  margin-left: 0;
  padding: 0.2rem 0.9rem;
  border-left: 3px solid var(--primary);
  color: var(--text-secondary);
}

.markdown-body :deep(table) {
  width: 100%;
  border-collapse: collapse;
  display: block;
  overflow-x: auto;
}

.markdown-body :deep(th),
.markdown-body :deep(td) {
  border: 1px solid var(--border);
  padding: 0.45rem 0.65rem;
  text-align: left;
}

.markdown-body :deep(th) {
  background: var(--bg-muted);
}

.markdown-body :deep(hr) {
  border: none;
  border-top: 1px solid var(--border);
  margin: 1.4rem 0;
}
</style>
