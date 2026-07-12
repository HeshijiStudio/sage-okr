<script setup lang="ts">
import { computed } from 'vue'
import type { KeyResult } from '@/types/models'
import { useKeyResultStore } from '@/stores/keyResult'
import { krProgress } from '@/utils/progress'
import ProgressBar from './ProgressBar.vue'
import NumberStepper from './NumberStepper.vue'
import ThresholdPill from './ThresholdPill.vue'
import CheckinGrid from './CheckinGrid.vue'
import PercentSlider from './PercentSlider.vue'
import CustomKR from './CustomKR.vue'

interface Props {
  kr: KeyResult
}
const props = defineProps<Props>()

const krStore = useKeyResultStore()
const progress = computed(() => krProgress(props.kr))
</script>

<template>
  <div
    class="p-4 rounded-xl"
    :style="{
      background: 'var(--color-card)',
      border: '1px solid var(--color-border)',
      boxShadow: 'var(--shadow-sm)',
    }"
  >
    <div class="flex items-center justify-between mb-3 gap-3">
      <span
        class="text-sm font-medium truncate pr-2 min-w-0 flex-1"
        style="color: var(--color-text-primary);"
      >{{ kr.title || '（未命名 KR）' }}</span>
      <div class="shrink-0">
        <NumberStepper v-if="kr.type === 'numeric'" :kr="kr" />
        <ThresholdPill v-else-if="kr.type === 'threshold'" :kr="kr" />
        <CheckinGrid v-else-if="kr.type === 'checkin'" :kr="kr" />
        <PercentSlider v-else-if="kr.type === 'percent'" :kr="kr" />
        <CustomKR v-else-if="kr.type === 'custom'" :kr="kr" />
      </div>
    </div>
    <ProgressBar :value="progress" :height="6" />
  </div>
</template>
