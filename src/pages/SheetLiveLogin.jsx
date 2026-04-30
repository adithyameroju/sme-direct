import { useState, useEffect } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { FileSpreadsheet } from 'lucide-react'
import { sheetFetch } from '../lib/sheetApi'

export default function SheetLiveLogin() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sessionPending, setSessionPending] = useState(true)
  const [hasSession, setHasSession] = useState(false)

  useEffect(() => {
    let cancelled = false
    sheetFetch('/api/auth/me')
      .then(() => {
        if (!cancelled) {
          setHasSession(true)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setHasSession(false)
        }
      })
      .finally(() => {
        if (!cancelled) {
          setSessionPending(false)
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await sheetFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      })
      window.dispatchEvent(new Event('sme:session-changed'))
      navigate('/sheet-live/overview', { replace: true })
    } catch (err) {
      const msg = err?.message || ''
      const isNetwork =
        err?.name === 'TypeError' ||
        /cannot reach|network|failed to fetch/i.test(msg)
      if (isNetwork) {
        setError(
          'Cannot reach the sign-in API. From the project folder run npm start (or npm run dev:full), then open the exact URL Vite prints (e.g. http://localhost:5190). Use the same host every time (localhost or 127.0.0.1, not both).',
        )
      } else if (err?.status === 400 || err?.status === 401) {
        setError('Invalid user ID or password.')
      } else {
        setError(msg || 'Sign-in failed. Try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  if (sessionPending) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <p className="text-sm text-slate-500">Loading…</p>
      </div>
    )
  }

  if (hasSession) {
    return <Navigate to="/sheet-live/overview" replace />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-950 via-teal-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 overflow-hidden">
        <div className="px-8 pt-10 pb-2 text-center">
          <div className="mx-auto w-14 h-14 rounded-xl bg-teal-100 flex items-center justify-center mb-4">
            <FileSpreadsheet className="w-8 h-8 text-teal-700" aria-hidden />
          </div>
          <h1 className="text-xl font-semibold text-slate-900">SME Direct</h1>
          <p className="text-sm text-slate-500 mt-1">
            Sign in with the credentials you were given.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="px-8 pb-10 pt-6 space-y-4">
          {error ? (
            <div
              className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
              role="alert"
            >
              {error}
            </div>
          ) : null}
          <div>
            <label htmlFor="sheet-user" className="block text-xs font-medium text-slate-600 mb-1">
              User ID
            </label>
            <input
              id="sheet-user"
              name="username"
              autoComplete="username"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="sheet-pass" className="block text-xs font-medium text-slate-600 mb-1">
              Password
            </label>
            <input
              id="sheet-pass"
              name="password"
              type="password"
              autoComplete="current-password"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-teal-600 text-white text-sm font-medium py-2.5 hover:bg-teal-700 disabled:opacity-60 transition-colors cursor-pointer"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
          {import.meta.env.DEV ? (
            <p className="text-xs text-slate-500 text-center pt-2 leading-relaxed">
              Dev: from the project folder run <code className="text-slate-700">npm start</code> (or{' '}
              <code className="text-slate-700">npm run dev:full</code>) so the API on{' '}
              <code className="text-slate-700">:8787</code> and this UI on <code className="text-slate-700">:5190</code>{' '}
              run together. <code className="text-slate-700">npm run server</code> alone is not enough.
            </p>
          ) : null}
        </form>
      </div>
    </div>
  )
}
