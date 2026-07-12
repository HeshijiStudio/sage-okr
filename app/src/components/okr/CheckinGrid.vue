<script setup lang="ts">
import { computed } from 'vue'
import type { KeyResult } from '@/types/models'
import { useKeyResultStore } from '@/stores/keyResult'
import { fmtDate } from '@/utils/date'

interface Props { kr: KeyResult }
const props = defineProps<Props>()
const krStore = useKeyResultStore()

const goal = computed(() => props.kr.checkinGoal ?? 7)
const checkins = computed(() => props.kr.checkins ?? [])
const done = computed(() => checkins.value.length)

function today() {
  return new Date().toISOString().slice(0, 10)
}

function toggleDay(i: number) {
  const date = offsetDate(-((goal.value - 1) - i))
  const exists = checkins.value.find((c) => c.date === date)
  if (exists) krStore.removeCheckin(props.kr.id, date)
  else krStore.addCheckin(props.kr.id, { date })
}

function offsetDate(deltaDays: number): string {
  const d = new Date()
  d.setDate(d.getDate() + deltaDays)
  return d.toISOString().slice(0, 10)
}

function isChecked(date: string): boolean {
  return checkins.value.some((c) => c.date === date)
}
</script>

<template>
  <div class="flex items-center gap-2">
    <span
      class="tabular-nums text-xs whitespace-nowrap"
      :style="{
        fontFamily: 'var(--font-mono)',
        color: 'var(--color-text-secondary)',
      }"
    >{{ done }} / {{ goal }}</span>
    <div class="flex gap-0.5">
      <button
        v-for="i in goal"
        :key="i"
        @click="toggleDay(i)"
        class="w-4 h-4 rounded flex items-center justify-center transition-colors"
        :style="{
          background: isChecked(offsetDate(-((goal - i))) ) ? 'var(--color-accent)' : 'var(--color-muted)',
        }"
        :title="fmtDate(offsetDate(-((goal - i))))"
      >
        <svg v-if="isChecked(offsetDate(-((goal - i))))" width="8" height="8" viewBox="0 0 8 8" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M1.5 4L3 5.5L6.5 2" />
        </svg>
      </button>
    </div>
  </div>
</template>
