import path from 'path'
import fs from 'fs'
import http from 'http'
import https from 'https'
import { fileURLToPath } from 'url'
import express from 'express'
import session from 'express-session'
import cors from 'cors'
import bcrypt from 'bcrypt'
import dotenv from 'dotenv'
import { google } from 'googleapis'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.join(__dirname, '..')

dotenv.config({ path: path.join(rootDir, '.env') })

const PORT = Number(process.env.PORT || 8787)
/** Empty `SPREADSHEET_ID=` in .env must not fall back to the sample ID (falsy ''). */
const SPREADSHEET_ID = Object.prototype.hasOwnProperty.call(process.env, 'SPREADSHEET_ID')
  ? String(process.env.SPREADSHEET_ID || '').trim()
  : '11dZFe9LngEUu2qOAn_9UBaOhPEC86o2eh-Z2ZGQGn7E'
const SHEET_RANGE = process.env.SHEET_RANGE || 'Sheet1!A1:Z2000'
const SESSION_SECRET = process.env.SESSION_SECRET || 'change-me-in-production'
const USERS_PATH = process.env.USERS_PATH
  ? path.resolve(rootDir, process.env.USERS_PATH)
  : path.join(__dirname, 'users.json')
const CACHE_TTL_MS = Number(process.env.SHEET_CACHE_TTL_MS || 15_000)

let usersCache = { list: null, mtimeMs: 0 }

function loadUsers() {
  try {
    const stat = fs.statSync(USERS_PATH)
    if (usersCache.list && stat.mtimeMs === usersCache.mtimeMs) {
      return usersCache.list
    }
    const raw = fs.readFileSync(USERS_PATH, 'utf8')
    const list = JSON.parse(raw)
    if (!Array.isArray(list)) {
      throw new Error('users.json must be a JSON array')
    }
    usersCache = { list, mtimeMs: stat.mtimeMs }
    return list
  } catch (e) {
    if (e.code === 'ENOENT') {
      console.error(
        `Missing ${USERS_PATH}. Copy server/users.example.json to server/users.json and add bcrypt hashes.`,
      )
    } else {
      console.error('Failed to load users:', e.message)
    }
    return []
  }
}

async function findUser(username, password) {
  const users = loadUsers()
  const u = users.find((x) => x.username === username)
  if (!u || !u.passwordHash) {
    return null
  }
  const ok = await bcrypt.compare(password, u.passwordHash)
  return ok ? { username: u.username } : null
}

/** @type {{ at: number, payload: any, error: string | null, meta?: { demo?: boolean, warning?: string } | null }} */
let sheetCache = { at: 0, payload: null, error: null, meta: null }

const APPS_SCRIPT_WEB_APP_URL = (process.env.APPS_SCRIPT_WEB_APP_URL || '').trim()
const APPS_SCRIPT_ALLOW_INSECURE_TLS =
  process.env.APPS_SCRIPT_ALLOW_INSECURE_TLS === '1' ||
  process.env.APPS_SCRIPT_ALLOW_INSECURE_TLS === 'true'

const SHEET_DEMO_DATA =
  process.env.SHEET_DEMO_DATA === '1' || process.env.SHEET_DEMO_DATA === 'true'
const SHEET_AUTO_DEMO_ON_SSO =
  process.env.SHEET_AUTO_DEMO_ON_SSO === '1' ||
  process.env.SHEET_AUTO_DEMO_ON_SSO === 'true'

/** Server → Google Sheets API only (VPN / corporate TLS MITM). Dev-only; prefer NODE_EXTRA_CA_CERTS. */
const SHEETS_API_ALLOW_INSECURE_TLS =
  process.env.SHEETS_API_ALLOW_INSECURE_TLS === '1' ||
  process.env.SHEETS_API_ALLOW_INSECURE_TLS === 'true'

function isGoogleWorkspaceAuthRedirect(absoluteUrl) {
  if (!absoluteUrl || typeof absoluteUrl !== 'string') return false
  const u = absoluteUrl.toLowerCase()
  return u.includes('servicelogin') || u.includes('accounts.google.com')
}

