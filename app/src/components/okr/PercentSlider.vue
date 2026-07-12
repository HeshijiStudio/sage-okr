<script setup lang="ts">
import type { KeyResult } from '@/types/models'
import { useKeyResultStore } from '@/stores/keyResult'

interface Props { kr: KeyResult }
const props = defineProps<Props>()
const krStore = useKeyResultStore()

const value = props.kr.percent ?? 0

function onSlide(e: Event) {
  const v = Number((e.target as HTMLInputElement).value)
  krStore.update(props.kr.id, { percent: v })
}
</script>

<template>
  <div class="flex items-center gap-2">
    <span
      class="tabular-nums text-sm font-medium whitespace-nowrap"
      :style="{
        fontFamily: 'var(--font-mono)',
        color: 'var(--color-text-primary)',
      }"
    >{{ value }}%</span>
    <input
      type="range"
      min="0"
      max="100"
      :value="value"
      @input="onSlide"
      class="flex-1 h-1.5 rounded-full appearance-none cursor-pointer"
      :style="{
        background: 'var(--color-muted)',
        accentColor: 'var(--color-accent)',
      }"
    />
  </div>
</template>
