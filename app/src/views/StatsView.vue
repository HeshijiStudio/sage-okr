<script setup lang="ts">
import { computed } from 'vue'
import { useObjectiveStore } from '@/stores/objective'
import { useKeyResultStore } from '@/stores/keyResult'
import { useSubjectStore } from '@/stores/subject'
import { useCycleStore } from '@/stores/cycle'
import { objectiveProgress, krProgress } from '@/utils/progress'
import { format, subDays, isAfter, parseISO } from 'date-fns'

const objStore = useObjectiveStore()
const krStore = useKeyResultStore()
const subjectStore = useSubjectStore()
const cycleStore = useCycleStore()

const cycleObjectives = computed(() => objStore.byCycleId(cycleStore.current?.id ?? ''))

const overview = computed(() => {
  const total = cycleObjectives.value.length
  const completed = cycleObjectives.value.filter((o) => o.status === 'completed').length
  const avg =
    cycleObjectives.value.length > 0
      ? cycleObjectives.value.reduce((s, o) => s + objectiveProgress(o, krStore.list), 0) /
        cycleObjectives.value.length
      : 0
  const checkinsLast7Days = krStore.list.reduce((s, k) => {
    const cutoff = subDays(new Date(), 7)
    return (
      s +
      (k.checkins ?? []).filter((c) => isAfter(parseISO(c.date), cutoff)).length
    )
  }, 0)
  return { total, completed, avg, checkins: checkinsLast7Days }
})

// 学科分布
const subjectDistribution = computed(() => {
  const map = new Map<string, number>()
  cycleObjectives.value.forEach((o) => {
    map.set(o.subjectId, (map.get(o.subjectId) ?? 0) + 1)
  })
  const total = cycleObjectives.value.length || 1
  return Array.from(map.entries()).map(([id, count]) => {
    const sub = subjectStore.get(id)
    return {
      id,
      name: sub?.name ?? '未知',
      color: sub?.color ?? '#999',
      count,
      pct: count / total,
    }
  }).sort((a, b) => b.count - a.count)
})

// 趋势：近 8 周完成率
const trend = computed(() => {
  const weeks: { week: string; rate: number }[] = []
  for (let i = 7; i >= 0; i--) {
    const end = subDays(new Date(), i * 7)
    const start = subDays(end, 7)
    const inWeek = objStore.list.filter((o) => {
      const t = parseISO(o.updatedAt)
      return isAfter(t, start) && !isAfter(t, end)
    })
    const avg =
      inWeek.length > 0
        ? inWeek.reduce((s, o) => s + objectiveProgress(o, krStore.list), 0) /
          inWeek.length
        : 0
    weeks.push({ week: format(end, 'M/d'), rate: avg })
  }
  return weeks
})

// Top 5
const top5 = computed(() => {
  return [...cycleObjectives.value]
    .map((o) => ({
      o,
      p: objectiveProgress(o, krStore.list),
    }))
    .sort((a, b) => b.p - a.p)
    .slice(0, 5)
})
</script>

