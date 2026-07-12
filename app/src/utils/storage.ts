// =============================================================
// localStorage 持久化
// 命名空间 sageokr:v1:
// =============================================================

const NAMESPACE = 'sageokr:v1:'

export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(NAMESPACE + key)
    if (raw == null) return fallback
    return JSON.parse(raw) as T
  } catch (err) {
    console.warn(`[storage] load ${key} failed`, err)
    return fallback
  }
}

export function saveJSON<T>(key: string, value: T): void {
  try {
    localStorage.setItem(NAMESPACE + key, JSON.stringify(value))
  } catch (err) {
    console.warn(`[storage] save ${key} failed`, err)
  }
}

export function removeKey(key: string): void {
  localStorage.removeItem(NAMESPACE + key)
}

export function clearAll(): void {
  const keys: string[] = []
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k && k.startsWith(NAMESPACE)) keys.push(k)
  }
  keys.forEach((k) => localStorage.removeItem(k))
}

/** 计算已用空间（bytes） */
export function usedBytes(): number {
  let total = 0
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k && k.startsWith(NAMESPACE)) {
      const v = localStorage.getItem(k) ?? ''
      total += k.length + v.length
    }
  }
  // localStorage 限制约 5MB（按 UTF-16 算 2 字节/字符）
  return total * 2
}

export function formatBytes(b: number): string {
  if (b < 1024) return `${b} B`
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`
  return `${(b / 1024 / 1024).toFixed(2)} MB`
}
