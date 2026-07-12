<script setup lang="ts">
import { onMounted } from 'vue'
import AppShell from '@/components/layout/AppShell.vue'
import CommandPalette from '@/components/ui/CommandPalette.vue'
import GlobalKeybindings from '@/composables/useGlobalKeybindings'

onMounted(() => {
  GlobalKeybindings()
})
</script>

<template>
  <AppShell>
    <router-view v-slot="{ Component, route }">
      <transition name="fade" mode="out-in">
        <component :is="Component" :key="route.fullPath" />
      </transition>
    </router-view>
  </AppShell>
  <CommandPalette />
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 200ms cubic-bezier(0.25, 0.46, 0.45, 0.94),
    transform 200ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.fade-enter-from {
  opacity: 0;
  transform: translateY(4px);
}
.fade-leave-to {
  opacity: 0;
}
</style>
