// =============================================================
// useSettingStore — 全局设置（含暗色模式）
// =============================================================

import { defineStore } from 'pinia'
import { ref, computed, watch, watchEffect } from 'vue'
import type { Settings, Theme } from '@/types/models'
import { loadJSON, saveJSON } from '@/utils/storage'

const STORAGE_KEY = 'settings'

const DEFAULT_SETTINGS: Settings = {
  theme: 'system',
  sidebarCollapsed: false,
  defaultCycleId: 'cyc-week',
  builtinSubjectsHidden: [],
  displayName: '我',
}

function applyTheme(theme: Theme): void {
  const root = document.documentElement
  const wantDark =
    theme === 'dark' ||
    (theme === 'system' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches)
  root.classList.toggle('dark', wantDark)
}

export const useSettingStore = defineStore('setting', () => {
  const settings = ref<Settings>(loadJSON(STORAGE_KEY, DEFAULT_SETTINGS))

  watch(settings, (v) => saveJSON(STORAGE_KEY, v), { deep: true })

  const isDark = computed(() => {
    if (settings.value.theme === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    return settings.value.theme === 'dark'
  })

  function setTheme(t: Theme): void {
    settings.value.theme = t
    applyTheme(t)
  }

  function toggleTheme(): void {
    setTheme(isDark.value ? 'light' : 'dark')
  }

  function toggleSidebar(): void {
    settings.value.sidebarCollapsed = !settings.value.sidebarCollapsed
  }

  function setSidebarCollapsed(v: boolean): void {
    settings.value.sidebarCollapsed = v
  }

  function setDefaultCycle(id: string | null): void {
    settings.value.defaultCycleId = id
  }

  function setDisplayName(name: string): void {
    settings.value.displayName = name
  }

  function toggleBuiltinSubject(id: string): void {
    const arr = settings.value.builtinSubjectsHidden
    const i = arr.indexOf(id)
    if (i >= 0) arr.splice(i, 1)
    else arr.push(id)
  }

  /** 初始化：应用主题 + 监听系统主题 */
  function init(): void {
    applyTheme(settings.value.theme)
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', () => {
      if (settings.value.theme === 'system') applyTheme('system')
    })
  }

  return {
    settings,
    isDark,
    setTheme,
    toggleTheme,
    toggleSidebar,
    setSidebarCollapsed,
    setDefaultCycle,
    setDisplayName,
    toggleBuiltinSubject,
    init,
  }
})
