import { useId, useMemo } from 'react'
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { AlertTriangle, Shield, TrendingDown } from 'lucide-react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'

function formatMonthLabel(ym) {
  if (!ym || typeof ym !== 'string') return ''
  const [y, mo] = ym.split('-').map(Number)
  if (!Number.isFinite(y) || !Number.isFinite(mo)) return String(ym)
  return new Date(y, mo - 1, 1).toLocaleString(undefined, { month: 'short', year: 'numeric' })
}

function monthRangeSubtitle(rows) {
  if (!rows?.length) return ''
  return `${formatMonthLabel(rows[0].month)} – ${formatMonthLabel(rows[rows.length - 1].month)}`
}

function lrMonthOverMonth(rows) {
  if (!rows || rows.length < 2) {
    return { text: 'Add more months to compare average loss ratio.', variant: 'neutral' }
  }
  const last = Number(rows[rows.length - 1]?.avgLr)
  const prev = Number(rows[rows.length - 2]?.avgLr)
  if (!Number.isFinite(last) || !Number.isFinite(prev)) {
    return { text: 'Average LR needs numeric values in more months.', variant: 'neutral' }
  }
  const delta = last - prev
  if (Math.abs(delta) < 0.05) {
    return { text: `Average LR stable around ${last.toFixed(1)}%.`, variant: 'neutral' }
  }
  const worse = delta > 0
  return {
    text: worse
      ? `Average LR rose by ${delta.toFixed(1)} pts vs prior month`
      : `Average LR fell by ${Math.abs(delta).toFixed(1)} pts vs prior month`,
    variant: worse ? 'worse' : 'better',
  }
}

/**
 * Monthly average UW LR as an area chart (ACKO / shadcn-style card; see design/figma-acko-charts).
 *
 * @param {{ month: string, avgLr: number }[]} props.lrTrendChart
 * @param {Record<string, { label?: import('react').ReactNode; color?: string }>} props.chartConfig
 * @param {React.ReactNode} [props.emptyState]
 */
export function LossRatioAreaCard({ lrTrendChart, chartConfig, emptyState }) {
  const gradientId = useId().replace(/:/g, '')
  const fillId = `lr-area-fill-${gradientId}`
  const subtitle = useMemo(() => monthRangeSubtitle(lrTrendChart), [lrTrendChart])
  const foot = useMemo(() => lrMonthOverMonth(lrTrendChart), [lrTrendChart])

  return (
    <Card className="gap-0 overflow-hidden py-0 shadow-none ring-border/60">
      <CardHeader className="border-b border-border/60 pb-4 pt-5">
        <div className="flex items-start gap-2">
          <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-muted/60 text-muted-foreground">
            <Shield className="size-4" aria-hidden />
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <CardTitle>UW loss ratio trend</CardTitle>
            <CardDescription>Monthly average when date + LR columns exist</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 pb-5 pt-4">
        <div className="h-[300px] w-full min-w-0">
          {lrTrendChart.length > 0 ? (
            <ChartContainer config={chartConfig} className="aspect-auto h-[280px] w-full">
              <AreaChart data={lrTrendChart} margin={{ left: 0, right: 12, top: 4 }}>
                <defs>
                  <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-avgLr)" stopOpacity={0.38} />
                    <stop offset="100%" stopColor="var(--color-avgLr)" stopOpacity={0.04} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={formatMonthLabel} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} domain={['auto', 'auto']} width={40} />
                <ChartTooltip
                  cursor={{ stroke: 'hsl(var(--border))', strokeWidth: 1, strokeDasharray: '4 4' }}
                  content={
                    <ChartTooltipContent
                      formatter={(value) => `${Number(value).toFixed(1)}%`}
                      labelFormatter={(_, payload) => {
                        const m = payload?.[0]?.payload?.month
                        return m ? formatMonthLabel(m) : ''
                      }}
                    />
                  }
                />
                <Area
                  type="monotone"
                  dataKey="avgLr"
                  name="Avg LR %"
                  stroke="var(--color-avgLr)"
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
      </CardContent>
      {lrTrendChart.length > 0 ? (
        <CardFooter className="flex-col items-start gap-1 border-t border-border/60 bg-muted/20 px-6 py-4">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <span>{foot.text}</span>
            {foot.variant === 'worse' ? (
              <AlertTriangle className="size-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
            ) : foot.variant === 'better' ? (
              <TrendingDown className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
            ) : null}
          </div>
          {subtitle ? <p className="text-sm text-muted-foreground">{subtitle}</p> : null}
        </CardFooter>
      ) : null}
    </Card>
  )
}
