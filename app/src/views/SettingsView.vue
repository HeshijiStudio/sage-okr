<script setup lang="ts">
import { ref, computed } from 'vue'
import { useSettingStore } from '@/stores/setting'
import { useSubjectStore } from '@/stores/subject'
import { useBoardColumnStore } from '@/stores/boardColumn'
import { useCycleStore } from '@/stores/cycle'
import { useObjectiveStore } from '@/stores/objective'
import { useKeyResultStore } from '@/stores/keyResult'
import { clearAll, usedBytes, formatBytes } from '@/utils/storage'
import { saveJSON, loadJSON } from '@/utils/storage'
import type { DataState } from '@/types/models'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
import Select from '@/components/ui/Select.vue'
import Toggle from '@/components/ui/Toggle.vue'

const setting = useSettingStore()
const subjectStore = useSubjectStore()
const colStore = useBoardColumnStore()
const cycleStore = useCycleStore()
const objStore = useObjectiveStore()
const krStore = useKeyResultStore()

const usedSize = computed(() => formatBytes(usedBytes()))

function exportAll() {
  const data: DataState = {
    version: 1,
    subjects: subjectStore.list as any,
    cycles: cycleStore.list as any,
    objectives: objStore.list as any,
    keyResults: krStore.list as any,
    boardColumns: colStore.list as any,
    settings: setting.settings as any,
    exportedAt: new Date().toISOString(),
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `sageokr-backup-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
}

function importAll(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  if (!confirm('导入会覆盖当前所有数据，确定继续？')) {
    ;(e.target as HTMLInputElement).value = ''
    return
  }
  file.text().then((txt) => {
    try {
      const data: DataState = JSON.parse(txt)
      if (data.version !== 1) throw new Error('版本不兼容')
      saveJSON('subjects', data.subjects)
      saveJSON('cycles', data.cycles)
      saveJSON('objectives', data.objectives)
      saveJSON('keyResults', data.keyResults)
      saveJSON('boardColumns', data.boardColumns)
      saveJSON('settings', data.settings)
      location.reload()
    } catch (err: any) {
      alert('导入失败：' + err.message)
    }
  })
}

function resetAll() {
  if (confirm('这将清除所有数据（学科、周期、目标、KR、设置），不可恢复。确定？')) {
    clearAll()
    location.reload()
  }
}

function addSubject() {
  const name = prompt('学科名')
  if (name) subjectStore.add({ name })
}

const newColumnName = ref('')
function addColumn() {
  if (newColumnName.value.trim()) {
    colStore.add({ name: newColumnName.value.trim() })
    newColumnName.value = ''
  }
}
</script>

<template>
  <div class="h-full overflow-y-auto">
    <div class="max-w-3xl mx-auto px-8 py-6 space-y-8">
      <h1 class="text-2xl font-semibold tracking-tight" style="color: var(--color-text-primary);">设置</h1>

      <!-- 主题 -->
      <section
        class="p-5 rounded-2xl"
        style="background: var(--color-card); border: 1px solid var(--color-border); box-shadow: var(--shadow-sm);"
      >
        <h2 class="text-sm font-semibold mb-4" style="color: var(--color-text-primary);">外观</h2>
        <div class="flex items-center justify-between mb-3">
          <div>
            <div class="text-sm" style="color: var(--color-text-primary);">暗色模式</div>
            <div class="text-xs" style="color: var(--color-text-secondary);">跟随系统或手动选择</div>
          </div>
          <Select
            :model-value="setting.settings.theme"
            @update:model-value="(v: any) => setting.setTheme(v)"
            :options="[
              { value: 'system', label: '跟随系统' },
              { value: 'light', label: '始终亮色' },
              { value: 'dark', label: '始终暗色' },
            ]"
          />
        </div>
        <div class="flex items-center justify-between mb-3">
          <div>
            <div class="text-sm" style="color: var(--color-text-primary);">侧边栏折叠</div>
            <div class="text-xs" style="color: var(--color-text-secondary);">收起为 48px 图标条</div>
          </div>
          <Toggle
            :model-value="setting.settings.sidebarCollapsed"
            @update:model-value="setting.setSidebarCollapsed($event as boolean)"
          />
        </div>
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm" style="color: var(--color-text-primary);">显示名</div>
            <div class="text-xs" style="color: var(--color-text-secondary);">左下角头像里的字符</div>
          </div>
          <Input
            :model-value="setting.settings.displayName"
            @update:model-value="setting.setDisplayName($event as string)"
          />
        </div>
      </section>

      <!-- 学科管理 -->
      <section
        class="p-5 rounded-2xl"
        style="background: var(--color-card); border: 1px solid var(--color-border); box-shadow: var(--shadow-sm);"
      >
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-sm font-semibold" style="color: var(--color-text-primary);">学科管理</h2>
          <Button size="sm" @click="addSubject">+ 新增学科</Button>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div
            v-for="s in subjectStore.list"
            :key="s.id"
            class="flex items-center gap-2 p-2.5 rounded-lg"
            style="background: var(--color-muted);"
          >
            <span class="w-3 h-3 rounded-full" :style="{ background: s.color }" />
            <span class="flex-1 text-sm" style="color: var(--color-text-primary);">{{ s.name }}</span>
            <button
              v-if="!s.builtin"
              @click="subjectStore.remove(s.id)"
              class="text-xs px-1.5 py-0.5 rounded"
              style="color: var(--color-text-secondary);"
              aria-label="删除"
            >删除</button>
            <span v-else-if="s.builtin" class="text-[10px] px-1.5 py-0.5 rounded" style="background: var(--color-background); color: var(--color-text-secondary);">预置</span>
          </div>
        </div>
      </section>

      <!-- 敏捷面板列管理 -->
      <section
        class="p-5 rounded-2xl"
        style="background: var(--color-card); border: 1px solid var(--color-border); box-shadow: var(--shadow-sm);"
      >
        <h2 class="text-sm font-semibold mb-4" style="color: var(--color-text-primary);">敏捷面板列</h2>
        <div class="space-y-2 mb-3">
          <div
            v-for="c in colStore.sorted"
            :key="c.id"
            class="flex items-center gap-2 p-2.5 rounded-lg"
            style="background: var(--color-muted);"
          >
            <input type="color" :value="c.color" @input="(e: any) => colStore.update(c.id, { color: e.target.value })" class="w-6 h-6 rounded" />
            <Input
              :model-value="c.name"
              @update:model-value="(v: any) => colStore.update(c.id, { name: v })"
            />
            <label class="flex items-center gap-1 text-xs" style="color: var(--color-text-secondary);">
              <input type="checkbox" :checked="c.isDone" @change="(e: any) => colStore.update(c.id, { isDone: e.target.checked })" />
              完成列
            </label>
            <button
              v-if="!c.builtin"
              @click="colStore.remove(c.id)"
              class="text-xs px-1.5 py-0.5 rounded"
              style="color: var(--color-text-secondary);"
            >删除</button>
          </div>
        </div>
        <div class="flex gap-2">
          <Input v-model="newColumnName" placeholder="新列名" @keyup.enter="addColumn" />
          <Button @click="addColumn">+ 添加</Button>
        </div>
      </section>

      <!-- 数据管理 -->
      <section
        class="p-5 rounded-2xl"
        style="background: var(--color-card); border: 1px solid var(--color-border); box-shadow: var(--shadow-sm);"
      >
        <h2 class="text-sm font-semibold mb-1" style="color: var(--color-text-primary);">数据</h2>
        <p class="text-xs mb-4" style="color: var(--color-text-secondary);">
          所有数据存在浏览器本地（localStorage），已使用 {{ usedSize }}
        </p>
        <div class="flex gap-2 flex-wrap">
          <Button @click="exportAll">导出 JSON 备份</Button>
          <label>
            <input type="file" accept="application/json" @change="importAll" class="hidden" />
            <span class="inline-flex items-center justify-center h-8 px-3.5 text-sm font-medium rounded-[var(--radius-button)] cursor-pointer transition-opacity hover:opacity-90" style="background: var(--color-muted); color: var(--color-text-primary);">导入 JSON</span>
          </label>
          <Button variant="destructive" @click="resetAll">清空所有数据</Button>
        </div>
      </section>

      <div class="text-center text-xs py-4" style="color: var(--color-text-secondary);">
        SageOKR v0.1.0 · 部署到 GitHub Pages · 纯本地存储
      </div>
    </div>
  </div>
</template>
