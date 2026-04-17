import { useMemo, useState } from 'react'
import { motion as Motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Rows3,
  Wallet,
  PieChart as PieChartIcon,
  Calendar,
  ArrowRight,
  AlertTriangle,
  Shield,
  Users,
  Rocket,
  Activity,
} from 'lucide-react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { useSheetDashboard } from '../../context/SheetDashboardContext.jsx'
import { useTheme } from '../../context/ThemeContext.jsx'
import { PageTransition } from '../../components/dashboard/PageTransition.jsx'
import { KpiCard } from '../../components/dashboard/KpiCard.jsx'
import { upcomingFromSheet } from '../../lib/analyticsFromSheet.js'
import { evaluateSheetAlerts } from '../../lib/sheetAlerts.js'
import { WelcomeHero } from '../../components/dashboard/WelcomeHero.jsx'
import { SegmentedTabs } from '../../components/dashboard/SegmentedTabs.jsx'
import { DashboardListRow } from '../../components/dashboard/DashboardListRow.jsx'
import { GlassCard } from '../../components/dashboard/GlassCard.jsx'
import { HoverLift } from '../../components/dashboard/HoverLift.jsx'
import { sq } from '../../lib/dashboardUi.js'

const COLORS = ['#0d9488', '#14b8a6', '#2dd4bf', '#0891b2', '#06b6d4', '#22d3ee', '#5eead4', '#99f6e4']

/** Gentle scale on chart area hover */
function ChartHover({ children, className = '' }) {
  const reduce = useReducedMotion()
  return (
    <Motion.div
      className={className}
      initial={false}
      whileHover={reduce ? undefined : { scale: 1.02 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: '50% 50%' }}
    >
      {children}
    </Motion.div>
  )
}

function chartTooltipStyle(effectiveDark) {
  return effectiveDark
    ? {
        borderRadius: 16,
        backgroundColor: 'rgb(15 23 42)',
        border: '1px solid rgb(51 65 85)',
        color: 'rgb(241 245 249)',
        fontSize: 12,
      }
    : {
        borderRadius: 16,
        border: '1px solid rgb(226 232 240)',
        fontSize: 12,
        backgroundColor: 'rgb(255 255 255)',
      }
}

