import { Download, Printer } from 'lucide-react'
import { useSheetDashboard } from '../../context/SheetDashboardContext.jsx'
import { PageTransition } from '../../components/dashboard/PageTransition.jsx'
import { GlassCard } from '../../components/dashboard/GlassCard.jsx'
import { rowsToCsv, downloadCsv } from '../../lib/csvExport.js'
import { sq } from '../../lib/dashboardUi.js'

export default function ReportsPage() {
  const { headers, rows, payload } = useSheetDashboard()

  function exportCsv() {
    if (!headers.length) return
    const csv = rowsToCsv(headers, rows)
    const name = `sme-export-${new Date().toISOString().slice(0, 10)}.csv`
    downloadCsv(name, csv)
  }

  function printReport() {
    window.print()
  }

  return (
    <PageTransition>
      <div className="space-y-8 print:max-w-none">
        <div className="print:hidden">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Reports & sharing
          </h1>
          <p className="mt-1 text-slate-600 dark:text-slate-400 text-sm max-w-2xl">
            Export raw data for Excel, or print a clean summary for meetings. Scheduled email reports
            can plug into the same CSV from a future server job.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 print:hidden">
          <button
            type="button"
            onClick={exportCsv}
            disabled={!headers.length}
            className={`flex items-center gap-3 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 text-left hover:border-teal-300 dark:hover:border-teal-600 transition-all active:scale-[0.99] disabled:opacity-50 ${sq.xl}`}
          >
            <div className={`bg-teal-100 dark:bg-teal-950 p-3 text-teal-700 dark:text-teal-400 ${sq.md}`}>
              <Download className="h-6 w-6" />
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Download CSV</p>
              <p className="text-xs text-slate-500 mt-1">{rows.length} rows · {headers.length} columns</p>
            </div>
          </button>

          <button
            type="button"
            onClick={printReport}
            className={`flex items-center gap-3 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 text-left hover:border-teal-300 dark:hover:border-teal-600 transition-all active:scale-[0.99] ${sq.xl}`}
          >
            <div className={`bg-cyan-100 dark:bg-cyan-950 p-3 text-cyan-700 dark:text-cyan-400 ${sq.md}`}>
              <Printer className="h-6 w-6" />
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Print / Save as PDF</p>
              <p className="text-xs text-slate-500 mt-1">Uses your browser print dialog</p>
            </div>
          </button>
        </div>

        <GlassCard
          as="section"
          className="p-6 print:border print:border-slate-300 "
        >
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white print:text-black">
            Snapshot
          </h2>
          <p className="text-sm text-slate-500 mt-1 print:text-slate-700">
            Last sync: {payload?.updatedAt ? new Date(payload.updatedAt).toLocaleString() : '—'}
          </p>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2 text-sm">
            <div className={`bg-slate-50 dark:bg-slate-800/50 p-4 print:bg-slate-50 ${sq.md}`}>
              <dt className="text-slate-500">Rows</dt>
              <dd className="text-xl font-bold text-slate-900 dark:text-white print:text-black">{rows.length}</dd>
            </div>
            <div className={`bg-slate-50 dark:bg-slate-800/50 p-4 print:bg-slate-50 ${sq.md}`}>
              <dt className="text-slate-500">Columns</dt>
              <dd className="text-xl font-bold text-slate-900 dark:text-white print:text-black">{headers.length}</dd>
            </div>
          </dl>
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full text-xs print:text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  {headers.slice(0, 8).map((h) => (
                    <th key={h} className="text-left py-2 pr-4 font-semibold text-slate-700 dark:text-slate-200">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.slice(0, 12).map((row, i) => (
                  <tr key={i} className="border-b border-slate-100 dark:border-slate-800">
                    {headers.slice(0, 8).map((h) => (
                      <td key={h} className="py-2 pr-4 text-slate-600 dark:text-slate-300 max-w-[140px] truncate">
                        {String(row[h] ?? '')}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {rows.length > 12 ? (
              <p className="text-xs text-slate-400 mt-2 print:hidden">Preview shows 12 rows — CSV has all.</p>
            ) : null}
          </div>
        </GlassCard>
      </div>
    </PageTransition>
  )
}
