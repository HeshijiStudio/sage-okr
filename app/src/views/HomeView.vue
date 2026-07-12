<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useObjectiveStore } from '@/stores/objective'
import { useSubjectStore } from '@/stores/subject'
import { useKeyResultStore } from '@/stores/keyResult'
import { useCycleStore } from '@/stores/cycle'
import { objectiveProgress } from '@/utils/progress'
import OKRCard from '@/components/okr/OKRCard.vue'
import KRItem from '@/components/okr/KRItem.vue'
import SubjectChip from '@/components/okr/SubjectChip.vue'
import ProgressRing from '@/components/okr/ProgressRing.vue'
import Sheet from '@/components/ui/Sheet.vue'
import Button from '@/components/ui/Button.vue'
import OKRForm from '@/components/okr/OKRForm.vue'

const route = useRoute()
const router = useRouter()
const objStore = useObjectiveStore()
const subjectStore = useSubjectStore()
const krStore = useKeyResultStore()
const cycleStore = useCycleStore()

const cycleId = computed(() => cycleStore.current?.id ?? '')
const statusFilter = computed(() => (route.query.status as string) || 'all')

const allObjectives = computed(() => objStore.byCycleId(cycleId.value))

const filtered = computed(() => {
  if (statusFilter.value === 'active') return allObjectives.value.filter((o) => o.status === 'active')
  if (statusFilter.value === 'completed') return allObjectives.value.filter((o) => o.status === 'completed')
  return allObjectives.value
})

const selectedId = ref<string | null>(null)
const showForm = ref(false)
const formObjective = ref<any>(null)

// 监听列表变化：第一次进入或新增时自动选中第一条
watch(
  filtered,
  (newList) => {
    if (newList.length > 0 && !selectedId.value) {
      selectedId.value = newList[0].id
    } else if (newList.length === 0) {
      selectedId.value = null
    } else if (selectedId.value && !newList.find((o) => o.id === selectedId.value)) {
      // 当前选中的已被删除
      selectedId.value = newList[0].id
    }
  },
  { immediate: true },
)

// 监听来自命令面板的"选中目标"事件
function onSelectObjectiveEvent(e: Event) {
  const id = (e as CustomEvent).detail
  if (id) selectedId.value = id
}
if (typeof window !== 'undefined') {
  window.addEventListener('select-objective', onSelectObjectiveEvent as EventListener)
}

const selected = computed(() => objStore.get(selectedId.value ?? ''))
const selectedSubject = computed(() =>
  selected.value ? subjectStore.get(selected.value.subjectId) : undefined,
)
const selectedKRs = computed(() =>
  selected.value ? krStore.byObj(selected.value.id) : [],
)
const selectedProgress = computed(() =>
  selected.value ? objectiveProgress(selected.value, krStore.list) : 0,
)

function selectObjective(id: string) {
  selectedId.value = id
}

function openCreate() {
  formObjective.value = null
  showForm.value = true
}
function openEdit() {
  formObjective.value = selected.value
  showForm.value = true
}
function deleteSelected() {
  if (selected.value && confirm('确定删除该目标？')) {
    objStore.remove(selected.value.id)
  }
}

const cycleName = computed(() => cycleStore.current?.name ?? '本周')
</script>

<template>
  <div class="h-full flex">
    <!-- List Pane -->
    <section
      class="w-90 shrink-0 h-full flex flex-col relative"
      style="width: 360px; border-right: 1px solid var(--color-border);"
    >
      <div class="flex items-center justify-between px-5 py-3">
        <h2 class="text-lg font-semibold" style="color: var(--color-text-primary);">
          {{ cycleName }}目标
        </h2>
        <span
          class="text-xs tabular-nums px-2 py-0.5 rounded-md"
          style="background: var(--color-muted); color: var(--color-text-secondary);"
        >{{ filtered.length }} 个</span>
      </div>

      <div class="flex-1 overflow-y-auto px-4 pb-20">
        <OKRCard
          v-for="o in filtered"
          :key="o.id"
          :objective="o"
          :selected="o.id === selectedId"
          @select="selectObjective"
          class="mb-2 block"
        />
        <div
          v-if="filtered.length === 0"
          class="text-center text-sm py-12"
          style="color: var(--color-text-secondary);"
        >
          暂无目标，点击右下角 +
        </div>
      </div>

      <button
        @click="openCreate"
        class="absolute bottom-5 right-5 w-10 h-10 rounded-xl flex items-center justify-center transition-transform hover:scale-105"
        style="background: var(--color-primary); box-shadow: var(--shadow-lg);"
        aria-label="新建 OKR"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="var(--color-primary-foreground)" stroke-width="2" stroke-linecap="round">
          <line x1="10" y1="4" x2="10" y2="16" />
          <line x1="4" y1="10" x2="16" y2="10" />
        </svg>
      </button>
    </section>

    <!-- Detail Pane -->
    <section class="flex-1 h-full overflow-y-auto px-8 py-6">
      <div v-if="selected" class="max-w-3xl mx-auto">
        <div class="flex items-start justify-between mb-6 gap-3">
          <div class="min-w-0">
            <div class="flex items-center gap-2 mb-2">
              <SubjectChip v-if="selectedSubject" :subject="selectedSubject" size="sm" />
              <span class="text-xs" style="color: var(--color-text-secondary);">
                {{ statusFilter === 'completed' ? '已完成' : statusFilter === 'active' ? '进行中' : '' }}
              </span>
            </div>
            <h1
              class="text-2xl font-semibold tracking-tight"
              style="color: var(--color-text-primary); text-wrap: balance;"
            >{{ selected.title }}</h1>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <ProgressRing :value="selectedProgress" :size="56" :stroke-width="4" />
            <Button variant="secondary" @click="openEdit">编辑</Button>
            <Button variant="ghost" @click="deleteSelected">删除</Button>
          </div>
        </div>

        <div
          v-if="selected.description"
          class="mb-6 p-4 rounded-xl"
          style="background: var(--color-muted);"
        >
          <p
            class="text-sm leading-relaxed font-editorial"
            style="color: var(--color-text-secondary);"
          >{{ selected.description }}</p>
        </div>

        <div class="space-y-3">
          <h3 class="text-sm font-semibold" style="color: var(--color-text-secondary);">
            关键结果 · {{ selectedKRs.length }}
          </h3>
          <KRItem v-for="kr in selectedKRs" :key="kr.id" :kr="kr" />
          <div
            v-if="selectedKRs.length === 0"
            class="text-center text-sm py-8"
            style="color: var(--color-text-secondary);"
          >
            该目标还没有 KR，<button class="underline" @click="openEdit">去添加</button>
          </div>
        </div>
      </div>

      <div
        v-else
        class="h-full flex items-center justify-center"
        style="color: var(--color-text-secondary);"
      >
        <div class="text-center">
          <p class="text-sm">从左侧选择一个目标查看详情</p>
          <p class="text-xs mt-1">或点击右下角 + 新建</p>
        </div>
      </div>
    </section>

    <Sheet v-model="showForm" :title="formObjective ? '编辑目标' : '新建目标'" :width="520">
      <OKRForm v-model="showForm" :objective="formObjective" />
    </Sheet>
  </div>
</template>
