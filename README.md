# Points Tracker – setup (about 15 minutes)

Your data stays in **your private Google Sheet**. GitHub Pages only holds the web pages (no data, no PINs, no password).

```
Members' phones ──► GitHub Pages (index.html / admin.html)
                         │  HTTPS
                         ▼
                 Google Apps Script (Code.gs)  ◄──►  Your Google Sheet
```

## 1. Put your workbook in Google Sheets
1. Upload `POINTS-2027.xlsx` to Google Drive → right-click → **Open with → Google Sheets**.
2. **File → Save as Google Sheets** (so it is a real Sheet, not an Excel copy).
3. Keep the tab names **POINTS** (shown to members as *Santha*), **BM** and **TRANS**, and keep the column headings as they are.
   If you ever rename a tab, change `PROGRAMS` / `TXN_SHEET` at the top of Code.gs to match.
4. Mobile numbers stored as numbers (534513906) are fine – the leading 0 is added back on screen and members can type it with or without 0.

## 2. Add the backend
1. In the Sheet: **Extensions → Apps Script**.
2. Delete the sample code, paste the whole of `apps-script/Code.gs`, click **Save**.
3. Left side **Project Settings (gear) → Script properties → Add property**
   - Property: `ADMIN_PASSWORD`  Value: *your admin password*
4. Go back to **Editor**, choose function **setup**, click **Run**, and allow the permissions.
   This creates a **PINS** sheet with a random 4-digit PIN for every mobile number and puts the *Balance CY* formula in each row.

## 3. Publish the backend
1. **Deploy → New deployment → Web app**
2. *Execute as*: **Me**  ·  *Who has access*: **Anyone** → **Deploy**
3. Copy the **Web app URL** (ends with `/exec`).

> If you later edit Code.gs you must do **Deploy → Manage deployments → Edit → New version** for the change to go live.

## 4. Publish the pages on GitHub
1. Open `config.js` and replace `PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE` with the URL.
2. Create a GitHub repository, upload `index.html`, `admin.html`, `style.css`, `config.js` **and the `fonts` folder** (calligraphy background).
3. Repo **Settings → Pages → Deploy from a branch → main / (root)**.
4. Pages are at
   - members: `https://<you>.github.io/<repo>/`
   - admin:   `https://<you>.github.io/<repo>/admin.html`

## 5. Daily use – Receive / Pay tab (admin page)
Pick the **Date** and **Category**:

| Category | What you do | Ledger (Transactions sheet) |
|---|---|---|
| **Santha** / **BM** | choose the member from the dropdown → only the **pending months** are shown (paid months are hidden) → tick one or many months → amount fills automatically (sum of the months) and can be edited | **Credit** row added |
| **Others** | points from unknown people: type the amount and a **description** (required) | **Credit** row added |
| **Mandalam** | tick the months you are paying (650 each, set in `MANDALAM_MONTHLY`) → amount fills automatically, editable | **Debit** row added |

- If last year's pending is still open, a **Last year** chip appears too; paying it updates *Collected LY*.
- If you type a smaller amount than the sum, months are filled in order and the last one is left part-paid; the next time only the remaining part is pending.
- Every save writes the member's month cell(s) **and** a row in `TRANS` (Date, Description, Type, Credit/Debit, running Balance, mobile in Remarks).
- **Members & PINs** tab: set PINs and correct mistakes (corrections do not create transactions). **Transactions** tab (admin page): last 40 entries of the TRANS sheet.
- Start of a new year: change `YEAR` in Code.gs, clear Jan–Dec, move unpaid balance into **Pending LY**, clear **Collected LY**, and clear the MANDALAM *Paid* column.

**Updating from the first version:** paste the new Code.gs, run **setup** once more (it creates the MANDALAM sheet and keeps existing PINs), then **Deploy → Manage deployments → Edit → New version**. Replace `admin.html` and `style.css` on GitHub.

**Opening balance:** the first `TRANS` row has `-` in the Balance column, which counts as 0. Type your real opening balance there (column G) so the running balance starts from it.

## How the numbers work
| Shown to member | Calculation |
|---|---|
| Yearly target | Points × 12 |
| Given so far | sum of Jan–Dec |
| Balance 2027 | Yearly target − given so far |
| Pending last year (left) | Pending LY − Collected LY |
| **Total balance to give** | Balance 2027 + pending last year (left), across SANTHA and BM |

A member in both sheets (same mobile number) logs in once and sees both.

## Security notes
- A member only receives their own rows. Mobile numbers and PINs are never in the web pages.
- 5 wrong PINs for a number (or 5 wrong admin passwords) locks it for 15 minutes.
- PINs are 4 digits – fine for this purpose, but don't use the same PIN as a bank PIN. The admin password is only in Script properties.
- Keep the Google Sheet itself private (do not share it with members).
