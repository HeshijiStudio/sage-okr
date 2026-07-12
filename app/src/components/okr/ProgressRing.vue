<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  /** 0..1 */
  value: number
  size?: number
  strokeWidth?: number
  showLabel?: boolean
  color?: string
}
const props = withDefaults(defineProps<Props>(), {
  size: 40,
  strokeWidth: 3,
  showLabel: true,
  color: 'var(--color-accent)',
})

const radius = computed(() => (props.size - props.strokeWidth * 2) / 2)
const circ = computed(() => 2 * Math.PI * radius.value)
const dash = computed(() => {
  const v = Math.max(0, Math.min(1, props.value))
  return `${v * circ.value} ${circ.value}`
})
const pctLabel = computed(() => `${Math.round(props.value * 100)}%`)
</script>

<template>
  <div
    class="relative flex items-center justify-center shrink-0"
    :style="{ width: size + 'px', height: size + 'px' }"
  >
    <svg
      class="-rotate-90"
      :width="size"
      :height="size"
      :viewBox="`0 0 ${size} ${size}`"
    >
      <circle
        :cx="size / 2"
        :cy="size / 2"
        :r="radius"
        fill="none"
        stroke="var(--color-muted)"
        :stroke-width="strokeWidth"
      />
      <circle
        :cx="size / 2"
        :cy="size / 2"
        :r="radius"
        fill="none"
        :stroke="color"
        :stroke-width="strokeWidth"
        stroke-linecap="round"
        :stroke-dasharray="dash"
        style="transition: stroke-dasharray 400ms cubic-bezier(0.25, 0.46, 0.45, 0.94);"
      />
    </svg>
    <span
      v-if="showLabel"
      class="absolute text-xs font-medium tabular-nums"
      :style="{
        fontFamily: 'var(--font-mono)',
        color: 'var(--color-text-primary)',
        fontSize: size > 50 ? '13px' : '11px',
      }"
    >{{ pctLabel }}</span>
  </div>
</template>
