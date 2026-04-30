import { useId, useMemo } from 'react'
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { Layers, TrendingDown, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'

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

function renewalShareFooter(rows) {
  if (!rows || rows.length < 2) {
    return { text: 'Add more months to compare renewal mix.', variant: 'neutral' }
  }
  const last = rows[rows.length - 1]
  const prev = rows[rows.length - 2]
  const tL = last.renewal + last.intake
  const tP = prev.renewal + prev.intake
  const sL = tL ? last.renewal / tL : 0
  const sP = tP ? prev.renewal / tP : 0
  const pts = (sL - sP) * 100
  if (tL === 0 && tP === 0) return { text: 'No dated rows in the latest months.', variant: 'neutral' }
  if (Math.abs(pts) < 0.05) return { text: 'Renewal mix stable vs prior month.', variant: 'neutral' }
  const up = pts > 0
  return {
    text: `Renewal share ${up ? 'up' : 'down'} ${Math.abs(pts).toFixed(1)} pts vs prior month`,
    variant: up ? 'up' : 'down',
  }
}

/**
 * Stacked area: renewal vs fresh & other rows per month (ACKO-style; see design/figma-acko-charts).
 *
 * @param {{ month: string, renewal: number, intake: number }[]} props.data
 * @param {Record<string, { label?: import('react').ReactNode; color?: string }>} props.chartConfig
 * @param {string} [props.renewalColumnLabel]
 */
export function PortfolioRenewalStackAreaCard({ data, chartConfig, renewalColumnLabel }) {
  const id = useId().replace(/:/g, '')
  const fillRenewal = `renewal-stack-a-${id}`
  const fillIntake = `renewal-stack-b-${id}`
  const subtitle = useMemo(() => monthRangeSubtitle(data), [data])
  const foot = useMemo(() => renewalShareFooter(data), [data])

  return (
    <Card className="gap-0 overflow-hidden py-0 shadow-none ring-border/60">
      <CardHeader className="border-b border-border/60 pb-4 pt-5">
        <div className="flex items-start gap-2">
          <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-muted/60 text-muted-foreground">
            <Layers className="size-4" aria-hidden />
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <CardTitle>Renewal vs intake by month</CardTitle>
            <CardDescription className="leading-relaxed">
              Rows per month from your date column, split using{' '}
              <strong className="font-medium text-foreground">{renewalColumnLabel || 'renewal / type'}</strong>
              {' — '}
              renewal vs fresh and other.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 pb-5 pt-4">
        <div className="h-[280px] w-full min-w-0">
          <ChartContainer config={chartConfig} className="aspect-auto h-[240px] w-full">
            <AreaChart data={data} margin={{ left: 0, right: 8, top: 4, bottom: 0 }}>
              <defs>
                <linearGradient id={fillRenewal} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-renewal)" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="var(--color-renewal)" stopOpacity={0.06} />
                </linearGradient>
                <linearGradient id={fillIntake} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-intake)" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="var(--color-intake)" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={formatMonthLabel} />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} allowDecimals={false} width={36} />
              <ChartTooltip
                cursor={{ stroke: 'hsl(var(--border))', strokeWidth: 1, strokeDasharray: '4 4' }}
                content={<ChartTooltipContent />}
              />
              <ChartLegend verticalAlign="bottom" height={32} content={<ChartLegendContent />} />
              <Area
                type="monotone"
                dataKey="renewal"
                stackId="mix"
                stroke="var(--color-renewal)"
                strokeWidth={1.5}
                fill={`url(#${fillRenewal})`}
                isAnimationActive
                animationDuration={900}
                animationEasing="ease-out"
              />
              <Area
                type="monotone"
                dataKey="intake"
                stackId="mix"
                stroke="var(--color-intake)"
                strokeWidth={1.5}
                fill={`url(#${fillIntake})`}
                isAnimationActive
                animationDuration={900}
                animationEasing="ease-out"
              />
            </AreaChart>
          </ChartContainer>
        </div>
      </CardContent>
      <CardFooter className="flex-col items-start gap-1 border-t border-border/60 bg-muted/20 px-6 py-4">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <span>{foot.text}</span>
          {foot.variant === 'up' ? (
            <TrendingUp className="size-4 shrink-0 text-teal-600 dark:text-teal-400" aria-hidden />
          ) : foot.variant === 'down' ? (
            <TrendingDown className="size-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
          ) : null}
        </div>
        {subtitle ? <p className="text-sm text-muted-foreground">{subtitle}</p> : null}
      </CardFooter>
    </Card>
  )
}
