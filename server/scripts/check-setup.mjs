#!/usr/bin/env node
/**
 * Verifies local files and env for the sheet dashboard. Run from project root:
 *   npm run setup:check
 */
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.join(__dirname, '..', '..')

function loadDotEnv() {
  const envPath = path.join(rootDir, '.env')
  if (!fs.existsSync(envPath)) {
    return { path: envPath, vars: {} }
  }
  const raw = fs.readFileSync(envPath, 'utf8')
  const vars = {}
  for (const line of raw.split('\n')) {
    const t = line.trim()
    if (!t || t.startsWith('#')) continue
    const eq = t.indexOf('=')
    if (eq === -1) continue
    const k = t.slice(0, eq).trim()
    let v = t.slice(eq + 1).trim()
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
      v = v.slice(1, -1)
    }
    vars[k] = v
  }
  return { path: envPath, vars }
}

let exitCode = 0
function ok(msg) {
  console.log(`\x1b[32m✓\x1b[0m ${msg}`)
}
function bad(msg) {
  console.log(`\x1b[31m✗\x1b[0m ${msg}`)
  exitCode = 1
}
function info(msg) {
  console.log(`\x1b[90m·\x1b[0m ${msg}`)
}

console.log('\nSME Direct — setup check\n')
console.log(`Project root: ${rootDir}\n`)

const { path: envPath, vars } = loadDotEnv()

if (!fs.existsSync(envPath)) {
  bad(`No .env file. Copy .env.example to .env and fill it in.\n    cp .env.example .env`)
} else {
  ok(`.env exists at ${path.relative(rootDir, envPath)}`)
}

const sessionSecret = vars.SESSION_SECRET || process.env.SESSION_SECRET
const weakSecrets = new Set(['change-me-in-production', 'use-a-long-random-string-in-production'])
if (!sessionSecret || sessionSecret.length < 16 || weakSecrets.has(sessionSecret)) {
  bad('SESSION_SECRET missing or too weak. Use a long random string in .env (not the example placeholder).')
} else {
  ok('SESSION_SECRET is set')
}

const sheetSource = (vars.SHEET_SOURCE || 'auto').toLowerCase()
const apiKey = (vars.GOOGLE_API_KEY || '').trim()
const sheetId = (vars.SPREADSHEET_ID || '').trim()

const appsUrl = (vars.APPS_SCRIPT_WEB_APP_URL || '').trim()
const appsSecret = (vars.APPS_SCRIPT_SECRET || '').trim()
const hasAppsScript =
  appsUrl.length > 0 &&
  appsSecret.length >= 8 &&
  (appsUrl.includes('script.google.com') || appsUrl.includes('googleusercontent.com'))

const credPath = vars.GOOGLE_APPLICATION_CREDENTIALS || process.env.GOOGLE_APPLICATION_CREDENTIALS
const inlineJson = vars.GOOGLE_SERVICE_ACCOUNT_JSON || process.env.GOOGLE_SERVICE_ACCOUNT_JSON

