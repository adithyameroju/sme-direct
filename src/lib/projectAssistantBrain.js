/**
 * Project-aware assistant replies (no external LLM).
 * Uses the current route and optional live sheet context from the app.
 */

function norm(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * @typedef {Object} AssistantContext
 * @property {string | null} username
 * @property {boolean} authChecked
 * @property {boolean} hasSheet
 * @property {number} rowCount
 * @property {number} columnCount
 * @property {string[]} [headerPreview] — sample column headers (trimmed, capped)
 * @property {string | null} partnerCol
 * @property {string | null} gwpCol
 * @property {number} gwpSum
 * @property {number} [gwpCount] — rows with a numeric GWP, from analytics
 * @property {string | null} [topPartnerName] — top by count or GWP, from analytics
 * @property {string | null} sheetError
 * @property {boolean} demoMode
 * @property {boolean} stale
 * @property {boolean} loading
 * @property {string} route
 * @property {string} [searchQuery] — current workspace search, if any
 * @property {string} [warning] — non-fatal server warning, if any
 * @property {boolean} [refreshing] — sheet refetch in flight
 */

const INTRO = `I'm the **SME Direct** in-app guide. I know how this dashboard works, how to run the project, and (when you're signed in) I can reference your current sheet snapshot.

Try asking about **navigation**, **sign-in**, **running the app**, **Google Sheet / columns**, or what each **page** does.`

/**
 * @param {AssistantContext | null | undefined} ctx
 * @returns {string}
 */
function buildLiveLine(ctx) {
  if (!ctx || !ctx.username) return ''
  if (ctx.sheetError) {
    const e = String(ctx.sheetError)
    return `Sheet error: ${e.length > 140 ? `${e.slice(0, 140)}…` : e}`
  }
  const parts = []
  if (ctx.refreshing) parts.push('syncing')
  if (ctx.warning) {
    const w = String(ctx.warning)
    parts.push(`server: ${w.length > 72 ? `${w.slice(0, 72)}…` : w}`)
  }
  const q = (ctx.searchQuery && String(ctx.searchQuery).trim()) || ''
  if (q) parts.push(`search: “${q.length > 32 ? `${q.slice(0, 32)}…` : q}”`)
  if (ctx.hasSheet) {
    parts.push(`~${ctx.rowCount}×${ctx.columnCount}`)
    if (ctx.gwpCount != null && ctx.gwpCount > 0) parts.push(`GWP values: ${ctx.gwpCount}`)
    if (ctx.gwpSum > 0) parts.push(`GWP total ${new Intl.NumberFormat().format(ctx.gwpSum)}`)
    if (ctx.topPartnerName) parts.push(`top partner: ${ctx.topPartnerName}`)
    if (ctx.headerPreview?.length) {
      const sl = ctx.headerPreview
        .slice(0, 6)
        .map((h) => String(h).replace(/\*/g, ''))
        .join(', ')
      parts.push(`headers: ${sl}${ctx.headerPreview.length > 6 ? '…' : ''}`)
    }
  } else if (ctx.loading) {
    return 'Sheet still loading…'
  } else {
    return 'No sheet in memory — use Sync in the top bar'
  }
  if (ctx.stale) parts.push('may be cached')
  if (ctx.demoMode) parts.push('demo data')
  return parts.join(' · ')
}

/**
 * @param {string} reply
 * @param {AssistantContext | null} ctx
 * @returns {string}
 */
function withSnapshot(reply, ctx) {
  if (!ctx?.username) return reply
  const line = buildLiveLine(ctx)
  if (!line) return reply
  if (reply.includes('**Live snapshot**')) return reply
  return `${reply}\n\n**Live snapshot:** ${line}`
}

/**
 * @param {string} text
 * @param {string} route
 * @param {AssistantContext | null} ctx
 * @returns {string}
 */
export function getAssistantReply(text, route, ctx) {
  const q = norm(text)
  if (!q) {
    return withSnapshot(`Hi! ${INTRO}`, ctx)
  }

  if (ctx && !ctx.authChecked) {
    return 'Checking your session… ask again in a second.'
  }

  // —— Auth / login (no session)
  if (!ctx?.username) {
    if (/(password|login|sign in|credential|user|viewer|demo)/.test(q) || q.includes('how do i sign')) {
      return `**Sign-in** is managed in **server/users.json** with bcrypt password hashes. The example user in the repo docs is \`viewer\` with password \`demo123\` (change this for production).

Use **User ID** and **Password** on the login screen. If login fails, confirm the API is running on port **8787** and you opened the UI from the Vite dev URL (not \`file://\`).`
    }
    if (/(run|start|dev|port|8787|5190|api|npm|error|fetch|network)/.test(q)) {
      return `**Run the full stack** from the project folder:

\`npm start\` or \`npm run dev:full\` — starts the **API** on **127.0.0.1:8787** and **Vite** (often **:5190**, or the next free port if 5190 is busy—use the URL Vite prints).

The browser must call the **same host** (e.g. all \`localhost\` or all \`127.0.0.1\`) so session cookies work. \`npm run dev\` **alone** is only the UI—\`/api\` calls will fail without the server.`
    }
    if (/(hello|hi|hey|help|what|start)/.test(q)) {
      return `Sign in to unlock the full workspace. ${INTRO}`
    }
  }

  // —— Run / dev (any)
  if (/(^| )(run|dev|start|port|npm|concurrent|8787|5190|vite|api server)/.test(q) && /(app|server|project|how)/.test(q)) {
    return `Use \`npm start\` or \`npm run dev:full\` so **Express** (\`:8787\`) and **Vite** run together. The UI proxies \`/api/*\` to the API. Check the terminal for the exact Vite port if **5190** is taken.`
  }

  // —— Navigation / pages
  if (/(overview|home|dashboard|kpi|portfolio)/.test(q)) {
    return `**Overview** — high-level **KPIs**, partner volume, policy trend, renewals, and “needs attention” from sheet rules. Route: \`#/sheet-live/overview\`.`
  }
  if (/(analytic|chart|trend)/.test(q)) {
    return `**Analytics** — deeper charts and metrics from your mapped columns. Open it from the sidebar: \`#/sheet-live/analytics\`.`
  }
  if (/(data|table|row|grid|export|raw)/.test(q)) {
    return `**Data** — browse sheet rows in the app. Good for spot-checking values the charts use. Route: \`#/sheet-live/data\`.`
  }
  if (/(alert|rule|spill|lr|loss)/.test(q)) {
    return `**Alerts** — rules such as high **loss ratio** and **spillover** flags, with links to problem rows. Route: \`#/sheet-live/alerts\`. You can also use **Review** from Overview when items need attention.`
  }
  if (/(report)/.test(q)) {
    return `**Reports** — reporting views built from your sheet. Route: \`#/sheet-live/reports\`.`
  }
  if (/(remind|follow)/.test(q)) {
    return `**Reminders** — follow-ups and deadlines derived from the sheet where dates map. Route: \`#/sheet-live/reminders\`.`
  }
  if (/(where|navigate|sidebar|menu|page|section)/.test(q) && /(go|open|find|which)/.test(q)) {
    return `Use the **left sidebar** (or bottom bar on small screens) to move between **Overview**, **Analytics**, **Data**, **Alerts**, **Reports**, and **Reminders**. The top bar has **search** and **sync** for the sheet.`
  }

  // —— Sheet / data model
  if (/(column|map|header|gwp|partner|rsd|date|sheet|spreadsheet|sync|refresh|stale|cache|google)/.test(q)) {
    let extra = ''
    if (ctx?.username) {
      if (ctx.sheetError) {
        extra = `\n\n**Current load issue:** ${ctx.sheetError.slice(0, 280)}${ctx.sheetError.length > 280 ? '…' : ''}`
      } else if (ctx.hasSheet) {
        extra = `\n\n**Your sheet (snapshot):** ~**${ctx.rowCount}** rows, **${ctx.columnCount}** columns mapped.`
        if (ctx.partnerCol) extra += ` Partner column detected: **${ctx.partnerCol}**.`
        if (ctx.gwpCol) extra += ` GWP column: **${ctx.gwpCol}**.`
        if (ctx.gwpSum > 0) extra += ` Total GWP (where numeric): **${new Intl.NumberFormat().format(ctx.gwpSum)}**.`
        if (ctx.demoMode) extra += ' **Demo** sample data may be in use (check the banner).'
        if (ctx.stale) extra += ' Data may be **cached** — use **Sync** to refresh if needed.'
        if (ctx?.headerPreview?.length) {
          const hp = ctx.headerPreview
            .slice(0, 12)
            .map((h) => String(h).replace(/\*/g, ''))
            .join(' · ')
          extra += `\n\n**Some headers in your data:** ${hp}${ctx.headerPreview.length > 12 ? '…' : ''}`
        }
      } else if (ctx.loading) {
        extra = '\n\n**Sheet** is still loading…'
      } else {
        extra = '\n\nNo sheet payload yet—try **Sync** in the header or check API logs.'
      }
    }
    return `Data comes from the **Google Sheet** behind this app. The server reads a configured range and maps **headers** to fields (GWP, Partner, dates/RSD, renewal, etc.).

- Use **Sync** in the top bar to force a refresh.  
- If the server can’t reach Google, you may see **stale** cache or a **warning** banner.${extra}`
  }

  if (q.includes('search') && (q.includes('bar') || q.includes('header') || q.includes('top') || q.includes('keyboard'))) {
    return 'The top bar has a **search** field. On desktop, the profile menu mentions **/** as a search shortcut where enabled.'
  }

  if (/(theme|dark|light|mode)/.test(q)) {
    return 'Use the **theme** control in the top bar (or **System**) to switch light / dark. Preferences apply across the workspace.'
  }

  if (/(hello|hi|hey|thanks|thank you)/.test(q)) {
    if (ctx?.username) {
      return withSnapshot(
        `Hi **${ctx.username}**! Ask me about any area of the dashboard or your sheet.`,
        ctx,
      )
    }
    return 'Hi! Sign in to get sheet-aware tips, or ask how to run the app.'
  }

  if (/(who|what are you|help|guide)/.test(q)) {
    return withSnapshot(INTRO, ctx)
  }

  // —— Default with light context
  if (ctx?.username) {
    const on = route.replace(/.*\//, '') || 'home'
    return withSnapshot(
      `I'm not sure I understood—try rephrasing. You're on **${on}** with the sheet ${ctx.hasSheet && !ctx.sheetError ? 'loaded' : 'not ready or in error'}. You can ask about **pages**, **columns**, **alerts**, or **how to run** the app locally.`,
      ctx,
    )
  }

  return withSnapshot(
    'I can help with **sign-in**, **running** the dev stack (`npm start` / `dev:full`, ports **8787** + Vite), and the **pages** in this app. Sign in to get answers that include your current **sheet** snapshot.',
    ctx,
  )
}
