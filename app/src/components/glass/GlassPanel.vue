<script setup lang="ts">
interface Props {
  /** sm | md | lg — 对应不同的 backdrop blur 强度 */
  size?: 'sm' | 'md' | 'lg'
  /** 是否渲染为圆角面板（默认），否则为整块（如顶栏） */
  rounded?: boolean
}

withDefaults(defineProps<Props>(), {
  size: 'md',
  rounded: true,
})
</script>

<template>
  <div
    :class="[
      size === 'sm' ? 'glass-panel-sm' : size === 'lg' ? 'glass-panel-lg' : 'glass-panel',
    ]"
    :style="!rounded ? { borderRadius: 0 } : {}"
  >
    <slot />
  </div>
</template>
