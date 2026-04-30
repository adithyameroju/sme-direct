import { useMemo } from 'react'
import { Sparkles } from 'lucide-react'
import { insightBannerClass } from '@/lib/dashboardUi'
import { cn } from '@/lib/utils'

/**
 * One-line, AI-tinted portfolio pulse above Overview KPIs (on-device, from sheet snapshot).
 */
export function MarketInsightLine({ analytics, stale, demoMode, gwpSum, rowCount, fmtGwp, loading, hasError, className }) {
  const line = useMemo(() => {
    if (loading) return 'Loading your sheet to build a live market read…'
    if (hasError) return 'Fix the sheet error above, then you’ll get a real-time read from your data.'
    const n = rowCount || analytics?.rowCount || 0
    const gwpF = gwpSum > 0 ? fmtGwp : '—'
    const topGwp = analytics?.partnerGwpChart?.[0]
    const topCnt = analytics?.partnerChart?.[0]
    const gwpN = topGwp?.name || topCnt?.name
    const r = analytics?.renewalFresh
    const rTotal = (r?.renewal || 0) + (r?.fresh || 0) + (r?.other || 0)
    const rPct = rTotal > 0 ? Math.round(((r?.renewal || 0) / rTotal) * 100) : null

    const trend = analytics?.trendChart
    const last2 = Array.isArray(trend) && trend.length >= 2 ? trend.slice(-2) : null
    const policyDelta =
      last2 && last2[0] && last2[1] && last2[1].policies !== last2[0].policies
        ? last2[1].policies - last2[0].policies
        : null

    let t = 'Portfolio: '
    if (gwpSum > 0) {
      t += `${gwpF} in GWP across the loaded range.`
    } else {
      t += n ? `${n} rows in view — map a GWP column for premium-level signals.` : 'No rows yet; sync your sheet to see the market read.'
    }
    if (gwpN) t += ` ${gwpN} is currently largest by volume.`
    if (rPct != null && rTotal > 0) t += ` Renewal share is about ${rPct}%.`
    if (policyDelta != null) {
      t += ` Recent months: policy count ${policyDelta >= 0 ? 'up' : 'down'} vs prior month.`
    }
    if (stale) t += ' (cached data — use Sync for the latest.)'
    if (demoMode) t += ' Demo sample may differ from live.'

    return t.replace(/\s+/g, ' ').trim()
  }, [analytics, stale, demoMode, gwpSum, rowCount, fmtGwp, loading, hasError])

  if (!line) return null

  return (
    <div
      className={cn('flex w-full min-w-0 items-center gap-3 px-3.5 py-2.5 text-left', insightBannerClass, className)}
      role="status"
      title={line}
    >
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white shadow-sm ring-1 ring-amber-600/20 dark:bg-amber-600 dark:ring-amber-400/20"
        aria-hidden
      >
        <Sparkles className="h-3.5 w-3.5" strokeWidth={2.2} />
      </span>
      <p className="line-clamp-2 min-w-0 flex-1 text-sm font-medium leading-5 sm:line-clamp-1 sm:text-xs sm:leading-5">
        {line}
      </p>
    </div>
  )
}
