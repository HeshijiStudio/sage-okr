// =============================================================
// 工具函数
// =============================================================

/** 生成简短 ID（不依赖 crypto，避免 SSR 警告） */
export function makeId(prefix = 'id'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

/** 当前 ISO 时间 */
export function nowISO(): string {
  return new Date().toISOString()
}
