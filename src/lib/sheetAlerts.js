function norm(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

function findCol(headers, patterns) {
  const h = headers.map((x) => norm(x))
  for (const p of patterns) {
    const pn = norm(p)
    const i = h.findIndex((col) => col.includes(pn))
    if (i >= 0) return headers[i]
  }
  return null
}

function parsePct(val) {
  if (val == null) return null
  const s = String(val).replace(/%/g, '').trim()
  const n = Number(s)
  return Number.isFinite(n) ? n : null
}

/**
 * @param {string[]} headers
 * @param {Record<string, unknown>[]} rows
 * @returns {{ id: string, severity: 'warning' | 'info', title: string, detail: string }[]}
 */
export function evaluateSheetAlerts(headers, rows) {
  const alerts = []
  const lrCol = findCol(headers, ['uw lr', 'lr', 'loss ratio'])
  const spillCol = findCol(headers, ['spillover'])
  const gwpCol = findCol(headers, ['gwp', 'premium'])

  if (lrCol) {
    rows.forEach((row, i) => {
      const p = parsePct(row[lrCol])
      if (p != null && p >= 95) {
        alerts.push({
          id: `lr-${i}`,
          severity: 'warning',
          title: 'High loss ratio',
          detail: `Row ${i + 1}: ${lrCol} = ${row[lrCol]}`,
        })
      }
    })
  }

  if (spillCol) {
    rows.forEach((row, i) => {
      const v = norm(row[spillCol])
      if (v === 'y' || v === 'yes' || v === 'true' || v.includes('spill')) {
        alerts.push({
          id: `spill-${i}`,
          severity: 'warning',
          title: 'Spillover flagged',
          detail: `Row ${i + 1}: review ${spillCol}`,
        })
      }
    })
  }

  if (gwpCol && rows.length > 0) {
    let sum = 0
    let c = 0
    rows.forEach((row) => {
      const n = Number(String(row[gwpCol] ?? '').replace(/,/g, ''))
      if (Number.isFinite(n)) {
        sum += n
        c += 1
      }
    })
    if (c > 0 && sum > 0) {
      alerts.push({
        id: 'portfolio-gwp',
        severity: 'info',
        title: 'Portfolio signal',
        detail: `Aggregated ${gwpCol} across ${c} rows (dashboard summary).`,
      })
    }
  }

  return alerts.slice(0, 25)
}
