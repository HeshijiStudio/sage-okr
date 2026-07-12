<script setup lang="ts">
import { computed } from 'vue'
import type { KeyResult } from '@/types/models'
import { useKeyResultStore } from '@/stores/keyResult'

interface Props { kr: KeyResult }
const props = defineProps<Props>()
const krStore = useKeyResultStore()

const primaryValue = computed(
  () => Number((props.kr.customSchema ?? []).find((f) => f.isPrimary)?.value ?? 0),
)

function onInput(e: Event) {
  const v = Number((e.target as HTMLInputElement).value)
  setPrimaryProgress(v)
}

function setPrimaryProgress(v: number) {
  if (!props.kr.customSchema) return
  const schema = props.kr.customSchema.map((f) =>
    f.isPrimary ? { ...f, value: v } : f,
  )
  krStore.update(props.kr.id, { customSchema: schema })
}
</script>

<template>
  <div class="flex items-center gap-2 text-xs">
    <span style="color: var(--color-text-secondary);">自定义进度</span>
    <input
      type="number"
      min="0"
      max="100"
      :value="primaryValue"
      @input="onInput"
      class="w-16 h-7 px-2 rounded-md text-sm tabular-nums"
      :style="{
        background: 'var(--color-background)',
        border: '1px solid var(--color-input)',
        color: 'var(--color-text-primary)',
        fontFamily: 'var(--font-mono)',
      }"
    />
    <span style="color: var(--color-text-secondary);">%</span>
  </div>
</template>
