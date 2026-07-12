<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { renderMarkdown } from '@/utils/markdown'

const loading = ref(true)
const error = ref<string | null>(null)
const content = ref('')
const nav = ref<Array<{ title: string; slug: string }>>([
  { title: '欢迎', slug: 'index' },
  { title: '快速开始', slug: 'getting-started' },
  { title: 'OKR 概念', slug: 'concepts/okr' },
  { title: '四种 KR 类型', slug: 'concepts/kr-types' },
  { title: '敏捷面板', slug: 'features/agile-panel' },
  { title: '周期管理', slug: 'features/cycle' },
  { title: '学科管理', slug: 'features/subject' },
  { title: '导出与备份', slug: 'features/export' },
  { title: '键盘快捷键', slug: 'shortcuts' },
  { title: '常见问题', slug: 'faq' },
])

const currentSlug = ref('index')

async function loadDoc(slug: string) {
  currentSlug.value = slug
  loading.value = true
  error.value = null
  try {
    const res = await fetch(`./docs/${slug}.md`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const md = await res.text()
    content.value = renderMarkdown(md)
  } catch (e: any) {
    error.value = e?.message ?? '加载失败'
    content.value = ''
  } finally {
    loading.value = false
  }
}

onMounted(() => loadDoc('index'))

const html = computed(() => content.value)
</script>

<template>
  <div class="h-full flex">
    <!-- Sidebar -->
    <aside
      class="w-56 shrink-0 h-full overflow-y-auto py-6 px-4"
      style="border-right: 1px solid var(--color-border);"
    >
      <h3
        class="text-xs font-semibold tracking-wide uppercase mb-3 px-1"
        style="color: var(--color-text-secondary);"
      >文档</h3>
      <nav class="space-y-0.5">
        <button
          v-for="n in nav"
          :key="n.slug"
          @click="loadDoc(n.slug)"
          class="w-full text-left px-2 py-1.5 rounded-lg text-sm transition-colors"
          :style="{
            background: n.slug === currentSlug ? 'var(--color-primary)' : 'transparent',
            color: n.slug === currentSlug ? 'var(--color-primary-foreground)' : 'var(--color-text-primary)',
          }"
        >{{ n.title }}</button>
      </nav>
    </aside>

    <!-- Content -->
    <main class="flex-1 h-full overflow-y-auto">
      <article
        class="max-w-2xl mx-auto px-8 py-8 prose-content"
      >
        <div v-if="loading" class="text-center py-16" style="color: var(--color-text-secondary);">加载中…</div>
        <div v-else-if="error" class="text-center py-16" style="color: var(--color-destructive);">{{ error }}</div>
        <div v-else v-html="html" />
      </article>
    </main>
  </div>
</template>

<style>
.prose-content {
  color: var(--color-text-primary);
  font-size: 14px;
  line-height: 1.7;
}
.prose-content h1 {
  font-size: 28px;
  font-weight: 600;
  margin: 0 0 24px;
  letter-spacing: -0.01em;
}
.prose-content h2 {
  font-size: 20px;
  font-weight: 600;
  margin: 32px 0 12px;
  letter-spacing: -0.005em;
}
.prose-content h3 {
  font-size: 16px;
  font-weight: 600;
  margin: 24px 0 8px;
}
.prose-content p {
  margin: 0 0 12px;
}
.prose-content ul,
.prose-content ol {
  margin: 0 0 12px;
  padding-left: 24px;
}
.prose-content li {
  margin-bottom: 4px;
}
.prose-content code {
  font-family: var(--font-mono);
  font-size: 0.9em;
  background: var(--color-muted);
  padding: 2px 6px;
  border-radius: 4px;
}
.prose-content pre {
  background: var(--color-muted);
  padding: 12px;
  border-radius: 8px;
  overflow-x: auto;
  margin: 0 0 16px;
}
.prose-content pre code {
  background: transparent;
  padding: 0;
}
.prose-content a {
  color: var(--color-primary);
  text-decoration: underline;
  text-underline-offset: 2px;
}
.prose-content blockquote {
  border-left: 3px solid var(--color-border);
  padding-left: 16px;
  margin: 16px 0;
  color: var(--color-text-secondary);
}
.prose-content kbd {
  font-family: var(--font-mono);
  font-size: 11px;
  background: var(--color-muted);
  border: 1px solid var(--color-border);
  padding: 2px 6px;
  border-radius: 4px;
}
</style>
