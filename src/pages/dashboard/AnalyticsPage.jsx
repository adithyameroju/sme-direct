import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, PieChart, Pie, Cell } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { useSheetDashboard } from '../../context/SheetDashboardContext.jsx'
import { PageTransition } from '../../components/dashboard/PageTransition.jsx'
import { pageSubtitleClass, pageTitleClass, sq } from '../../lib/dashboardUi.js'

const COLORS = ['#0d9488', '#14b8a6', '#2dd4bf', '#0891b2', '#06b6d4', '#22d3ee', '#5eead4', '#99f6e4']

export default function AnalyticsPage() {
  const { analytics, loading, payload } = useSheetDashboard()

  const productPieConfig = useMemo(() => {
    const out = {}
    analytics.productChart.forEach((p, i) => {
      out[p.name] = { label: p.name, color: COLORS[i % COLORS.length] }
    })
    return out
  }, [analytics.productChart])

  const partnerBarConfig = useMemo(
    () => ({
      value: { label: 'Rows', color: 'hsl(173 58% 39%)' },
    }),
    [],
  )

  return (
    <PageTransition>
      <div className="space-y-8">
        <div>
          <h1 className={pageTitleClass}>Analytics</h1>
          <p className={pageSubtitleClass}>
            Deeper cuts on product mix and partner concentration — all computed client-side from your sheet.
          </p>
        </div>

        {!loading || payload ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="gap-0 overflow-hidden py-0 shadow-none ring-border/60">
              <CardHeader className="border-b border-border/60 pb-4 pt-5">
                <CardTitle className="text-lg">Product mix</CardTitle>
                <CardDescription>Share of rows by product column</CardDescription>
              </CardHeader>
              <CardContent className="pb-5 pt-4">
                <div className="h-[300px]">
                  {analytics.productChart.length > 0 ? (
                    <ChartContainer config={productPieConfig} className="aspect-auto h-[280px] w-full">
                      <PieChart>
                        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                        <Pie
                          data={analytics.productChart}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={2}
                        >
                          {analytics.productChart.map((_, i) => (
                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ChartContainer>
                  ) : (
                    <p className="py-16 text-center text-sm text-muted-foreground">No product column detected.</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 overflow-hidden py-0 shadow-none ring-border/60">
              <CardHeader className="border-b border-border/60 pb-4 pt-5">
                <CardTitle className="text-lg">Partner concentration</CardTitle>
                <CardDescription>Row counts</CardDescription>
              </CardHeader>
              <CardContent className="pb-5 pt-4">
                <div className="h-[300px]">
                  {analytics.partnerChart.length > 0 ? (
                    <ChartContainer config={partnerBarConfig} className="aspect-auto h-[280px] w-full">
                      <BarChart data={analytics.partnerChart} margin={{ bottom: 4 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-border/50" />
                        <XAxis
                          dataKey="name"
                          interval={0}
                          angle={-25}
                          textAnchor="end"
                          height={70}
                          tickLine={false}
                          axisLine={false}
                          tickMargin={4}
                        />
                        <YAxis allowDecimals={false} tickLine={false} axisLine={false} tickMargin={8} />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                        <Bar dataKey="value" fill="var(--color-value)" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ChartContainer>
                  ) : (
                    <p className="py-16 text-center text-sm text-muted-foreground">No partner column.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className={`h-64 animate-pulse rounded-xl bg-muted ${sq.xl}`} />
        )}
      </div>
    </PageTransition>
  )
}
