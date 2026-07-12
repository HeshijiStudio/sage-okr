<script setup lang="ts">
import TopBar from './TopBar.vue'
import Sidebar from './Sidebar.vue'
import { useSettingStore } from '@/stores/setting'
import { computed } from 'vue'

const setting = useSettingStore()
const collapsed = computed(() => setting.settings.sidebarCollapsed)
</script>

<template>
  <div class="h-screen w-screen flex flex-col overflow-hidden bg-background text-text-primary">
    <TopBar />
    <div class="flex-1 flex min-h-0">
      <Sidebar :collapsed="collapsed" />
      <main class="flex-1 min-w-0 min-h-0 overflow-hidden">
        <slot />
      </main>
    </div>
  </div>
</template>
