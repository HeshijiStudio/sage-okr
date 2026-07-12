// =============================================================
// 全局快捷键注册
// =============================================================

import { onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCommandPalette } from '@/composables/useCommandPalette'
import { useSettingStore } from '@/stores/setting'

function isMod(e: KeyboardEvent): boolean {
  return e.metaKey || e.ctrlKey
}

export default function GlobalKeybindings() {
  const router = useRouter()
  const setting = useSettingStore()
  const palette = useCommandPalette()

  function onKey(e: KeyboardEvent) {
    const tag = (e.target as HTMLElement | null)?.tagName
    const inField = tag === 'INPUT' || tag === 'TEXTAREA' || (e.target as HTMLElement | null)?.isContentEditable

    // Cmd/Ctrl+K — 命令面板
    if (isMod(e) && e.key.toLowerCase() === 'k') {
      e.preventDefault()
      palette.open()
      return
    }

    if (inField) return

    // Cmd/Ctrl+D — 切换暗色
    if (isMod(e) && e.key.toLowerCase() === 'd') {
      e.preventDefault()
      setting.toggleTheme()
      return
    }

    // 1/2/3/4 切视图
    if (isMod(e) && ['1', '2', '3', '4'].includes(e.key)) {
      e.preventDefault()
      const map: Record<string, string> = {
        '1': '/',
        '2': '/board',
        '3': '/stats',
        '4': '/timeline',
      }
      router.push(map[e.key])
      return
    }

    // / — 聚焦搜索
    if (e.key === '/') {
      e.preventDefault()
      palette.open()
    }
  }

  onMounted(() => window.addEventListener('keydown', onKey))
  onUnmounted(() => window.removeEventListener('keydown', onKey))
}
