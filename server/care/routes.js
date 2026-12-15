const crypto = require('crypto')
const express = require('express')
const { getTransporter, mailConfigured, buildEmail, escapeHtml, textValue, phoneValue, emailValue } = require('../mail')
const { storageMode, saveRegistration, markNotified, listRegistrations } = require('./store')
const { whatsappConfigured, sendWhatsAppNotification, campaignSource } = require('./whatsapp')
const { buildWorkbook, riyadhTime, withRiyadhTime } = require('./export')
const { getCampaign, saveCampaign, parseCampaign } = require('./campaign')

const router = express.Router()

const BUSINESS_TYPES = [
  'Restaurant',
  'Coffee Shop',
  'Bakery',
  'Hotel',
  'Hospital',
  'Central Kitchen',
  'Catering Company',
  'Cloud Kitchen',
  'Commercial Laundry',
  'Other',
]

// Cities open for booking. Add a city here (and in client/src/care/data/cities.js) to open it.
const CITIES = ['Riyadh']

// Stored instead of an offer name while no campaign is active.
const GENERAL_REQUEST = 'General request'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function clean(value, max = 200) {
  if (value === undefined || value === null) return null
  const s = String(value).replace(/[\u0000-\u001f\u007f]/g, ' ').trim()
  return s ? s.slice(0, max) : null
}

// Accepts 05XXXXXXXX, 5XXXXXXXX, +9665XXXXXXXX, 009665XXXXXXXX (Arabic digits too).
function normalizeSaudiMobile(value) {
  if (!value) return null
  let digits = String(value)
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/\D/g, '')
  if (digits.startsWith('00966')) digits = digits.slice(5)
  else if (digits.startsWith('966')) digits = digits.slice(3)
  if (digits.startsWith('0')) digits = digits.slice(1)
  return /^5\d{8}$/.test(digits) ? `+966${digits}` : null
}

function validate(body) {
  const errors = {}
  const mobile = normalizeSaudiMobile(body.mobile)
  const email = clean(body.email, 254)?.toLowerCase() || null
  const businessType = clean(body.businessType, 60)
  const city = clean(body.city, 60) || 'Riyadh'

  if (!mobile) errors.mobile = 'invalid'
  if (!email || !EMAIL_RE.test(email)) errors.email = 'invalid'
  if (businessType && !BUSINESS_TYPES.includes(businessType)) errors.businessType = 'invalid'
  if (!CITIES.includes(city)) errors.city = 'invalid'
  if (body.consent !== true) errors.consent = 'required'

  const utm = body.utm && typeof body.utm === 'object' ? body.utm : {}

  return {
    errors,
    record: {
      business_name: clean(body.businessName, 150),
      mobile,
      email,
      business_type: businessType,
      city,
      district: clean(body.district, 120),
      lang: body.lang === 'ar' ? 'ar' : 'en',
      consent: body.consent === true,
      utm_source: clean(utm.utm_source, 150),
      utm_medium: clean(utm.utm_medium, 150),
      utm_campaign: clean(utm.utm_campaign, 150),
      utm_term: clean(utm.utm_term, 150),
      utm_content: clean(utm.utm_content, 150),
      referrer: clean(body.referrer, 500),
      landing_url: clean(body.landingUrl, 1000),
      user_agent: null,
    },
  }
}

async function sendNotification(record, saved) {
  const to = process.env.CARE_MAIL_TO || 'care@culinova.sa'
  const from = process.env.CARE_MAIL_FROM || process.env.MAIL_FROM || 'CULINOVA CARE <it@culinova.sa>'
  const receivedAt = riyadhTime(saved.created_at)
  const utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']
    .filter((k) => record[k])
    .map((k) => `${k.replace('utm_', '')}: ${record[k]}`)
    .join(' · ')

  const fields = [
    ['Business name', textValue(record.business_name)],
    ['Mobile', phoneValue(record.mobile)],
    ['WhatsApp', `<a href="https://wa.me/${escapeHtml(record.mobile.replace('+', ''))}" style="color:#0c1219;">Open chat</a>`],
    ['Email', emailValue(record.email)],
    ['Business type', textValue(record.business_type)],
    ['City', textValue(record.city)],
    ['District', textValue(record.district)],
    ['Offer', textValue(record.campaign)],
    ['Campaign source', textValue(campaignSource(record))],
    ['Campaign (UTM)', textValue(utm)],
    ['Page language', record.lang === 'ar' ? 'Arabic' : 'English'],
    ['Registration ID', saved.id ? `#${escapeHtml(saved.id)}` : 'Not saved — see server logs'],
  ]

  const html = buildEmail({
    badge: 'CULINOVA CARE',
    title: 'New customer request',
    intro: 'A customer sent a request on culinova.sa/care. Please contact them.',
    fields,
    footerNote: `Received ${receivedAt} (Riyadh time)`,
  })

  const text = [
    'New CULINOVA CARE customer request',
    ...fields
      .filter(([k]) => k !== 'WhatsApp')
      .map(([k, v]) => `${k}: ${String(v || '').replace(/<[^>]+>/g, '')}`),
    `Received: ${receivedAt} (Riyadh time)`,
  ].join('\n')

  await getTransporter().sendMail({
    from,
    to,
    replyTo: record.email,
    subject: `New CARE request · ${record.business_name || record.mobile}${record.district ? ` · ${record.district}` : ''}`,
    html,
    text,
  })
}

