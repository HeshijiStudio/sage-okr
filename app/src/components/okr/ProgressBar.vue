<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  value: number
  height?: number
  color?: string
  showLabel?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  height: 6,
  color: 'var(--color-accent)',
  showLabel: false,
})

const value = computed(() => Math.max(0, Math.min(1, props.value)))
const pctText = computed(() => `${Math.round(value.value * 100)}%`)
</script>

<template>
  <div
    class="w-full rounded-full overflow-hidden"
    :style="{ height: height + 'px', background: 'var(--color-muted)' }"
  >
    <div
      class="h-full rounded-full"
      :style="{
        width: pctText,
        background: color,
        transition: 'width 400ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      }"
    />
  </div>
</template>
