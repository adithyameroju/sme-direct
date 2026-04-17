/** Optional: full API origin if the UI is not served by Vite (same-origin /api proxy). */
const API_PREFIX = String(import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

function buildUrl(path) {
  const p = path.startsWith('/') ? path : `/${path}`
  return `${API_PREFIX}${p}`
}

/**
 * Calls the sheet dashboard API. Uses same-origin `/api/...` by default (Vite dev proxies to :8787).
 * Do not send `Content-Type: application/json` on GET — avoids odd proxy/CORS behavior.
 */
export async function sheetFetch(path, options = {}) {
  const method = String(options.method || 'GET').toUpperCase()
  const headers = { ...(options.headers || {}) }
  const sendsBody =
    options.body != null &&
    (method === 'POST' || method === 'PUT' || method === 'PATCH' || method === 'DELETE')
  if (sendsBody && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json'
  }

  const url = buildUrl(path)
  let res
  try {
    res = await fetch(url, {
      ...options,
      method,
      credentials: 'include',
      headers,
    })
  } catch (e) {
    const hint =
      e?.name === 'TypeError'
        ? ` Cannot reach ${url || path}. Run "npm run dev:full", then open http://localhost:5190/#/sheet-live so /api is proxied to the API (port 8787). Avoid file:// or preview-only without the API. Use the same host for every visit (pick either localhost or 127.0.0.1, not both).`
        : ''
    const err = new Error((e.message || 'Network error') + hint)
    err.cause = e
    throw err
  }

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(data.error || res.statusText || 'Request failed')
    err.status = res.status
    err.body = data
    throw err
  }
  return data
}

/** Public health (no session). Use to verify which API process / sheet config is live. */
export async function fetchApiHealth() {
  return sheetFetch('/api/health')
}
