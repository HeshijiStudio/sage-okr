<script setup lang="ts">
import type { KeyResult } from '@/types/models'
import { useKeyResultStore } from '@/stores/keyResult'

interface Props { kr: KeyResult }
const props = defineProps<Props>()
const krStore = useKeyResultStore()

function dec() {
  const cur = props.kr.currentValue ?? props.kr.startValue ?? 0
  if (cur > (props.kr.startValue ?? 0)) {
    krStore.update(props.kr.id, { currentValue: cur - 1 })
  }
}
function inc() {
  const cur = props.kr.currentValue ?? props.kr.startValue ?? 0
  krStore.update(props.kr.id, { currentValue: cur + 1 })
}
</script>

<template>
  <div class="flex items-center gap-1">
    <button
      class="w-7 h-7 rounded-lg flex items-center justify-center"
      style="background: var(--color-muted);"
      aria-label="减少"
      @click="dec"
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
        <line x1="2" y1="6" x2="10" y2="6" />
      </svg>
    </button>
    <span
      class="w-10 text-center text-sm font-medium tabular-nums"
      :style="{
        fontFamily: 'var(--font-mono)',
        color: 'var(--color-text-primary)',
      }"
    >{{ kr.currentValue ?? kr.startValue ?? 0 }}</span>
    <button
      class="w-7 h-7 rounded-lg flex items-center justify-center"
      style="background: var(--color-muted);"
      aria-label="增加"
      @click="inc"
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
        <line x1="6" y1="2" x2="6" y2="10" />
        <line x1="2" y1="6" x2="10" y2="6" />
      </svg>
    </button>
    <span
      v-if="kr.unit || kr.targetValue"
      class="text-xs ml-1 whitespace-nowrap"
      style="color: var(--color-text-secondary);"
    >/ {{ kr.targetValue ?? 0 }} {{ kr.unit ?? '' }}</span>
  </div>
</template>
