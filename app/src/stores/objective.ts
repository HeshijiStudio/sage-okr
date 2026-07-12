// =============================================================
// useObjectiveStore — Objective
// =============================================================

import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import type { Objective, ObjectiveStatus } from '@/types/models'
import { loadJSON, saveJSON } from '@/utils/storage'
import { makeId, nowISO } from '@/utils/id'
import { useKeyResultStore } from './keyResult'
import { useBoardColumnStore } from './boardColumn'

const STORAGE_KEY = 'objectives'

export const useObjectiveStore = defineStore('objective', () => {
  const list = ref<Objective[]>(loadJSON(STORAGE_KEY, []))

  watch(list, (v) => saveJSON(STORAGE_KEY, v), { deep: true })

  const byId = computed(() => {
    const m = new Map<string, Objective>()
    list.value.forEach((o) => m.set(o.id, o))
    return m
  })

  const byCycle = computed(() => {
    const m = new Map<string, Objective[]>()
    list.value.forEach((o) => {
      if (!m.has(o.cycleId)) m.set(o.cycleId, [])
      m.get(o.cycleId)!.push(o)
    })
    return m
  })

  const byColumn = computed(() => {
    const m = new Map<string, Objective[]>()
    list.value.forEach((o) => {
      if (!m.has(o.columnId)) m.set(o.columnId, [])
      m.get(o.columnId)!.push(o)
    })
    m.forEach((arr) => arr.sort((a, b) => a.order - b.order))
    return m
  })

  const activeCount = computed(
    () => list.value.filter((o) => o.status === 'active').length,
  )

  function get(id: string): Objective | undefined {
    return byId.value.get(id)
  }

  function byCycleId(cycleId: string): Objective[] {
    return byCycle.value.get(cycleId) ?? []
  }

  function add(input: Omit<Objective, 'id' | 'createdAt' | 'updatedAt' | 'order' | 'status' | 'columnId' | 'tags'> & { tags?: string[]; columnId?: string }): Objective {
    const colStore = useBoardColumnStore()
    const same = list.value.filter((o) => o.columnId === (input.columnId ?? colStore.sorted[0]?.id))
    const o: Objective = {
      ...input,
      id: makeId('obj'),
      tags: input.tags ?? [],
      status: 'active',
      columnId: input.columnId ?? colStore.sorted[0]?.id ?? 'col-backlog',
      order: same.length,
      createdAt: nowISO(),
      updatedAt: nowISO(),
    } as Objective
    list.value.push(o)
    return o
  }

  function update(id: string, patch: Partial<Objective>): void {
    const o = list.value.find((x) => x.id === id)
    if (o) {
      Object.assign(o, patch, { updatedAt: nowISO() })
    }
  }

  function setStatus(id: string, status: ObjectiveStatus): void {
    update(id, { status })
  }

  function setColumn(id: string, columnId: string): void {
    const colStore = useBoardColumnStore()
    const o = list.value.find((x) => x.id === id)
    if (o) {
      o.columnId = columnId
      o.updatedAt = nowISO()
      // 拖到 Done 列就自动标记完成
      const col = colStore.get(columnId)
      if (col?.isDone) o.status = 'completed'
    }
  }

  function remove(id: string): void {
    const krStore = useKeyResultStore()
    krStore.removeByObjective(id)
    list.value = list.value.filter((x) => x.id !== id)
  }

  function reorderByColumn(columnId: string, orderedIds: string[]): void {
    orderedIds.forEach((id, idx) => {
      const o = list.value.find((x) => x.id === id)
      if (o && o.columnId === columnId) o.order = idx
    })
  }

  return {
    list,
    byId,
    byCycle,
    byCycleId,
    byColumn,
    activeCount,
    get,
    add,
    update,
    setStatus,
    setColumn,
    remove,
    reorderByColumn,
  }
})
