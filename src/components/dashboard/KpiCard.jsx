import { motion as Motion, useReducedMotion } from 'framer-motion'
import { sq } from '../../lib/dashboardUi.js'
import { MetricVisual } from './MetricVisual.jsx'

/**
 * @param {object} props
 * @param {import('lucide-react').LucideIcon} [props.icon]
 * @param {{ kind: 'sparkline', values?: number[] } | { kind: 'bars', values?: number[] } | { kind: 'ring', pct: number }} [props.visual]
 */
export function KpiCard({ label, value, sub, delay = 0, icon: Icon, visual }) {
  const reduce = useReducedMotion()
  const className = `group relative overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 transition-colors duration-300 hover:border-teal-200 dark:hover:border-teal-500/25 ${sq.xl}`

  const inner = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {label}
          </p>
          <p
            className={`mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white tabular-nums ${
              reduce ? '' : 'transition-transform duration-300 group-hover:scale-[1.02]'
            }`}
          >
            {value}
          </p>
          {sub ? (
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{sub}</p>
          ) : null}
        </div>
        {Icon ? (
          <Motion.div
            className={`shrink-0 bg-teal-50 dark:bg-teal-950/50 p-2.5 text-teal-700 dark:text-teal-400 ${sq.md}`}
            whileHover={reduce ? undefined : { scale: 1.12, rotate: -4 }}
            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          >
            <Icon className="h-5 w-5" aria-hidden />
          </Motion.div>
        ) : null}
      </div>
      {visual ? (
        <div className="mt-3 pt-2 border-t border-slate-100/90 dark:border-slate-800/80 opacity-90 group-hover:opacity-100 transition-opacity">
          <MetricVisual {...visual} />
        </div>
      ) : null}
      <div
        className={`pointer-events-none absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-gradient-to-br from-teal-500/10 to-cyan-500/10 ${
          reduce ? '' : 'transition-transform duration-500 group-hover:scale-110'
        }`}
      />
    </>
  )

  if (reduce) {
    return <div className={className}>{inner}</div>
  }
  return (
    <Motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } }}
      transition={{ delay, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {inner}
    </Motion.div>
  )
}
