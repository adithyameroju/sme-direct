/**
 * @param {string[]} headers
 * @param {Record<string, unknown>[]} rows
 * @param {string} query
 */
export function filterRowsByQuery(headers, rows, query) {
  const q = String(query || '').trim().toLowerCase()
  if (!q) return rows
  return rows.filter((row) =>
    headers.some((h) => String(row[h] ?? '').toLowerCase().includes(q)),
  )
}
