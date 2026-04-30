import { useId, useMemo } from 'react'
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { Activity, TrendingDown, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
function formatMonthLabel(ym) {
  if (!ym || typeof ym !== 'string') return ''
  const [y, mo] = ym.split('-').map(Number)
  if (!Number.isFinite(y) || !Number.isFinite(mo)) return String(ym)
  return new Date(y, mo - 1, 1).toLocaleString(undefined, { month: 'short', year: 'numeric' })
}

function monthRangeSubtitle(trendChart) {
  if (!trendChart?.length) return ''
  return `${formatMonthLabel(trendChart[0].month)} – ${formatMonthLabel(trendChart[trendChart.length - 1].month)}`
}

function monthOverMonthPhrase(trendChart) {
  if (!trendChart || trendChart.length < 2) {
    return { text: 'Add more dated rows to compare month over month.', up: null }
  }
  const last = Number(trendChart[trendChart.length - 1]?.policies) || 0
  const prev = Number(trendChart[trendChart.length - 2]?.policies) || 0
  if (prev === 0 && last === 0) {
    return { text: 'No row counts in the latest months yet.', up: null }
  }
  const pct = prev === 0 ? (last > 0 ? 100 : 0) : ((last - prev) / prev) * 100
  const up = pct >= 0
  const abs = Math.min(999, Math.abs(pct)).toFixed(1)
  return {
    text: `${up ? 'Trending up' : 'Trending down'} by ${abs}% vs prior month`,
    up,
  }
}

/**
 * Portfolio volume as an area chart — layout inspired by ACKO / shadcn area chart cards
 * (see design/figma-acko-charts), wired to sheet-derived `trendChart` rows.
 *
 * @param {{ month: string, policies: number }[]} props.trendChart
 * @param {Record<string, { label?: import('react').ReactNode; color?: string }>} props.chartConfig
 * @param {React.ReactNode} [props.emptyState]
 */
export function PortfolioVolumeAreaCard({ trendChart, chartConfig, emptyState }) {
  const gradientId = useId().replace(/:/g, '')
  const fillId = `volume-area-fill-${gradientId}`
  const subtitle = useMemo(() => monthRangeSubtitle(trendChart), [trendChart])
  const mom = useMemo(() => monthOverMonthPhrase(trendChart), [trendChart])

  return (
    <Card className="flex h-full min-h-0 flex-col gap-0 overflow-hidden py-0 shadow-none ring-border/60">
      <CardHeader className="border-b border-border/60 pb-4 pt-5">
        <div className="flex items-start gap-2">
          <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-muted/60 text-muted-foreground">
            <Activity className="size-4" aria-hidden />
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <CardTitle>Volume trend</CardTitle>
            <CardDescription>Rows per month · inferred from your date / RSD column</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col space-y-0 pb-5 pt-4">
        <div className="min-h-[240px] w-full min-w-0 flex-1">
          {trendChart.length > 0 ? (
            <ChartContainer config={chartConfig} className="aspect-auto h-[240px] w-full">
              <AreaChart data={trendChart} margin={{ left: 0, right: 8, top: 4 }}>
                <defs>
                  <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-policies)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--color-policies)" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={formatMonthLabel} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} allowDecimals={false} width={32} />
                <ChartTooltip
                  cursor={{ stroke: 'hsl(var(--border))', strokeWidth: 1, strokeDasharray: '4 4' }}
                  content={<ChartTooltipContent />}
                />
                <Area
                  type="monotone"
                  dataKey="policies"
                  name="Policies"
                  stroke="var(--color-policies)"
                  strokeWidth={2}
                  fill={`url(#${fillId})`}
                  isAnimationActive
                  animationDuration={900}
                  animationEasing="ease-out"
                />
              </AreaChart>
            </ChartContainer>
          ) : (
            emptyState
          )}
        </div>
        {trendChart.length > 0 ? (
          <div className="mt-4 border-t border-border/60 bg-muted/20 px-0 py-4 pt-4">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <span>{mom.text}</span>
              {mom.up === true ? (
                <TrendingUp className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
              ) : mom.up === false ? (
                <TrendingDown className="size-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden />
              ) : null}
            </div>
            {subtitle ? <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p> : null}
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}
