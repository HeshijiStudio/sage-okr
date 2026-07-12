// =============================================================
// 首次启动时填充示例数据
// =============================================================

import type { Subject, Cycle, Objective, KeyResult, BoardColumn } from '@/types/models'
import { BUILTIN_SUBJECTS, BUILTIN_COLUMNS } from '@/types/models'
import { makeId, nowISO } from './id'
import { buildCycle } from './date'
import { loadJSON, saveJSON } from './storage'

const SEED_FLAG = 'seeded:v1'

export function maybeSeed(): void {
  if (loadJSON<boolean>(SEED_FLAG, false)) return
  // 检查是否真的空
  if (loadJSON<Subject[]>('subjects', []).length > 0) {
    saveJSON(SEED_FLAG, true)
    return
  }

  const now = new Date()

  // 学科
  const subjects: Subject[] = BUILTIN_SUBJECTS.map((s, i) => ({
    ...s,
    order: i,
    hidden: false,
  })) as Subject[]

  // 周期
  const wk = buildCycle('week', now)
  const mo = buildCycle('month', now)
  const sm = buildCycle('semester', now)
  const cycles: Cycle[] = [
    { id: 'cyc-week', name: wk.name, type: 'week', startDate: wk.startDate, endDate: wk.endDate, isActive: true },
    { id: 'cyc-month', name: mo.name, type: 'month', startDate: mo.startDate, endDate: mo.endDate, isActive: false },
    { id: 'cyc-semester', name: sm.name, type: 'semester', startDate: sm.startDate, endDate: sm.endDate, isActive: false },
  ]

  // 看板列
  const columns: BoardColumn[] = BUILTIN_COLUMNS.map((c, i) => ({ ...c, order: i })) as BoardColumn[]

  // 3 个示例目标
  const obj1Id = makeId('obj')
  const obj2Id = makeId('obj')
  const obj3Id = makeId('obj')

  const objectives: Objective[] = [
    {
      id: obj1Id,
      title: '高考数学压轴题突破',
      description: '下次月考数学冲上 130 分，掌握压轴题三大套路：函数与导数、解析几何、数列。\n\n重点：每周完成 2 套模拟卷，错题归档。',
      subjectId: 'sub-shuxue',
      cycleId: 'cyc-month',
      tags: ['月考', '压轴'],
      status: 'active',
      columnId: 'col-doing',
      order: 0,
      createdAt: nowISO(),
      updatedAt: nowISO(),
    },
    {
      id: obj2Id,
      title: '坚持每日英语晨读',
      description: '每天早上 6:50–7:10 朗读英语 20 分钟，培养语感。',
      subjectId: 'sub-yingyu',
      cycleId: 'cyc-week',
      tags: ['习惯'],
      status: 'active',
      columnId: 'col-doing',
      order: 1,
      createdAt: nowISO(),
      updatedAt: nowISO(),
    },
    {
      id: obj3Id,
      title: '期中物理复习',
      description: '力学 + 电磁学全覆盖，每周刷 1 套综合卷。',
      subjectId: 'sub-wuli',
      cycleId: 'cyc-semester',
      tags: ['期中'],
      status: 'active',
      columnId: 'col-todo',
      order: 2,
      createdAt: nowISO(),
      updatedAt: nowISO(),
    },
  ]

  // KRs
  const krs: KeyResult[] = [
    // obj1 数学
    {
      id: makeId('kr'),
      objectiveId: obj1Id,
      title: '完成 30 道压轴题',
      type: 'numeric',
      unit: '道',
      startValue: 0,
      currentValue: 12,
      targetValue: 30,
      checkins: [],
      order: 0,
      createdAt: nowISO(),
      updatedAt: nowISO(),
    },
    {
      id: makeId('kr'),
      objectiveId: obj1Id,
      title: '模拟考 ≥ 130 分',
      type: 'threshold',
      threshold: 130,
      thresholdDirection: 'gte',
      currentValue: 0,
      checkins: [],
      order: 1,
      createdAt: nowISO(),
      updatedAt: nowISO(),
    },
    {
      id: makeId('kr'),
      objectiveId: obj1Id,
      title: '压轴题套路掌握度',
      type: 'percent',
      percent: 60,
      checkins: [],
      order: 2,
      createdAt: nowISO(),
      updatedAt: nowISO(),
    },
    // obj2 英语晨读
    {
      id: makeId('kr'),
      objectiveId: obj2Id,
      title: '本周晨读 7 次',
      type: 'checkin',
      checkinGoal: 7,
      checkins: [
        { date: new Date(Date.now() - 86400000 * 3).toISOString().slice(0, 10) },
        { date: new Date(Date.now() - 86400000 * 2).toISOString().slice(0, 10) },
        { date: new Date(Date.now() - 86400000 * 1).toISOString().slice(0, 10) },
      ],
      order: 0,
      createdAt: nowISO(),
      updatedAt: nowISO(),
    },
    {
      id: makeId('kr'),
      objectiveId: obj2Id,
      title: '积累 50 个新单词',
      type: 'numeric',
      unit: '个',
      startValue: 0,
      currentValue: 32,
      targetValue: 50,
      checkins: [],
      order: 1,
      createdAt: nowISO(),
      updatedAt: nowISO(),
    },
    // obj3 期中物理
    {
      id: makeId('kr'),
      objectiveId: obj3Id,
      title: '刷完 5 套综合卷',
      type: 'numeric',
      unit: '套',
      startValue: 0,
      currentValue: 1,
      targetValue: 5,
      checkins: [],
      order: 0,
      createdAt: nowISO(),
      updatedAt: nowISO(),
    },
    {
      id: makeId('kr'),
      objectiveId: obj3Id,
      title: '错题本整理',
      type: 'numeric',
      unit: '题',
      startValue: 0,
      currentValue: 0,
      targetValue: 100,
      checkins: [],
      order: 1,
      createdAt: nowISO(),
      updatedAt: nowISO(),
    },
  ]

  // 写入
  saveJSON('subjects', subjects)
  saveJSON('cycles', cycles)
  saveJSON('boardColumns', columns)
  saveJSON('objectives', objectives)
  saveJSON('keyResults', krs)
  saveJSON(SEED_FLAG, true)
}
