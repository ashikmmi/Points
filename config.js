// Paste the Web App URL you get from Apps Script > Deploy > New deployment
const API_URL = "PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE";
const APP_TITLE = "Points Tracker";

async function api(action, payload) {
  const res = await fetch(API_URL, {
    method: "POST",
    // text/plain avoids a CORS preflight, which Apps Script cannot answer
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(Object.assign({ action: action }, payload || {})),
  });
  return res.json();
}

const fmt = (n) => Number(n || 0).toLocaleString("en-IN");
