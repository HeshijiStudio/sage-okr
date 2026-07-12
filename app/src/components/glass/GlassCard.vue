<script setup lang="ts">
import GlassPanel from './GlassPanel.vue'

interface Props {
  selected?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
  hoverable?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  selected: false,
  padding: 'md',
  hoverable: true,
})
</script>

<template>
  <GlassPanel
    size="sm"
    :rounded="true"
  >
    <div
      class="transition-all duration-200"
      :class="[
        padding === 'sm' ? 'p-3' : padding === 'lg' ? 'p-6' : padding === 'none' ? 'p-0' : 'p-4',
        props.hoverable ? 'hover:opacity-95' : '',
      ]"
      :style="{
        background: 'var(--color-card)',
        border: props.selected
          ? '1.5px solid var(--color-accent)'
          : '1px solid var(--color-border)',
        boxShadow: props.selected ? 'var(--shadow-md)' : 'var(--shadow-sm)',
        borderRadius: 'var(--radius-card)',
        margin: '-1px', // 抵消 GlassPanel 的 1px border
      }"
    >
      <slot />
    </div>
  </GlassPanel>
</template>
