import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchApiHealth, sheetFetch } from '../lib/sheetApi'
import { computeSheetAnalytics } from '../lib/analyticsFromSheet.js'
import { evaluateSheetAlerts } from '../lib/sheetAlerts.js'

const POLL_MS = 30_000

/** @typedef {{ id: string, at: number, title: string, body: string, read: boolean, severity?: string }} DashboardNotification */

const SheetDashboardContext = createContext(null)

export function SheetDashboardProvider({ children }) {
  const navigate = useNavigate()
  const [authChecked, setAuthChecked] = useState(false)
  const [username, setUsername] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sheetError, setSheetError] = useState('')
  const [payload, setPayload] = useState(null)
  const [stale, setStale] = useState(false)
  const [warning, setWarning] = useState('')
  const [demoMode, setDemoMode] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  /** @type {[DashboardNotification[], React.Dispatch<React.SetStateAction<DashboardNotification[]>>]} */
  const [notifications, setNotifications] = useState([])
  const seenAlertIds = useRef(new Set())

  const headers = useMemo(
    () => (payload?.headers?.length ? payload.headers : []),
    [payload],
  )
  const rows = useMemo(() => payload?.rows ?? [], [payload])

  const analytics = useMemo(
    () => computeSheetAnalytics(headers, rows),
    [headers, rows],
  )

  const loadSheet = useCallback(
    async (forceRefresh = false) => {
      setRefreshing(true)
      setSheetError('')
      try {
        const q = forceRefresh ? '?refresh=1' : ''
        const res = await sheetFetch(`/api/sheet${q}`)
        setPayload(res.data)
        setStale(Boolean(res.stale))
        setWarning(res.warning || '')
        setDemoMode(Boolean(res.demo))

        const nextHeaders = res.data?.headers?.length ? res.data.headers : []
        const nextRows = res.data?.rows ?? []
        const alerts = evaluateSheetAlerts(nextHeaders, nextRows)
        setNotifications((prev) => {
          const merged = [...prev]
          for (const a of alerts) {
            const nid = `alert-${a.id}`
            if (seenAlertIds.current.has(nid)) continue
            seenAlertIds.current.add(nid)
            merged.unshift({
              id: nid,
              at: Date.now(),
              title: a.title,
              body: a.detail,
              read: false,
              severity: a.severity,
            })
          }
          return merged.slice(0, 80)
        })
      } catch (e) {
        if (e.status === 401) {
          navigate('/sheet-live/login', { replace: true })
          return
        }
        let msg = e.message || 'Could not load sheet data.'
        if (import.meta.env.DEV) {
          try {
            const h = await fetchApiHealth()
            if (h?.sheetSource) {
              msg += ` — API health: sheet_source=${h.sheetSource}, id_len=${h.spreadsheetIdLength ?? '?'}, port=${h.port ?? '?'}.`
            }
          } catch {
            msg += ' — Could not reach /api/health.'
          }
        }
        setSheetError(msg)
      } finally {
        setLoading(false)
        setRefreshing(false)
      }
    },
    [navigate],
  )

  useEffect(() => {
    let cancelled = false
    sheetFetch('/api/auth/me')
      .then((data) => {
        if (!cancelled) setUsername(data.username)
      })
      .catch(() => {
        if (!cancelled) navigate('/sheet-live/login', { replace: true })
      })
      .finally(() => {
        if (!cancelled) setAuthChecked(true)
      })
    return () => {
      cancelled = true
    }
  }, [navigate])

  useEffect(() => {
    const EVENT = 'sme:session-changed'
    function syncSession() {
      sheetFetch('/api/auth/me')
        .then((data) => setUsername(data.username))
        .catch(() => setUsername(null))
    }
    window.addEventListener(EVENT, syncSession)
    return () => window.removeEventListener(EVENT, syncSession)
  }, [])

  useEffect(() => {
    if (!authChecked || !username) return undefined
    loadSheet(false)
    const id = setInterval(() => loadSheet(false), POLL_MS)
    return () => clearInterval(id)
  }, [authChecked, username, loadSheet])

  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }, [])

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  const clearNotifications = useCallback(() => {
    setNotifications([])
    seenAlertIds.current = new Set()
  }, [])

  const pushNotification = useCallback((title, body, severity = 'info') => {
    const id = `manual-${Date.now()}`
    setNotifications((prev) =>
      [{ id, at: Date.now(), title, body, read: false, severity }, ...prev].slice(0, 80),
    )
  }, [])

  const value = useMemo(
    () => ({
      authChecked,
      username,
      loading,
      sheetError,
      payload,
      stale,
      warning,
      demoMode,
      refreshing,
      loadSheet,
      headers,
      rows,
      analytics,
      searchQuery,
      setSearchQuery,
      notifications,
      markNotificationRead,
      markAllNotificationsRead,
      clearNotifications,
      pushNotification,
    }),
    [
      authChecked,
      username,
      loading,
      sheetError,
      payload,
      stale,
      warning,
      demoMode,
      refreshing,
      loadSheet,
      headers,
      rows,
      analytics,
      searchQuery,
      notifications,
      markNotificationRead,
      markAllNotificationsRead,
      clearNotifications,
      pushNotification,
    ],
  )

  return (
    <SheetDashboardContext.Provider value={value}>{children}</SheetDashboardContext.Provider>
  )
}

export function useSheetDashboard() {
  const ctx = useContext(SheetDashboardContext)
  if (!ctx) {
    throw new Error('useSheetDashboard must be used within SheetDashboardProvider')
  }
  return ctx
}
