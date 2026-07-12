<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useSubjectStore } from '@/stores/subject'
import { useCycleStore } from '@/stores/cycle'
import { useObjectiveStore } from '@/stores/objective'
import { useSettingStore } from '@/stores/setting'
import { fmtDate } from '@/utils/date'
import { usedBytes, formatBytes } from '@/utils/storage'

const props = defineProps<{ collapsed: boolean }>()

const router = useRouter()
const subjectStore = useSubjectStore()
const cycleStore = useCycleStore()
const objStore = useObjectiveStore()
const setting = useSettingStore()

const visibleSubjects = computed(() => subjectStore.visible)

const cycles = computed(() => cycleStore.list)
const currentCycleId = computed(() => cycleStore.current?.id)

const storageInfo = computed(() => {
  const b = usedBytes()
  return {
    used: formatBytes(b),
    total: '5 MB', // 浏览器限制
  }
})

function go(path: string) {
  router.push(path)
}
</script>

<template>
  <aside
    class="shrink-0 h-full flex flex-col glass-panel-sm py-4 transition-all duration-200"
    :class="props.collapsed ? 'w-12 px-1.5' : 'w-60 px-4'"
    style="border-radius: 0; border-top: none; border-left: none; border-bottom: none;"
  >
    <!-- Collapsed: icon rail -->
    <template v-if="props.collapsed">
      <div class="flex flex-col items-center gap-3 py-2">
        <button
          v-for="s in visibleSubjects"
          :key="s.id"
          @click="go('/')"
          class="w-8 h-8 rounded-lg flex items-center justify-center hover:opacity-80"
          :title="s.name"
          :style="{ background: s.color + '22' }"
        >
          <span class="w-2 h-2 rounded-full" :style="{ background: s.color }" />
        </button>
        <div class="flex-1"></div>
        <button
          @click="setting.toggleSidebar()"
          class="w-8 h-8 rounded-lg flex items-center justify-center hover:opacity-70"
          :title="'展开侧边栏'"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 4 10 8 6 12" />
          </svg>
        </button>
      </div>
    </template>

    <!-- Expanded -->
    <template v-else>
      <!-- Subject Section -->
      <div class="mb-5">
        <h3
          class="text-xs font-semibold tracking-wide uppercase mb-3 px-1"
          style="color: var(--color-text-secondary);"
        >学科</h3>
        <div class="grid grid-cols-3 gap-1.5">
          <button
            v-for="s in visibleSubjects"
            :key="s.id"
            class="flex items-center gap-1.5 px-2 py-1.5 rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
            style="background: var(--color-muted);"
            :title="s.name"
          >
            <span class="w-2 h-2 rounded-full shrink-0" :style="{ background: s.color }" />
            <span
              class="text-xs font-medium whitespace-nowrap"
              style="color: var(--color-text-primary);"
            >{{ s.name }}</span>
          </button>
        </div>
      </div>

      <!-- Cycle Section -->
      <div class="mb-5">
        <h3
          class="text-xs font-semibold tracking-wide uppercase mb-3 px-1"
          style="color: var(--color-text-secondary);"
        >周期</h3>
        <div class="flex flex-col gap-0.5">
          <button
            v-for="c in cycles"
            :key="c.id"
            @click="cycleStore.setActive(c.id)"
            class="flex items-center gap-2 px-2 py-1.5 rounded-lg cursor-pointer transition-colors"
            :style="
              c.id === currentCycleId
                ? { background: 'var(--color-primary)' }
                : { background: 'transparent' }
            "
          >
            <span
              class="text-sm font-medium whitespace-nowrap"
              :style="
                c.id === currentCycleId
                  ? { color: 'var(--color-primary-foreground)' }
                  : { color: 'var(--color-text-primary)' }
              "
            >{{ c.name }}</span>
          </button>
        </div>
      </div>

      <!-- View Section -->
      <div class="mb-5">
        <h3
          class="text-xs font-semibold tracking-wide uppercase mb-3 px-1"
          style="color: var(--color-text-secondary);"
        >视图</h3>
        <div class="flex flex-col gap-0.5">
          <button
            v-for="(v, i) in [
              { name: '所有 OKR', path: '/' },
              { name: '进行中', path: '/?status=active' },
              { name: '已完成', path: '/?status=completed' },
              { name: '敏捷面板', path: '/board' },
              { name: '统计', path: '/stats' },
              { name: '时间轴', path: '/timeline' },
            ]"
            :key="v.path"
            @click="go(v.path)"
            class="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
          >
            <span
              class="text-sm font-medium whitespace-nowrap"
              style="color: var(--color-text-primary);"
            >{{ v.name }}</span>
            <span
              v-if="i === 0"
              class="text-xs tabular-nums px-1.5 py-0.5 rounded"
              style="background: var(--color-muted); color: var(--color-text-secondary);"
            >{{ objStore.activeCount }}</span>
          </button>
        </div>
      </div>

      <div class="flex-1"></div>

      <!-- Bottom: User + Storage -->
      <div
        class="flex items-center gap-3 px-2 py-2 rounded-lg"
        style="background: var(--color-muted);"
      >
        <div
          class="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
          style="background: var(--color-secondary);"
        >
          <span
            class="text-xs font-semibold"
            style="color: var(--color-text-secondary);"
          >{{ setting.settings.displayName.slice(0, 1) }}</span>
        </div>
        <div class="flex-1 min-w-0">
          <div
            class="text-sm font-medium truncate"
            style="color: var(--color-text-primary);"
          >{{ setting.settings.displayName }}</div>
          <div
            class="text-xs truncate"
            style="color: var(--color-text-secondary);"
          >已用 {{ storageInfo.used }} / {{ storageInfo.total }}</div>
        </div>
      </div>
    </template>
  </aside>
</template>