if (sheetSource === 'sheets_api_key') {
  if (!apiKey || apiKey.length < 10) {
    bad(
      'SHEET_SOURCE=sheets_api_key but GOOGLE_API_KEY is missing or too short. Google Cloud Console → enable Google Sheets API → Credentials → Create credentials → API key.',
    )
  } else {
    ok('GOOGLE_API_KEY is set (Sheets API with API key)')
  }
  if (!sheetId || sheetId.length < 10) {
    bad('SPREADSHEET_ID is missing or too short — copy from the spreadsheet URL .../d/<ID>/edit')
  } else {
    ok(`SPREADSHEET_ID is set (${sheetId.length} chars)`)
  }
  info(
    '  For a quick demo: Share the spreadsheet → General access → Anyone with the link → Viewer. For production use a service account instead.',
  )
} else if (hasAppsScript) {
  ok('Apps Script web app URL and APPS_SCRIPT_SECRET are set')
  info('  Server will call the web app (no service account JSON needed)')
} else if (inlineJson && inlineJson.trim()) {
  try {
    const j = JSON.parse(inlineJson)
    if (j.client_email && j.private_key) {
      ok('GOOGLE_SERVICE_ACCOUNT_JSON is set (inline)')
      info(`  Share your Google Sheet with (Viewer): ${j.client_email}`)
    } else {
      bad('GOOGLE_SERVICE_ACCOUNT_JSON is not valid service account JSON (missing client_email or private_key).')
    }
  } catch {
    bad('GOOGLE_SERVICE_ACCOUNT_JSON is not valid JSON.')
  }
} else if (credPath && credPath.trim()) {
  const resolved = path.isAbsolute(credPath) ? credPath : path.join(rootDir, credPath)
  if (!fs.existsSync(resolved)) {
    if (hasAppsScript) {
      info(
        `GOOGLE_APPLICATION_CREDENTIALS file not found yet (server will use Apps Script until you add):\n    ${resolved}`,
      )
    } else {
      bad(`Credentials file not found:\n    ${resolved}\n    Fix GOOGLE_APPLICATION_CREDENTIALS in .env`)
    }
  } else {
    try {
      const j = JSON.parse(fs.readFileSync(resolved, 'utf8'))
      if (j.client_email && j.private_key) {
        ok(`Google key file OK: ${path.relative(rootDir, resolved)}`)
        info(`  Share your Google Sheet with (Viewer): ${j.client_email}`)
      } else {
        bad('Key file JSON does not look like a service account key.')
      }
    } catch (e) {
      bad(`Could not read key file: ${e.message}`)
    }
  }
} else if (
  sheetSource === 'auto' &&
  apiKey.length >= 10 &&
  sheetId.length >= 10
) {
  ok('SHEET_SOURCE=auto: will use Google Sheets API with GOOGLE_API_KEY (no service account JSON / key file in use).')
  info(
    '  Share the spreadsheet → General access → Anyone with the link → Viewer so the API key can read it.',
  )
} else {
  bad(
    'No sheet data source. Choose one: (1) SHEET_SOURCE=sheets_api_key + GOOGLE_API_KEY + SPREADSHEET_ID, (2) APPS_SCRIPT_WEB_APP_URL + APPS_SCRIPT_SECRET, (3) GOOGLE_APPLICATION_CREDENTIALS or GOOGLE_SERVICE_ACCOUNT_JSON.',
  )
}

const usersPath = path.join(rootDir, 'server', 'users.json')
if (!fs.existsSync(usersPath)) {
  bad(`No server/users.json. Run:\n    cp server/users.example.json server/users.json`)
} else {
  try {
    const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'))
    if (!Array.isArray(users) || users.length === 0) {
      bad('server/users.json must be a non-empty array of { username, passwordHash }')
    } else {
      ok(`server/users.json has ${users.length} user(s)`)
    }
  } catch (e) {
    bad(`server/users.json invalid JSON: ${e.message}`)
  }
}

const range = vars.SHEET_RANGE || 'Sheet1!A1:Z2000'
info(`SHEET_RANGE: ${range}`)
if (!hasAppsScript && sheetSource !== 'sheets_api_key') {
  const sid = vars.SPREADSHEET_ID || '11dZFe9LngEUu2qOAn_9UBaOhPEC86o2eh-Z2ZGQGn7E'
  info(`SPREADSHEET_ID (for service account path): ${sid}`)
}

console.log('')
if (exitCode === 0) {
  ok('Local setup looks good. Run: npm run dev:full')
  console.log('   Then open http://localhost:5190/#/sheet-live/overview\n')
} else {
  console.log('Fix the items above, then run this check again.\n')
  console.log('Guides: docs/APPS_SCRIPT_SETUP.md · docs/SHEET_DASHBOARD_SETUP.md\n')
}

process.exit(exitCode)
