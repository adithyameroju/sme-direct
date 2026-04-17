import { motion as Motion, useReducedMotion } from 'framer-motion'
import { sq } from '../../lib/dashboardUi.js'

/**
 * iOS-style segmented control (reference UI).
 * @param {{ id: string, label: string, count?: number }[]} tabs
 */
export function SegmentedTabs({ tabs, value, onChange }) {
  const reduce = useReducedMotion()
  return (
    <div
      className={`inline-flex p-1 bg-slate-200/90 dark:bg-white/[0.06] dark:backdrop-blur-md border border-slate-200 dark:border-white/[0.06] ${sq.xl}`}
      role="tablist"
    >
      {tabs.map((t) => {
        const active = value === t.id
        return (
          <Motion.button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t.id)}
            whileHover={reduce ? undefined : { scale: 1.04 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            className={[
              `relative px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 min-w-0 ${sq.md}`,
              active
                ? 'bg-white text-slate-900 dark:bg-white/[0.12] dark:text-white'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200',
            ].join(' ')}
          >
            <span className="truncate">{t.label}</span>
            {typeof t.count === 'number' ? (
              <span
                className={`ml-1.5 tabular-nums ${active ? 'text-teal-700 dark:text-teal-300' : 'text-slate-400'}`}
              >
                ({t.count})
              </span>
            ) : null}
          </Motion.button>
        )
      })}
    </div>
  )
}
