const KEY = {
  HALLS: 'weddz:halls:v1',
  BOOKINGS: 'weddz:bookings:v1',
  GUEST: 'weddz:guest:v1',
  ADMIN: 'weddz:admin:v1',
}

function safeJsonParse(value, fallback) {
  try {
    return JSON.parse(value)
  } catch {
    return fallback
  }
}

export function load(key, fallback) {
  const raw = localStorage.getItem(key)
  if (raw == null) return fallback
  return safeJsonParse(raw, fallback)
}

export function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function getKeys() {
  return KEY
}

