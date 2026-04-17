const KEY = 'sme-dashboard-reminders-v1'

/**
 * @typedef {{ id: string, title: string, dueISO: string, notes?: string, done?: boolean }} Reminder
 */

/** @returns {Reminder[]} */
export function loadReminders() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const arr = JSON.parse(raw)
    return Array.isArray(arr) ? arr : []
  } catch {
    return []
  }
}

/** @param {Reminder[]} list */
export function saveReminders(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
  } catch {
    /* ignore */
  }
}

export function createReminderId() {
  return `r-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}
