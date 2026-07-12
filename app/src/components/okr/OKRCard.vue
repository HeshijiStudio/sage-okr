<script setup lang="ts">
import { computed } from 'vue'
import type { Objective } from '@/types/models'
import { useSubjectStore } from '@/stores/subject'
import { useKeyResultStore } from '@/stores/keyResult'
import { objectiveProgress } from '@/utils/progress'
import { fmtMonthDay } from '@/utils/date'
import ProgressRing from './ProgressRing.vue'
import SubjectChip from './SubjectChip.vue'

interface Props {
  objective: Objective
  selected?: boolean
}
const props = defineProps<Props>()
const emit = defineEmits<{ select: [id: string] }>()

const subjectStore = useSubjectStore()
const krStore = useKeyResultStore()

const subject = computed(() => subjectStore.get(props.objective.subjectId))
const progress = computed(() => objectiveProgress(props.objective, krStore.list))
const krCount = computed(() => krStore.byObj(props.objective.id).length)
const updatedAt = computed(() => fmtMonthDay(props.objective.updatedAt))
</script>

<template>
  <button
    type="button"
    @click="emit('select', objective.id)"
    class="w-full text-left p-4 rounded-2xl cursor-pointer transition-shadow duration-200"
    :style="{
      background: 'var(--color-card)',
      border: selected ? '1.5px solid var(--color-accent)' : '1px solid var(--color-border)',
      boxShadow: selected ? 'var(--shadow-md)' : 'var(--shadow-sm)',
    }"
  >
    <div class="flex items-start justify-between mb-2.5 gap-2">
      <h3
        class="text-sm font-semibold truncate pr-2 flex-1 min-w-0"
        style="color: var(--color-text-primary);"
      >{{ objective.title || '（未命名）' }}</h3>
      <ProgressRing :value="progress" :size="40" :stroke-width="3" />
    </div>
    <div class="flex items-center gap-2 flex-wrap">
      <SubjectChip v-if="subject" :subject="subject" size="xs" />
      <span
        class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-xs whitespace-nowrap"
        style="background: var(--color-muted); color: var(--color-text-secondary);"
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
          <path d="M2 5L4 7L8 3" />
        </svg>
        {{ krCount }} KR
      </span>
      <span
        v-if="objective.updatedAt"
        class="text-xs whitespace-nowrap"
        style="color: var(--color-text-secondary);"
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="inline -mt-0.5 mr-0.5">
          <rect x="1" y="2" width="8" height="7" rx="1" />
          <line x1="1" y1="4.5" x2="9" y2="4.5" />
        </svg>
        {{ updatedAt }}
      </span>
    </div>
  </button>
</template>
