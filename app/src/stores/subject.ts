// =============================================================
// useSubjectStore — 学科管理
// =============================================================

import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import type { Subject } from '@/types/models'
import { BUILTIN_SUBJECTS } from '@/types/models'
import { loadJSON, saveJSON } from '@/utils/storage'
import { makeId, nowISO } from '@/utils/id'

const STORAGE_KEY = 'subjects'

function defaultSubjects(): Subject[] {
  return BUILTIN_SUBJECTS.map((s, i) => ({
    ...s,
    order: i,
    hidden: false,
  })) as Subject[]
}

export const useSubjectStore = defineStore('subject', () => {
  const list = ref<Subject[]>(loadJSON(STORAGE_KEY, defaultSubjects()))

  watch(
    list,
    (v) => saveJSON(STORAGE_KEY, v),
    { deep: true },
  )

  const byId = computed(() => {
    const m = new Map<string, Subject>()
    list.value.forEach((s) => m.set(s.id, s))
    return m
  })

  const visible = computed(() =>
    list.value.filter((s) => !s.hidden).sort((a, b) => a.order - b.order),
  )

  function get(id: string): Subject | undefined {
    return byId.value.get(id)
  }

  function add(input: { name: string; color?: string }): Subject {
    const sub: Subject = {
      id: makeId('sub'),
      name: input.name,
      color: input.color ?? pickColor(),
      order: list.value.length,
      hidden: false,
      builtin: false,
    }
    list.value.push(sub)
    return sub
  }

  function update(id: string, patch: Partial<Subject>): void {
    const s = list.value.find((x) => x.id === id)
    if (s) Object.assign(s, patch)
  }

  function remove(id: string): void {
    const s = list.value.find((x) => x.id === id)
    if (s && !s.builtin) {
      list.value = list.value.filter((x) => x.id !== id)
    }
  }

  function toggleHidden(id: string): void {
    const s = list.value.find((x) => x.id === id)
    if (s) s.hidden = !s.hidden
  }

  /** 简易调色板，给自定义学科用 */
  function pickColor(): string {
    const palette = [
      '#E8665D', '#5B8FD4', '#6A8A6A', '#D4A05B', '#8B6DB5',
      '#5BB89E', '#C77D5B', '#7B8D9E', '#5BA3B8', '#ACC5FF',
      '#FA99CA', '#FFBF6C',
    ]
    return palette[list.value.length % palette.length]
  }

  return {
    list,
    visible,
    byId,
    get,
    add,
    update,
    remove,
    toggleHidden,
  }
})
