import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { useSheetDashboard } from '../../context/SheetDashboardContext.jsx'
import { PageTransition } from '../../components/dashboard/PageTransition.jsx'
import { GlassCard } from '../../components/dashboard/GlassCard.jsx'
import { useTheme } from '../../context/ThemeContext.jsx'
import { sq } from '../../lib/dashboardUi.js'

const COLORS = ['#0d9488', '#14b8a6', '#2dd4bf', '#0891b2', '#06b6d4', '#22d3ee', '#5eead4', '#99f6e4']

export default function AnalyticsPage() {
  const { analytics, loading, payload } = useSheetDashboard()
  const { effectiveDark } = useTheme()

  const tip = effectiveDark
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

  return (
    <PageTransition>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Analytics
          </h1>
          <p className="mt-1 text-slate-600 dark:text-slate-400 text-sm max-w-2xl">
            Deeper cuts on product mix and partner concentration — all computed client-side from your sheet.
          </p>
        </div>

        {!loading || payload ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <GlassCard className="p-5">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Product mix</h2>
              <p className="text-xs text-slate-500 mt-0.5 mb-4">Share of rows by product column</p>
              <div className="h-[300px]">
                {analytics.productChart.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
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
                      <Tooltip contentStyle={tip} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-sm text-slate-500 py-16 text-center">No product column detected.</p>
                )}
              </div>
            </GlassCard>

            <GlassCard className="p-5">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Partner concentration</h2>
              <p className="text-xs text-slate-500 mt-0.5 mb-4">Row counts</p>
              <div className="h-[300px]">
                {analytics.partnerChart.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={analytics.partnerChart}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
                      <XAxis dataKey="name" tick={{ fontSize: 9 }} interval={0} angle={-25} textAnchor="end" height={70} />
                      <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                      <Tooltip contentStyle={tip} />
                      <Bar dataKey="value" fill="#0d9488" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-sm text-slate-500 py-16 text-center">No partner column.</p>
                )}
              </div>
            </GlassCard>
          </div>
        ) : (
          <div className={`h-64 bg-slate-200/50 dark:bg-slate-800/50 animate-pulse ${sq.xl}`} />
        )}
      </div>
    </PageTransition>
  )
}
