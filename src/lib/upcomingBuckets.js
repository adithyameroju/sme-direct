/**
 * Split upcoming renewal rows into 4 time buckets over the next ~45 days (for KPI micro-bars).
 * @param {{ date: Date }[]} upcoming
 * @returns {number[]} four counts, or [] if none
 */
export function bucketUpcomingForMicroChart(upcoming) {
  if (!upcoming?.length) return []
  const buckets = [0, 0, 0, 0]
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  for (const u of upcoming) {
    const d = u.date instanceof Date ? u.date : new Date(u.date)
    if (Number.isNaN(d.getTime())) continue
    const days = Math.floor((d.getTime() - now.getTime()) / 86400000)
    if (days < 0 || days > 46) continue
    const idx = Math.min(3, Math.floor(days / 12))
    buckets[idx] += 1
  }
  return buckets
}
