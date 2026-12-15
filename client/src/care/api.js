export const API_BASE = (import.meta.env.VITE_API_URL ?? 'https://culinova-website-server.vercel.app').replace(
  /\/$/,
  '',
)

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']
const STORAGE_KEY = 'culinova-care-attribution'

// Remember the first campaign source of this visit, even after the URL changes.
export function captureAttribution() {
  try {
    const params = new URLSearchParams(window.location.search)
    const utm = {}
    for (const k of UTM_KEYS) {
      const v = params.get(k)
      if (v) utm[k] = v.slice(0, 150)
    }
    const existing = sessionStorage.getItem(STORAGE_KEY)
    if (existing && !Object.keys(utm).length) return
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ utm, referrer: document.referrer || '', landingUrl: window.location.href }),
    )
  } catch {
    /* storage blocked */
  }
}

export function getAttribution() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || 'null')
    if (saved) return saved
  } catch {
    /* ignore */
  }
  return { utm: {}, referrer: document.referrer || '', landingUrl: window.location.href }
}

export async function registerCare(payload) {
  let res
  try {
    res = await fetch(`${API_BASE}/api/care/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch {
    const err = new Error('network')
    err.network = true
    throw err
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.ok) {
    const err = new Error(data.error || 'server')
    err.fields = data.fields
    throw err
  }
  return data
}

// The active campaign, or null when there is none. Also null when it cannot be loaded:
// the page then shows the general form rather than an offer that may have ended.
export async function fetchCampaign() {
  try {
    const res = await fetch(`${API_BASE}/api/care/campaign`, { signal: AbortSignal.timeout(8000) })
    return res.ok ? (await res.json()).campaign : null
  } catch {
    return null
  }
}

// GET, or POST when a body is given.
export async function adminFetch(path, key, body) {
  const res = await fetch(`${API_BASE}/api/care/${path}`, {
    headers: { 'X-Admin-Key': key, ...(body ? { 'Content-Type': 'application/json' } : {}) },
    ...(body ? { method: 'POST', body: JSON.stringify(body) } : {}),
  })
  if (res.status === 401) throw new Error('unauthorized')
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.error || `HTTP ${res.status}`)
  }
  return res
}
