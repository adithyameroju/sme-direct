import { motion as Motion, useReducedMotion } from 'framer-motion'
import { sq } from '../../lib/dashboardUi.js'

/** Reference-style row: small caps label, bold title, right meta, soft avatar. */
function hueFromString(s) {
  let h = 0
  const str = String(s || 'x')
  for (let i = 0; i < str.length; i += 1) h = (h * 31 + str.charCodeAt(i)) | 0
  return Math.abs(h) % 360
}

export function DashboardListRow({ label, title, meta, seed = '' }) {
  const reduce = useReducedMotion()
  const h = hueFromString(seed || title)
  const initials = String(title || '?')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <Motion.div
      className="flex items-center gap-3 py-3 border-b border-slate-100 dark:border-white/[0.06] last:border-0 rounded-lg -mx-1 px-1 transition-colors hover:bg-slate-50/90 dark:hover:bg-white/[0.04]"
      whileHover={reduce ? undefined : { x: 2 }}
      transition={{ type: 'spring', stiffness: 380, damping: 24 }}
    >
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-800  ${sq.md}`}
        style={{
          background: `linear-gradient(135deg, hsl(${h} 52% 88%), hsl(${(h + 40) % 360} 48% 85%))`,
        }}
        aria-hidden
      >
        {initials}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 truncate">
          {label}
        </p>
        <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{title}</p>
      </div>
      {meta != null && meta !== '' ? (
        <span className="shrink-0 text-xs font-medium text-slate-400 dark:text-slate-500 tabular-nums">
          {meta}
        </span>
      ) : null}
    </Motion.div>
  )
}
