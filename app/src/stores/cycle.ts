// =============================================================
// useCycleStore — 周期管理
// =============================================================

import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import type { Cycle, CycleType } from '@/types/models'
import { loadJSON, saveJSON } from '@/utils/storage'
import { makeId } from '@/utils/id'
import { buildCycle, cycleContains } from '@/utils/date'

const STORAGE_KEY = 'cycles'

function defaultCycles(): Cycle[] {
  const now = new Date()
  const week = buildCycle('week', now)
  const month = buildCycle('month', now)
  const semester = buildCycle('semester', now)
  return [
    {
      id: 'cyc-week',
      name: week.name,
      type: 'week',
      startDate: week.startDate,
      endDate: week.endDate,
      isActive: true,
    },
    {
      id: 'cyc-month',
      name: month.name,
      type: 'month',
      startDate: month.startDate,
      endDate: month.endDate,
      isActive: false,
    },
    {
      id: 'cyc-semester',
      name: semester.name,
      type: 'semester',
      startDate: semester.startDate,
      endDate: semester.endDate,
      isActive: false,
    },
  ]
}

export const useCycleStore = defineStore('cycle', () => {
  const list = ref<Cycle[]>(loadJSON(STORAGE_KEY, defaultCycles()))

  watch(list, (v) => saveJSON(STORAGE_KEY, v), { deep: true })

  const byId = computed(() => {
    const m = new Map<string, Cycle>()
    list.value.forEach((c) => m.set(c.id, c))
    return m
  })

  const current = computed(() => {
    const now = new Date()
    const inside = list.value.find((c) => cycleContains(c, now))
    return inside ?? list.value[0]
  })

  function get(id: string): Cycle | undefined {
    return byId.value.get(id)
  }

  function add(input: {
    name?: string
    type: CycleType
    startDate: string
    endDate: string
  }): Cycle {
    const name =
      input.name ?? buildCycle(input.type, new Date(input.startDate)).name
    const c: Cycle = {
      id: makeId('cyc'),
      name,
      type: input.type,
      startDate: input.startDate,
      endDate: input.endDate,
      isActive: false,
    }
    list.value.push(c)
    return c
  }

  function update(id: string, patch: Partial<Cycle>): void {
    const c = list.value.find((x) => x.id === id)
    if (c) Object.assign(c, patch)
  }

  function remove(id: string): void {
    list.value = list.value.filter((x) => x.id !== id)
  }

  function setActive(id: string): void {
    list.value.forEach((c) => (c.isActive = c.id === id))
  }

  return {
    list,
    current,
    byId,
    get,
    add,
    update,
    remove,
    setActive,
  }
})
