// =============================================================
// 命令面板（Cmd+K）单例状态
// =============================================================

import { ref } from 'vue'

const openState = ref(false)

export function useCommandPalette() {
  function open() {
    openState.value = true
  }
  function close() {
    openState.value = false
  }
  function toggle() {
    openState.value = !openState.value
  }
  return { openState, open, close, toggle }
}
