<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { Objective, KeyResult, KRType } from '@/types/models'
import { useSubjectStore } from '@/stores/subject'
import { useCycleStore } from '@/stores/cycle'
import { useBoardColumnStore } from '@/stores/boardColumn'
import { useObjectiveStore } from '@/stores/objective'
import { useKeyResultStore } from '@/stores/keyResult'
import Input from '@/components/ui/Input.vue'
import Textarea from '@/components/ui/Textarea.vue'
import Select from '@/components/ui/Select.vue'
import Button from '@/components/ui/Button.vue'

interface Props {
  modelValue: boolean
  objective?: Objective | null
}
const props = defineProps<Props>()
const emit = defineEmits<{ 'update:modelValue': [v: boolean] }>()

const subjectStore = useSubjectStore()
const cycleStore = useCycleStore()
const colStore = useBoardColumnStore()
const objStore = useObjectiveStore()
const krStore = useKeyResultStore()

const isEdit = computed(() => !!props.objective)

const form = ref({
  title: '',
  description: '',
  subjectId: '',
  cycleId: '',
  columnId: '',
})

const newKRs = ref<Array<Partial<KeyResult> & { type: KRType }>>([])

function reset() {
  if (props.objective) {
    form.value = {
      title: props.objective.title,
      description: props.objective.description,
      subjectId: props.objective.subjectId,
      cycleId: props.objective.cycleId,
      columnId: props.objective.columnId,
    }
    newKRs.value = []
  } else {
    const cur = cycleStore.current
    form.value = {
      title: '',
      description: '',
      subjectId: subjectStore.visible[0]?.id ?? '',
      cycleId: cur?.id ?? cycleStore.list[0]?.id ?? '',
      columnId: colStore.sorted[0]?.id ?? '',
    }
    newKRs.value = [
      { type: 'numeric', title: '', unit: '', startValue: 0, targetValue: 10, currentValue: 0 },
    ]
  }
}

watch(() => props.modelValue, (v) => { if (v) reset() }, { immediate: true })

const subjectOptions = computed(() =>
  subjectStore.visible.map((s) => ({ value: s.id, label: s.name })),
)
const cycleOptions = computed(() =>
  cycleStore.list.map((c) => ({ value: c.id, label: c.name })),
)
const columnOptions = computed(() =>
  colStore.sorted.map((c) => ({ value: c.id, label: c.name })),
)

function addKR(type: KRType) {
  newKRs.value.push({ type, title: '' } as any)
}

function removeKR(i: number) {
  newKRs.value.splice(i, 1)
}

function save() {
  if (!form.value.title.trim()) return
  if (isEdit.value && props.objective) {
    objStore.update(props.objective.id, { ...form.value })
    // KR 编辑这里简化：只追加新的，存量不在这里改
  } else {
    const obj = objStore.add({
      title: form.value.title,
      description: form.value.description,
      subjectId: form.value.subjectId,
      cycleId: form.value.cycleId,
      columnId: form.value.columnId,
    } as any)
    newKRs.value.forEach((k) => {
      if (k.title?.trim()) {
        krStore.add({
          objectiveId: obj.id,
          title: k.title!,
          type: k.type,
          unit: k.unit,
          startValue: k.startValue,
          currentValue: k.currentValue,
          targetValue: k.targetValue,
          threshold: k.threshold,
          thresholdDirection: k.thresholdDirection,
          checkinGoal: k.checkinGoal,
          percent: k.percent,
        } as any)
      }
    })
  }
  emit('update:modelValue', false)
}

function cancel() {
  emit('update:modelValue', false)
}
</script>

