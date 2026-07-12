// =============================================================
// 日期工具（基于 date-fns）
// =============================================================

import {
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  format,
  parseISO,
  isWithinInterval,
  addWeeks,
  addMonths,
} from 'date-fns'
import { zhCN } from 'date-fns/locale'
import type { Cycle, CycleType } from '@/types/models'

export { format, parseISO, isWithinInterval }

/** 格式化显示日期 */
export function fmtDate(d: string | Date, pattern = 'yyyy-MM-dd'): string {
  return format(typeof d === 'string' ? parseISO(d) : d, pattern, {
    locale: zhCN,
  })
}

export function fmtMonthDay(d: string | Date): string {
  return fmtDate(d, 'M月d日')
}

/** 给定类型，构造本周期 */
export function buildCycle(type: CycleType, now = new Date()): {
  name: string
  startDate: string
  endDate: string
} {
  switch (type) {
    case 'week': {
      const s = startOfWeek(now, { weekStartsOn: 1 })
      const e = endOfWeek(now, { weekStartsOn: 1 })
      return {
        name: `本周 (${format(s, 'M/d', { locale: zhCN })} - ${format(e, 'M/d', { locale: zhCN })})`,
        startDate: s.toISOString(),
        endDate: e.toISOString(),
      }
    }
    case 'month': {
      const s = startOfMonth(now)
      const e = endOfMonth(now)
      return {
        name: `本月 (${format(s, 'M月', { locale: zhCN })})`,
        startDate: s.toISOString(),
        endDate: e.toISOString(),
      }
    }
    case 'semester': {
      // 简化：每年 3月-7月 为春季学期，9月-次年1月 为秋季学期
      const m = now.getMonth() + 1
      const year = now.getFullYear()
      if (m >= 3 && m <= 7) {
        const s = new Date(year, 2, 1)
        const e = new Date(year, 6, 31)
        return { name: `${year} 春季学期`, startDate: s.toISOString(), endDate: e.toISOString() }
      } else {
        const s = new Date(year, 8, 1)
        const e = new Date(m >= 9 ? year : year - 1, 11, 31)
        const label = m >= 9 ? `${year}-${year + 1} 秋季学期` : `${year - 1}-${year} 秋季学期`
        return { name: label, startDate: s.toISOString(), endDate: e.toISOString() }
      }
    }
    case 'custom':
    default: {
      return {
        name: '自定义周期',
        startDate: now.toISOString(),
        endDate: addWeeks(now, 1).toISOString(),
      }
    }
  }
}

/** 判断当前时间是否在周期内 */
export function cycleContains(cycle: Cycle, now = new Date()): boolean {
  return isWithinInterval(now, {
    start: parseISO(cycle.startDate),
    end: parseISO(cycle.endDate),
  })
}

/** 周/月偏移 */
export function shiftCycle(type: CycleType, base: Date, delta: number): Date {
  if (type === 'week') return addWeeks(base, delta)
  if (type === 'month') return addMonths(base, delta)
  return base
}
