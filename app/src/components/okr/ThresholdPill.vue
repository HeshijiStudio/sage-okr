<script setup lang="ts">
import { computed } from 'vue'
import type { KeyResult } from '@/types/models'
import { useKeyResultStore } from '@/stores/keyResult'
import { krProgress } from '@/utils/progress'
import Toggle from '@/components/ui/Toggle.vue'

interface Props { kr: KeyResult }
const props = defineProps<Props>()
const krStore = useKeyResultStore()

const progress = computed(() => krProgress(props.kr))
const done = computed(() => progress.value >= 1)
const dir = computed(() => props.kr.thresholdDirection ?? 'gte')

function toggle() {
  krStore.update(props.kr.id, { currentValue: done.value ? 0 : (props.kr.threshold ?? 0) + 1 })
}
</script>

<template>
  <div class="flex items-center gap-2">
    <span class="text-xs whitespace-nowrap" style="color: var(--color-text-secondary);">
      {{ done ? '达标' : '未达标' }}
    </span>
    <Toggle :model-value="done" @update:model-value="toggle" />
  </div>
</template>
