import { useCallback, useEffect, useId, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { X, Download, Copy, Mail, Check } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useSheetDashboard } from '../../context/SheetDashboardContext.jsx'
import { cardSurfaceClass, sq } from '../../lib/dashboardUi.js'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function buildSnapshotText({
  username,
  path,
  payload,
  rowCount,
  gwpSum,
  fmtGwp,
  analytics,
  stale,
  warning,
  demoMode,
  sheetError,
  headers,
}) {
  const gwpF =
    gwpSum > 0 ? new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(gwpSum) : '—'
  const at = new Date()
  const lines = []
  lines.push('SME Direct — dashboard snapshot')
  lines.push('═'.repeat(40))
  lines.push(`Export time: ${at.toLocaleString()}`)
  lines.push(`View: ${path || '/'}`)
  lines.push(`User: ${username || '(not signed in)'}`)
  if (payload?.updatedAt) {
    lines.push(`Sheet data time: ${new Date(payload.updatedAt).toLocaleString()}`)
  }
  if (stale) lines.push('Note: data may be cached; use Sync in the app for the latest.')
  if (warning) lines.push(`Warning: ${String(warning)}`)
  if (sheetError) lines.push(`Error: ${String(sheetError)}`)
  if (demoMode) lines.push('Mode: demo / sample data')
  lines.push('')
  lines.push('— Key numbers —')
  lines.push(`Rows: ${rowCount ?? '—'}`)
  lines.push(`GWP (total, mapped): ${fmtGwp === '—' ? gwpF : fmtGwp}`)
  if (analytics?.partnerGwpChart?.[0]) {
    lines.push(`Largest by GWP: ${analytics.partnerGwpChart[0].name} (${analytics.partnerGwpChart[0].value})`)
  } else if (analytics?.partnerChart?.[0]) {
    lines.push(`Top by row count: ${analytics.partnerChart[0].name} (${analytics.partnerChart[0].value} rows)`)
  }
  if (analytics?.gwpCol) lines.push(`GWP column: ${analytics.gwpCol}`)
  if (analytics?.partnerCol) lines.push(`Partner column: ${analytics.partnerCol}`)
  const r = analytics?.renewalFresh
  if (r) {
    const tot = (r.renewal || 0) + (r.fresh || 0) + (r.other || 0)
    if (tot) lines.push(`Renewal / fresh / other (rows): ${r.renewal} / ${r.fresh} / ${r.other}`)
  }
  lines.push('')
  lines.push('— Column headers (sample) —')
  lines.push((Array.isArray(headers) ? headers.slice(0, 20) : []).join(' · ') || '—')
  lines.push('')
  lines.push('— How to share —')
  lines.push('Copy this file or use “Open in email”. Mail apps cannot auto-attach; download the .txt, then attach in Gmail/Outlook, or paste the text into the body.')
  return lines.join('\n')
}

/**
 * Modal: share a plain-text snapshot (download, copy, mailto). Portal z-index above header.
 */
