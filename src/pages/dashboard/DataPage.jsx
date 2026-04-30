import { useSheetDashboard } from '../../context/SheetDashboardContext.jsx'
import { PageTransition } from '../../components/dashboard/PageTransition.jsx'
import { Card, CardContent } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { filterRowsByQuery } from '../../lib/filterSheetRows.js'
import { pageSubtitleClass, pageTitleClass, sq } from '../../lib/dashboardUi.js'

export default function DataPage() {
  const { headers, rows, searchQuery, loading, payload, warning, demoMode, stale } = useSheetDashboard()
  const filtered = filterRowsByQuery(headers, rows, searchQuery)

  return (
    <PageTransition>
      <div className="space-y-4">
        <div>
          <h1 className={pageTitleClass}>Data grid</h1>
          <p className={pageSubtitleClass}>
            Full sheet view — the header search filters rows here only · {filtered.length} of {rows.length} rows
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

        {loading && !payload ? <p className="text-sm text-muted-foreground">Loading…</p> : null}

        {headers.length > 0 ? (
          <Card className="gap-0 overflow-hidden py-0 shadow-none ring-border/60">
            <CardContent className="p-0">
              <div className="max-h-[min(70vh,calc(100dvh-13rem))] overflow-auto">
                <Table>
                  <TableHeader className="sticky top-0 z-10 bg-muted/95 backdrop-blur-sm">
                    <TableRow className="border-border hover:bg-transparent">
                      {headers.map((h, idx) => (
                        <TableHead key={`col-h-${idx}`} className="whitespace-nowrap px-3 py-3 font-semibold">
                          {h}
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={headers.length}
                          className="px-3 py-12 text-center text-muted-foreground"
                        >
                          No rows match your search.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filtered.map((row, i) => (
                        <TableRow key={i}>
                          {headers.map((h, idx) => (
                            <TableCell
                              key={`col-${i}-${idx}`}
                              className="max-w-[260px] truncate px-3 py-2.5 tabular-nums"
                              title={String(row[h] ?? '')}
                            >
                              {String(row[h] ?? '')}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        ) : (
          !loading && <p className="text-sm text-muted-foreground">No columns in range.</p>
        )}
      </div>
    </PageTransition>
  )
}
