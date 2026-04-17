import { AlertTriangle, Info } from 'lucide-react'
import { useSheetDashboard } from '../../context/SheetDashboardContext.jsx'
import { PageTransition } from '../../components/dashboard/PageTransition.jsx'
import { GlassCard } from '../../components/dashboard/GlassCard.jsx'
import { evaluateSheetAlerts } from '../../lib/sheetAlerts.js'
import { sq } from '../../lib/dashboardUi.js'

export default function AlertsPage() {
  const { headers, rows, notifications, clearNotifications, markAllNotificationsRead } =
    useSheetDashboard()
  const rules = evaluateSheetAlerts(headers, rows)

  return (
    <PageTransition>
      <div className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Alerts & signals
            </h1>
            <p className="mt-1 text-slate-600 dark:text-slate-400 text-sm max-w-2xl">
              Rule-based highlights from your current sheet snapshot. In-app feed also mirrors new
              findings in the bell menu.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={markAllNotificationsRead}
              className={`border border-slate-200 dark:border-slate-600 px-3 py-2 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 ${sq.md}`}
            >
              Mark feed read
            </button>
            <button
              type="button"
              onClick={clearNotifications}
              className={`border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 px-3 py-2 text-sm font-medium hover:bg-red-50 dark:hover:bg-red-950/30 ${sq.md}`}
            >
              Clear feed
            </button>
          </div>
        </div>

        <GlassCard as="section" className="p-5">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Active rules</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
              High UW LR (≥ 95%) when an LR-like column exists
            </li>
            <li className="flex gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
              Spillover = Yes / Y when a spillover column exists
            </li>
            <li className="flex gap-2">
              <Info className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
              Portfolio summary ping when GWP aggregates are available
            </li>
          </ul>
        </GlassCard>

        <GlassCard as="section" className="p-5">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Current findings</h2>
          <p className="text-xs text-slate-500 dark:text-slate-500 mt-1 mb-4">
            {rules.length} open signal(s)
          </p>
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {rules.length === 0 ? (
              <li className="py-8 text-center text-slate-500 text-sm">No alerts for this snapshot.</li>
            ) : (
              rules.map((r) => (
                <li key={r.id} className="py-3 flex gap-3">
                  {r.severity === 'warning' ? (
                    <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" />
                  ) : (
                    <Info className="h-5 w-5 text-teal-600 shrink-0" />
                  )}
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{r.title}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{r.detail}</p>
                  </div>
                </li>
              ))
            )}
          </ul>
        </GlassCard>

        <GlassCard as="section" className="p-5">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Communication (next)</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Email, Slack, or Teams dispatch needs server-side credentials and templates. The in-app
            feed above is the v1 “communication framework” surface; webhooks can be added to the API
            when you are ready.
          </p>
        </GlassCard>

        {notifications.length > 0 ? (
          <GlassCard as="section" className="p-5 bg-slate-50/80 dark:bg-white/[0.03]">
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300">Recent feed items</h2>
            <ul className="mt-2 text-xs text-slate-500 dark:text-slate-500 space-y-1">
              {notifications.slice(0, 8).map((n) => (
                <li key={n.id}>
                  {n.read ? '✓ ' : '○ '}
                  {n.title} — {new Date(n.at).toLocaleString()}
                </li>
              ))}
            </ul>
          </GlassCard>
        ) : null}
      </div>
    </PageTransition>
  )
}