/** Sample rows when Apps Script / Sheets API is unavailable (Workspace SSO, etc.). */
function getDemoSheetPayload() {
  const values = [
    ['Company', 'Status', 'Notes'],
    ['Sample Co A', 'Active', 'Replace with real data when sheet is connected'],
    ['Sample Co B', 'Review', 'Set SHEET_AUTO_DEMO_ON_SSO=0 after fixing Google access'],
  ]
  return valuesToPayload(values, SHEET_RANGE, null)
}

/**
 * GET with redirect following. Used when TLS verification fails with global fetch (corporate MITM/VPN).
 * @param {string} urlString
 * @param {{ rejectUnauthorized: boolean, headers?: Record<string, string> }} opts
 */
function httpGetWithRedirects(urlString, opts) {
  const { rejectUnauthorized, headers = {} } = opts
  return new Promise((resolve, reject) => {
    const follow = (u, maxRedirects) => {
      if (maxRedirects < 0) {
        reject(new Error('Too many redirects'))
        return
      }
      let parsed
      try {
        parsed = new URL(u)
      } catch (e) {
        reject(e)
        return
      }
      const isHttps = parsed.protocol === 'https:'
      const lib = isHttps ? https : http
      const port = parsed.port || (isHttps ? 443 : 80)
      const reqOpts = {
        hostname: parsed.hostname,
        port,
        path: parsed.pathname + parsed.search,
        method: 'GET',
        headers: { ...headers },
      }
      if (isHttps) {
        reqOpts.rejectUnauthorized = rejectUnauthorized
      }
      const req = lib.request(reqOpts, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          const next = new URL(res.headers.location, parsed).toString()
          if (isGoogleWorkspaceAuthRedirect(next)) {
            res.resume()
            const err = new Error(
              'Google Workspace requires sign-in for this Apps Script URL (the server cannot use a browser login). Deploy the web app as “Anyone” on the public web, use a non-Workspace script /exec URL, or switch to Google Sheets API with a service account (comment out APPS_SCRIPT_WEB_APP_URL and set GOOGLE_APPLICATION_CREDENTIALS).',
            )
            err.code = 'WORKSPACE_AUTH_REQUIRED'
            reject(err)
            return
          }
          res.resume()
          follow(next, maxRedirects - 1)
          return
        }
        const chunks = []
        res.on('data', (c) => chunks.push(c))
        res.on('end', () => {
          resolve({
            statusCode: res.statusCode,
            text: Buffer.concat(chunks).toString('utf8'),
          })
        })
      })
      req.on('error', reject)
      req.end()
    }
    follow(urlString, 15)
  })
}

function looksLikeGoogleSignInHtml(text) {
  const t = text.slice(0, 800).toLowerCase()
  return (
    t.includes('<!doctype html') &&
    (t.includes('accounts.google') || t.includes('sign in') || t.includes('sign-in'))
  )
}

function valuesToPayload(values, range, spreadsheetId) {
  const headers = values.length > 0 ? values[0].map((h) => String(h ?? '')) : []
  const rows = values.slice(1).map((row) => {
    const obj = {}
    headers.forEach((h, i) => {
      obj[h || `column_${i}`] = row[i] ?? ''
    })
    return obj
  })
  return {
    spreadsheetId: spreadsheetId ?? null,
    range,
    updatedAt: new Date().toISOString(),
    headers,
    rowCount: rows.length,
    rows,
    rawRows: values,
  }
}

