import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const STORAGE_KEY = 'sme-dashboard-sidebar-collapsed'

const DashboardChromeContext = createContext(null)

export function DashboardChromeProvider({ children }) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)

  const [collapsed, setCollapsedState] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === '1'
    } catch {
      return false
    }
  })

  const setCollapsed = useCallback((next) => {
    setCollapsedState(Boolean(next))
    try {
      localStorage.setItem(STORAGE_KEY, next ? '1' : '0')
    } catch {
      /* ignore */
    }
  }, [])

  const toggleCollapsed = useCallback(() => {
    setCollapsedState((prev) => {
      const next = !prev
      try {
        localStorage.setItem(STORAGE_KEY, next ? '1' : '0')
      } catch {
        /* ignore */
      }
      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      sidebarCollapsed: collapsed,
      setSidebarCollapsed: setCollapsed,
      toggleSidebarCollapsed: toggleCollapsed,
      mobileDrawerOpen,
      setMobileDrawerOpen,
    }),
    [collapsed, setCollapsed, toggleCollapsed, mobileDrawerOpen],
  )

  return (
    <DashboardChromeContext.Provider value={value}>{children}</DashboardChromeContext.Provider>
  )
}

export function useDashboardChrome() {
  const ctx = useContext(DashboardChromeContext)
  if (!ctx) {
    throw new Error('useDashboardChrome must be used within DashboardChromeProvider')
  }
  return ctx
}
