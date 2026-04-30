/**
 * Derive KPIs and chart series from sheet payload (headers + row objects).
 * Column matching is fuzzy so different sheet layouts still get useful defaults.
 */

function norm(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

function findColumn(headers, patterns) {
  const h = headers.map((x) => norm(x))
  for (const p of patterns) {
    const pn = norm(p)
    const i = h.findIndex((col) => col.includes(pn) || pn.includes(col))
    if (i >= 0) return headers[i]
  }
  return null
}

export function parseNumberish(val) {
  if (val == null || val === '') return null
  const s = String(val).replace(/,/g, '').replace(/%/g, '').trim()
  const n = Number(s)
  return Number.isFinite(n) ? n : null
}

export function parseDateish(val) {
  if (val == null || val === '') return null
  const s = String(val).trim()
  const t = Date.parse(s)
  if (!Number.isNaN(t)) return new Date(t)
  const dmy = s.match(/^(\d{1,2})-([A-Za-z]{3})-(\d{2,4})$/)
  if (dmy) {
    const [, dd, mon, yy] = dmy
    const year = yy.length === 2 ? 2000 + Number(yy) : Number(yy)
    const t2 = Date.parse(`${dd} ${mon} ${year}`)
    if (!Number.isNaN(t2)) return new Date(t2)
  }
  return null
}

/**
 * @param {string[]} headers
 * @param {Record<string, unknown>[]} rows
 */
export function computeSheetAnalytics(headers, rows) {
  const partnerCol = findColumn(headers, ['partner', 'broker', 'client'])
  const productCol = findColumn(headers, ['product', 'line', 'lob'])
  const gwpCol = findColumn(headers, ['gwp', 'premium', 'amount', 'revenue'])
  const renewalCol = findColumn(headers, ['renewal', 'fresh', 'type', 'renew'])
  const dateCol = findColumn(headers, ['rsd', 'date', 'start', 'effective'])
  const lrCol = findColumn(headers, ['uw lr', 'lr', 'loss ratio'])
  const spillCol = findColumn(headers, ['spillover'])

  let gwpSum = 0
  let gwpCount = 0
  const partnerCounts = new Map()
  const partnerGwp = new Map()
  const productCounts = new Map()
  let renewalFresh = { renewal: 0, fresh: 0, other: 0 }
  const monthBuckets = new Map()
  /** Per calendar month: renewal vs other dated rows (for stacked area — Figma-style chart) */
  const monthRenewalSplit = new Map()

  for (const row of rows) {
    if (gwpCol) {
      const n = parseNumberish(row[gwpCol])
      if (n != null) {
        gwpSum += n
        gwpCount += 1
        if (partnerCol) {
          const pk = String(row[partnerCol] ?? 'Unknown').trim() || 'Unknown'
          partnerGwp.set(pk, (partnerGwp.get(pk) || 0) + n)
        }
      }
    }
    if (partnerCol) {
      const k = String(row[partnerCol] ?? 'Unknown').trim() || 'Unknown'
      partnerCounts.set(k, (partnerCounts.get(k) || 0) + 1)
    }
    if (productCol) {
      const k = String(row[productCol] ?? 'Other').trim() || 'Other'
      productCounts.set(k, (productCounts.get(k) || 0) + 1)
    }
    if (renewalCol) {
      const v = norm(row[renewalCol])
      if (v.includes('renew')) renewalFresh.renewal += 1
      else if (v.includes('fresh') || v.includes('new')) renewalFresh.fresh += 1
      else renewalFresh.other += 1
    }
    if (dateCol) {
      const d = parseDateish(row[dateCol])
      if (d && !Number.isNaN(d.getTime())) {
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
        monthBuckets.set(key, (monthBuckets.get(key) || 0) + 1)

        if (!monthRenewalSplit.has(key)) monthRenewalSplit.set(key, { renewal: 0, intake: 0 })
        const split = monthRenewalSplit.get(key)
        if (renewalCol) {
          const v = norm(row[renewalCol])
          if (v.includes('renew')) split.renewal += 1
          else split.intake += 1
        } else {
          split.intake += 1
        }
      }
    }
  }

  const partnerChart = [...partnerCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name, value]) => ({ name: name.length > 22 ? `${name.slice(0, 20)}…` : name, value }))

  const partnerGwpChart = [...partnerGwp.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name, value]) => ({
      name: name.length > 22 ? `${name.slice(0, 20)}…` : name,
      value: Math.round(value * 100) / 100,
    }))

  const productChart = [...productCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name, value]) => ({ name, value }))

  const trendChart = [...monthBuckets.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-12)
    .map(([month, count]) => ({ month, policies: count }))

  const trendChartRenewalStack = [...monthRenewalSplit.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-12)
    .map(([month, { renewal, intake }]) => ({ month, renewal, intake }))

  /** Average UW LR % by month when date + LR columns exist */
  const lrByMonth = new Map()
  if (dateCol && lrCol) {
    for (const row of rows) {
      const d = parseDateish(row[dateCol])
      const lr = parseNumberish(row[lrCol])
      if (!d || lr == null) continue
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      const cur = lrByMonth.get(key) || { sum: 0, n: 0 }
      cur.sum += lr
      cur.n += 1
      lrByMonth.set(key, cur)
    }
  }
  const lrTrendChart = [...lrByMonth.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-12)
    .map(([month, { sum, n }]) => ({ month, avgLr: n ? Math.round((sum / n) * 10) / 10 : 0 }))

  const portalCol = findColumn(headers, ['portal', 'onboard', 'onboarding', 'status portal'])

  let portalOnboarded = 0
  let portalPending = 0
  if (portalCol) {
    for (const row of rows) {
      const v = norm(row[portalCol])
      if (v.includes('done') || v.includes('live') || v.includes('yes') || v.includes('complete'))
        portalOnboarded += 1
      else if (v.includes('pend') || v.includes('progress') || v.includes('wip')) portalPending += 1
    }
  }

  return {
    rowCount: rows.length,
    partnerCol,
    productCol,
    gwpCol,
    renewalCol,
    dateCol,
    lrCol,
    spillCol,
    portalCol,
    gwpSum,
    gwpCount,
    partnerChart,
    partnerGwpChart,
    productChart,
    trendChart,
    trendChartRenewalStack,
    lrTrendChart,
    renewalFresh,
    portalOnboarded,
    portalPending,
  }
}

/**
 * Rows with a parseable date in the next `daysAhead` days (inclusive today).
 */
export function upcomingFromSheet(headers, rows, daysAhead = 30) {
  const dateCol = findColumn(headers, ['rsd', 'date', 'meeting', 'due', 'follow'])
  if (!dateCol) return []
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const end = new Date(now)
  end.setDate(end.getDate() + daysAhead)

  const out = []
  rows.forEach((row, idx) => {
    const d = parseDateish(row[dateCol])
    if (!d || Number.isNaN(d.getTime())) return
    const t = d.getTime()
    if (t >= now.getTime() && t <= end.getTime()) {
      out.push({ idx, date: d, label: String(row[dateCol] ?? ''), row })
    }
  })
  out.sort((a, b) => a.date - b.date)
  return out.slice(0, 12)
}
