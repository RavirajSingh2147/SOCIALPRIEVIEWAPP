export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export function uid() {
  return Math.random().toString(36).slice(2, 10)
}

export function clampCount(text = '', limit) {
  const len = text.length
  return { len, limit, over: len > limit, pct: Math.min(100, Math.round((len / limit) * 100)) }
}

export const STORAGE_KEY = 'pmp:profile-v1'

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // storage full or unavailable — ignore, app still works in-session
  }
}
