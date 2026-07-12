<script setup lang="ts">
interface Option { value: string; label: string }
interface Props {
  modelValue: string | undefined
  options: Option[]
  placeholder?: string
}
const props = defineProps<Props>()
const emit = defineEmits<{ 'update:modelValue': [v: string] }>()
</script>

<template>
  <div class="relative w-full">
    <select
      :value="modelValue"
      @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
      class="h-8 px-3 pr-8 text-sm rounded-[var(--radius-button)] w-full appearance-none transition-colors"
      :style="{
        background: 'var(--color-background)',
        color: 'var(--color-text-primary)',
        border: '1px solid var(--color-input)',
        outline: 'none',
        cursor: 'pointer',
      }"
    >
      <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
    </select>
    <svg
      class="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"
      width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
    >
      <path d="M2.5 3.75L5 6.25L7.5 3.75" />
    </svg>
  </div>
</template>
