import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search, RefreshCw, Bell } from 'lucide-react'
import { ProfileMenu } from './ProfileMenu.jsx'
import { useSheetDashboard } from '../../context/SheetDashboardContext.jsx'
import { useTheme } from '../../context/ThemeContext.jsx'
import {
  canvasPad,
  dashboardHeaderRowMin,
  headerBrandLogoH,
  headerControlCompact,
  sq,
} from '../../lib/dashboardUi.js'
import { ThemeTogglePill } from './ThemeTogglePill.jsx'
import ackoForBusinessLogoUrl from '../../assets/acko-for-business-logo.png?url'
import ackoForBusinessLogoWhiteUrl from '../../assets/acko-for-business-logo-white.png?url'

export function TopBar() {
  const {
    username,
    searchQuery,
    setSearchQuery,
    loadSheet,
    refreshing,
    payload,
    stale,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
  } = useSheetDashboard()

  const { effectiveDark } = useTheme()
  const brandLogoSrc = effectiveDark ? ackoForBusinessLogoWhiteUrl : ackoForBusinessLogoUrl
  const { pathname } = useLocation()
  const searchOnDataGrid = pathname.includes('/sheet-live/data')

  const [notifOpen, setNotifOpen] = useState(false)
  const notifRef = useRef(null)
  const notifButtonRef = useRef(null)
  const searchRef = useRef(null)
  const unread = notifications.filter((n) => !n.read).length

  const focusSearch = useCallback(() => {
    searchRef.current?.focus()
  }, [])

  useEffect(() => {
    function onKey(e) {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return
      const t = e.target
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
      e.preventDefault()
      focusSearch()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [focusSearch])

  useEffect(() => {
    function onDoc(e) {
      if (!notifRef.current?.contains(e.target)) setNotifOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  useEffect(() => {
    if (!notifOpen) return undefined
    function onKey(e) {
      if (e.key !== 'Escape') return
      setNotifOpen(false)
      notifButtonRef.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [notifOpen])

  const iconBtn = `inline-flex ${headerControlCompact} min-w-8 shrink-0 items-center justify-center border border-slate-200 dark:border-slate-700 p-0 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${sq.md}`

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.06] dark:backdrop-blur-xl print:relative print:border-b-slate-300">
      <div
        className={`flex flex-wrap items-center gap-2 sm:gap-3 py-3 lg:flex-nowrap lg:items-center ${dashboardHeaderRowMin} ${canvasPad}`}
      >
        <div className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3 self-center">
          <Link
            to="/sheet-live/overview"
            className={`flex ${headerBrandLogoH} shrink-0 items-center justify-center border-0 bg-transparent p-0 shadow-none outline-none ring-0 hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] max-w-[min(140px,34vw)] sm:max-w-[176px] focus-visible:ring-2 focus-visible:ring-teal-500/40 focus-visible:ring-offset-0 rounded-none`}
            aria-label="ACKO for Business — Overview"
            title="ACKO for Business"
          >
            <img
              key={brandLogoSrc}
              src={brandLogoSrc}
              alt=""
              className="h-8 w-auto max-h-8 max-w-full object-contain object-left pointer-events-none select-none bg-transparent block"
              width={176}
              height={32}
              decoding="async"
              draggable={false}
            />
          </Link>
        </div>

        <div className="flex min-w-0 shrink-0 flex-col justify-center gap-0.5 py-1 pr-1 sm:pr-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-teal-700 dark:text-teal-300 leading-tight">
            SME Direct
          </p>
          <p className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-tight truncate max-w-[7rem] min-[400px]:max-w-[9rem] sm:max-w-[11rem]">
            GMC Partners
          </p>
        </div>

        <div className="order-3 flex w-full basis-full flex-1 justify-center px-0 min-[520px]:px-2 lg:order-none lg:min-w-0 lg:flex-1">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              ref={searchRef}
              type="search"
              placeholder={
                searchOnDataGrid
                  ? 'Search all columns… (press /)'
                  : 'Search sheet rows — use Data grid tab to filter… (press /)'
              }
              title={
                searchOnDataGrid
                  ? 'Filters rows on this page'
                  : 'Query is applied on the Data grid page; press / to focus from anywhere'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`${headerControlCompact} w-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/60 py-0 pl-9 pr-12 text-xs leading-none text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:ring-2 focus:ring-teal-500/35 focus:border-teal-600/70 dark:focus:border-teal-500/60 transition-colors ${sq.md}`}
              aria-label="Global search"
            />
            <kbd
              className={`pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 sm:inline border border-slate-200 dark:border-slate-600 bg-white/80 dark:bg-slate-800/80 px-1.5 py-0.5 text-[10px] font-medium text-slate-400 ${sq.sm}`}
            >
              /
            </kbd>
          </div>
        </div>

        <div className={`flex shrink-0 items-center gap-1.5 lg:ml-auto ${headerControlCompact}`}>
          {payload?.updatedAt ? (
            <span className="hidden md:inline text-[10px] text-slate-500 dark:text-slate-400 tabular-nums">
              {stale ? 'Cached · ' : ''}
              {new Date(payload.updatedAt).toLocaleTimeString()}
            </span>
          ) : null}

          <ThemeTogglePill />

          <button
            type="button"
            onClick={() => loadSheet(true)}
            disabled={refreshing || !username}
            className={`inline-flex ${headerControlCompact} items-center gap-1.5 bg-teal-600 px-3 text-xs font-semibold text-white hover:bg-teal-500 disabled:opacity-50 active:scale-[0.98] transition-colors ${sq.md}`}
          >
            <RefreshCw className={`h-3.5 w-3.5 shrink-0 ${refreshing ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Sync</span>
          </button>

          <div className="relative" ref={notifRef}>
            <button
              ref={notifButtonRef}
              type="button"
              onClick={() => setNotifOpen((o) => !o)}
              className={`relative ${iconBtn}`}
              aria-label="Notifications"
              aria-expanded={notifOpen}
            >
              <Bell className="h-4 w-4 shrink-0" />
              {unread > 0 ? (
                <span
                  className={`absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center bg-rose-500 px-0.5 text-[9px] font-bold text-white ${sq.pill}`}
                >
                  {unread > 9 ? '9+' : unread}
                </span>
              ) : null}
            </button>

            {notifOpen ? (
              <div
                className={`absolute right-0 mt-2 w-96 max-w-[calc(100vw-2rem)] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 z-50 overflow-hidden ${sq.lg}`}
              >
                <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">Activity</span>
                  <button
                    type="button"
                    className="text-xs text-teal-700 dark:text-teal-400 hover:underline font-medium"
                    onClick={markAllNotificationsRead}
                  >
                    Mark all read
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="px-3 py-8 text-center text-sm text-slate-500">No alerts yet.</p>
                  ) : (
                    notifications.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => markNotificationRead(n.id)}
                        className={`w-full text-left px-3 py-2.5 border-b border-slate-50 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800/50 ${n.read ? 'opacity-60' : ''}`}
                      >
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{n.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{n.body}</p>
                        <p className="text-[10px] text-slate-400 mt-1">
                          {new Date(n.at).toLocaleString()}
                        </p>
                      </button>
                    ))
                  )}
                </div>
              </div>
            ) : null}
          </div>

          <ProfileMenu username={username} />
        </div>
      </div>

    </header>
  )
}
