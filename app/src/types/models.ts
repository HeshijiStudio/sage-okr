// =============================================================
// SageOKR 数据模型
// 持久化于 localStorage，命名空间 sageokr:v1:
// =============================================================

/** 学科 */
export interface Subject {
  id: string
  name: string
  shortName?: string
  color: string
  order: number
  hidden: boolean
  builtin: boolean
}

/** 9 个预置学科（与设计稿一致） */
export const BUILTIN_SUBJECTS: ReadonlyArray<
  Pick<Subject, 'id' | 'name' | 'color' | 'builtin'>
> = [
  { id: 'sub-yuwen', name: '语文', color: '#E8665D', builtin: true },
  { id: 'sub-shuxue', name: '数学', color: '#5B8FD4', builtin: true },
  { id: 'sub-yingyu', name: '英语', color: '#6A8A6A', builtin: true },
  { id: 'sub-wuli', name: '物理', color: '#D4A05B', builtin: true },
  { id: 'sub-huaxue', name: '化学', color: '#8B6DB5', builtin: true },
  { id: 'sub-shengwu', name: '生物', color: '#5BB89E', builtin: true },
  { id: 'sub-zhengzhi', name: '政治', color: '#C77D5B', builtin: true },
  { id: 'sub-lishi', name: '历史', color: '#7B8D9E', builtin: true },
  { id: 'sub-dili', name: '地理', color: '#5BA3B8', builtin: true },
]

/** 周期 */
export type CycleType = 'week' | 'month' | 'semester' | 'custom'

export interface Cycle {
  id: string
  name: string
  type: CycleType
  startDate: string
  endDate: string
  isActive: boolean
}

/** Objective */
export type ObjectiveStatus = 'active' | 'completed' | 'archived'

export interface Objective {
  id: string
  title: string
  description: string
  subjectId: string
  cycleId: string
  tags: string[]
  status: ObjectiveStatus
  columnId: string
  order: number
  createdAt: string
  updatedAt: string
}

/** KeyResult */
export type KRType = 'numeric' | 'threshold' | 'checkin' | 'percent' | 'custom'

export type ThresholdDirection = 'gte' | 'lte'

export interface CheckinEntry {
  date: string
  note?: string
}

export interface CustomField {
  field: string
  kind: 'number' | 'text' | 'date' | 'select'
  value: unknown
  options?: string[]
  isPrimary?: boolean // 自定义类型用这个标记主进度字段
}

export interface KeyResult {
  id: string
  objectiveId: string
  title: string
  type: KRType

  // 数字型
  unit?: string
  startValue?: number
  currentValue?: number
  targetValue?: number

  // 阈值型
  threshold?: number
  thresholdDirection?: ThresholdDirection

  // 打卡型
  checkinGoal?: number
  checkins: CheckinEntry[]

  // 百分比型
  percent?: number

  // 自定义
  customSchema?: CustomField[]

  order: number
  createdAt: string
  updatedAt: string
}

/** 敏捷面板列 */
export interface BoardColumn {
  id: string
  name: string
  order: number
  color: string
  isDone: boolean
  builtin: boolean
}

/** 5 个默认看板列（与设计稿对齐） */
export const BUILTIN_COLUMNS: ReadonlyArray<
  Pick<BoardColumn, 'id' | 'name' | 'color' | 'isDone' | 'builtin'>
> = [
  { id: 'col-backlog', name: 'Backlog', color: '#7B8D9E', isDone: false, builtin: true },
  { id: 'col-todo', name: 'To Do', color: '#5B8FD4', isDone: false, builtin: true },
  { id: 'col-doing', name: 'In Progress', color: '#6A8A6A', isDone: false, builtin: true },
  { id: 'col-review', name: 'Review', color: '#FFBF6C', isDone: false, builtin: true },
  { id: 'col-done', name: 'Done', color: '#5BB89E', isDone: true, builtin: true },
]

/** 设置 */
export type Theme = 'light' | 'dark' | 'system'

export interface Settings {
  theme: Theme
  sidebarCollapsed: boolean
  defaultCycleId: string | null
  builtinSubjectsHidden: string[]
  displayName: string
}

/** 全部状态（用于导入导出） */
export interface DataState {
  version: 1
  subjects: Subject[]
  cycles: Cycle[]
  objectives: Objective[]
  keyResults: KeyResult[]
  boardColumns: BoardColumn[]
  settings: Settings
  exportedAt: string
}
