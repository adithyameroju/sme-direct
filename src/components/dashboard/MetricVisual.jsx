import { useMemo } from 'react'
import { motion as Motion, useReducedMotion } from 'framer-motion'

const W = 112
const H = 36
const PAD = 4

function normalizeSeries(values) {
  if (!values?.length) return []
  const min = Math.min(...values)
  const max = Math.max(...values)
  if (max === min) return values.map(() => 0.5)
  return values.map((v) => (v - min) / (max - min))
}

function buildPath(values) {
  if (!values?.length) return ''
  if (values.length === 1) {
    const y = (H / 2).toFixed(1)
    return `M ${PAD} ${y} L ${(W - PAD).toFixed(1)} ${y}`
  }
  const norm = normalizeSeries(values)
  const pts = norm.map((t, i) => {
    const x = PAD + (i / Math.max(norm.length - 1, 1)) * (W - PAD * 2)
    const y = PAD + (1 - t) * (H - PAD * 2)
    return [x, y]
  })
  return pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
}

function EmptyChartHint({ children }) {
  return (
    <div
      className="flex h-9 max-w-[7.5rem] ml-auto w-full items-center justify-end text-right"
      aria-hidden
    >
      <span className="text-[10px] leading-tight text-slate-400 dark:text-slate-500">{children}</span>
    </div>
  )
}

/** Sparkline — real series only (no placeholder data). */
function Sparkline({ values, className = '' }) {
  const reduce = useReducedMotion()
  const d = useMemo(() => buildPath(values), [values])

  if (!values?.length) {
    return <EmptyChartHint>Add date column for trend</EmptyChartHint>
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={`w-full max-w-[7.5rem] ml-auto block ${className}`}
      aria-hidden
    >
      <Motion.path
        d={d}
        fill="none"
        stroke="rgb(99 102 241)"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0, opacity: 0.35 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: reduce ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  )
}

/** Micro column chart — real values only. */
function MicroBars({ values, className = '' }) {
  const reduce = useReducedMotion()
  const bars = useMemo(() => {
    if (!values?.length) return null
    const max = Math.max(...values, 1)
    return values.map((n) => Math.max(0.12, n / max))
  }, [values])

  if (!bars) {
    return <EmptyChartHint>No breakdown yet</EmptyChartHint>
  }

  return (
    <div
      className={`flex h-9 max-w-[7.5rem] ml-auto w-full items-end justify-end gap-1 ${className}`}
      aria-hidden
    >
      {bars.map((h, i) => (
        <Motion.div
          key={i}
          className="w-2 rounded-sm bg-teal-400/90 dark:bg-teal-400/75"
          initial={reduce ? false : { height: 4, opacity: 0.5 }}
          animate={{ height: Math.round(6 + h * 26), opacity: 1 }}
          transition={{ delay: reduce ? 0 : i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
  )
}

/** Ring — share / mix */
function MicroRing({ pct, className = '' }) {
  const reduce = useReducedMotion()
  const p = Math.min(100, Math.max(0, pct))
  const r = 14
  const c = 20
  const circ = 2 * Math.PI * r
  const visible = (p / 100) * circ

  return (
    <svg viewBox="0 0 40 40" className={`h-10 w-10 ml-auto shrink-0 ${className}`} aria-hidden>
      <circle
        cx={c}
        cy={c}
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        className="text-slate-200 dark:text-slate-700"
      />
      <Motion.circle
        cx={c}
        cy={c}
        r={r}
        fill="none"
        stroke="rgb(99 102 241)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray={circ}
        initial={reduce ? false : { strokeDashoffset: circ }}
        animate={{ strokeDashoffset: circ - visible }}
        transition={{ duration: reduce ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
        transform={`rotate(-90 ${c} ${c})`}
      />
    </svg>
  )
}

/**
 * @param {{ kind: 'sparkline', values?: number[] } | { kind: 'bars', values?: number[] } | { kind: 'ring', pct: number }} props
 */
export function MetricVisual(props) {
  if (props.kind === 'sparkline') {
    return <Sparkline values={props.values} />
  }
  if (props.kind === 'bars') {
    return <MicroBars values={props.values} />
  }
  if (props.kind === 'ring') {
    return <MicroRing pct={props.pct} />
  }
  return null
}
