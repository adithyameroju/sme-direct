import { useSheetDashboard } from '../../context/SheetDashboardContext.jsx'
import { PageTransition } from '../../components/dashboard/PageTransition.jsx'
import { GlassCard } from '../../components/dashboard/GlassCard.jsx'
import { filterRowsByQuery } from '../../lib/filterSheetRows.js'
import { sq } from '../../lib/dashboardUi.js'

export default function DataPage() {
  const { headers, rows, searchQuery, loading, payload, warning, demoMode, stale } = useSheetDashboard()
  const filtered = filterRowsByQuery(headers, rows, searchQuery)

  return (
    <PageTransition>
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Data grid
          </h1>
          <p className="mt-1 text-slate-600 dark:text-slate-400 text-sm">
            Full sheet view · search uses the bar above · {filtered.length} of {rows.length} rows
          </p>
        </div>

        {warning ? (
          <div
            className={`border px-3 py-2 text-xs ${sq.lg} ${
              demoMode
                ? 'border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950/40'
                : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40'
            }`}
          >
            {stale && !demoMode ? 'Cached · ' : ''}
            {warning}
          </div>
        ) : null}

        {loading && !payload ? (
          <p className="text-sm text-slate-500">Loading…</p>
        ) : null}

        {headers.length > 0 ? (
          <GlassCard className="p-0 overflow-hidden">
            <div className="max-h-[min(70vh,calc(100dvh-13rem))] overflow-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-10 ">
                    {headers.map((h, idx) => (
                      <th
                        key={`col-h-${idx}`}
                        className="text-left font-semibold text-slate-700 dark:text-slate-200 px-3 py-3 whitespace-nowrap bg-slate-50 dark:bg-slate-900"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td
                        colSpan={headers.length}
                        className="px-3 py-12 text-center text-slate-500"
                      >
                        No rows match your search.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((row, i) => (
                      <tr
                        key={i}
                        className="border-b border-slate-100 dark:border-slate-800/80 last:border-0 hover:bg-slate-50/90 dark:hover:bg-slate-800/40 transition-colors"
                      >
                        {headers.map((h, idx) => (
                          <td
                            key={`col-${i}-${idx}`}
                            className="px-3 py-2.5 text-slate-800 dark:text-slate-100 whitespace-nowrap max-w-[260px] truncate tabular-nums"
                            title={String(row[h] ?? '')}
                          >
                            {String(row[h] ?? '')}
                          </td>
                        ))}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </GlassCard>
        ) : (
          !loading && <p className="text-sm text-slate-500">No columns in range.</p>
        )}
      </div>
    </PageTransition>
  )
}
