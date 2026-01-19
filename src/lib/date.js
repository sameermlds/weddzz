export function pad2(n) {
  return String(n).padStart(2, '0')
}

export function toISODate(d) {
  const dt = new Date(d)
  return `${dt.getFullYear()}-${pad2(dt.getMonth() + 1)}-${pad2(dt.getDate())}`
}

export function startOfMonth(date) {
  const d = new Date(date)
  return new Date(d.getFullYear(), d.getMonth(), 1)
}

export function addMonths(date, months) {
  const d = new Date(date)
  return new Date(d.getFullYear(), d.getMonth() + months, 1)
}

export function daysInMonth(date) {
  const d = new Date(date)
  return new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()
}

export function weekdayIndexMon0(date) {
  // JS: Sun=0..Sat=6 -> Mon=0..Sun=6
  const js = new Date(date).getDay()
  return (js + 6) % 7
}

export function formatMonthTitle(date) {
  const d = new Date(date)
  return d.toLocaleString(undefined, { month: 'long', year: 'numeric' })
}