router.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'culinova-care',
    storage: storageMode(),
    exportEnabled: Boolean(process.env.CARE_ADMIN_KEY),
    mailConfigured: mailConfigured(),
    mailProvider: require('../m365').m365Configured() ? 'microsoft365' : 'smtp',
    whatsappConfigured: whatsappConfigured(),
  })
})

router.post('/register', async (req, res) => {
  const body = req.body || {}

  // Honeypot: real visitors never fill this hidden field.
  if (body.website) return res.json({ ok: true })

  const { errors, record } = validate(body)
  if (Object.keys(errors).length) {
    return res.status(400).json({ ok: false, error: 'validation', fields: errors })
  }
  record.user_agent = clean(req.get('user-agent'), 400)
  try {
    const campaign = await getCampaign()
    record.campaign = campaign.active ? campaign.en.title : GENERAL_REQUEST
  } catch (err) {
    console.error('[care] campaign lookup failed', err)
  }

  // Save first, then notify (email + WhatsApp in parallel). Notification failures never
  // undo the save, and the request succeeds if the lead was recorded anywhere.
  let saved = null
  try {
    saved = await saveRegistration(record)
  } catch (err) {
    console.error('[care] save failed', err)
  }

  const meta = saved || { id: null, created_at: new Date().toISOString() }
  const [mail, wa] = await Promise.allSettled([
    sendNotification(record, meta),
    whatsappConfigured()
      ? sendWhatsAppNotification(record, meta, riyadhTime(meta.created_at))
      : Promise.reject(new Error('not configured')),
  ])
  const emailed = mail.status === 'fulfilled'
  const whatsapped = wa.status === 'fulfilled'
  if (!emailed) console.error('[care] email failed', mail.reason)
  if (!whatsapped && whatsappConfigured()) console.error('[care] whatsapp failed', wa.reason?.message || wa.reason)

  if (saved && (emailed || whatsapped)) {
    await markNotified(saved.id, { email: emailed, whatsapp: whatsapped }).catch((err) =>
      console.error('[care] mark notified failed', err),
    )
  }

  if (!saved && !emailed && !whatsapped) {
    console.error('[care] LEAD NOT RECORDED', JSON.stringify(record))
    return res.status(500).json({ ok: false, error: 'server' })
  }
  return res.json({ ok: true, id: saved?.id || null })
})

// The active campaign for the page, or null when there is none.
router.get('/campaign', async (_req, res) => {
  try {
    const campaign = await getCampaign()
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=15, stale-while-revalidate=45')
    res.json({ ok: true, campaign: campaign.active ? campaign : null })
  } catch (err) {
    console.error('[care] campaign failed', err)
    res.setHeader('Cache-Control', 'no-store')
    res.status(500).json({ ok: false, error: 'server' })
  }
})

/* ---------------- Admin ---------------- */

function requireAdmin(req, res, next) {
  const expected = process.env.CARE_ADMIN_KEY
  if (!expected) return res.status(503).json({ ok: false, error: 'CARE_ADMIN_KEY is not configured' })
  const given = String(req.get('x-admin-key') || '')
  const a = crypto.createHash('sha256').update(given).digest()
  const b = crypto.createHash('sha256').update(expected).digest()
  if (!crypto.timingSafeEqual(a, b)) return res.status(401).json({ ok: false, error: 'unauthorized' })
  return next()
}

router.get('/admin/campaign', requireAdmin, async (_req, res) => {
  try {
    res.setHeader('Cache-Control', 'no-store')
    res.json({ ok: true, campaign: await getCampaign() })
  } catch (err) {
    console.error('[care] campaign failed', err)
    res.status(500).json({ ok: false, error: 'server' })
  }
})

router.post('/admin/campaign', requireAdmin, async (req, res) => {
  const { campaign, missing } = parseCampaign(req.body)
  if (missing) return res.status(400).json({ ok: false, error: 'validation', missing })
  try {
    return res.json({ ok: true, campaign: await saveCampaign(campaign) })
  } catch (err) {
    console.error('[care] campaign save failed', err)
    return res.status(500).json({ ok: false, error: 'server' })
  }
})

router.get('/registrations', requireAdmin, async (_req, res) => {
  try {
    const rows = await listRegistrations()
    res.json({ ok: true, storage: storageMode(), count: rows.length, rows: withRiyadhTime(rows) })
  } catch (err) {
    console.error('[care] list failed', err)
    res.status(500).json({ ok: false, error: 'server' })
  }
})

router.get('/registrations.xlsx', requireAdmin, async (_req, res) => {
  try {
    const rows = await listRegistrations()
    const buffer = await buildWorkbook(rows)
    const stamp = riyadhTime(new Date().toISOString()).slice(0, 10)
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    res.setHeader('Content-Disposition', `attachment; filename="culinova-care-registrations-${stamp}.xlsx"`)
    res.setHeader('Cache-Control', 'no-store')
    res.send(Buffer.from(buffer))
  } catch (err) {
    console.error('[care] export failed', err)
    res.status(500).json({ ok: false, error: 'server' })
  }
})

module.exports = { router, normalizeSaudiMobile }
