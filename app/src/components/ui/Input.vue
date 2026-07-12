<script setup lang="ts">
interface Props {
  modelValue: string | number | undefined
  type?: 'text' | 'number' | 'date' | 'email' | 'password'
  placeholder?: string
  disabled?: boolean
  min?: number
  max?: number
  step?: number
}
const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  disabled: false,
})
const emit = defineEmits<{ 'update:modelValue': [v: string | number] }>()

function onInput(e: Event) {
  const t = e.target as HTMLInputElement
  if (props.type === 'number') {
    emit('update:modelValue', t.value === '' ? 0 : Number(t.value))
  } else {
    emit('update:modelValue', t.value)
  }
}
</script>

<template>
  <input
    :type="type"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :min="min"
    :max="max"
    :step="step"
    @input="onInput"
    class="h-8 px-3 text-sm rounded-[var(--radius-button)] w-full transition-colors"
    :style="{
      background: 'var(--color-background)',
      color: 'var(--color-text-primary)',
      border: '1px solid var(--color-input)',
      outline: 'none',
    }"
  />
</template>
