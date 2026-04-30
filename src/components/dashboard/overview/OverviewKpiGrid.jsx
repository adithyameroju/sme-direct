import { useId, useMemo } from 'react'
import { motion as Motion, useReducedMotion } from 'framer-motion'
import { Area, AreaChart, Pie, PieChart, Cell, XAxis } from 'recharts'
import { Info, TrendingDown, TrendingUp } from 'lucide-react'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import {
  gwpDonutSegments,
  policiesMonthOverMonth,
  policiesPaceVsPeakPct,
  splitUpcomingNearFar,
} from '../../../lib/overviewKpiHelpers.js'
import { sq } from '../../../lib/dashboardUi.js'
import { cn } from '@/lib/utils'

const COLORS = ['#0d9488', '#6366f1', '#38bdf8', '#a78bfa', '#f472b6', '#94a3b8']

function InfoHint({ text }) {
  return (
    <button
      type="button"
      className="shrink-0 rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/10 dark:hover:text-slate-300"
      title={text}
      aria-label={text}
    >
      <Info className="h-4 w-4" aria-hidden />
    </button>
  )
}

function DeltaBadge({ pct }) {
  if (pct == null || Number.isNaN(pct)) {
    return <span className="text-xs font-medium text-slate-400 dark:text-slate-500">—</span>
  }
  const up = pct >= 0
  return (
    <span
      className={cn(
        'inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums',
        up ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400',
      )}
    >
      {up ? <TrendingUp className="h-3.5 w-3.5" aria-hidden /> : <TrendingDown className="h-3.5 w-3.5" aria-hidden />}
      {Math.abs(pct).toFixed(1)}%
    </span>
  )
}

function MetricShell({ title, info, delay, children, footer }) {
  const reduce = useReducedMotion()
  return (
    <Motion.article
      className={cn(
        'relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm',
        'dark:border-slate-700/90 dark:bg-slate-900/80 dark:shadow-none dark:ring-1 dark:ring-white/[0.06]',
        sq.xl,
      )}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduce ? undefined : { y: -3, transition: { duration: 0.22 } }}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold leading-snug text-slate-900 dark:text-slate-100">{title}</h3>
        <InfoHint text={info} />
      </div>
      {children}
      {footer ? <div className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">{footer}</div> : null}
    </Motion.article>
  )
}

function PoliciesMetric({ analytics, delay }) {
  const id = useId().replace(/:/g, '')
  const gradId = `kpi-policies-${id}`
  const trend = analytics.trendChart
  const { deltaPct } = policiesMonthOverMonth(trend)
  const pace = policiesPaceVsPeakPct(trend)
  const chartData = useMemo(() => trend.map((t) => ({ month: t.month, policies: t.policies })), [trend])
  const chartConfig = useMemo(
    () => ({
      policies: { label: 'Policies', color: 'hsl(188 78% 41%)' },
    }),
    [],
  )

  return (
    <MetricShell
      title="Policies / rows"
      info="Total rows in your sheet plus month-over-month policy trend when a date column is mapped."
      delay={delay}
      footer={
        pace != null && trend.length > 0 ? (
          <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            <span className="font-medium text-slate-600 dark:text-slate-300">Pace vs peak month: </span>
            <span className="tabular-nums text-emerald-600 dark:text-emerald-400">{pace}%</span>
            {' — '}
            latest month vs busiest month in this window.
          </p>
        ) : (
          <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            Add a date / RSD column to unlock trend, pace, and month-over-month change.
          </p>
        )
      }
    >
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="text-3xl font-bold tabular-nums tracking-tight text-slate-900 dark:text-white">
          {analytics.rowCount}
        </span>
        <DeltaBadge pct={deltaPct} />
        <span className="w-full text-[11px] font-medium text-slate-500 dark:text-slate-400">vs prior month (trend)</span>
      </div>
      <div className="mt-3 h-[88px] w-full min-w-0">
        {chartData.length > 0 ? (
          <ChartContainer config={chartConfig} className="aspect-auto h-[88px] w-full">
            <AreaChart data={chartData} margin={{ left: 0, right: 0, top: 4, bottom: 0 }}>
              <defs>
                <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(188 78% 41%)" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="hsl(188 78% 41%)" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" hide tickLine={false} axisLine={false} tick={false} />
              <Area
                type="monotone"
                dataKey="policies"
                stroke="hsl(188 78% 41%)"
                strokeWidth={2}
                fill={`url(#${gradId})`}
                isAnimationActive
                animationDuration={900}
              />
              <ChartTooltip
                content={<ChartTooltipContent formatter={(v) => String(v)} />}
                cursor={{ stroke: 'hsl(var(--border))', strokeDasharray: '4 4' }}
              />
            </AreaChart>
          </ChartContainer>
        ) : (
          <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/80 text-[11px] text-slate-500 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-400">
            No monthly trend yet
          </div>
        )}
      </div>
    </MetricShell>
  )
}

