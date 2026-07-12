<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useSettingStore } from '@/stores/setting'
import { useCycleStore } from '@/stores/cycle'
import { useCommandPalette } from '@/composables/useCommandPalette'
import { computed } from 'vue'

const router = useRouter()
const setting = useSettingStore()
const cycleStore = useCycleStore()
const palette = useCommandPalette()

const cycleName = computed(() => cycleStore.current?.name ?? '本周')

function go(path: string) {
  router.push(path)
}
</script>

<template>
  <header
    class="h-16 shrink-0 flex items-center justify-between px-6 glass-panel-sm"
    style="border-radius: 0; border-top: none; border-left: none; border-right: none;"
  >
    <!-- Left: Logo + Name -->
    <div class="flex items-center gap-3">
      <button
        @click="go('/')"
        class="flex items-center gap-3 group"
        aria-label="返回主页"
      >
        <div
          class="w-8 h-8 rounded-lg flex items-center justify-center transition-transform group-hover:scale-105"
          style="background: var(--color-primary);"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z"
              fill="var(--color-primary-foreground)"
            />
          </svg>
        </div>
        <span
          class="text-base font-semibold tracking-tight"
          style="color: var(--color-text-primary);"
        >SageOKR</span>
      </button>
    </div>

    <!-- Center: Cycle selector + Search -->
    <div class="flex items-center gap-3">
      <div
        class="flex items-center gap-2 px-3 py-1.5 rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
        style="background: var(--color-muted); border: 1px solid var(--color-border);"
        @click="go('/settings')"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="1" y="2" width="12" height="10" rx="2" />
          <line x1="1" y1="5" x2="13" y2="5" />
        </svg>
        <span class="text-sm font-medium whitespace-nowrap" style="color: var(--color-text-primary);">
          {{ cycleName }}
        </span>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M2.5 3.75L5 6.25L7.5 3.75" />
        </svg>
      </div>

      <button
        @click="palette.open()"
        class="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors"
        style="background: var(--color-muted); border: 1px solid var(--color-border); width: 220px;"
        aria-label="搜索"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="6" cy="6" r="4" />
          <line x1="9.2" y1="9.2" x2="13" y2="13" />
        </svg>
        <span class="text-sm flex-1 text-left" style="color: var(--color-text-secondary);">搜索...</span>
        <kbd
          class="text-[10px] px-1.5 py-0.5 rounded"
          style="background: var(--color-background); color: var(--color-text-secondary); border: 1px solid var(--color-border);"
        >⌘K</kbd>
      </button>
    </div>

    <!-- Right: Theme toggle + Settings -->
    <div class="flex items-center gap-2">
      <button
        @click="setting.toggleTheme()"
        class="w-8 h-8 rounded-lg flex items-center justify-center hover:opacity-70 transition-opacity"
        :aria-label="setting.isDark ? '切换到亮色' : '切换到暗色'"
      >
        <!-- 太阳 -->
        <svg v-if="setting.isDark" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="9" cy="9" r="3.5" />
          <path d="M9 2V1M9 17V16M2 9H1M17 9H16M3.76 3.76L3.05 3.05M14.95 14.95L14.24 14.24M3.76 14.24L3.05 14.95M14.95 3.05L14.24 3.76" />
        </svg>
        <!-- 月亮 -->
        <svg v-else width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M16 11.5A7 7 0 0 1 6.5 2 7 7 0 1 0 16 11.5Z" />
        </svg>
      </button>
      <button
        @click="setting.toggleSidebar()"
        class="w-8 h-8 rounded-lg flex items-center justify-center hover:opacity-70 transition-opacity"
        aria-label="折叠侧边栏"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="5" x2="15" y2="5" />
          <line x1="3" y1="9" x2="15" y2="9" />
          <line x1="3" y1="13" x2="15" y2="13" />
        </svg>
      </button>
      <button
        @click="go('/settings')"
        class="w-8 h-8 rounded-lg flex items-center justify-center hover:opacity-70 transition-opacity"
        aria-label="设置"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="9" cy="9" r="2.5" />
          <path d="M9 1.5V3M9 15V16.5M1.5 9H3M15 9H16.5M3.1 3.1L4.15 4.15M13.85 13.85L14.9 14.9M3.1 14.9L4.15 13.85M13.85 4.15L14.9 3.1" />
        </svg>
      </button>
    </div>
  </header>
</template>
