# Apps Script → dashboard

When `APPS_SCRIPT_WEB_APP_URL` is set in `.env`, the API reads the sheet through your **Apps Script web app** instead of the Google Sheets API / service account.

## Script code

Copy `apps-script/Code.gs` into **Extensions → Apps Script** for the spreadsheet. Fix any **red syntax errors** in the editor (e.g. no trailing comma after the only argument to `.setMimeType`) before deploying.

## Script properties

**Project Settings → Script properties:** `DASHBOARD_SECRET` = same string as **`APPS_SCRIPT_SECRET`** in `.env`.

## Deploy

**Deploy → New deployment → Web app**

- **Execute as:** Me  
- **Who has access:** The **Node server has no Google login cookie**. It must be **Anyone** or **Anyone at your domain** (not “Only you”), or the server will receive a Google sign-in HTML page instead of JSON. If IT blocks “Anyone”, use the **Google Sheets API + service account** path instead (leave `APPS_SCRIPT_WEB_APP_URL` unset).

Copy the **`/exec`** URL into **`APPS_SCRIPT_WEB_APP_URL`**.

## After code changes

**Manage deployments → Edit → New version → Deploy.**