function GwpDonutMetric({ analytics, fmtGwp, delay }) {
  const segments = useMemo(() => gwpDonutSegments(analytics.partnerGwpChart, 3), [analytics.partnerGwpChart])
  const chartConfig = useMemo(() => {
    const c = {}
    segments.forEach((s, i) => {
      c[s.name] = { label: s.name, color: COLORS[i % COLORS.length] }
    })
    return c
  }, [segments])
  const total = segments.reduce((a, s) => a + s.value, 0)

  return (
    <MetricShell
      title="GWP (Σ)"
      info="Total gross written premium and top partners by GWP when Partner + GWP columns are mapped."
      delay={delay}
      footer={
        analytics.gwpCol ? (
          <p className="text-[11px] leading-relaxed">Column: {analytics.gwpCol}</p>
        ) : (
          <p className="text-[11px] leading-relaxed">Map GWP and Partner columns to populate this breakdown.</p>
        )
      }
    >
      <div className="flex flex-wrap items-baseline gap-2">
        <span className="text-3xl font-bold tabular-nums tracking-tight text-slate-900 dark:text-white">{fmtGwp}</span>
      </div>
      <div className="mt-3 flex min-h-[128px] flex-col gap-3 sm:flex-row sm:items-center">
        <div className="mx-auto flex w-[120px] shrink-0 justify-center sm:mx-0">
          {segments.length > 0 && total > 0 ? (
            <ChartContainer config={chartConfig} className="aspect-square h-[120px] w-[120px]">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Pie
                  data={segments}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={38}
                  outerRadius={52}
                  paddingAngle={2}
                  strokeWidth={0}
                >
                  {segments.map((_, i) => (
                    <Cell key={segments[i].name} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
          ) : (
            <div className="flex h-[120px] w-[120px] items-center justify-center rounded-full border border-dashed border-slate-200 text-[10px] text-slate-500 dark:border-slate-600">
              No split
            </div>
          )}
        </div>
        <ul className="min-w-0 flex-1 space-y-2">
          {segments.length > 0 ? (
            segments.map((s, i) => (
              <li key={s.name} className="flex items-center justify-between gap-2 text-sm">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                  <span className="truncate text-slate-600 dark:text-slate-300">{s.name}</span>
                </span>
                <span className="shrink-0 font-semibold tabular-nums text-slate-900 dark:text-white">
                  {new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(s.value)}
                </span>
              </li>
            ))
          ) : (
            <li className="text-xs text-slate-500 dark:text-slate-400">Partner + GWP data unlocks segmentation.</li>
          )}
        </ul>
      </div>
    </MetricShell>
  )
}

function RenewalDonutMetric({ analytics, renewalPieData, delay }) {
  const chartConfig = useMemo(() => {
    const c = {}
    renewalPieData.forEach((d, i) => {
      c[d.name] = { label: d.name, color: COLORS[i % COLORS.length] }
    })
    return c
  }, [renewalPieData])
  const total = renewalPieData.reduce((a, d) => a + d.value, 0)
  const pctLabel =
    analytics.renewalFresh.renewal + analytics.renewalFresh.fresh > 0
      ? `${Math.round(
          (100 * analytics.renewalFresh.renewal) / (analytics.renewalFresh.renewal + analytics.renewalFresh.fresh || 1),
        )}%`
      : '—'

  return (
    <MetricShell
      title="Renewal mix"
      info="Share of rows by renewal vs fresh when a Fresh/Renewal-type column is mapped."
      delay={delay}
      footer={
        analytics.renewalCol ? (
          <p className="text-[11px] leading-relaxed">Source column: {analytics.renewalCol}</p>
        ) : (
          <p className="text-[11px] leading-relaxed">Map a Fresh / Renewal column to see the mix.</p>
        )
      }
    >
      <div className="flex flex-wrap items-baseline gap-2">
        <span className="text-3xl font-bold tabular-nums tracking-tight text-slate-900 dark:text-white">{pctLabel}</span>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">renewals</span>
      </div>
      <div className="mt-3 flex min-h-[128px] flex-col gap-3 sm:flex-row sm:items-center">
        <div className="mx-auto flex w-[120px] shrink-0 justify-center sm:mx-0">
          {renewalPieData.length > 0 && total > 0 ? (
            <ChartContainer config={chartConfig} className="aspect-square h-[120px] w-[120px]">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Pie
                  data={renewalPieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={38}
                  outerRadius={52}
                  paddingAngle={2}
                  strokeWidth={0}
                >
                  {renewalPieData.map((d, i) => (
                    <Cell key={d.name} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
          ) : (
            <div className="flex h-[120px] w-[120px] items-center justify-center rounded-full border border-dashed border-slate-200 text-[10px] text-slate-500 dark:border-slate-600">
              No mix data
            </div>
          )}
        </div>
        <ul className="min-w-0 flex-1 space-y-2">
          {renewalPieData.length > 0 ? (
            renewalPieData.map((d, i) => (
              <li key={d.name} className="flex items-center justify-between gap-2 text-sm">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                  <span className="truncate text-slate-600 dark:text-slate-300">{d.name}</span>
                </span>
                <span className="shrink-0 font-semibold tabular-nums text-slate-900 dark:text-white">{d.value}</span>
              </li>
            ))
          ) : (
            <li className="text-xs text-slate-500 dark:text-slate-400">No renewal / fresh rows detected.</li>
          )}
        </ul>
      </div>
    </MetricShell>
  )
}

function UpcomingRowsMetric({ upcoming, delay }) {
  const reduce = useReducedMotion()
  const { near, far } = useMemo(() => splitUpcomingNearFar(upcoming), [upcoming])
  const total = upcoming.length

  return (
    <MetricShell
      title="Upcoming window"
      info="Policies with a renewal date in the next 45 days, split into the next two weeks vs later in the window."
      delay={delay}
      footer={<p className="text-[11px] leading-relaxed">Uses your date / RSD column. List detail is on the Renewals tab.</p>}
    >
      <div className="flex flex-wrap items-baseline gap-2">
        <span className="text-3xl font-bold tabular-nums tracking-tight text-slate-900 dark:text-white">{total}</span>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">in next 45 days</span>
      </div>
      <div className="mt-4 space-y-2">
        <Motion.div
          className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/90 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-800/50"
          whileHover={reduce ? undefined : { scale: 1.01 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold tabular-nums text-slate-900 dark:text-white">{near}</span>
            {near > 0 ? (
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">due soon</span>
            ) : null}
          </div>
          <span className="text-right text-xs text-slate-500 dark:text-slate-400">Next 14 days</span>
        </Motion.div>
        <Motion.div
          className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/90 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-800/50"
          whileHover={reduce ? undefined : { scale: 1.01 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold tabular-nums text-slate-900 dark:text-white">{far}</span>
            {far > 0 ? (
              <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">later window</span>
            ) : null}
          </div>
          <span className="text-right text-xs text-slate-500 dark:text-slate-400">Day 15–45</span>
        </Motion.div>
      </div>
    </MetricShell>
  )
}

/**
 * @param {object} props
 * @param {import('../../../context/SheetDashboardContext.jsx').SheetAnalytics} props.analytics
 * @param {Array} props.upcoming
 * @param {Array<{ name: string, value: number }>} props.renewalPieData
 */
export function OverviewKpiGrid({ analytics, upcoming, renewalPieData, fmtGwp }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <PoliciesMetric analytics={analytics} delay={0} />
      <GwpDonutMetric analytics={analytics} fmtGwp={fmtGwp} delay={0.06} />
      <RenewalDonutMetric analytics={analytics} renewalPieData={renewalPieData} delay={0.12} />
      <UpcomingRowsMetric upcoming={upcoming} delay={0.18} />
    </div>
  )
}
