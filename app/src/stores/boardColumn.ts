// =============================================================
// useBoardColumnStore — 敏捷面板列
// =============================================================

import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import type { BoardColumn } from '@/types/models'
import { BUILTIN_COLUMNS } from '@/types/models'
import { loadJSON, saveJSON } from '@/utils/storage'
import { makeId } from '@/utils/id'

const STORAGE_KEY = 'boardColumns'

function defaultColumns(): BoardColumn[] {
  return BUILTIN_COLUMNS.map((c, i) => ({ ...c, order: i })) as BoardColumn[]
}

export const useBoardColumnStore = defineStore('boardColumn', () => {
  const list = ref<BoardColumn[]>(loadJSON(STORAGE_KEY, defaultColumns()))

  watch(list, (v) => saveJSON(STORAGE_KEY, v), { deep: true })

  const sorted = computed(() =>
    [...list.value].sort((a, b) => a.order - b.order),
  )

  const doneId = computed(
    () => sorted.value.find((c) => c.isDone)?.id ?? sorted.value[sorted.value.length - 1]?.id ?? '',
  )

  function get(id: string): BoardColumn | undefined {
    return list.value.find((c) => c.id === id)
  }

  function add(input: { name: string; color?: string }): BoardColumn {
    const col: BoardColumn = {
      id: makeId('col'),
      name: input.name,
      color: input.color ?? '#7B8D9E',
      order: list.value.length,
      isDone: false,
      builtin: false,
    }
    list.value.push(col)
    return col
  }

  function update(id: string, patch: Partial<BoardColumn>): void {
    const c = list.value.find((x) => x.id === id)
    if (c) Object.assign(c, patch)
  }

  function remove(id: string): void {
    const c = list.value.find((x) => x.id === id)
    if (c && !c.builtin) {
      list.value = list.value.filter((x) => x.id !== id)
    }
  }

  function reorder(orderedIds: string[]): void {
    orderedIds.forEach((id, idx) => {
      const c = list.value.find((x) => x.id === id)
      if (c) c.order = idx
    })
  }

  return { list, sorted, doneId, get, add, update, remove, reorder }
})
