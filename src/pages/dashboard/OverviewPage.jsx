import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, AlertTriangle, Shield, Rocket, Activity, Share2 } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { Button } from '@/components/ui/button'
import { useSheetDashboard } from '../../context/SheetDashboardContext.jsx'
import { PageTransition } from '../../components/dashboard/PageTransition.jsx'
import { MarketInsightLine } from '../../components/dashboard/MarketInsightLine.jsx'
import { PageSectionHeader } from '../../components/dashboard/PageSectionHeader.jsx'
import { ShareSnapshotDialog } from '../../components/dashboard/ShareSnapshotDialog.jsx'
import { OverviewKpiGrid } from '../../components/dashboard/overview/OverviewKpiGrid.jsx'
import { upcomingFromSheet } from '../../lib/analyticsFromSheet.js'
import { evaluateSheetAlerts } from '../../lib/sheetAlerts.js'
import { WelcomeHero } from '../../components/dashboard/WelcomeHero.jsx'
import { DashboardListRow } from '../../components/dashboard/DashboardListRow.jsx'
import { HoverLift } from '../../components/dashboard/HoverLift.jsx'
import { PortfolioVolumeAreaCard } from '../../components/dashboard/PortfolioVolumeAreaCard.jsx'
import { PortfolioRenewalStackAreaCard } from '../../components/dashboard/PortfolioRenewalStackAreaCard.jsx'
import { OverviewFoldSections } from '../../components/dashboard/overview/OverviewFoldSections.jsx'
import { dashboardOutlineBtnClass, sq } from '../../lib/dashboardUi.js'

const COLORS = ['#0d9488', '#14b8a6', '#2dd4bf', '#0891b2', '#06b6d4', '#22d3ee', '#5eead4', '#99f6e4']

