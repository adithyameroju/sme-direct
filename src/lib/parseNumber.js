/** Parse currency / Indian-style numbers from sheet cells. */
export function parseSheetNumber(raw) {
  if (raw == null || raw === '') return null
  const s = String(raw).trim().replace(/,/g, '')
  if (s === '' || s === '-') return null
  const n = Number(s.replace(/[^0-9.-]/g, ''))
  return Number.isFinite(n) ? n : null
}
