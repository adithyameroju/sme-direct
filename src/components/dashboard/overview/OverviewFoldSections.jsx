import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, Users } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { DashboardListRow } from '../DashboardListRow.jsx'
import { HoverLift } from '../HoverLift.jsx'
import { LossRatioAreaCard } from '../LossRatioAreaCard.jsx'
import { sq } from '../../../lib/dashboardUi.js'

const COLORS = ['#0d9488', '#14b8a6', '#2dd4bf', '#0891b2', '#06b6d4', '#22d3ee', '#5eead4', '#99f6e4']

function FoldShell({ title, children }) {
  return (
    <details className={`group border border-border/80 bg-card/40 open:bg-card ${sq.lg}`}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-left [&::-webkit-details-marker]:hidden">
        <span className="text-sm font-semibold text-foreground">{title}</span>
        <ChevronDown
          className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
          aria-hidden
        />
      </summary>
      <div className="border-t border-border/60 px-4 pb-4 pt-4">{children}</div>
    </details>
  )
}

/**
 * Former Overview sub-tabs (Pipeline, Renewals, Risk, Partners) as collapsible sections.
 */
export function OverviewFoldSections({
  analytics,
  upcoming,
  partnerCol,
  renewalPieData,
  sheetAlerts,
  warnCount,
  gwpBarConfig,
  renewalPieConfig,
  lrLineConfig,
  partnerPieConfig,
}) {
  return (
    <div className="space-y-3">
      <FoldShell title="Pipeline & GWP">
        <div className="space-y-6">
          <HoverLift>
            <Card className="gap-0 overflow-hidden py-0 shadow-none ring-border/60">
              <CardHeader className="border-b border-border/60 pb-4 pt-5">
                <CardTitle>GWP by partner</CardTitle>
                <CardDescription>Σ GWP per partner when both columns map</CardDescription>
              </CardHeader>
              <CardContent className="pb-5 pt-4">
                <div className="h-[280px]">
                  {analytics.gwpCol && analytics.partnerGwpChart.length > 0 ? (
                    <ChartContainer config={gwpBarConfig} className="aspect-auto h-[260px] w-full">
                      <BarChart data={analytics.partnerGwpChart} margin={{ bottom: 8 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-border/50" />
                        <XAxis
                          dataKey="name"
                          interval={0}
                          angle={-20}
                          textAnchor="end"
                          height={72}
                          tickLine={false}
                          axisLine={false}
                          tickMargin={4}
                        />
                        <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                        <ChartTooltip
                          cursor={false}
                          content={
                            <ChartTooltipContent
                              formatter={(v) =>
                                new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(Number(v))
                              }
                            />
                          }
                        />
                        <Bar
                          dataKey="value"
                          fill="var(--color-value)"
                          radius={[6, 6, 0, 0]}
                          name="GWP"
                          isAnimationActive
                          animationDuration={900}
                          animationEasing="ease-out"
                        />
                      </BarChart>
                    </ChartContainer>
                  ) : (
                    <p className="py-10 text-center text-sm text-muted-foreground leading-relaxed">
                      Pipeline chart needs <strong>GWP</strong> and <strong>Partner</strong> columns. Until then, row
                      counts per partner are shown above.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </HoverLift>
          <HoverLift>
            <Card className="gap-0 overflow-hidden py-0 shadow-none ring-border/60">
              <CardHeader className="border-b border-border/60 py-3">
                <CardTitle className="text-sm">Top partner motion</CardTitle>
              </CardHeader>
              <CardContent className="px-3 py-1">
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
                  <p className="py-8 text-center text-sm text-muted-foreground">No partner rows to list.</p>
                ) : null}
              </CardContent>
            </Card>
          </HoverLift>
        </div>
      </FoldShell>

      <FoldShell title="Renewals">
        <div className="grid gap-6 lg:grid-cols-2">
          <HoverLift>
            <Card className="gap-0 overflow-hidden py-0 shadow-none ring-border/60">
              <CardHeader className="border-b border-border/60 pb-4 pt-5">
                <CardTitle>Fresh vs renewal</CardTitle>
                <CardDescription>Share of rows</CardDescription>
              </CardHeader>
              <CardContent className="pb-5 pt-4">
                <div className="h-[280px]">
                  {analytics.renewalCol && renewalPieData.length > 0 ? (
                    <ChartContainer config={renewalPieConfig} className="aspect-auto h-[260px] w-full">
                      <PieChart>
                        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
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
                          {renewalPieData.map((d) => (
                            <Cell key={d.name} fill={`var(--color-${d.name})`} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ChartContainer>
                  ) : (
                    <p className="py-10 text-center text-sm text-muted-foreground">
                      Map a <strong>Fresh / Renewal</strong> column to populate this view.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </HoverLift>
          <HoverLift>
            <Card className="gap-0 overflow-hidden py-0 shadow-none ring-border/60">
              <CardHeader className="border-b border-border/60 py-3">
                <CardTitle className="text-sm">Upcoming renewals</CardTitle>
                <CardDescription className="text-xs">Next 45 days</CardDescription>
              </CardHeader>
              <CardContent className="px-3 py-1">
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
              </CardContent>
            </Card>
          </HoverLift>
        </div>
      </FoldShell>

      <FoldShell title="Risk & loss ratio">
        <div className="space-y-6">
          <HoverLift>
            <LossRatioAreaCard
              lrTrendChart={analytics.lrTrendChart}
              chartConfig={lrLineConfig}
              emptyState={
                <p className="py-12 text-center text-sm text-muted-foreground leading-relaxed">
                  Add <strong>UW LR</strong> and a <strong>date / RSD</strong> column to chart loss-ratio trajectory for
                  SME GMC.
                </p>
              }
            />
          </HoverLift>
          <HoverLift>
            <Card className="shadow-none ring-border/60">
              <CardHeader>
                <CardTitle>Spillover & alerts</CardTitle>
                <CardDescription className="leading-relaxed">
                  Rules flag high LR (≥95%) and spillover = Y. Tune thresholds on the Alerts page.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 pb-6">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-3xl font-bold tabular-nums text-foreground">{sheetAlerts.length}</span>
                  <span className="text-sm text-muted-foreground">
                    rule hit{sheetAlerts.length === 1 ? '' : 's'} on latest snapshot
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {sheetAlerts.length > 0
                    ? `${warnCount} warning-severity · ${sheetAlerts.length - warnCount} info. Open Alerts for row-level detail.`
                    : 'No automated rule hits on the latest snapshot.'}
                </p>
                <Link
                  to="/sheet-live/alerts"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  Open Alerts
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                </Link>
              </CardContent>
            </Card>
          </HoverLift>
        </div>
      </FoldShell>

      <FoldShell title="Partners">
        <div className="grid gap-6 lg:grid-cols-2">
          <HoverLift>
            <Card className="gap-0 overflow-hidden py-0 shadow-none ring-border/60">
              <CardHeader className="border-b border-border/60 pb-4 pt-5">
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-teal-600" />
                  Partner concentration
                </CardTitle>
                <CardDescription>SME direct mix</CardDescription>
              </CardHeader>
              <CardContent className="pb-5 pt-4">
                <div className="h-[300px]">
                  {analytics.partnerChart.length > 0 ? (
                    <ChartContainer config={partnerPieConfig} className="aspect-auto h-[280px] w-full">
                      <PieChart>
                        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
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
                          {analytics.partnerChart.map((p, i) => (
                            <Cell key={p.name} fill={COLORS[i % COLORS.length]} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ChartContainer>
                  ) : (
                    <p className="py-12 text-center text-sm text-muted-foreground">No partner column detected.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </HoverLift>
          <HoverLift>
            <Card className="gap-0 overflow-hidden py-0 shadow-none ring-border/60">
              <CardHeader className="border-b border-border/60 py-3">
                <CardTitle className="text-sm">Partner ledger</CardTitle>
              </CardHeader>
              <CardContent className="max-h-[min(60vh,28rem)] overflow-y-auto px-3 py-1">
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
                  <p className="py-8 text-center text-sm text-muted-foreground">No partners to show.</p>
                ) : null}
              </CardContent>
            </Card>
          </HoverLift>
        </div>
      </FoldShell>
    </div>
  )
}
