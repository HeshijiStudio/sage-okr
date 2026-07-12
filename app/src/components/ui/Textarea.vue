<script setup lang="ts">
interface Props {
  modelValue: string
  placeholder?: string
  rows?: number
  disabled?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  placeholder: '',
  rows: 4,
  disabled: false,
})
const emit = defineEmits<{ 'update:modelValue': [v: string] }>()

function onInput(e: Event) {
  emit('update:modelValue', (e.target as HTMLTextAreaElement).value)
}
</script>

<template>
  <textarea
    :value="modelValue"
    :placeholder="placeholder"
    :rows="rows"
    :disabled="disabled"
    @input="onInput"
    class="px-3 py-2 text-sm rounded-[var(--radius-card)] w-full transition-colors resize-y"
    :style="{
      background: 'var(--color-background)',
      color: 'var(--color-text-primary)',
      border: '1px solid var(--color-input)',
      outline: 'none',
      fontFamily: 'var(--font-stack)',
    }"
  />
</template>
