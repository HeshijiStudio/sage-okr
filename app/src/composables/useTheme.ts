// =============================================================
// useTheme — 浅封装（多数情况下直接用 useSettingStore）
// =============================================================

import { computed } from 'vue'
import { useSettingStore } from '@/stores/setting'

export function useTheme() {
  const setting = useSettingStore()
  return {
    isDark: computed(() => setting.isDark),
    theme: computed(() => setting.settings.theme),
    set: setting.setTheme,
    toggle: setting.toggleTheme,
  }
}
