import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import EnsureHashRoute from './EnsureHashRoute.jsx'
import { SheetDashboardProvider } from './context/SheetDashboardContext.jsx'

function redirectPathnameToHashIfNeeded() {
  if (typeof window === 'undefined') return
  const { hostname, pathname, search, hash, origin } = window.location
  const localHost =
    hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]'
  if (!localHost) return
  const hasRouteHash = typeof hash === 'string' && hash.startsWith('#/') && hash.length > 2
  if (hasRouteHash) return
  if (pathname === '/' || pathname === '') return
  window.location.replace(`${origin}/#${pathname}${search}`)
}
redirectPathnameToHashIfNeeded()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <SheetDashboardProvider>
        <EnsureHashRoute />
        <App />
      </SheetDashboardProvider>
    </HashRouter>
  </StrictMode>,
)