export function ShareSnapshotDialog({ open, onOpenChange }) {
  const { pathname } = useLocation()
  const {
    username,
    payload,
    headers,
    rows,
    analytics,
    stale,
    warning,
    demoMode,
    sheetError,
  } = useSheetDashboard()
  const titleId = useId()
  const [copyOk, setCopyOk] = useState(false)
  const [toEmail, setToEmail] = useState('')

  const rowCount = payload?.rowCount ?? rows?.length ?? 0
  const gwpSum = Number(analytics?.gwpSum) || 0
  const fmtGwp =
    gwpSum > 0
      ? new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(gwpSum)
      : '—'

  const text = useMemo(
    () =>
      buildSnapshotText({
        username,
        path: pathname,
        payload,
        rowCount,
        gwpSum,
        fmtGwp,
        analytics,
        stale,
        warning: warning || '',
        demoMode: Boolean(demoMode),
        sheetError: sheetError || '',
        headers: headers || [],
      }),
    [
      username,
      pathname,
      payload,
      rowCount,
      gwpSum,
      fmtGwp,
      analytics,
      stale,
      warning,
      demoMode,
      sheetError,
      headers,
    ],
  )

  const mailtoHref = useMemo(() => {
    const to = toEmail.trim()
    const subject = encodeURIComponent('SME Direct — dashboard snapshot')
    const b = text.length > 1900 ? `${text.slice(0, 1900)}…\n[truncated — use downloaded file for full text]` : text
    const body = encodeURIComponent(b)
    if (to) return `mailto:${encodeURIComponent(to)}?subject=${subject}&body=${body}`
    return `mailto:?subject=${subject}&body=${body}`
  }, [text, toEmail])

  const onDownload = useCallback(() => {
    const name = `sme-direct-snapshot-${new Date().toISOString().slice(0, 10)}.txt`
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = name
    a.click()
    URL.revokeObjectURL(url)
  }, [text])

  const onCopy = useCallback(() => {
    if (!navigator?.clipboard?.writeText) {
      return
    }
    navigator.clipboard.writeText(text).then(() => {
      setCopyOk(true)
      window.setTimeout(() => setCopyOk(false), 2000)
    })
  }, [text])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onOpenChange(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onOpenChange])

  if (typeof document === 'undefined' || !open) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center p-4 sm:items-center"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/50 dark:bg-slate-950/70"
        aria-label="Close"
        onClick={() => onOpenChange(false)}
      />
      <div
        className={cn('relative z-[201] w-full max-w-lg overflow-hidden shadow-xl', cardSurfaceClass, sq.lg)}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="flex items-center justify-between border-b border-slate-200/80 px-4 py-3 dark:border-slate-800">
          <h2 id={titleId} className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Share dashboard snapshot
          </h2>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-slate-800"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[60vh] space-y-3 overflow-y-auto px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Download a <strong>text</strong> summary of the current view (KPIs, headers, and sync time). Browsers
            can&apos;t attach files via “email” directly — use <strong>Download</strong> and attach the
            <code className="mx-0.5 text-[10px]">.txt</code> in your mail app, or copy the text and paste.
          </p>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-200">
            Send to (optional)
            <input
              type="email"
              value={toEmail}
              onChange={(e) => setToEmail(e.target.value)}
              placeholder="colleague@company.com"
              className={cn('mt-1 w-full border border-slate-200 dark:border-slate-600 dark:bg-slate-950/40 px-2.5 py-1.5 text-sm text-slate-900 dark:text-slate-100', sq.md)}
            />
          </label>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Preview</p>
            <pre
              className={cn(
                'mt-1 max-h-32 overflow-auto border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-2 text-[10px] leading-relaxed text-slate-800 dark:text-slate-200',
                sq.sm,
              )}
            >
              {text.slice(0, 1200)}
              {text.length > 1200 ? '…' : ''}
            </pre>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-200/80 px-4 py-3 dark:border-slate-800">
          <Button type="button" variant="outline" className="gap-1.5" onClick={onCopy}>
            {copyOk ? <Check className="h-4 w-4 text-teal-600" /> : <Copy className="h-4 w-4" />}
            {copyOk ? 'Copied' : 'Copy text'}
          </Button>
          <Button type="button" variant="outline" className="gap-1.5" onClick={onDownload}>
            <Download className="h-4 w-4" />
            Download .txt
          </Button>
          <a
            href={mailtoHref}
            className={cn(
              'inline-flex h-8 shrink-0 items-center justify-center gap-1.5 border border-transparent bg-teal-600 px-2.5 text-sm font-medium text-white hover:bg-teal-500',
              sq.md,
            )}
          >
            <Mail className="h-4 w-4" />
            Open in email
          </a>
        </div>
      </div>
    </div>,
    document.body,
  )
}