async function fetchSheetViaAppsScript() {
  const base = APPS_SCRIPT_WEB_APP_URL
  const secret = (process.env.APPS_SCRIPT_SECRET || '').trim()
  if (!base) {
    const err = new Error('APPS_SCRIPT_WEB_APP_URL is not set')
    err.code = 'NO_CREDENTIALS'
    throw err
  }
  if (!secret || secret.length < 8) {
    const err = new Error(
      'APPS_SCRIPT_SECRET is missing or too short (must match Script property DASHBOARD_SECRET)',
    )
    err.code = 'NO_CREDENTIALS'
    throw err
  }

  const url = new URL(base)
  url.searchParams.set('secret', secret)
  url.searchParams.set('range', SHEET_RANGE)
  const urlString = url.toString()
  const reqHeaders = { Accept: 'application/json' }

  let statusCode
  let text

  if (APPS_SCRIPT_ALLOW_INSECURE_TLS) {
    const r = await httpGetWithRedirects(urlString, {
      rejectUnauthorized: false,
      headers: reqHeaders,
    })
    statusCode = r.statusCode
    text = r.text
  } else {
    let res
    try {
      res = await fetch(urlString, {
        method: 'GET',
        redirect: 'follow',
        headers: reqHeaders,
      })
    } catch (e) {
      const causeCode = e.cause && e.cause.code
      const tlsHint =
        causeCode === 'UNABLE_TO_GET_ISSUER_CERT_LOCALLY'
          ? ' TLS verification failed (common on VPN/corporate networks). Fix: set NODE_EXTRA_CA_CERTS to your org root CA PEM, or for local dev only set APPS_SCRIPT_ALLOW_INSECURE_TLS=1 in .env.'
          : e.cause
            ? ` (${String(e.cause.code || e.cause.message || e.cause)})`
            : ''
      const err = new Error((e.message || 'fetch failed') + tlsHint)
      err.code = 'FETCH_ERROR'
      throw err
    }
    statusCode = res.status
    text = await res.text()
  }

  if (statusCode >= 400) {
    const err = new Error(`Apps Script returned HTTP ${statusCode}`)
    err.code = 'FETCH_ERROR'
    throw err
  }

  if (looksLikeGoogleSignInHtml(text)) {
    const err = new Error(
      'Apps Script returned a Google sign-in page instead of JSON. Workspace web apps often require SSO that servers cannot satisfy. Redeploy with “Anyone” (internet), use Sheets API + service account, or enable SHEET_AUTO_DEMO_ON_SSO=1 for sample rows until access is fixed.',
    )
    err.code = 'WORKSPACE_AUTH_REQUIRED'
    throw err
  }

  let data
  try {
    data = JSON.parse(text)
  } catch {
    const err = new Error(
      'Apps Script did not return JSON. Check the Web app URL, deployment, and script logs.',
    )
    err.code = 'FETCH_ERROR'
    throw err
  }
  if (!data.ok) {
    const err = new Error(data.error || 'Apps Script returned an error')
    err.code = 'FETCH_ERROR'
    throw err
  }
  const values = data.values || []
  return valuesToPayload(values, data.range || SHEET_RANGE, null)
}

function loadServiceAccountCredentials() {
  const filePath = process.env.GOOGLE_APPLICATION_CREDENTIALS
  if (filePath && filePath.trim() !== '') {
    const resolved = path.isAbsolute(filePath)
      ? filePath
      : path.join(rootDir, filePath)
    const raw = fs.readFileSync(resolved, 'utf8')
    return JSON.parse(raw)
  }

  const json = process.env.GOOGLE_SERVICE_ACCOUNT_JSON
  if (!json || json.trim() === '') {
    const err = new Error(
      'Set GOOGLE_APPLICATION_CREDENTIALS (path to JSON key) or GOOGLE_SERVICE_ACCOUNT_JSON',
    )
    err.code = 'NO_CREDENTIALS'
    throw err
  }

  try {
    return JSON.parse(json)
  } catch {
    const err = new Error('GOOGLE_SERVICE_ACCOUNT_JSON must be valid JSON')
    err.code = 'BAD_CREDENTIALS'
    throw err
  }
}

function serviceAccountJsonEnvPresent() {
  const j = process.env.GOOGLE_SERVICE_ACCOUNT_JSON
  return Boolean(j && String(j).trim().length > 20)
}

function serviceAccountKeyFilePresent() {
  const filePath = process.env.GOOGLE_APPLICATION_CREDENTIALS
  if (!filePath || !String(filePath).trim()) return false
  const resolved = path.isAbsolute(filePath)
    ? filePath
    : path.join(rootDir, filePath.trim())
  try {
    return fs.existsSync(resolved) && fs.statSync(resolved).isFile()
  } catch {
    return false
  }
}

