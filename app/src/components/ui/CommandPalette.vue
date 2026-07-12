<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { useCommandPalette } from '@/composables/useCommandPalette'
import { useObjectiveStore } from '@/stores/objective'
import { useSettingStore } from '@/stores/setting'

const palette = useCommandPalette()
const router = useRouter()
const objStore = useObjectiveStore()
const setting = useSettingStore()

const query = ref('')
const cursor = ref(0)
const inputRef = ref<HTMLInputElement | null>(null)

interface Cmd {
  id: string
  label: string
  hint?: string
  group: '导航' | '目标' | '主题' | '操作'
  run: () => void
}

const baseCommands: Cmd[] = [
  { id: 'go-home', label: '前往主页', hint: '/', group: '导航', run: () => router.push('/') },
  { id: 'go-board', label: '前往敏捷面板', hint: '/board', group: '导航', run: () => router.push('/board') },
  { id: 'go-stats', label: '前往统计', hint: '/stats', group: '导航', run: () => router.push('/stats') },
  { id: 'go-timeline', label: '前往时间轴', hint: '/timeline', group: '导航', run: () => router.push('/timeline') },
  { id: 'go-docs', label: '打开文档', hint: '/docs', group: '导航', run: () => router.push('/docs') },
  { id: 'go-settings', label: '打开设置', hint: '/settings', group: '导航', run: () => router.push('/settings') },
  { id: 'theme-light', label: '切换为亮色', group: '主题', run: () => setting.setTheme('light') },
  { id: 'theme-dark', label: '切换为暗色', group: '主题', run: () => setting.setTheme('dark') },
  { id: 'theme-system', label: '跟随系统主题', group: '主题', run: () => setting.setTheme('system') },
  { id: 'toggle-sidebar', label: '折叠 / 展开侧边栏', group: '操作', run: () => setting.toggleSidebar() },
]

const allCommands = computed<Cmd[]>(() => {
  const list: Cmd[] = [...baseCommands]
  objStore.list.forEach((o) => {
    list.push({
      id: 'obj-' + o.id,
      label: o.title || '（未命名）',
      hint: '跳转到目标',
      group: '目标',
      run: () => {
        router.push({ path: '/', query: {} })
        // 高亮选中
        setTimeout(() => {
          const event = new CustomEvent('select-objective', { detail: o.id })
          window.dispatchEvent(event)
        }, 100)
      },
    })
  })
  return list
})

const filtered = computed<Cmd[]>(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return allCommands.value
  return allCommands.value.filter(
    (c) =>
      c.label.toLowerCase().includes(q) ||
      c.hint?.toLowerCase().includes(q) ||
      c.group.toLowerCase().includes(q),
  )
})

watch(filtered, () => {
  cursor.value = 0
})

watch(
  () => palette.openState.value,
  async (v) => {
    if (v) {
      query.value = ''
      cursor.value = 0
      await nextTick()
      inputRef.value?.focus()
    }
  },
)

function onKeyDown(e: KeyboardEvent) {
  if (!palette.openState.value) return
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    cursor.value = Math.min(cursor.value + 1, filtered.value.length - 1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    cursor.value = Math.max(cursor.value - 1, 0)
  } else if (e.key === 'Enter') {
    e.preventDefault()
    runCurrent()
  } else if (e.key === 'Escape') {
    palette.close()
  }
}

function runCurrent() {
  const cmd = filtered.value[cursor.value]
  if (cmd) {
    cmd.run()
    palette.close()
  }
}

function runCmd(cmd: Cmd) {
  cmd.run()
  palette.close()
}

onMounted(() => window.addEventListener('keydown', onKeyDown))
onUnmounted(() => window.removeEventListener('keydown', onKeyDown))
</script>

<template>
  <Teleport to="body">
    <transition name="cmd">
      <div
        v-if="palette.openState.value"
        class="fixed inset-0 z-[60] flex items-start justify-center pt-[15vh]"
        @click.self="palette.close()"
      >
        <div class="absolute inset-0" style="background: rgba(0,0,0,0.2); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);" />
        <div
          class="relative w-full max-w-xl mx-4 glass-panel-lg overflow-hidden"
          style="border-radius: var(--radius-sheet);"
        >
          <div class="flex items-center gap-3 px-4 py-3" style="border-bottom: 1px solid var(--color-border);">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="7" cy="7" r="4.5" />
              <line x1="10.5" y1="10.5" x2="14" y2="14" />
            </svg>
            <input
              ref="inputRef"
              v-model="query"
              placeholder="输入命令或搜索目标…"
              class="flex-1 bg-transparent text-sm outline-none"
              style="color: var(--color-text-primary);"
            />
            <kbd class="text-[10px] px-1.5 py-0.5 rounded" style="background: var(--color-muted); color: var(--color-text-secondary);">ESC</kbd>
          </div>

          <div class="max-h-96 overflow-y-auto p-2">
            <div
              v-for="(group, gi) in ['导航', '目标', '主题', '操作'] as const"
              :key="group"
              v-show="filtered.some((c) => c.group === group)"
              class="mb-1"
            >
              <div class="text-[10px] font-semibold uppercase tracking-wide px-2 py-1" style="color: var(--color-text-secondary);">
                {{ group }}
              </div>
              <button
                v-for="cmd in filtered.filter((c) => c.group === group)"
                :key="cmd.id"
                @click="runCmd(cmd)"
                @mouseenter="cursor = filtered.indexOf(cmd)"
                class="w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-sm text-left transition-colors"
                :style="{
                  background: cursor === filtered.indexOf(cmd) ? 'var(--color-muted)' : 'transparent',
                  color: 'var(--color-text-primary)',
                }"
              >
                <span class="flex-1 truncate">{{ cmd.label }}</span>
                <span v-if="cmd.hint" class="text-[10px] tabular-nums" style="color: var(--color-text-secondary);">{{ cmd.hint }}</span>
              </button>
            </div>
            <div v-if="filtered.length === 0" class="text-center py-6 text-xs" style="color: var(--color-text-secondary);">
              无匹配结果
            </div>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
.cmd-enter-active,
.cmd-leave-active {
  transition: opacity 180ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.cmd-enter-active > div:last-child,
.cmd-leave-active > div:last-child {
  transition: transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 220ms;
}
.cmd-enter-from,
.cmd-leave-to {
  opacity: 0;
}
.cmd-enter-from > div:last-child {
  transform: translateY(-8px) scale(0.98);
  opacity: 0;
}
.cmd-leave-to > div:last-child {
  transform: translateY(-8px) scale(0.98);
  opacity: 0;
}
</style>
