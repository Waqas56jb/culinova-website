import { useEffect, useState } from 'react'
import CampaignOffer from './CampaignOffer'
import { adminFetch } from './api'

const LANGS = [
  { id: 'ar', name: 'Arabic', dir: 'rtl' },
  { id: 'en', name: 'English', dir: 'ltr' },
]
const FIELDS = [
  { key: 'label', name: 'Small label', max: 40 },
  { key: 'title', name: 'Offer title', max: 90, required: true },
  { key: 'subtitle', name: 'Short description', max: 200 },
  { key: 'submit', name: 'Form button text', max: 40, required: true },
]

// Edit, replace or switch off the campaign shown on the CARE page.
export default function CampaignEditor({ adminKey }) {
  const [draft, setDraft] = useState(null)
  const [status, setStatus] = useState('loading') // loading | idle | dirty | saving | saved
  const [error, setError] = useState('')

  useEffect(() => {
    adminFetch('admin/campaign', adminKey)
      .then((r) => r.json())
      .then((d) => {
        setDraft(d.campaign)
        setStatus('idle')
      })
      .catch((e) => setError(`Could not load the campaign: ${e.message}`))
  }, [adminKey])

  function change(next) {
    setDraft(next)
    setStatus('dirty')
  }

  async function save(e) {
    e.preventDefault()
    setStatus('saving')
    setError('')
    try {
      const res = await adminFetch('admin/campaign', adminKey, draft)
      setDraft((await res.json()).campaign)
      setStatus('saved')
    } catch (err) {
      setStatus('dirty')
      setError(
        err.message === 'validation'
          ? 'Not saved. Fill in the offer title and button text in both languages.'
          : `Not saved: ${err.message}`,
      )
    }
  }

  if (!draft) return <p className="mt-6 text-sm text-neutral-600">{error || 'Loading campaign…'}</p>

  return (
    <form onSubmit={save} className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
      <h2 className="text-lg font-bold">Promotional campaign</h2>
      <label className="mt-3 flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          className="mt-0.5 h-5 w-5 shrink-0 accent-[#a9801f]"
          checked={draft.active}
          onChange={(e) => change({ ...draft, active: e.target.checked })}
        />
        <span>
          <span className="block font-semibold">Show this campaign on the CARE page</span>
          <span className="block text-sm text-neutral-600">
            When this is off, the offer disappears and the form becomes a general “Request a Service” form.
          </span>
        </span>
      </label>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        {LANGS.map(({ id, name, dir }) => {
          const value = draft[id]
          const set = (key, v) => change({ ...draft, [id]: { ...value, [key]: v } })
          return (
            <fieldset key={id} className="min-w-0">
              <legend className="font-bold">{name}</legend>
              <div className="mt-3 grid gap-3">
                {FIELDS.map((f) => (
                  <label key={f.key} className="block">
                    <span className="care-label">
                      {f.name}
                      {f.required ? ' *' : ''}
                    </span>
                    <input
                      className="care-input"
                      dir={dir}
                      name={`${id}-${f.key}`}
                      value={value[f.key]}
                      maxLength={f.max}
                      required={f.required}
                      onChange={(e) => set(f.key, e.target.value)}
                    />
                  </label>
                ))}
                <label className="block">
                  <span className="care-label">What is included (one per line, up to 4)</span>
                  <textarea
                    className="care-input h-24 py-2.5"
                    dir={dir}
                    name={`${id}-includes`}
                    value={value.includes.join('\n')}
                    onChange={(e) => set('includes', e.target.value.split('\n').slice(0, 4))}
                  />
                </label>
              </div>
              <p className="care-label mt-5">Preview</p>
              <div
                dir={dir}
                lang={id}
                className={`overflow-hidden rounded-2xl border border-neutral-200 ${draft.active ? '' : 'opacity-40'}`}
              >
                <div className="care-offer-preview">
                  <CampaignOffer offer={{ ...value, includes: value.includes.filter((v) => v.trim()) }} />
                </div>
              </div>
            </fieldset>
          )
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" className="care-btn-primary px-8" disabled={status !== 'dirty'}>
          {status === 'saving' ? 'Saving…' : 'Save campaign'}
        </button>
        <p role="status" className="text-sm text-neutral-700">
          {status === 'saved' ? 'Saved. The CARE page shows the change within about a minute.' : ''}
          {status === 'dirty' && !error ? 'You have unsaved changes.' : ''}
        </p>
        {error ? <p className="care-error">{error}</p> : null}
      </div>
    </form>
  )
}
