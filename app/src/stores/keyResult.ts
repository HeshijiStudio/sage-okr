// =============================================================
// useKeyResultStore — 关键结果
// =============================================================

import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import type { KeyResult, CheckinEntry } from '@/types/models'
import { loadJSON, saveJSON } from '@/utils/storage'
import { makeId, nowISO } from '@/utils/id'

const STORAGE_KEY = 'keyResults'

export const useKeyResultStore = defineStore('keyResult', () => {
  const list = ref<KeyResult[]>(loadJSON(STORAGE_KEY, []))

  watch(list, (v) => saveJSON(STORAGE_KEY, v), { deep: true })

  const byObjective = computed(() => {
    const m = new Map<string, KeyResult[]>()
    list.value.forEach((kr) => {
      if (!m.has(kr.objectiveId)) m.set(kr.objectiveId, [])
      m.get(kr.objectiveId)!.push(kr)
    })
    m.forEach((arr) => arr.sort((a, b) => a.order - b.order))
    return m
  })

  function byObj(objectiveId: string): KeyResult[] {
    return byObjective.value.get(objectiveId) ?? []
  }

  function get(id: string): KeyResult | undefined {
    return list.value.find((k) => k.id === id)
  }

  function add(input: Omit<KeyResult, 'id' | 'createdAt' | 'updatedAt' | 'order'> & { order?: number }): KeyResult {
    const same = list.value.filter((k) => k.objectiveId === input.objectiveId)
    const kr: KeyResult = {
      ...input,
      id: makeId('kr'),
      order: input.order ?? same.length,
      checkins: input.checkins ?? [],
      createdAt: nowISO(),
      updatedAt: nowISO(),
    } as KeyResult
    list.value.push(kr)
    return kr
  }

  function update(id: string, patch: Partial<KeyResult>): void {
    const k = list.value.find((x) => x.id === id)
    if (k) {
      Object.assign(k, patch, { updatedAt: nowISO() })
    }
  }

  function remove(id: string): void {
    list.value = list.value.filter((x) => x.id !== id)
  }

  function removeByObjective(objectiveId: string): void {
    list.value = list.value.filter((x) => x.objectiveId !== objectiveId)
  }

  function addCheckin(krId: string, entry: CheckinEntry): void {
    const k = get(krId)
    if (k) {
      k.checkins = [...k.checkins, entry]
      k.updatedAt = nowISO()
    }
  }

  function removeCheckin(krId: string, date: string): void {
    const k = get(krId)
    if (k) {
      k.checkins = k.checkins.filter((c) => c.date !== date)
      k.updatedAt = nowISO()
    }
  }

  function reorder(objectiveId: string, orderedIds: string[]): void {
    orderedIds.forEach((id, idx) => {
      const k = list.value.find((x) => x.id === id)
      if (k && k.objectiveId === objectiveId) k.order = idx
    })
  }

  return {
    list,
    byObjective,
    byObj,
    get,
    add,
    update,
    remove,
    removeByObjective,
    addCheckin,
    removeCheckin,
    reorder,
  }
})
