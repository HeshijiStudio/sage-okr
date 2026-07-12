<script setup lang="ts">
import { onMounted, onUnmounted, watch } from 'vue'

interface Props {
  modelValue: boolean
  title?: string
  width?: number
}
const props = withDefaults(defineProps<Props>(), {
  width: 480,
})
const emit = defineEmits<{ 'update:modelValue': [v: boolean] }>()

function close() {
  emit('update:modelValue', false)
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.modelValue) close()
}

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))

watch(
  () => props.modelValue,
  (v) => {
    document.body.style.overflow = v ? 'hidden' : ''
  },
)
</script>

<template>
  <Teleport to="body">
    <transition name="sheet">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 flex justify-end"
        @click.self="close"
      >
        <!-- 背景 -->
        <div
          class="absolute inset-0"
          style="background: rgba(0,0,0,0.15); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);"
        />

        <!-- Sheet -->
        <div
          class="relative h-full flex flex-col glass-panel-lg"
          :style="{
            width: width + 'px',
            maxWidth: '95vw',
            borderRadius: 0,
            borderTop: 'none',
            borderBottom: 'none',
            borderRight: 'none',
          }"
        >
          <header
            v-if="title || $slots.title"
            class="h-14 flex items-center justify-between px-5 shrink-0"
            style="border-bottom: 1px solid var(--color-border);"
          >
            <h2 class="text-base font-semibold" style="color: var(--color-text-primary);">
              <slot name="title">{{ title }}</slot>
            </h2>
            <button
              @click="close"
              class="w-8 h-8 rounded-lg flex items-center justify-center hover:opacity-70"
              aria-label="关闭"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                <line x1="3" y1="3" x2="13" y2="13" />
                <line x1="13" y1="3" x2="3" y2="13" />
              </svg>
            </button>
          </header>
          <div class="flex-1 overflow-y-auto p-5">
            <slot />
          </div>
          <footer
            v-if="$slots.footer"
            class="px-5 py-3 flex items-center justify-end gap-2 shrink-0"
            style="border-top: 1px solid var(--color-border);"
          >
            <slot name="footer" />
          </footer>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
.sheet-enter-active,
.sheet-leave-active {
  transition: opacity 220ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.sheet-enter-active > div:last-child,
.sheet-leave-active > div:last-child {
  transition: transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
.sheet-enter-from {
  opacity: 0;
}
.sheet-enter-from > div:last-child {
  transform: translateX(100%);
}
.sheet-leave-to {
  opacity: 0;
}
.sheet-leave-to > div:last-child {
  transform: translateX(100%);
}
</style>