function hasServiceAccountConfigured() {
  return serviceAccountKeyFilePresent() || serviceAccountJsonEnvPresent()
}

async function fetchViaSheetsApi() {
  let credentials
  try {
    credentials = loadServiceAccountCredentials()
  } catch (e) {
    if (e.code === 'NO_CREDENTIALS' || e.code === 'BAD_CREDENTIALS') {
      throw e
    }
    const err = new Error(`Could not load credentials: ${e.message}`)
    err.code = 'BAD_CREDENTIALS'
    throw err
  }

  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
  })

  const sheets = google.sheets({ version: 'v4', auth })
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: SHEET_RANGE,
  })

  const values = res.data.values || []
  return valuesToPayload(values, SHEET_RANGE, SPREADSHEET_ID)
}

/**
 * GET JSON from URL using Node https (used when TLS verification must be disabled for Google APIs).
 * @param {string} urlString
 * @param {{ rejectUnauthorized: boolean }} tls
 * @returns {Promise<{ statusCode: number, body: any }>}
 */
function httpsGetJson(urlString, tls) {
  return new Promise((resolve, reject) => {
    let u
    try {
      u = new URL(urlString)
    } catch (e) {
      reject(e)
      return
    }
    const req = https.request(
      {
        hostname: u.hostname,
        port: u.port || 443,
        path: u.pathname + u.search,
        method: 'GET',
        headers: { Accept: 'application/json', 'User-Agent': 'SME-dashboard-sheet/1.0' },
        rejectUnauthorized: tls.rejectUnauthorized,
      },
      (inRes) => {
        const chunks = []
        inRes.on('data', (c) => chunks.push(c))
        inRes.on('end', () => {
          const text = Buffer.concat(chunks).toString('utf8')
          let body = {}
          try {
            body = text ? JSON.parse(text) : {}
          } catch {
            body = { error: { message: text.slice(0, 400) } }
          }
          resolve({ statusCode: inRes.statusCode || 0, body })
        })
      },
    )
    req.on('error', reject)
    req.end()
  })
}

/**
 * Read-only Sheets API using an API key (quick demo). Spreadsheet must allow access
 * without OAuth (e.g. Share → General access → Anyone with the link can View).
 */
