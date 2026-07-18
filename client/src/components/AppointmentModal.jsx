import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function AppointmentModal({ open, onClose }) {
  const { t } = useLanguage()
  const a = t.appointment
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (!open) setSent(false)
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close overlay"
        className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-mist px-6 py-4">
          <h3 className="font-display text-xl font-bold text-ink">{a.title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-steel transition hover:bg-mist hover:text-ink"
            aria-label={a.close}
          >
            <X size={20} />
          </button>
        </div>

        {sent ? (
          <div className="px-6 py-12 text-center">
            <p className="text-lg text-ink">{a.success}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-lg bg-ink px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-soft"
            >
              {a.close}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 px-6 py-6">
            <Field label={a.name} name="name" required />
            <Field label={a.phone} name="phone" type="tel" required />
            <Field label={a.email} name="email" type="email" required />
            <Field label={a.requirements} name="requirements" as="textarea" />
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink">{a.file}</label>
              <input
                type="file"
                name="file"
                className="block w-full text-sm text-steel file:me-3 file:rounded-lg file:border-0 file:bg-mist file:px-3 file:py-2 file:text-sm file:font-medium file:text-ink"
              />
            </div>
            <Field label={a.notes} name="notes" as="textarea" />
            <button
              type="submit"
              className="w-full rounded-lg bg-copper px-6 py-3 text-sm font-semibold text-white transition hover:bg-copper-dark"
            >
              {a.submit}
            </button>
          </form>
        )}
      </div>
    </div>,
    document.body,
  )
}

function Field({ label, name, type = 'text', as, required }) {
  const cls =
    'w-full rounded-lg border border-mist bg-snow px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-copper focus:ring-2 focus:ring-copper/20'

  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea id={name} name={name} rows={3} className={cls} required={required} />
      ) : (
        <input id={name} name={name} type={type} className={cls} required={required} />
      )}
    </div>
  )
}
