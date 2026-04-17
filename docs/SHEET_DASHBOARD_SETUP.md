# SME Direct — setup (step by step)

The app has **two separate logins**:

1. **Google (service account)** or **Apps Script** — lets your **server** read the spreadsheet. You set this up once in Google Cloud (or Apps Script).
2. **Dashboard user + password** — lets **people** open `#/sheet-live` in the browser. You control this in `server/users.json`.

---

## Part A — Google (so the server can read your sheet)

### Option 1 — Apps Script (no service account)

See `docs/APPS_SCRIPT_SETUP.md`. Set `APPS_SCRIPT_WEB_APP_URL` and `APPS_SCRIPT_SECRET` in `.env`.

### Option 2 — Service account (Sheets API)

**Nobody else can do this for you** — it must be done while signed into **your** Google account (or your company’s Google Cloud admin).

1. Go to: https://console.cloud.google.com/
2. Create/select a project → enable **Google Sheets API**.
3. **IAM & Admin** → **Service accounts** → create a service account → **Keys** → JSON key (keep it secret).
4. Save the file under this project, e.g. `secrets/google-service-account.json` (do not commit it).
5. Open your Google Sheet → **Share** → add the service account **client_email** as **Viewer**.

### Tell the server where credentials are

Copy `.env.example` to `.env` and set at least:

```env
SESSION_SECRET=any-long-random-string-at-least-32-characters
```

Either Apps Script vars **or** one of:

```env
GOOGLE_APPLICATION_CREDENTIALS=./secrets/google-service-account.json
# or GOOGLE_SERVICE_ACCOUNT_JSON=...inline JSON...
```

Optional tab/range:

```env
SHEET_RANGE=YourTabName!A1:Z2000
```

---

## Part B — Dashboard login (who can open the website)

### Step 1 — Create `server/users.json`

```bash
cp server/users.example.json server/users.json
```

The example user is **`viewer`** with password **`demo123`**. Change this before real use.

### Step 2 — Add or change a password

```bash
npm run hash-password "the-password-you-want"
```

Copy the long line it prints into `server/users.json` as `passwordHash` for that user.

---

## Part C — Run and check

From **this** project folder (`SME - dashboard`):

```bash
npm install
npm run setup:check
```

Fix anything it reports, then:

```bash
npm run dev:full
```

- App: http://localhost:5190/#/sheet-live/overview  
- Login: http://localhost:5190/#/sheet-live/login  
- Log in with the user from `server/users.json`.

---

## Quick troubleshooting

| Problem | What to check |
|--------|----------------|
| “Invalid credentials” on login | `server/users.json` exists; username/password match; hash from `npm run hash-password`. |
| “Permission denied” / 403 on sheet | Sheet **Shared** with the **client_email** from the JSON; Sheets API **Enabled**. |
| “Could not read” credentials | Path in `.env` is correct; file really at `secrets/google-service-account.json`. |
| Login works but no data | `SHEET_RANGE` matches your tab name and cells (e.g. `Sheet1!A1:Z100`). |
| **“fetch failed”** or TLS errors in server logs | Often VPN/corporate TLS inspection. Prefer `NODE_EXTRA_CA_CERTS` to your org CA PEM. For **local dev only**, set `APPS_SCRIPT_ALLOW_INSECURE_TLS=1` in `.env`. |
| **“Google sign-in page instead of JSON”** | The Apps Script web app is not callable anonymously by the server. In **Deploy → Manage deployments**, set **Who has access** to **Anyone** (or **Anyone at your org** if policy allows server-side calls without a browser login). Or switch to **Sheets API + service account** (unset `APPS_SCRIPT_WEB_APP_URL`). |

---

## Why this can’t be fully automated

Creating the service account and downloading the key requires **your** Google login. Sharing the sheet requires **your** Sheet. Do not paste secrets into chat or commit them to git.

Everything in **Part B** and **Part C** is on your machine — use `setup:check` and the commands above.
