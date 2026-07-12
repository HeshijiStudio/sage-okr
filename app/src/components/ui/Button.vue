<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  block?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  type: 'button',
  block: false,
})

const emit = defineEmits<{ click: [e: MouseEvent] }>()

const sizeClass = {
  sm: 'h-7 px-3 text-xs',
  md: 'h-8 px-3.5 text-sm',
  lg: 'h-10 px-5 text-sm',
}[props.size]
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    @click="emit('click', $event)"
    :class="[
      'inline-flex items-center justify-center gap-1.5 font-medium whitespace-nowrap transition-all',
      'rounded-[var(--radius-button)]',
      'hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
      sizeClass,
      block ? 'w-full' : '',
      variant === 'primary' ? 'text-primary-foreground' : '',
    ]"
    :style="
      variant === 'primary'
        ? { background: 'var(--color-primary)', color: 'var(--color-primary-foreground)' }
        : variant === 'secondary'
        ? { background: 'var(--color-muted)', color: 'var(--color-text-primary)' }
        : variant === 'destructive'
        ? { background: 'var(--color-destructive)', color: '#fff' }
        : { background: 'transparent', color: 'var(--color-text-primary)' }
    "
  >
    <slot />
  </button>
</template>
