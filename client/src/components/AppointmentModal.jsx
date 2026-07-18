import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarCheck, CheckCircle2, Paperclip, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { fileToAttachment, sendLead } from '../lib/sendLead'

export default function AppointmentModal({ open, onClose }) {
  const { t } = useLanguage()
  const a = t.appointment
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [fileName, setFileName] = useState('')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) {
      setSent(false)
      setSending(false)
      setError('')
      setFileName('')
    }
    if (!mounted) return undefined
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open, mounted])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSending(true)

    const form = e.currentTarget
    const data = new FormData(form)
    const file = data.get('file')

    try {
      const attachment = await fileToAttachment(file instanceof File ? file : null)
      await sendLead({
        type: 'appointment',
        name: String(data.get('name') || '').trim(),
        phone: String(data.get('phone') || '').trim(),
        email: String(data.get('email') || '').trim(),
        requirements: String(data.get('requirements') || '').trim(),
        notes: String(data.get('notes') || '').trim(),
        fileName: attachment?.filename || fileName || '',
        attachment,
      })
      setSent(true)
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setSending(false)
    }
  }

  if (!mounted) return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-4 md:p-6">
          <motion.button
            type="button"
            aria-label="Close overlay"
            className="absolute inset-0 bg-ink/60 backdrop-blur-[6px]"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="appointment-title"
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.98 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="relative z-10 flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[1.75rem] bg-white shadow-[0_24px_80px_rgba(12,18,25,0.28)] sm:max-h-[min(90svh,720px)] sm:rounded-[1.75rem]"
          >
            <div className="h-1 w-full shrink-0 bg-gradient-to-r from-copper via-copper-light to-copper" />

            <div className="flex justify-center pt-3 sm:hidden">
              <span className="h-1 w-10 rounded-full bg-mist" />
            </div>

            <div className="grid min-h-0 flex-1 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative hidden overflow-hidden bg-ink lg:flex lg:flex-col lg:justify-between lg:p-8">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(184,115,51,0.35),transparent_55%)]" />
                <div className="relative">
                  <img
                    src="/culinova-logo.png"
                    alt={t.brand}
                    className="h-10 w-auto rounded-md bg-white/95 object-contain p-1"
                  />
                  <h2
                    id="appointment-title"
                    className="mt-8 font-hero text-3xl font-bold leading-tight tracking-tight text-white"
                  >
                    {a.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{t.cta.body}</p>
                </div>
                <div className="relative mt-10 space-y-3 text-sm text-white/70">
                  <p className="flex items-center gap-2">
                    <CalendarCheck size={16} className="text-copper-light" />
                    <span dir="ltr" style={{ unicodeBidi: 'isolate' }}>
                      {t.contact.phone}
                    </span>
                  </p>
                  <p>{t.contact.email}</p>
                </div>
              </div>

              <div className="flex min-h-0 flex-col">
                <div className="flex shrink-0 items-center justify-between gap-3 border-b border-mist px-4 py-3.5 sm:px-6 sm:py-4 lg:px-7">
                  <div className="min-w-0 lg:hidden">
                    <p className="truncate font-hero text-lg font-bold tracking-tight text-ink">
                      {a.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-steel">{t.tagline}</p>
                  </div>
                  <p className="hidden font-hero text-lg font-bold text-ink lg:block">{a.title}</p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-mist text-steel transition hover:border-ink/15 hover:bg-snow hover:text-ink"
                    aria-label={a.close}
                  >
                    <X size={18} />
                  </button>
                </div>

                {sent ? (
                  <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center sm:px-8">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-copper/10 text-copper">
                      <CheckCircle2 size={28} />
                    </span>
                    <p className="mt-5 font-hero text-xl font-semibold text-ink">{a.success}</p>
                    <button
                      type="button"
                      onClick={onClose}
                      className="mt-8 rounded-full bg-ink px-8 py-3 text-sm font-semibold text-white transition hover:bg-ink-soft"
                    >
                      {a.close}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
                    <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4 sm:space-y-5 sm:px-6 sm:py-5 lg:px-7">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label={a.name} name="name" required autoFocus />
                        <Field label={a.phone} name="phone" type="tel" required />
                      </div>
                      <Field label={a.email} name="email" type="email" required />
                      <Field label={a.requirements} name="requirements" as="textarea" rows={3} />

                      <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-steel">
                          {a.file}
                        </label>
                        <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-mist bg-snow px-4 py-5 text-center transition hover:border-copper/40 hover:bg-white sm:py-6">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-copper shadow-sm">
                            <Paperclip size={18} />
                          </span>
                          <span className="text-sm font-medium text-ink">{fileName || a.file}</span>
                          <span className="text-xs text-steel-light">PDF, DOC, JPG</span>
                          <input
                            type="file"
                            name="file"
                            className="sr-only"
                            onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
                          />
                        </label>
                      </div>

                      <Field label={a.notes} name="notes" as="textarea" rows={2} />
                      {error && <p className="text-sm text-red-600">{error}</p>}
                    </div>

                    <div className="shrink-0 border-t border-mist bg-white/95 px-4 py-3.5 backdrop-blur-sm sm:px-6 sm:py-4 lg:px-7 pb-[max(0.875rem,env(safe-area-inset-bottom))]">
                      <button
                        type="submit"
                        disabled={sending}
                        className="w-full rounded-full bg-copper px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(184,115,51,0.28)] transition hover:bg-copper-dark active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {sending ? 'Sending…' : a.submit}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

function Field({ label, name, type = 'text', as, required, rows = 3, autoFocus }) {
  const cls =
    'w-full rounded-xl border border-mist bg-snow px-3.5 py-3 text-sm text-ink outline-none transition placeholder:text-steel-light focus:border-copper focus:bg-white focus:ring-4 focus:ring-copper/10'

  return (
    <div className="min-w-0">
      <label htmlFor={name} className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-steel">
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          rows={rows}
          className={`${cls} resize-none`}
          required={required}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          className={cls}
          required={required}
          autoFocus={autoFocus}
          dir={type === 'tel' ? 'ltr' : undefined}
        />
      )}
    </div>
  )
}
