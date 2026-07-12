<script setup lang="ts">
import type { Subject } from '@/types/models'

interface Props {
  subject?: Subject
  size?: 'xs' | 'sm' | 'md'
  showName?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  size: 'sm',
  showName: true,
})

const sizeClass = {
  xs: 'text-[10px] px-1.5 py-0.5',
  sm: 'text-xs px-2 py-0.5',
  md: 'text-sm px-2.5 py-1',
}[props.size]
</script>

<template>
  <span
    v-if="subject"
    class="inline-flex items-center gap-1 rounded-md font-medium whitespace-nowrap"
    :class="sizeClass"
    :style="{
      background: 'var(--color-muted)',
      color: 'var(--color-text-primary)',
    }"
  >
    <span
      class="w-1.5 h-1.5 rounded-full shrink-0"
      :style="{ background: subject.color }"
    />
    <span v-if="showName">{{ subject.name }}</span>
  </span>
</template>
