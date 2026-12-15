import { useEffect, useState } from 'react'
import CampaignEditor from './CampaignEditor'
import { adminFetch } from './api'

const KEY = 'culinova-care-admin-key'

export default function CareAdmin() {
  const [key, setKey] = useState(() => sessionStorage.getItem(KEY) || '')
  const [input, setInput] = useState('')
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    document.documentElement.lang = 'en'
    document.documentElement.dir = 'ltr'
    document.title = 'CULINOVA CARE · Admin'
  }, [])

  useEffect(() => {
    if (!key) return
    setBusy(true)
    adminFetch('registrations', key)
      .then((r) => r.json())
      .then((d) => {
        setData(d)
        setError('')
        sessionStorage.setItem(KEY, key)
      })
      .catch((e) => {
        setError(e.message === 'unauthorized' ? 'Wrong admin key.' : `Could not load: ${e.message}`)
        if (e.message === 'unauthorized') {
          sessionStorage.removeItem(KEY)
          setKey('')
        }
      })
      .finally(() => setBusy(false))
  }, [key])

  async function download() {
    setBusy(true)
    try {
      const res = await adminFetch('registrations.xlsx', key)
      const blob = await res.blob()
      const name =
        /filename="([^"]+)"/.exec(res.headers.get('content-disposition') || '')?.[1] ||
        'culinova-care-registrations.xlsx'
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = name
      a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      setError(`Export failed: ${e.message}`)
    } finally {
      setBusy(false)
    }
  }

  if (!key) {
    return (
      <div className="grid min-h-svh place-items-center bg-neutral-50 p-4">
        <form
          className="care-card w-full max-w-sm"
          onSubmit={(e) => {
            e.preventDefault()
            setKey(input.trim())
          }}
        >
          <img src="/care/culinova-care-logo.jpg" alt="CULINOVA CARE" className="mx-auto h-16 w-auto" />
          <h1 className="mt-4 text-center text-lg font-bold">CULINOVA CARE admin</h1>
          <label htmlFor="admin-key" className="care-label mt-4">
            Admin key
          </label>
          <input
            id="admin-key"
            type="password"
            className="care-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            autoFocus
          />
          {error ? <p className="care-error">{error}</p> : null}
          <button className="care-btn-primary mt-4 w-full" type="submit">
            Open
          </button>
        </form>
      </div>
    )
  }

  const rows = data?.rows || []
  return (
    <div className="min-h-svh bg-neutral-50 p-4 sm:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <img src="/care/culinova-care-logo.jpg" alt="CULINOVA CARE" className="h-12 w-auto" />
            <div>
              <h1 className="text-xl font-bold">CULINOVA CARE admin</h1>
              <p className="text-sm text-neutral-500">
                {busy ? 'Loading…' : `${rows.length} registrations`}
                {data?.storage === 'none' ? ' · WARNING: no database configured (set DATABASE_URL)' : ''}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="care-btn-primary px-5" onClick={download} disabled={busy || !rows.length}>
              Download Excel
            </button>
            <button
              className="rounded-xl border border-neutral-300 px-4 text-sm font-semibold"
              onClick={() => {
                sessionStorage.removeItem(KEY)
                setKey('')
                setData(null)
              }}
            >
              Sign out
            </button>
          </div>
        </div>
        {error ? <p className="care-error mt-3">{error}</p> : null}

        {data ? <CampaignEditor adminKey={key} /> : null}

        <h2 className="mt-10 text-lg font-bold">Registrations</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-neutral-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-black text-xs tracking-wide text-[#e3c063] uppercase">
              <tr>
                {['#', 'Date (Riyadh)', 'Business', 'Mobile', 'Email', 'Type', 'City', 'District', 'Offer', 'Source', 'UTM campaign'].map(
                  (h) => (
                    <th key={h} className="px-3 py-3 whitespace-nowrap">
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-neutral-100 align-top">
                  <td className="px-3 py-2.5 text-neutral-400">{r.id}</td>
                  <td className="px-3 py-2.5 whitespace-nowrap">{r.created_at_riyadh}</td>
                  <td className="px-3 py-2.5">{r.business_name}</td>
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <a href={`https://wa.me/${String(r.mobile).replace('+', '')}`} className="underline" target="_blank" rel="noopener">
                      {r.mobile}
                    </a>
                  </td>
                  <td className="px-3 py-2.5">{r.email}</td>
                  <td className="px-3 py-2.5">{r.business_type}</td>
                  <td className="px-3 py-2.5">{r.city}</td>
                  <td className="px-3 py-2.5">{r.district}</td>
                  <td className="px-3 py-2.5">{r.campaign}</td>
                  <td className="px-3 py-2.5">{[r.utm_source, r.utm_medium].filter(Boolean).join(' / ')}</td>
                  <td className="px-3 py-2.5">{r.utm_campaign}</td>
                </tr>
              ))}
              {!rows.length && !busy ? (
                <tr>
                  <td colSpan={11} className="px-3 py-10 text-center text-neutral-500">
                    No registrations yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