async function fetchViaSheetsApiKey() {
  const apiKey = (process.env.GOOGLE_API_KEY || '').trim()
  if (!apiKey) {
    const err = new Error(
      'GOOGLE_API_KEY is not set. Google Cloud Console → APIs & Services → Credentials → create an API key; enable Google Sheets API for the project.',
    )
    err.code = 'NO_CREDENTIALS'
    throw err
  }
  if (!SPREADSHEET_ID || String(SPREADSHEET_ID).trim().length < 10) {
    const err = new Error(
      'SPREADSHEET_ID is missing or invalid. Copy it from the sheet URL: .../spreadsheets/d/<ID>/edit',
    )
    err.code = 'NO_CREDENTIALS'
    throw err
  }

  const rangeEnc = encodeURIComponent(SHEET_RANGE)
  const id = String(SPREADSHEET_ID).trim()
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${id}/values/${rangeEnc}?key=${encodeURIComponent(apiKey)}`

  let statusCode = 0
  /** @type {any} */
  let body = {}
  try {
    if (SHEETS_API_ALLOW_INSECURE_TLS) {
      const r = await httpsGetJson(url, { rejectUnauthorized: false })
      statusCode = r.statusCode
      body = r.body
    } else {
      const res = await fetch(url, { headers: { Accept: 'application/json' } })
      statusCode = res.status
      body = await res.json().catch(() => ({}))
    }
  } catch (e) {
    const causeCode = e.cause && e.cause.code
    const tlsHint =
      causeCode === 'UNABLE_TO_GET_ISSUER_CERT_LOCALLY' ||
      /UNABLE_TO_GET_ISSUER_CERT|certificate|ssl|TLS/i.test(String(e.message || ''))
        ? ' TLS verification failed (common on VPN/corporate networks). For local dev only set SHEETS_API_ALLOW_INSECURE_TLS=1 in .env and restart the server, or set NODE_EXTRA_CA_CERTS to your organization root CA PEM file.'
        : ''
    const err = new Error(`Sheets API request failed: ${e.message || 'fetch failed'}${tlsHint}`)
    err.code = 'FETCH_ERROR'
    throw err
  }

  if (statusCode < 200 || statusCode >= 300) {
    const msg =
      body.error?.message ||
      body.error?.errors?.[0]?.message ||
      (statusCode ? `HTTP ${statusCode}` : 'Sheets API error')
    const hint =
      statusCode === 403
        ? ' In Google Sheets: Share → General access → change to “Anyone with the link” → Viewer (required for API key reads). Or use SHEET_SOURCE=sheets_api + a service account and share the sheet with that client_email.'
        : statusCode === 404
          ? ' Check SPREADSHEET_ID matches the URL …/d/<ID>/edit and that the sheet exists.'
          : ''
    const err = new Error(msg + hint)
    err.code = 'FETCH_ERROR'
    err.httpStatus = statusCode
    throw err
  }

  const values = body.values || []
  return valuesToPayload(values, SHEET_RANGE, SPREADSHEET_ID)
}

/**
 * auto: service account → else API key → else Apps Script URL.
 * sheets_api | sheets_api_key | apps_script: force one source.
 */
async function fetchSheetValues() {
  const mode = (process.env.SHEET_SOURCE || 'auto').toLowerCase()
  const hasSa = hasServiceAccountConfigured()
  const apiKey = (process.env.GOOGLE_API_KEY || '').trim()
  const hasApiKey = apiKey.length >= 10

  if (mode === 'sheets_api_key') {
    return fetchViaSheetsApiKey()
  }

  if (mode === 'sheets_api') {
    if (!hasSa) {
      const err = new Error(
        'SHEET_SOURCE=sheets_api but no service account: set GOOGLE_APPLICATION_CREDENTIALS to your JSON key path or GOOGLE_SERVICE_ACCOUNT_JSON.',
      )
      err.code = 'NO_CREDENTIALS'
      throw err
    }
    return fetchViaSheetsApi()
  }

  if (mode === 'apps_script') {
    if (!APPS_SCRIPT_WEB_APP_URL) {
      const err = new Error(
        'SHEET_SOURCE=apps_script but APPS_SCRIPT_WEB_APP_URL is not set.',
      )
      err.code = 'NO_CREDENTIALS'
      throw err
    }
    return fetchSheetViaAppsScript()
  }

  if (mode === 'auto') {
    if (hasSa) {
      return fetchViaSheetsApi()
    }
    if (hasApiKey) {
      return fetchViaSheetsApiKey()
    }
    if (APPS_SCRIPT_WEB_APP_URL) {
      return fetchSheetViaAppsScript()
    }
  }

  const err = new Error(
    'No sheet source: set GOOGLE_API_KEY + SPREADSHEET_ID (Sheets API, link-shared sheet), or GOOGLE_APPLICATION_CREDENTIALS (private sheet), or APPS_SCRIPT_WEB_APP_URL (web app /exec).',
  )
  err.code = 'NO_CREDENTIALS'
  throw err
}

function buildDemoResponse(warningText) {
  const data = getDemoSheetPayload()
  return {
    ok: true,
    data,
    demo: true,
    warning:
      warningText ||
      'Showing sample data only. Connect a real sheet via Apps Script (anonymous /exec) or Google Sheets API.',
  }
}

/** Do not keep showing old rows when Google rejects access (confusing vs fixing share / ID). */
function shouldClearStaleSheetCache(e) {
  if (e.code === 'NO_CREDENTIALS' || e.code === 'BAD_CREDENTIALS') return true
  const st = e.httpStatus
  if (st === 403 || st === 404) return true
  const msg = String(e.message || '')
  return /does not have permission|PERMISSION_DENIED|Requested entity was not found|Unable to parse range|API key not valid|invalid_grant/i.test(
    msg,
  )
}

async function getSheetPayload(forceRefresh = false) {
  const now = Date.now()
  if (SHEET_DEMO_DATA) {
    return buildDemoResponse(
      'SHEET_DEMO_DATA=1 — sample rows only. Remove it when a real sheet source works.',
    )
  }
  if (
    !forceRefresh &&
    sheetCache.payload &&
    now - sheetCache.at < CACHE_TTL_MS
  ) {
    const meta = sheetCache.meta || {}
    return {
      ok: true,
      data: sheetCache.payload,
      ...(meta.demo ? { demo: true } : {}),
      ...(meta.warning ? { warning: meta.warning } : {}),
    }
  }
  try {
    const data = await fetchSheetValues()
    sheetCache = { at: now, payload: data, error: null, meta: null }
    return { ok: true, data }
  } catch (e) {
    const code = e.code || 'FETCH_ERROR'
    if (SHEET_AUTO_DEMO_ON_SSO && code === 'WORKSPACE_AUTH_REQUIRED') {
      const msg = e.message || 'Workspace blocked anonymous access'
      console.warn('[sheet] Falling back to demo data:', msg.slice(0, 120))
      const built = buildDemoResponse(
        'Sample rows only: Workspace blocks your Apps Script URL for server calls. Add a service account JSON at ./secrets/google-service-account.json (set GOOGLE_APPLICATION_CREDENTIALS) and share the sheet with that client_email — then restart. Or set SHEET_AUTO_DEMO_ON_SSO=0 after fixing anonymous /exec.',
      )
      sheetCache = {
        at: now,
        payload: built.data,
        error: null,
        meta: { demo: true, warning: built.warning },
      }
      return built
    }
    const dropStale = shouldClearStaleSheetCache(e)
    const nextPayload = dropStale ? null : sheetCache.payload
    const nextMeta = dropStale ? null : sheetCache.meta
    if (dropStale && sheetCache.payload) {
      console.warn('[sheet] Clearing cached sheet data after access error:', (e.message || '').slice(0, 160))
    }
    sheetCache = {
      at: now,
      payload: nextPayload,
      error: e.message || 'Sheet fetch failed',
      meta: nextMeta,
    }
    if (nextPayload) {
      return {
        ok: true,
        data: nextPayload,
        stale: true,
        warning: e.message,
      }
    }
    return {
      ok: false,
      error: e.message || 'Sheet fetch failed',
      code,
    }
  }
}

const app = express()
app.set('trust proxy', 1)

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || true,
    credentials: true,
  }),
)
app.use(express.json({ limit: '32kb' }))

app.use(
  session({
    name: 'sheetdash.sid',
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    },
  }),
)

function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ ok: false, error: 'Unauthorized' })
  }
  next()
}

app.get('/api/health', (_req, res) => {
  const mode = (process.env.SHEET_SOURCE || 'auto').toLowerCase()
  const id = String(SPREADSHEET_ID || '').trim()
  const hasKey = (process.env.GOOGLE_API_KEY || '').trim().length >= 10
  res.json({
    ok: true,
    /** Helps debug “wrong server / old .env” without exposing secrets. */
    sheetSource: mode,
    spreadsheetIdLength: id.length,
    spreadsheetIdTail: id.length >= 6 ? id.slice(-6) : null,
    googleApiKeyConfigured: hasKey,
    port: PORT,
  })
})

app.post('/api/auth/login', async (req, res) => {
  const username = String(req.body?.username ?? '').trim()
  const password = String(req.body?.password ?? '')

  if (!username || !password) {
    return res.status(400).json({ ok: false, error: 'Invalid credentials' })
  }

  const user = await findUser(username, password)
  if (!user) {
    return res.status(401).json({ ok: false, error: 'Invalid credentials' })
  }

  req.session.userId = user.username
  return res.json({ ok: true, username: user.username })
})

app.post('/api/auth/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('sheetdash.sid')
    res.json({ ok: true })
  })
})

app.get('/api/auth/me', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ ok: false })
  }
  res.json({ ok: true, username: req.session.userId })
})

app.get('/api/sheet', requireAuth, async (req, res) => {
  const forceRefresh =
    req.query.refresh === '1' || req.query.refresh === 'true'
  const result = await getSheetPayload(forceRefresh)
  if (!result.ok) {
    return res.status(503).json({
      ok: false,
      error: result.error,
      code: result.code,
    })
  }
  res.json({
    ok: true,
    stale: result.stale || false,
    warning: result.warning,
    demo: Boolean(result.demo),
    data: result.data,
  })
})

/** Visiting the API host in a browser (not the Vite UI) — explain the two-process setup. */
const DEFAULT_VITE_DEV_PORT = 5190
app.get('/', (_req, res) => {
  const vitePort = Number(process.env.VITE_PORT || DEFAULT_VITE_DEV_PORT)
  const sheetUrl = `http://localhost:${vitePort}/#/sheet-live/overview`
  res.type('html').send(`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>SME Direct — API</title>
<style>body{font-family:system-ui,sans-serif;max-width:42rem;margin:2rem;line-height:1.55;color:#0f172a}code{background:#f1f5f9;padding:.1rem .35rem;border-radius:4px}a{color:#4f46e5}</style></head><body>
<h1>SME Direct</h1>
<p><strong>Port ${PORT} is the API only.</strong> The React app is served by Vite on port <strong>${vitePort}</strong> in development.</p>
<p><strong>To open the dashboard:</strong></p>
<ol>
<li>In this project folder run <code>npm run dev</code> (UI only; API must already be running) <em>or</em> <code>npm start</code> / <code>npm run dev:full</code> to start <strong>both</strong> API and UI.</li>
<li>Then open <a href="${sheetUrl}">${sheetUrl}</a></li>
</ol>
<p>Sanity check: <a href="/api/health"><code>/api/health</code></a></p>
</body></html>`)
})

