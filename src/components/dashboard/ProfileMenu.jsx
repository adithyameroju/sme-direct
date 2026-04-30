import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ChevronDown,
  LogOut,
  Moon,
  Sun,
  Monitor,
  Keyboard,
  User,
} from 'lucide-react'
import { useTheme } from '../../context/ThemeContext.jsx'
import { sheetFetch } from '../../lib/sheetApi'
import { headerControlCompact, sq } from '../../lib/dashboardUi.js'

export function ProfileMenu({ username = 'User' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const navigate = useNavigate()
  const { mode, setMode, effectiveDark } = useTheme()

  useEffect(() => {
    function onDoc(e) {
      if (!ref.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  async function logout() {
    try {
      await sheetFetch('/api/auth/logout', { method: 'POST' })
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event('sme:session-changed'))
    navigate('/sheet-live/login', { replace: true })
  }

  const initials = String(username || '?')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`flex ${headerControlCompact} items-center gap-1.5 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 px-1.5 pr-1.5 hover:border-teal-300 dark:hover:border-teal-600 transition-colors ${sq.md}`}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center bg-gradient-to-br from-teal-500 to-teal-700 text-[10px] font-bold text-white ${sq.md}`}
        >
          {initials}
        </span>
        <span className="hidden sm:block max-w-[100px] truncate text-xs font-medium text-slate-800 dark:text-slate-100">
          {username}
        </span>
        <ChevronDown className={`h-3.5 w-3.5 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open ? (
        <div
          className={`absolute right-0 mt-2 w-64 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-2 z-50 animate-in fade-in zoom-in-95 duration-150 ${sq.lg}`}
          role="menu"
        >
          <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2">
            <User className="h-4 w-4 text-slate-400" />
            <div className="min-w-0">
              <p className="text-xs text-slate-500">Signed in as</p>
              <p className="text-sm font-medium truncate">{username}</p>
            </div>
          </div>

          <p className="px-3 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Theme
          </p>
          <button
            type="button"
            role="menuitem"
            onClick={() => setMode('light')}
            className={`flex w-full items-center gap-2 px-3 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 ${!effectiveDark && mode === 'light' ? 'text-teal-700' : ''}`}
          >
            <Sun className="h-4 w-4" /> Light
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => setMode('dark')}
            className={`flex w-full items-center gap-2 px-3 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 ${effectiveDark && mode === 'dark' ? 'text-teal-400' : ''}`}
          >
            <Moon className="h-4 w-4" /> Dark
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => setMode('system')}
            className={`flex w-full items-center gap-2 px-3 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 ${mode === 'system' ? 'text-teal-700 dark:text-teal-400' : ''}`}
          >
            <Monitor className="h-4 w-4" /> System
          </button>

          <div className="my-2 border-t border-slate-100 dark:border-slate-800" />

          <div className="flex items-center gap-2 px-3 py-2 text-xs text-slate-500">
            <Keyboard className="h-4 w-4 shrink-0" />
            <span>
              Press <kbd className={`bg-slate-100 dark:bg-slate-800 px-1 ${sq.sm}`}>/</kbd> to search · sidebar for all modules
            </span>
          </div>

          <button
            type="button"
            role="menuitem"
            onClick={logout}
            className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40"
          >
            <LogOut className="h-4 w-4" />
            Log out
          </button>
        </div>
      ) : null}
    </div>
  )
}
