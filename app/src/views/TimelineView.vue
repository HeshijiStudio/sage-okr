<script setup lang="ts">
import { computed } from 'vue'
import { useObjectiveStore } from '@/stores/objective'
import { useSubjectStore } from '@/stores/subject'
import { useKeyResultStore } from '@/stores/keyResult'
import { useCycleStore } from '@/stores/cycle'
import { objectiveProgress } from '@/utils/progress'
import { parseISO, isWithinInterval } from 'date-fns'
import SubjectChip from '@/components/okr/SubjectChip.vue'
import ProgressBar from '@/components/okr/ProgressBar.vue'

const objStore = useObjectiveStore()
const subjectStore = useSubjectStore()
const krStore = useKeyResultStore()
const cycleStore = useCycleStore()

const currentCycle = computed(() => cycleStore.current)

const objsInCycle = computed(() => {
  if (!currentCycle.value) return []
  const c = currentCycle.value
  return objStore.list.filter((o) => {
    if (o.cycleId !== c.id) return false
    return true
  })
})
</script>

<template>
  <div class="h-full overflow-y-auto">
    <div class="max-w-5xl mx-auto px-8 py-6">
      <h1 class="text-2xl font-semibold tracking-tight mb-2" style="color: var(--color-text-primary);">
        时间轴 · {{ currentCycle?.name }}
      </h1>
      <p class="text-sm mb-8" style="color: var(--color-text-secondary);">
        按更新时间从新到旧排列
      </p>

      <div v-if="objsInCycle.length === 0" class="text-center py-16" style="color: var(--color-text-secondary);">
        当前周期暂无目标
      </div>

      <div v-else class="relative">
        <!-- vertical line -->
        <div
          class="absolute top-0 bottom-0 w-px"
          style="left: 100px; background: var(--color-border);"
        />
        <div
          v-for="o in [...objsInCycle].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))"
          :key="o.id"
          class="relative flex gap-6 mb-6"
        >
          <!-- date column -->
          <div class="w-24 shrink-0 text-right pt-3">
            <div class="text-xs tabular-nums" style="color: var(--color-text-secondary);">
              {{ new Date(o.updatedAt).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }) }}
            </div>
            <div class="text-[10px] tabular-nums" style="color: var(--color-text-secondary); opacity: 0.6;">
              {{ new Date(o.updatedAt).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }) }}
            </div>
          </div>
          <!-- dot -->
          <div
            class="absolute w-3 h-3 rounded-full"
            style="left: 96px; top: 18px; background: var(--color-primary); border: 2px solid var(--color-background);"
          />
          <!-- card -->
          <div
            class="flex-1 p-4 rounded-2xl"
            style="background: var(--color-card); border: 1px solid var(--color-border); box-shadow: var(--shadow-sm);"
          >
            <div class="flex items-center gap-2 mb-2">
              <SubjectChip v-if="subjectStore.get(o.subjectId)" :subject="subjectStore.get(o.subjectId)!" size="xs" />
              <span
                class="text-[10px] px-1.5 py-0.5 rounded"
                :style="{
                  background: o.status === 'completed' ? 'var(--color-primary)' : 'var(--color-muted)',
                  color: o.status === 'completed' ? 'var(--color-primary-foreground)' : 'var(--color-text-secondary)',
                }"
              >{{ o.status === 'completed' ? '已完成' : o.status === 'archived' ? '已归档' : '进行中' }}</span>
            </div>
            <h3 class="text-sm font-semibold mb-2" style="color: var(--color-text-primary);">{{ o.title }}</h3>
            <ProgressBar :value="objectiveProgress(o, krStore.list)" :height="4" />
            <div class="text-[10px] mt-2" style="color: var(--color-text-secondary);">
              {{ krStore.byObj(o.id).length }} KR · {{ Math.round(objectiveProgress(o, krStore.list) * 100) }}%
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