app.listen(PORT, () => {
  console.log(`Sheet dashboard API listening on http://127.0.0.1:${PORT}`)
  console.log(
    'Web UI: run `npm run dev` in another terminal (or `npm start` for API+UI), then open http://localhost:5190/#/sheet-live/overview',
  )
  console.log('Note: .env is read at startup only — restart this process after changing sheet or Google credentials.')
  const mode = (process.env.SHEET_SOURCE || 'auto').toLowerCase()
  const hasSa = hasServiceAccountConfigured()
  const apiKey = (process.env.GOOGLE_API_KEY || '').trim()
  const hasApiKey = apiKey.length >= 10

  if (mode === 'sheets_api_key' || (mode === 'auto' && hasApiKey && !hasSa)) {
    console.log('Sheet data source: Google Sheets API (API key — sheet must be link-viewable or public)')
    if (SHEETS_API_ALLOW_INSECURE_TLS) {
      console.warn(
        '[warn] SHEETS_API_ALLOW_INSECURE_TLS is on — TLS verification is disabled for server→sheets.googleapis.com only. Dev/trusted networks only; prefer NODE_EXTRA_CA_CERTS for production.',
      )
    }
  } else if (mode === 'sheets_api' || (mode === 'auto' && hasSa)) {
    console.log('Sheet data source: Google Sheets API (service account)')
    if (APPS_SCRIPT_WEB_APP_URL && mode === 'auto') {
      console.log('  (APPS_SCRIPT_WEB_APP_URL is ignored while service account credentials are present.)')
    }
  } else if (APPS_SCRIPT_WEB_APP_URL) {
    console.log('Sheet data source: Apps Script web app')
    if (APPS_SCRIPT_ALLOW_INSECURE_TLS) {
      console.warn(
        '[warn] APPS_SCRIPT_ALLOW_INSECURE_TLS is on — TLS verification is disabled for Apps Script HTTP only. Use only on trusted dev machines; prefer NODE_EXTRA_CA_CERTS in production.',
      )
    }
    if (SHEET_AUTO_DEMO_ON_SSO) {
      console.warn(
        '[warn] SHEET_AUTO_DEMO_ON_SSO is on — Workspace may block /exec; the API will return sample rows until you add a service account key or fix web app access.',
      )
    }
  } else {
    console.warn(
      '[warn] No sheet source: set GOOGLE_API_KEY + SPREADSHEET_ID, GOOGLE_APPLICATION_CREDENTIALS, or APPS_SCRIPT_WEB_APP_URL in .env',
    )
  }
})