export default function OverviewPage() {
  const { effectiveDark } = useTheme()
  const tip = chartTooltipStyle(effectiveDark)
  const {
    loading,
    sheetError,
    payload,
    warning,
    demoMode,
    stale,
    analytics,
    headers,
    rows,
    username,
  } = useSheetDashboard()

  const [tab, setTab] = useState('portfolio')
  const upcoming = upcomingFromSheet(headers, rows, 45)
  const sheetAlerts = useMemo(() => evaluateSheetAlerts(headers, rows), [headers, rows])
  const attention = sheetAlerts.slice(0, 5)
  const warnCount = sheetAlerts.filter((x) => x.severity === 'warning').length
  const fmtGwp =
    analytics.gwpSum > 0
      ? new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(analytics.gwpSum)
      : '—'

  const renewalTotal =
    analytics.renewalFresh.renewal + analytics.renewalFresh.fresh + analytics.renewalFresh.other

  const renewalPieData = useMemo(() => {
    const rf = analytics.renewalFresh
    return [
      { name: 'Renewal', value: rf.renewal },
      { name: 'Fresh', value: rf.fresh },
      { name: 'Other', value: rf.other },
    ].filter((d) => d.value > 0)
  }, [analytics.renewalFresh])

  const tabs = useMemo(
    () => [
      { id: 'portfolio', label: 'Portfolio', count: rows.length },
      { id: 'pipeline', label: 'Pipeline', count: analytics.partnerChart.length },
      {
        id: 'renewals',
        label: 'Renewals',
        count: renewalTotal > 0 ? renewalTotal : upcoming.length,
      },
      { id: 'risk', label: 'Risk', count: warnCount },
      { id: 'partners', label: 'Partners', count: analytics.partnerChart.length },
    ],
    [rows.length, analytics.partnerChart.length, renewalTotal, upcoming.length, warnCount],
  )

  const partnerCol = analytics.partnerCol

  const policySparkValues = useMemo(
    () =>
      analytics.trendChart.length > 0
        ? analytics.trendChart.map((t) => t.policies)
        : [2, 3, 2, 4, 3, 5],
    [analytics.trendChart],
  )

  const gwpBarValues = useMemo(() => {
    const v = analytics.partnerGwpChart.map((x) => x.value)
    if (v.length) return v.slice(0, 6)
    if (analytics.gwpSum > 0) return [analytics.gwpSum * 0.2, analytics.gwpSum * 0.35, analytics.gwpSum * 0.45]
    return [1, 1.2, 0.9, 1.4]
  }, [analytics.partnerGwpChart, analytics.gwpSum])

  const renewalRingPct = useMemo(() => {
    const r = analytics.renewalFresh.renewal + analytics.renewalFresh.fresh
    if (!r) return 0
    return Math.round((100 * analytics.renewalFresh.renewal) / r)
  }, [analytics.renewalFresh])

  const upcomingBarValues = useMemo(() => {
    const n = upcoming.length
    return [Math.max(1, n), Math.max(1, n + 1), Math.max(1, Math.min(12, rows.length % 13)), Math.max(1, n + 2)]
  }, [upcoming.length, rows.length])

  return (
    <PageTransition>
      <div className="space-y-6">
        <WelcomeHero username={username} />

        {warning ? (
          <div
            className={`border px-4 py-3 text-sm ${sq.xl} ${
              demoMode
                ? 'border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-100'
                : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100'
            }`}
            role="status"
          >
            {stale && !demoMode ? 'Showing cached data. ' : null}
            {warning}
          </div>
        ) : null}

        {sheetError ? (
          <div
            className={`border border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/50 px-4 py-3 text-sm text-red-800 dark:text-red-200 ${sq.xl}`}
            role="alert"
          >
            {sheetError}
          </div>
        ) : null}

        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Overview
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-xl">
              GMC command views — portfolio, pipeline, renewals, risk, and partners from your sheet.
            </p>
          </div>
          <div className="min-w-0 overflow-x-auto pb-1 lg:pb-0">
            <SegmentedTabs tabs={tabs} value={tab} onChange={setTab} />
          </div>
        </div>

        {tab === 'portfolio' ? (
          <div className="space-y-6">
            {loading && !payload ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`h-28 bg-slate-200/60 dark:bg-white/[0.04] animate-pulse ${sq.xl}`}
                  />
                ))}
              </div>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <KpiCard
                    label="Policies / rows"
                    value={analytics.rowCount}
                    sub="SME direct universe in sheet range"
                    delay={0}
                    icon={Rows3}
                    visual={{ kind: 'sparkline', values: policySparkValues }}
                  />
                  <KpiCard
                    label="GWP (Σ)"
                    value={fmtGwp}
                    sub={analytics.gwpCol ? `Column: ${analytics.gwpCol}` : 'Map a GWP / premium column'}
                    delay={0.05}
                    icon={Wallet}
                    visual={{ kind: 'bars', values: gwpBarValues }}
                  />
                  <KpiCard
                    label="Renewal mix"
                    value={
                      analytics.renewalFresh.renewal + analytics.renewalFresh.fresh > 0
                        ? `${Math.round(
                            (100 * analytics.renewalFresh.renewal) /
                              (analytics.renewalFresh.renewal + analytics.renewalFresh.fresh || 1),
                          )}% renewals`
                        : '—'
                    }
                    sub={analytics.renewalCol ? `From ${analytics.renewalCol}` : 'Fresh / renewal column'}
                    delay={0.1}
                    icon={PieChartIcon}
                    visual={{ kind: 'ring', pct: renewalRingPct }}
                  />
                  <KpiCard
                    label="Upcoming window"
                    value={upcoming.length}
                    sub="Next 45d from date / RSD column"
                    delay={0.15}
                    icon={Calendar}
                    visual={{ kind: 'bars', values: upcomingBarValues }}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <HoverLift>
                    <GlassCard className="p-4">
                    <div className="flex items-center gap-2 text-teal-700 dark:text-teal-300">
                      <Rocket className="h-4 w-4 shrink-0" />
                      <p className="text-xs font-semibold uppercase tracking-wide">Portal onboarding</p>
                    </div>
                    {analytics.portalCol ? (
                      <>
                        <p className="mt-2 text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                          {analytics.portalOnboarded}
                          <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                            {' '}
                            live
                          </span>
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          {analytics.portalPending} in progress · column {analytics.portalCol}
                        </p>
                      </>
                    ) : (
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        Add a column such as <strong>Portal status</strong> or <strong>Onboarding</strong> to track
                        ACKO portal rollout per partner.
                      </p>
                    )}
                  </GlassCard>
                  </HoverLift>
                  <HoverLift>
                    <GlassCard className="p-4">
                    <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-300">
                      <Activity className="h-4 w-4 shrink-0" />
                      <p className="text-xs font-semibold uppercase tracking-wide">Sales velocity</p>
                    </div>
                    <p className="mt-2 text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                      {analytics.trendChart.length > 0
                        ? analytics.trendChart[analytics.trendChart.length - 1].policies
                        : '—'}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Policies in latest month bucket · trend in Analytics
                    </p>
                  </GlassCard>
                  </HoverLift>
                  <HoverLift>
                    <GlassCard className="p-4">
                    <div className="flex items-center gap-2 text-rose-600 dark:text-rose-300">
                      <Shield className="h-4 w-4 shrink-0" />
                      <p className="text-xs font-semibold uppercase tracking-wide">Risk flags</p>
                    </div>
                    <p className="mt-2 text-2xl font-bold tabular-nums text-slate-900 dark:text-white">{warnCount}</p>
                    <p className="text-xs text-slate-500 mt-1">High LR · spillover · tune rules in Alerts</p>
                  </GlassCard>
                  </HoverLift>
                </div>

                {attention.length > 0 ? (
                  <HoverLift>
                  <GlassCard className="p-5 border-amber-200/80 dark:border-amber-500/20">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <h3 className="text-base font-semibold text-amber-950 dark:text-amber-100 flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
                        Needs attention
                      </h3>
                      <Link
                        to="/sheet-live/alerts"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-amber-900 dark:text-amber-200 hover:underline"
                      >
                        View all
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                    <ul className="space-y-2">
                      {attention.map((a) => (
                        <li
                          key={a.id}
                          className={`border border-amber-100/80 dark:border-amber-900/30 bg-white/70 dark:bg-white/[0.04] px-3 py-2 text-sm ${sq.md}`}
                        >
                          <span className="font-medium text-slate-900 dark:text-white">{a.title}</span>
                          <span className="block text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                            {a.detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                  </HoverLift>
                ) : null}

                <div className="grid gap-6 lg:grid-cols-2">
                  <HoverLift>
                  <GlassCard className="p-5">
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">By partner</h3>
                    <p className="text-xs text-slate-500 mt-0.5 mb-4">Row volume · GMC distribution</p>
                    <div className="h-[260px] w-full min-w-0">
                      {analytics.partnerChart.length > 0 ? (
                        <ChartHover className="h-full w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={analytics.partnerChart}
                            layout="vertical"
                            margin={{ left: 4, right: 12 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-white/10" />
                            <XAxis type="number" tick={{ fontSize: 11, fill: effectiveDark ? '#94a3b8' : '#64748b' }} />
                            <YAxis
                              dataKey="name"
                              type="category"
                              width={92}
                              tick={{ fontSize: 10, fill: effectiveDark ? '#94a3b8' : '#64748b' }}
                            />
                            <Tooltip contentStyle={tip} />
                            <Bar
                              dataKey="value"
                              fill="#0d9488"
                              radius={[0, 8, 8, 0]}
                              name="Rows"
                              isAnimationActive
                              animationDuration={900}
                              animationEasing="ease-out"
                            />
                          </BarChart>
                        </ResponsiveContainer>
                        </ChartHover>
                      ) : (
                        <p className="text-sm text-slate-500 py-12 text-center leading-relaxed">
                          No partner-like column yet. Add <strong>Partner</strong> or <strong>Broker</strong> to slice
                          SME GMC sales.
                        </p>
                      )}
                    </div>
                  </GlassCard>
                  </HoverLift>

                  <HoverLift>
                  <GlassCard className="p-5">
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">Volume trend</h3>
                    <p className="text-xs text-slate-500 mt-0.5 mb-4">Rows per month · inferred dates</p>
                    <div className="h-[260px] w-full min-w-0">
                      {analytics.trendChart.length > 0 ? (
                        <ChartHover className="h-full w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={analytics.trendChart} margin={{ left: 0, right: 8 }}>
                            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-white/10" />
                            <XAxis dataKey="month" tick={{ fontSize: 10, fill: effectiveDark ? '#94a3b8' : '#64748b' }} />
                            <YAxis tick={{ fontSize: 11, fill: effectiveDark ? '#94a3b8' : '#64748b' }} allowDecimals={false} />
                            <Tooltip contentStyle={tip} />
                            <Line
                              type="monotone"
                              dataKey="policies"
                              stroke="#0891b2"
                              strokeWidth={2.5}
                              dot={{ r: 3 }}
                              isAnimationActive
                              animationDuration={1000}
                              animationEasing="ease-out"
                            />
                          </LineChart>
                        </ResponsiveContainer>
                        </ChartHover>
                      ) : (
                        <p className="text-sm text-slate-500 py-12 text-center leading-relaxed">
                          Add a date / <strong>RSD</strong> column to unlock renewal pacing and month-over-month
                          policy intake.
                        </p>
                      )}
                    </div>
                  </GlassCard>
                  </HoverLift>
                </div>
              </>
            )}
          </div>
        ) : null}

        {tab === 'pipeline' ? (
          <div className="space-y-6">
            <HoverLift>
            <GlassCard className="p-5">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">GWP by partner</h3>
              <p className="text-xs text-slate-500 mt-0.5 mb-4">Σ GWP per partner when both columns map</p>
              <div className="h-[280px]">
                {analytics.gwpCol && analytics.partnerGwpChart.length > 0 ? (
                  <ChartHover className="h-full w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={analytics.partnerGwpChart}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-white/10" />
                      <XAxis dataKey="name" tick={{ fontSize: 9, fill: effectiveDark ? '#94a3b8' : '#64748b' }} interval={0} angle={-20} textAnchor="end" height={72} />
                      <YAxis tick={{ fontSize: 11, fill: effectiveDark ? '#94a3b8' : '#64748b' }} />
                      <Tooltip contentStyle={tip} formatter={(v) => [new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(Number(v)), 'GWP']} />
                      <Bar
                        dataKey="value"
                        fill="#0d9488"
                        radius={[8, 8, 0, 0]}
                        name="GWP"
                        isAnimationActive
                        animationDuration={900}
                        animationEasing="ease-out"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                  </ChartHover>
                ) : (
                  <p className="text-sm text-slate-500 py-10 text-center leading-relaxed">
                    Pipeline chart needs <strong>GWP</strong> and <strong>Partner</strong> columns. Until then, row
                    counts per partner are shown on Portfolio.
                  </p>
                )}
              </div>
            </GlassCard>
            </HoverLift>
            <HoverLift>
            <GlassCard className="p-0 overflow-hidden">
              <div className="px-5 py-3 border-b border-slate-100 dark:border-white/[0.06]">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Top partner motion</h3>
              </div>
              <div className="px-4 py-1">
                {analytics.partnerChart.slice(0, 8).map((p) => (
                  <DashboardListRow
                    key={p.name}
                    label="PARTNER"
                    title={p.name}
                    meta={`${p.value} rows`}
                    seed={p.name}
                  />
                ))}
                {analytics.partnerChart.length === 0 ? (
                  <p className="py-8 text-center text-sm text-slate-500">No partner rows to list.</p>
                ) : null}
              </div>
            </GlassCard>
            </HoverLift>
          </div>
        ) : null}

        {tab === 'renewals' ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <HoverLift>
            <GlassCard className="p-5">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">Fresh vs renewal</h3>
              <p className="text-xs text-slate-500 mt-0.5 mb-4">Share of rows</p>
              <div className="h-[280px]">
                {analytics.renewalCol && renewalPieData.length > 0 ? (
                  <ChartHover className="h-full w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={renewalPieData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={58}
                        outerRadius={96}
                        paddingAngle={2}
                      >
                        {renewalPieData.map((d, i) => (
                          <Cell key={d.name} fill={COLORS[i % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={tip} />
                    </PieChart>
                  </ResponsiveContainer>
                  </ChartHover>
                ) : (
                  <p className="text-sm text-slate-500 py-10 text-center">
                    Map a <strong>Fresh / Renewal</strong> column to populate this view.
                  </p>
                )}
              </div>
            </GlassCard>
            </HoverLift>
            <HoverLift>
            <GlassCard className="p-0 overflow-hidden">
              <div className="px-5 py-3 border-b border-slate-100 dark:border-white/[0.06]">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Upcoming renewals</h3>
                <p className="text-xs text-slate-500 mt-0.5">Next 45 days</p>
              </div>
              <div className="px-4 py-1">
                {upcoming.length === 0 ? (
                  <p className="py-8 text-center text-sm text-slate-500">
                    No dates in window. Ensure an <strong>RSD</strong> or date column is present.
                  </p>
                ) : (
                  upcoming.map((u) => (
                    <DashboardListRow
                      key={u.idx}
                      label="RENEWAL WINDOW"
                      title={
                        partnerCol && u.row[partnerCol]
                          ? String(u.row[partnerCol])
                          : `Policy row ${u.idx + 1}`
                      }
                      meta={u.date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      seed={String(u.row[partnerCol] ?? u.idx)}
                    />
                  ))
                )}
              </div>
            </GlassCard>
            </HoverLift>
          </div>
        ) : null}

        {tab === 'risk' ? (
          <div className="space-y-6">
            <HoverLift>
            <GlassCard className="p-5">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">UW loss ratio trend</h3>
              <p className="text-xs text-slate-500 mt-0.5 mb-4">Monthly average when date + LR columns exist</p>
              <div className="h-[300px]">
                {analytics.lrTrendChart.length > 0 ? (
                  <ChartHover className="h-full w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={analytics.lrTrendChart} margin={{ left: 0, right: 12 }}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-white/10" />
                      <XAxis dataKey="month" tick={{ fontSize: 10, fill: effectiveDark ? '#94a3b8' : '#64748b' }} />
                      <YAxis tick={{ fontSize: 11, fill: effectiveDark ? '#94a3b8' : '#64748b' }} domain={['auto', 'auto']} />
                      <Tooltip contentStyle={tip} />
                      <Line type="monotone" dataKey="avgLr" stroke="#f43f5e" strokeWidth={2.5} dot name="Avg LR %" />
                    </LineChart>
                  </ResponsiveContainer>
                  </ChartHover>
                ) : (
                  <p className="text-sm text-slate-500 py-12 text-center leading-relaxed">
                    Add <strong>UW LR</strong> and a <strong>date / RSD</strong> column to chart loss-ratio trajectory for
                    SME GMC.
                  </p>
                )}
              </div>
            </GlassCard>
            </HoverLift>
            <HoverLift>
            <GlassCard className="p-5">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">Spillover & alerts</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Rules flag high LR (≥95%) and spillover = Y. Full list in{' '}
                <Link to="/sheet-live/alerts" className="font-semibold text-teal-700 dark:text-teal-300 hover:underline">
                  Alerts
                </Link>
                .
              </p>
            </GlassCard>
            </HoverLift>
          </div>
        ) : null}

        {tab === 'partners' ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <HoverLift>
            <GlassCard className="p-5">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Users className="h-4 w-4 text-teal-600" />
                Partner concentration
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 mb-4">SME direct mix</p>
              <div className="h-[300px]">
                {analytics.partnerChart.length > 0 ? (
                  <ChartHover className="h-full w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={analytics.partnerChart}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={52}
                        outerRadius={96}
                        paddingAngle={2}
                      >
                        {analytics.partnerChart.map((_, i) => (
                          <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={tip} />
                    </PieChart>
                  </ResponsiveContainer>
                  </ChartHover>
                ) : (
                  <p className="text-sm text-slate-500 py-12 text-center">No partner column detected.</p>
                )}
              </div>
            </GlassCard>
            </HoverLift>
            <HoverLift>
            <GlassCard className="p-0 overflow-hidden">
              <div className="px-5 py-3 border-b border-slate-100 dark:border-white/[0.06]">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Partner ledger</h3>
              </div>
              <div className="px-4 py-1 max-h-[min(60vh,28rem)] overflow-y-auto">
                {analytics.partnerChart.map((p) => (
                  <DashboardListRow
                    key={p.name}
                    label="SME PARTNER"
                    title={p.name}
                    meta={`${p.value} policies`}
                    seed={p.name}
                  />
                ))}
                {analytics.partnerChart.length === 0 ? (
                  <p className="py-8 text-center text-sm text-slate-500">No partners to show.</p>
                ) : null}
              </div>
            </GlassCard>
            </HoverLift>
          </div>
        ) : null}
      </div>
    </PageTransition>
  )
}
