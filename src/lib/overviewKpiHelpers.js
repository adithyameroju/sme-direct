/**
 * Helpers for Overview KPI strip — real sheet analytics only.
 */

/**
 * @param {{ policies: number }[]} trendChart
 * @returns {{ deltaPct: number | null, latest: number | null, prev: number | null }}
 */
export function policiesMonthOverMonth(trendChart) {
  if (!trendChart?.length) return { deltaPct: null, latest: null, prev: null }
  const latest = trendChart[trendChart.length - 1]?.policies
  const prev = trendChart.length >= 2 ? trendChart[trendChart.length - 2]?.policies : null
  if (latest == null || prev == null || prev === 0) {
    return { deltaPct: prev === 0 && latest > 0 ? 100 : null, latest, prev }
  }
  return { deltaPct: ((latest - prev) / prev) * 100, latest, prev }
}

/**
 * Latest month policies as % of peak month in series (visual "pace" bar).
 * @param {{ policies: number }[]} trendChart
 * @returns {number | null} 0–100
 */
export function policiesPaceVsPeakPct(trendChart) {
  if (!trendChart?.length) return null
  const values = trendChart.map((t) => t.policies)
  const max = Math.max(...values, 1)
  const latest = values[values.length - 1]
  return Math.min(100, Math.round((latest / max) * 100))
}

/**
 * Top partners by GWP + optional "Other" for donut.
 * @param {{ name: string, value: number }[]} partnerGwpChart
 * @param {number} [topN=3]
 * @returns {{ name: string, value: number }[]}
 */
export function gwpDonutSegments(partnerGwpChart, topN = 3) {
  if (!partnerGwpChart?.length) return []
  const sorted = [...partnerGwpChart].sort((a, b) => b.value - a.value)
  const head = sorted.slice(0, topN)
  const rest = sorted.slice(topN).reduce((s, x) => s + x.value, 0)
  if (rest > 0) {
    return [...head, { name: 'Other', value: rest }]
  }
  return head
}

/**
 * Split upcoming renewals: next 14d vs 15–45d.
 * @param {{ date: Date }[]} upcoming
 */
export function splitUpcomingNearFar(upcoming) {
  let near = 0
  let far = 0
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  for (const u of upcoming) {
    const d = u.date instanceof Date ? u.date : new Date(u.date)
    if (Number.isNaN(d.getTime())) continue
    const days = Math.floor((d.getTime() - now.getTime()) / 86400000)
    if (days < 0 || days > 45) continue
    if (days <= 14) near += 1
    else far += 1
  }
  return { near, far }
}