export default function OverviewPage() {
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
    refreshing,
  } = useSheetDashboard()

  const [shareOpen, setShareOpen] = useState(false)

  const showMainContent = !loading || Boolean(payload)
  const upcoming = upcomingFromSheet(headers, rows, 45)
  const sheetAlerts = useMemo(() => evaluateSheetAlerts(headers, rows), [headers, rows])
  const attention = sheetAlerts.slice(0, 5)
  const warnCount = sheetAlerts.filter((x) => x.severity === 'warning').length
  const fmtGwp =
    analytics.gwpSum > 0
      ? new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(analytics.gwpSum)
      : '—'

  const renewalPieData = useMemo(() => {
    const rf = analytics.renewalFresh
    return [
      { name: 'Renewal', value: rf.renewal },
      { name: 'Fresh', value: rf.fresh },
      { name: 'Other', value: rf.other },
    ].filter((d) => d.value > 0)
  }, [analytics.renewalFresh])

  const partnerCol = analytics.partnerCol

  const lastSyncedLabel = useMemo(() => {
    if (!payload?.updatedAt) return null
    const d = new Date(payload.updatedAt)
    return d.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
  }, [payload])

  const partnerBarConfig = useMemo(
    () => ({
      value: { label: 'Rows', color: 'hsl(173 58% 39%)' },
    }),
    [],
  )

  const trendLineConfig = useMemo(
    () => ({
      policies: { label: 'Policies', color: 'hsl(188 78% 41%)' },
    }),
    [],
  )

  const gwpBarConfig = useMemo(
    () => ({
      value: { label: 'GWP', color: 'hsl(173 58% 39%)' },
    }),
    [],
  )

  const lrLineConfig = useMemo(
    () => ({
      avgLr: { label: 'Avg LR %', color: 'hsl(347 77% 50%)' },
    }),
    [],
  )

  const renewalStackConfig = useMemo(
    () => ({
      renewal: { label: 'Renewal', color: 'hsl(173 58% 39%)' },
      intake: { label: 'Fresh & other', color: 'hsl(199 89% 48%)' },
    }),
    [],
  )

  const renewalPieConfig = useMemo(
    () => ({
      Renewal: { label: 'Renewal', color: COLORS[0] },
      Fresh: { label: 'Fresh', color: COLORS[1] },
      Other: { label: 'Other', color: COLORS[2] },
    }),
    [],
  )

  const partnerPieConfig = useMemo(() => {
    const out = {}
    analytics.partnerChart.forEach((p, i) => {
      out[p.name] = { label: p.name, color: COLORS[i % COLORS.length] }
    })
    return out
  }, [analytics.partnerChart])

  return (
    <PageTransition>
      <div className="space-y-6">
        <WelcomeHero username={username} />

        {refreshing && payload ? (
          <p className="flex items-center gap-2 text-xs text-muted-foreground" role="status" aria-live="polite">
            <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-teal-500 animate-pulse" aria-hidden />
            Updating from sheet…
          </p>
        ) : null}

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

        <PageSectionHeader
          title="Overview"
          titleAs="h2"
          description="Portfolio snapshot from your sheet. Expand sections below for pipeline, renewals, risk, and partners."
          meta={
            lastSyncedLabel ? (
              <>
                Last synced:{' '}
                <span className="font-medium tabular-nums text-slate-700 dark:text-slate-300">
                  {lastSyncedLabel}
                </span>
                {stale ? <span className="text-amber-700 dark:text-amber-300"> · cached</span> : null}
              </>
            ) : null
          }
          action={
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className={dashboardOutlineBtnClass}
              title="Download or email a text snapshot of this dashboard"
            >
              <Share2 className="h-4 w-4 shrink-0" aria-hidden />
              Share
            </button>
          }
        />

        {!showMainContent ? (
          <div
            className={`flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border/80 bg-muted/20 px-6 py-14 ${sq.xl}`}
            role="status"
            aria-live="polite"
          >
            <div
              className="h-10 w-10 rounded-full border-2 border-teal-500 border-t-transparent animate-spin"
              aria-hidden
            />
            <p className="text-sm font-medium text-muted-foreground">Loading sheet data…</p>
            <p className="max-w-sm text-center text-xs text-muted-foreground">
              Hang tight — charts and KPIs appear after the first sync.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
                <MarketInsightLine
                  className="mb-6 sm:mb-7"
                  analytics={analytics}
                  stale={stale}
                  demoMode={demoMode}
                  gwpSum={analytics.gwpSum}
                  rowCount={payload?.rowCount ?? rows.length}
                  fmtGwp={fmtGwp}
                  loading={false}
                  hasError={Boolean(sheetError)}
                />
                <OverviewKpiGrid
                  analytics={analytics}
                  upcoming={upcoming}
                  renewalPieData={renewalPieData}
                  fmtGwp={fmtGwp}
                />

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                  <HoverLift>
                    <Card className="flex h-full min-h-[158px] flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm dark:border-slate-700/90 dark:bg-slate-900/85 dark:shadow-none dark:ring-1 dark:ring-white/[0.06]">
                      <CardHeader className="p-0 pb-2">
                        <div className="flex items-center gap-2 text-teal-700 dark:text-teal-300">
                          <Rocket className="h-4 w-4 shrink-0" />
                          <CardTitle className="text-xs font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-300">
                            Portal onboarding
                          </CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="flex flex-1 flex-col p-0 pt-0">
                        {analytics.portalCol ? (
                          <>
                            <p className="text-2xl font-bold tabular-nums text-foreground">
                              {analytics.portalOnboarded}
                              <span className="text-sm font-normal text-muted-foreground"> live</span>
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {analytics.portalPending} in progress · column {analytics.portalCol}
                            </p>
                          </>
                        ) : (
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            Add a column such as <strong>Portal status</strong> or <strong>Onboarding</strong> to track
                            ACKO portal rollout per partner.
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </HoverLift>
                  <HoverLift>
                    <Card className="flex h-full min-h-[158px] flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm dark:border-slate-700/90 dark:bg-slate-900/85 dark:shadow-none dark:ring-1 dark:ring-white/[0.06]">
                      <CardHeader className="p-0 pb-2">
                        <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-300">
                          <Activity className="h-4 w-4 shrink-0" />
                          <CardTitle className="text-xs font-semibold uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
                            Sales velocity
                          </CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="flex flex-1 flex-col p-0 pt-0">
                        <p className="text-2xl font-bold tabular-nums text-foreground">
                          {analytics.trendChart.length > 0
                            ? analytics.trendChart[analytics.trendChart.length - 1].policies
                            : '—'}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Policies in the latest month bucket (needs a mapped date column). Volume trend is in the chart
                          section below.
                        </p>
                      </CardContent>
                    </Card>
                  </HoverLift>
                  <HoverLift>
                    <Card className="flex h-full min-h-[158px] flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm dark:border-slate-700/90 dark:bg-slate-900/85 dark:shadow-none dark:ring-1 dark:ring-white/[0.06]">
                      <CardHeader className="p-0 pb-2">
                        <div className="flex items-center gap-2 text-rose-600 dark:text-rose-300">
                          <Shield className="h-4 w-4 shrink-0" />
                          <CardTitle className="text-xs font-semibold uppercase tracking-wide text-rose-600 dark:text-rose-300">
                            Risk flags
                          </CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="flex flex-1 flex-col p-0 pt-0">
                        <p className="text-2xl font-bold tabular-nums text-foreground">{warnCount}</p>
                        <p className="text-xs text-muted-foreground mt-1">High LR · spillover · tune rules in Alerts</p>
                      </CardContent>
                    </Card>
                  </HoverLift>
                </div>

                {attention.length > 0 ? (
                  <HoverLift>
                    <Card className="gap-0 border-amber-200/90 py-0 shadow-none ring-amber-500/25 dark:border-amber-500/25">
                      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 border-b border-amber-100/90 bg-amber-50/50 py-4 dark:border-amber-900/30 dark:bg-amber-950/20">
                        <CardTitle className="flex items-center gap-2 text-base text-amber-950 dark:text-amber-100">
                          <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
                          Needs attention
                        </CardTitle>
                        <Link
                          to="/sheet-live/alerts"
                          className="inline-flex items-center gap-1 text-sm font-semibold text-amber-900 dark:text-amber-200 hover:underline"
                        >
                          View all
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </CardHeader>
                      <CardContent className="py-4">
                        <ul className="space-y-2">
                          {attention.map((a) => (
                            <li
                              key={a.id}
                              className={`flex flex-col gap-2 border border-amber-100/90 bg-background/80 px-3 py-2.5 text-sm sm:flex-row sm:items-center sm:justify-between dark:border-amber-900/35 ${sq.md}`}
                            >
                              <div className="min-w-0">
                                <span className="font-medium text-foreground">{a.title}</span>
                                <span className="mt-0.5 block text-xs text-muted-foreground">{a.detail}</span>
                              </div>
                              <Button variant="outline" size="sm" className="shrink-0 self-start sm:self-center" asChild>
                                <Link to={`/sheet-live/alerts#${a.id}`}>Review</Link>
                              </Button>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </HoverLift>
                ) : null}

                <div className="grid items-stretch gap-5 lg:grid-cols-2 lg:gap-6">
                  <HoverLift className="h-full min-h-0">
                    <Card className="flex h-full min-h-0 flex-col gap-0 overflow-hidden py-0 shadow-none ring-border/60">
                      <CardHeader className="border-b border-border/60 pb-4 pt-5">
                        <CardTitle>By partner</CardTitle>
                        <CardDescription>Row volume · GMC distribution</CardDescription>
                      </CardHeader>
                      <CardContent className="flex flex-1 flex-col pb-5 pt-4">
                        <div className="min-h-[240px] w-full min-w-0 flex-1">
                          {analytics.partnerChart.length > 0 ? (
                            <ChartContainer config={partnerBarConfig} className="aspect-auto h-[240px] w-full">
                              <BarChart
                                data={analytics.partnerChart}
                                layout="vertical"
                                margin={{ left: 4, right: 12 }}
                              >
                                <CartesianGrid strokeDasharray="3 3" horizontal className="stroke-border/50" />
                                <XAxis type="number" tickLine={false} axisLine={false} tickMargin={8} />
                                <YAxis
                                  dataKey="name"
                                  type="category"
                                  width={92}
                                  tickLine={false}
                                  axisLine={false}
                                  tickMargin={4}
                                />
                                <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                                <Bar
                                  dataKey="value"
                                  fill="var(--color-value)"
                                  radius={[0, 6, 6, 0]}
                                  name="Rows"
                                  isAnimationActive
                                  animationDuration={900}
                                  animationEasing="ease-out"
                                />
                              </BarChart>
                            </ChartContainer>
                          ) : (
                            <p className="py-12 text-center text-sm text-muted-foreground leading-relaxed">
                              No partner-like column yet. Add <strong>Partner</strong> or <strong>Broker</strong> to slice
                              SME GMC sales.
                            </p>
                          )}
                        </div>
                        {analytics.partnerChart.length > 0 ? (
                          <p className="mt-4 border-t border-border/60 pt-4 text-xs text-muted-foreground">
                            Partners ranked by row count in your mapped Partner column.
                          </p>
                        ) : null}
                      </CardContent>
                    </Card>
                  </HoverLift>

                  <HoverLift className="h-full min-h-0">
                    <PortfolioVolumeAreaCard
                      trendChart={analytics.trendChart}
                      chartConfig={trendLineConfig}
                      emptyState={
                        <p className="py-12 text-center text-sm text-muted-foreground leading-relaxed">
                          Add a date / <strong>RSD</strong> column to unlock renewal pacing and month-over-month policy
                          intake.
                        </p>
                      }
                    />
                  </HoverLift>
                </div>

                {analytics.renewalCol && analytics.trendChartRenewalStack.length > 0 ? (
                  <HoverLift>
                    <PortfolioRenewalStackAreaCard
                      data={analytics.trendChartRenewalStack}
                      chartConfig={renewalStackConfig}
                      renewalColumnLabel={analytics.renewalCol}
                    />
                  </HoverLift>
                ) : null}

                <OverviewFoldSections
                  analytics={analytics}
                  upcoming={upcoming}
                  partnerCol={partnerCol}
                  renewalPieData={renewalPieData}
                  sheetAlerts={sheetAlerts}
                  warnCount={warnCount}
                  gwpBarConfig={gwpBarConfig}
                  renewalPieConfig={renewalPieConfig}
                  lrLineConfig={lrLineConfig}
                  partnerPieConfig={partnerPieConfig}
                />
          </div>
        )}
        <ShareSnapshotDialog open={shareOpen} onOpenChange={setShareOpen} />
      </div>
    </PageTransition>
  )
}
