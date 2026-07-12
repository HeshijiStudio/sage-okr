<script setup lang="ts">
interface Props {
  modelValue: boolean
  disabled?: boolean
  label?: string
}
const props = defineProps<Props>()
const emit = defineEmits<{ 'update:modelValue': [v: boolean] }>()

function toggle() {
  if (!props.disabled) emit('update:modelValue', !props.modelValue)
}
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-checked="modelValue"
    @click="toggle"
    class="w-10 h-5 rounded-full relative cursor-pointer transition-colors duration-200"
    :disabled="disabled"
    :style="{
      background: modelValue ? 'var(--color-primary)' : 'var(--color-input)',
      opacity: disabled ? 0.5 : 1,
    }"
  >
    <div
      class="absolute top-0.5 w-4 h-4 rounded-full transition-transform duration-200"
      :style="{
        background: 'white',
        boxShadow: 'var(--shadow-sm)',
        transform: modelValue ? 'translateX(20px)' : 'translateX(2px)',
        left: 0,
      }"
    />
  </button>
</template>