<template>
  <div class="h-full overflow-y-auto">
    <div class="max-w-6xl mx-auto px-8 py-6">
      <h1 class="text-2xl font-semibold tracking-tight mb-6" style="color: var(--color-text-primary);">
        统计 · {{ cycleStore.current?.name }}
      </h1>

      <!-- Overview metrics -->
      <div class="grid grid-cols-4 gap-4 mb-6">
        <div
          v-for="m in [
            { label: '本周期 OKR', value: overview.total, accent: false },
            { label: '已完成', value: overview.completed, accent: true },
            { label: '平均完成率', value: Math.round(overview.avg * 100) + '%', accent: true },
            { label: '本周打卡', value: overview.checkins, accent: false },
          ]"
          :key="m.label"
          class="p-5 rounded-2xl"
          style="background: var(--color-card); border: 1px solid var(--color-border); box-shadow: var(--shadow-sm);"
        >
          <div
            class="text-3xl font-semibold tabular-nums mb-1"
            :style="{
              fontFamily: 'var(--font-mono)',
              color: m.accent ? 'var(--color-primary)' : 'var(--color-text-primary)',
            }"
          >{{ m.value }}</div>
          <div class="text-xs" style="color: var(--color-text-secondary);">{{ m.label }}</div>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-4 mb-6">
        <!-- 学科分布 -->
        <div
          class="p-5 rounded-2xl"
          style="background: var(--color-card); border: 1px solid var(--color-border); box-shadow: var(--shadow-sm);"
        >
          <h3 class="text-sm font-semibold mb-4" style="color: var(--color-text-primary);">学科分布</h3>
          <div v-if="subjectDistribution.length === 0" class="text-xs py-8 text-center" style="color: var(--color-text-secondary);">
            暂无数据
          </div>
          <div v-else class="flex items-center gap-6">
            <!-- Donut -->
            <div class="relative w-32 h-32 shrink-0">
              <svg viewBox="0 0 36 36" class="w-32 h-32 -rotate-90">
                <circle cx="18" cy="18" r="14" fill="none" stroke="var(--color-muted)" stroke-width="6" />
                <template v-for="(seg, i) in subjectDistribution" :key="seg.id">
                  <circle
                    cx="18" cy="18" r="14" fill="none"
                    :stroke="seg.color" stroke-width="6"
                    :stroke-dasharray="`${seg.pct * 87.96} 87.96`"
                    :stroke-dashoffset="-subjectDistribution.slice(0, i).reduce((s, x) => s + x.pct * 87.96, 0)"
                    stroke-linecap="butt"
                  />
                </template>
              </svg>
              <div class="absolute inset-0 flex flex-col items-center justify-center">
                <div class="text-xl font-semibold tabular-nums" :style="{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-primary)' }">
                  {{ overview.total }}
                </div>
                <div class="text-[10px]" style="color: var(--color-text-secondary);">总数</div>
              </div>
            </div>
            <!-- Legend -->
            <div class="flex-1 space-y-1.5">
              <div
                v-for="seg in subjectDistribution"
                :key="seg.id"
                class="flex items-center gap-2 text-xs"
              >
                <span class="w-2 h-2 rounded-full" :style="{ background: seg.color }" />
                <span class="flex-1" style="color: var(--color-text-primary);">{{ seg.name }}</span>
                <span class="tabular-nums" style="color: var(--color-text-secondary);">{{ seg.count }} · {{ Math.round(seg.pct * 100) }}%</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 趋势 -->
        <div
          class="p-5 rounded-2xl"
          style="background: var(--color-card); border: 1px solid var(--color-border); box-shadow: var(--shadow-sm);"
        >
          <h3 class="text-sm font-semibold mb-4" style="color: var(--color-text-primary);">完成率趋势 · 近 8 周</h3>
          <svg viewBox="0 0 320 120" class="w-full h-32">
            <!-- baseline -->
            <line x1="0" y1="100" x2="320" y2="100" stroke="var(--color-border)" stroke-width="1" />
            <!-- fill area -->
            <path
              :d="`M0 ${100 - trend[0]?.rate * 90} ${trend.map((p, i) => `L ${(i / 7) * 320} ${100 - p.rate * 90}`).join(' ')} L 320 100 L 0 100 Z`"
              fill="var(--color-accent)" fill-opacity="0.15"
            />
            <!-- line -->
            <polyline
              :points="trend.map((p, i) => `${(i / 7) * 320},${100 - p.rate * 90}`).join(' ')"
              fill="none" stroke="var(--color-accent)" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round"
            />
            <!-- dots -->
            <circle
              v-for="(p, i) in trend"
              :key="i"
              :cx="(i / 7) * 320"
              :cy="100 - p.rate * 90"
              r="2.5"
              fill="var(--color-accent)"
            />
          </svg>
          <div class="flex justify-between text-[10px] mt-2" style="color: var(--color-text-secondary);">
            <span v-for="(p, i) in trend" :key="i">{{ i % 2 === 0 ? p.week : '' }}</span>
          </div>
        </div>
      </div>

      <!-- Top 5 -->
      <div
        class="p-5 rounded-2xl"
        style="background: var(--color-card); border: 1px solid var(--color-border); box-shadow: var(--shadow-sm);"
      >
        <h3 class="text-sm font-semibold mb-4" style="color: var(--color-text-primary);">Top 5 OKR</h3>
        <div v-if="top5.length === 0" class="text-xs py-8 text-center" style="color: var(--color-text-secondary);">
          暂无数据
        </div>
        <div v-else class="space-y-3">
          <div v-for="t in top5" :key="t.o.id" class="flex items-center gap-3">
            <div class="flex-1 min-w-0 truncate text-sm" style="color: var(--color-text-primary);">{{ t.o.title }}</div>
            <div class="w-48 h-1.5 rounded-full overflow-hidden" style="background: var(--color-muted);">
              <div
                class="h-full rounded-full"
                :style="{
                  width: Math.round(t.p * 100) + '%',
                  background: t.p >= 0.8 ? 'var(--color-primary)' : 'var(--color-accent)',
                  transition: 'width 400ms',
                }"
              />
            </div>
            <div class="w-12 text-right text-xs tabular-nums" :style="{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-secondary)' }">
              {{ Math.round(t.p * 100) }}%
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
