<script setup lang="ts">
import { computed, ref } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'
import { useObjectiveStore } from '@/stores/objective'
import { useKeyResultStore } from '@/stores/keyResult'
import { useBoardColumnStore } from '@/stores/boardColumn'
import { useSubjectStore } from '@/stores/subject'
import { useCycleStore } from '@/stores/cycle'
import { objectiveProgress } from '@/utils/progress'
import SubjectChip from '@/components/okr/SubjectChip.vue'
import ProgressBar from '@/components/okr/ProgressBar.vue'
import Sheet from '@/components/ui/Sheet.vue'
import Button from '@/components/ui/Button.vue'
import OKRForm from '@/components/okr/OKRForm.vue'

const objStore = useObjectiveStore()
const krStore = useKeyResultStore()
const colStore = useBoardColumnStore()
const subjectStore = useSubjectStore()
const cycleStore = useCycleStore()

const cycleId = computed(() => cycleStore.current?.id ?? '')
const showForm = ref(false)
const formObj = ref<any>(null)

const columns = computed(() => colStore.sorted)

function listForCol(colId: string) {
  return objStore.byCycleId(cycleId.value).filter((o) => o.columnId === colId)
}

function onColDrop(colId: string, newList: any[]) {
  newList.forEach((o, idx) => {
    objStore.update(o.id, { columnId: colId, order: idx })
  })
}

function openCreate() {
  formObj.value = null
  showForm.value = true
}

function select(obj: any) {
  formObj.value = obj
  showForm.value = true
}

const cycleName = computed(() => cycleStore.current?.name ?? '本周')
</script>

<template>
  <div class="h-full flex flex-col">
    <div class="flex items-center justify-between px-8 py-4">
      <div>
        <h1 class="text-xl font-semibold tracking-tight" style="color: var(--color-text-primary);">敏捷面板</h1>
        <p class="text-xs mt-0.5" style="color: var(--color-text-secondary);">{{ cycleName }}</p>
      </div>
      <Button @click="openCreate">+ 新建</Button>
    </div>

    <div class="flex-1 overflow-x-auto overflow-y-hidden px-8 pb-6">
      <div class="flex gap-4 h-full min-w-max">
        <div
          v-for="col in columns"
          :key="col.id"
          class="w-72 shrink-0 flex flex-col rounded-2xl"
          style="background: var(--color-muted); border: 1px solid var(--color-border);"
        >
          <!-- Column header -->
          <div
            class="px-3 py-2.5 flex items-center justify-between shrink-0"
            style="border-bottom: 1px solid var(--color-border); border-top: 3px solid; border-top-color: var(--col-color, var(--color-accent));"
            :style="{ borderTopColor: col.color }"
          >
            <div class="flex items-center gap-2">
              <span class="text-xs font-semibold" style="color: var(--color-text-primary);">{{ col.name }}</span>
              <span
                class="text-[10px] tabular-nums px-1.5 py-0.5 rounded"
                style="background: var(--color-background); color: var(--color-text-secondary);"
              >{{ listForCol(col.id).length }}</span>
            </div>
          </div>

          <!-- Cards -->
          <VueDraggable
            :model-value="listForCol(col.id)"
            @update:model-value="(v: any[]) => onColDrop(col.id, v)"
            group="okr-board"
            :animation="200"
            ghost-class="opacity-40"
            class="flex-1 overflow-y-auto p-2 space-y-2"
          >
            <button
              v-for="o in listForCol(col.id)"
              :key="o.id"
              @click="select(o)"
              class="w-full text-left p-3 rounded-xl transition-shadow"
              style="background: var(--color-card); border: 1px solid var(--color-border); box-shadow: var(--shadow-sm);"
            >
              <div class="flex items-center gap-1.5 mb-1.5">
                <SubjectChip
                  v-if="subjectStore.get(o.subjectId)"
                  :subject="subjectStore.get(o.subjectId)!"
                  size="xs"
                />
              </div>
              <h4 class="text-sm font-semibold mb-2" style="color: var(--color-text-primary);">{{ o.title }}</h4>
              <ProgressBar :value="objectiveProgress(o, krStore.list)" :height="4" />
              <div class="flex items-center justify-between mt-2 text-[10px]" style="color: var(--color-text-secondary);">
                <span>{{ krStore.byObj(o.id).length }} KR</span>
                <span class="tabular-nums">{{ Math.round(objectiveProgress(o, krStore.list) * 100) }}%</span>
              </div>
            </button>
          </VueDraggable>
        </div>
      </div>
    </div>

    <Sheet v-model="showForm" :title="formObj ? '编辑目标' : '新建目标'" :width="520">
      <OKRForm v-model="showForm" :objective="formObj" />
    </Sheet>
  </div>
</template>
