import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  LineChart,
  Table2,
  Bell,
  FileDown,
  CalendarClock,
  Menu,
  X,
} from 'lucide-react'
import { motion as Motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useDashboardChrome } from '../../context/DashboardChromeContext.jsx'
import { railMenuStrip, sq } from '../../lib/dashboardUi.js'

const nav = [
  { to: '/sheet-live/overview', label: 'Overview', icon: LayoutDashboard },
  { to: '/sheet-live/analytics', label: 'Analytics', icon: LineChart },
  { to: '/sheet-live/data', label: 'Data grid', icon: Table2 },
  { to: '/sheet-live/alerts', label: 'Alerts', icon: Bell },
  { to: '/sheet-live/reports', label: 'Reports', icon: FileDown },
  { to: '/sheet-live/reminders', label: 'Reminders', icon: CalendarClock },
]

function useIsDesktopLg() {
  const [isLg, setIsLg] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : false,
  )
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const fn = () => setIsLg(mq.matches)
    mq.addEventListener('change', fn)
    return () => mq.removeEventListener('change', fn)
  }, [])
  return isLg
}

function NavLabel({ children, hideText, reduceMotion }) {
  return (
    <Motion.span
      className="min-w-0 overflow-hidden whitespace-nowrap text-left"
      initial={false}
      animate={
        reduceMotion
          ? { opacity: hideText ? 0 : 1 }
          : {
              opacity: hideText ? 0 : 1,
              maxWidth: hideText ? 0 : 220,
            }
      }
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }
      }
      style={{ display: 'block' }}
    >
      {children}
    </Motion.span>
  )
}

export function SidebarNav() {
  const {
    sidebarCollapsed: collapsed,
    mobileDrawerOpen: open,
    setMobileDrawerOpen: setOpen,
    toggleSidebarCollapsed,
  } = useDashboardChrome()
  const isLg = useIsDesktopLg()
  const reduceMotion = useReducedMotion()
  const hideNavText = isLg && collapsed

  function railMenuButtonClass() {
    return (
      `flex h-full min-h-[3.25rem] w-full items-center gap-3 ${sq.md} text-sm font-medium transition-colors lg:min-h-0 ` +
      (collapsed ? 'lg:justify-center lg:px-0' : 'px-3') +
      ' text-slate-600 dark:text-slate-400 lg:hover:bg-transparent hover:text-slate-900 dark:hover:text-slate-100'
    )
  }

  function onRailMenuClick() {
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
      toggleSidebarCollapsed()
    }
  }

  function linkClass({ isActive }) {
    const base =
      `flex items-center gap-3 ${sq.md} text-sm font-medium transition-colors duration-200 min-h-[44px] ` +
      (collapsed ? 'lg:justify-center lg:px-0 lg:py-2.5' : 'px-3 py-2.5')
    if (isActive) {
      return `${base} bg-teal-600 text-white`
    }
    return `${base} text-slate-600 dark:text-slate-400 hover:bg-slate-200/80 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-slate-100`
  }

  const railBase =
    'fixed lg:sticky lg:top-0 lg:self-start z-50 flex h-[100dvh] flex-col border-r print:static ' +
    'border-slate-200 bg-white backdrop-blur-xl dark:border-white/[0.06] dark:bg-white/[0.04] dark:backdrop-blur-xl ' +
    (collapsed ? 'lg:w-[4.5rem]' : 'lg:w-64') +
    ' w-[min(18rem,85vw)] ' +
    (open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0')

  const layoutTransition = reduceMotion
    ? { duration: 0 }
    : { type: 'spring', stiffness: 360, damping: 34, mass: 0.85 }

  return (
    <>
      <button
        type="button"
        className={`lg:hidden print:hidden fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center bg-teal-600 text-white active:scale-95 transition-transform ${sq.xl}`}
        onClick={() => setOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="h-6 w-6" />
      </button>

      <AnimatePresence>
        {open ? (
          <Motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm"
            aria-label="Close menu overlay"
            onClick={() => setOpen(false)}
          />
        ) : null}
      </AnimatePresence>

      <Motion.aside
        layout
        transition={{ layout: layoutTransition }}
        className={railBase}
      >
        <div
          className={`flex items-center justify-end border-b border-slate-200 dark:border-white/[0.06] shrink-0 min-h-[3.25rem] px-4 py-3 lg:hidden`}
        >
          <button
            type="button"
            className={`lg:hidden p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/[0.06] ${sq.md}`}
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className={`${railMenuStrip} ${collapsed ? 'lg:px-1.5' : 'px-2.5'}`}>
          <button
            type="button"
            onClick={onRailMenuClick}
            className={railMenuButtonClass()}
            aria-label="Collapse or expand sidebar"
            title="Toggle sidebar width"
          >
            <Menu className="h-5 w-5 shrink-0 opacity-90" aria-hidden />
            <NavLabel hideText={hideNavText} reduceMotion={reduceMotion}>
              Menu
            </NavLabel>
          </button>
        </div>

        <nav
          className={`flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto pb-3 pt-3 ${collapsed ? 'lg:px-1.5' : 'px-2.5'}`}
          onClick={() => setOpen(false)}
        >
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={linkClass}
              title={collapsed ? label : undefined}
            >
              <Icon className="h-5 w-5 shrink-0 opacity-90" aria-hidden />
              <NavLabel hideText={hideNavText} reduceMotion={reduceMotion}>
                {label}
              </NavLabel>
            </NavLink>
          ))}
        </nav>

        <div
          className={`border-t border-slate-200 dark:border-white/[0.06] text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed shrink-0 ${
            collapsed ? 'lg:hidden' : ''
          } p-3`}
        >
          Live sheet · ~30s refresh · <strong className="text-slate-600 dark:text-slate-300">Sync</strong> for instant
        </div>
      </Motion.aside>
    </>
  )
}
