// =============================================================
// KR 进度计算
// =============================================================

import type { KeyResult, Objective } from '@/types/models'

/** clamp 0..1 */
function clamp01(x: number): number {
  if (Number.isNaN(x)) return 0
  return Math.max(0, Math.min(1, x))
}

/** 计算单个 KR 的进度（0..1） */
export function krProgress(kr: KeyResult): number {
  switch (kr.type) {
    case 'numeric': {
      const s = kr.startValue ?? 0
      const t = kr.targetValue ?? 1
      const c = kr.currentValue ?? s
      if (t === s) return c >= t ? 1 : 0
      return clamp01((c - s) / (t - s))
    }
    case 'threshold': {
      const dir = kr.thresholdDirection ?? 'gte'
      const c = kr.currentValue ?? -Infinity
      const t = kr.threshold ?? 0
      if (dir === 'gte') return c >= t ? 1 : 0
      return c <= t ? 1 : 0
    }
    case 'checkin': {
      const goal = kr.checkinGoal ?? 1
      if (goal <= 0) return 0
      return clamp01((kr.checkins?.length ?? 0) / goal)
    }
    case 'percent': {
      return clamp01((kr.percent ?? 0) / 100)
    }
    case 'custom': {
      const primary = (kr.customSchema ?? []).find((f) => f.isPrimary)
      if (!primary) return 0
      const v = primary.value
      if (typeof v === 'number') return clamp01(v / 100)
      if (v && typeof v === 'object' && 'progress' in v) {
        return clamp01(Number((v as { progress: unknown }).progress) / 100)
      }
      return 0
    }
  }
}

/** Objective 进度：所有 KR 进度平均 */
export function objectiveProgress(
  obj: Objective,
  krs: KeyResult[],
): number {
  const list = krs.filter((k) => k.objectiveId === obj.id)
  if (list.length === 0) return 0
  const sum = list.reduce((acc, k) => acc + krProgress(k), 0)
  return sum / list.length
}

/** 显示百分比文本 */
export function pct(p: number, digits = 0): string {
  return `${(p * 100).toFixed(digits)}%`
}