<template>
  <div class="space-y-5">
    <div>
      <label class="block text-xs font-medium mb-1.5" style="color: var(--color-text-secondary);">目标标题</label>
      <Input v-model="form.title" placeholder="例如：数学月考冲刺" />
    </div>
    <div class="grid grid-cols-3 gap-3">
      <div>
        <label class="block text-xs font-medium mb-1.5" style="color: var(--color-text-secondary);">学科</label>
        <Select v-model="form.subjectId" :options="subjectOptions" />
      </div>
      <div>
        <label class="block text-xs font-medium mb-1.5" style="color: var(--color-text-secondary);">周期</label>
        <Select v-model="form.cycleId" :options="cycleOptions" />
      </div>
      <div>
        <label class="block text-xs font-medium mb-1.5" style="color: var(--color-text-secondary);">面板列</label>
        <Select v-model="form.columnId" :options="columnOptions" />
      </div>
    </div>
    <div>
      <label class="block text-xs font-medium mb-1.5" style="color: var(--color-text-secondary);">描述（支持 Markdown）</label>
      <Textarea v-model="form.description" placeholder="为什么这个目标重要？你打算怎么做？" :rows="4" />
    </div>

    <!-- KR 编辑 -->
    <div v-if="!isEdit">
      <div class="flex items-center justify-between mb-2">
        <label class="text-xs font-medium" style="color: var(--color-text-secondary);">关键结果</label>
        <div class="flex gap-1">
          <Button variant="secondary" size="sm" @click="addKR('numeric')">+ 数字型</Button>
          <Button variant="secondary" size="sm" @click="addKR('threshold')">+ 阈值型</Button>
          <Button variant="secondary" size="sm" @click="addKR('checkin')">+ 打卡型</Button>
          <Button variant="secondary" size="sm" @click="addKR('percent')">+ 百分比</Button>
        </div>
      </div>
      <div v-if="newKRs.length === 0" class="text-xs py-3 text-center" style="color: var(--color-text-secondary);">
        至少添加一个 KR
      </div>
      <div v-else class="space-y-2">
        <div
          v-for="(k, i) in newKRs"
          :key="i"
          class="p-3 rounded-lg space-y-2"
          style="background: var(--color-muted);"
        >
          <div class="flex items-center gap-2">
            <span class="text-xs px-2 py-0.5 rounded" style="background: var(--color-background); color: var(--color-text-secondary);">
              {{ k.type }}
            </span>
            <Input v-model="k.title" placeholder="KR 描述" class="flex-1" />
            <button @click="removeKR(i)" class="text-xs px-2 py-1 rounded" style="color: var(--color-text-secondary);" aria-label="删除">×</button>
          </div>
          <div v-if="k.type === 'numeric'" class="grid grid-cols-4 gap-2">
            <Input v-model="k.unit" placeholder="单位 (如：套)" />
            <Input v-model.number="k.startValue" type="number" placeholder="起始" />
            <Input v-model.number="k.targetValue" type="number" placeholder="目标" />
            <Input v-model.number="k.currentValue" type="number" placeholder="当前" />
          </div>
          <div v-else-if="k.type === 'threshold'" class="grid grid-cols-2 gap-2">
            <Input v-model.number="k.threshold" type="number" placeholder="阈值" />
            <Select
              v-model="k.thresholdDirection"
              :options="[{value:'gte',label:'大于等于'},{value:'lte',label:'小于等于'}]"
            />
          </div>
          <div v-else-if="k.type === 'checkin'" class="grid grid-cols-2 gap-2">
            <Input v-model.number="k.checkinGoal" type="number" placeholder="打卡次数" />
            <span class="text-xs flex items-center" style="color: var(--color-text-secondary);">最近 N 天逐日勾选</span>
          </div>
          <div v-else-if="k.type === 'percent'">
            <Input v-model.number="k.percent" type="number" placeholder="百分比 0-100" />
          </div>
        </div>
      </div>
    </div>

    <div class="flex items-center justify-end gap-2 pt-2 mt-2" style="border-top: 1px solid var(--color-border);">
      <Button variant="ghost" @click="cancel">取消</Button>
      <Button variant="primary" @click="save">{{ isEdit ? '保存' : '创建' }}</Button>
    </div>
  </div>
</template>
