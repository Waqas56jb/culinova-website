// WhatsApp notification for new CULINOVA CARE registrations, sent through the
// official WhatsApp Business Platform (Meta Cloud API).
//
// Messages that a business starts must use a template approved by Meta, so this
// sends the template named in WHATSAPP_TEMPLATE with 8 body variables
// (see README: "WhatsApp notification").
//
// Required env:
//   WHATSAPP_TOKEN            permanent System User access token
//   WHATSAPP_PHONE_NUMBER_ID  sender number ID from WhatsApp Manager
//   CARE_WHATSAPP_TO          team number(s), e.g. 9665XXXXXXXX (comma-separated)
// Optional env:
//   WHATSAPP_TEMPLATE         default care_new_registration
//   WHATSAPP_TEMPLATE_LANG    default en
//   WHATSAPP_API_VERSION      default v21.0

const TIMEOUT_MS = 8000

function whatsappConfigured() {
  return Boolean(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID && recipients().length)
}

function recipients() {
  return String(process.env.CARE_WHATSAPP_TO || '')
    .split(',')
    .map((n) => n.replace(/\D/g, '').replace(/^00/, ''))
    .filter((n) => n.length >= 8)
}

// Template variables may not contain new lines, tabs or more than 4 spaces in a row.
function param(value, max = 200) {
  const s = String(value ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/ {2,}/g, ' ')
    .trim()
    .slice(0, max)
  return { type: 'text', text: s || '-' }
}

function campaignSource(record) {
  const utm = [record.utm_source, record.utm_medium, record.utm_campaign].filter(Boolean)
  if (utm.length) return utm.join(' / ')
  if (record.referrer) {
    try {
      return `Referral: ${new URL(record.referrer).hostname}`
    } catch {
      /* fall through */
    }
  }
  return 'Direct'
}

function templateParams(record, saved, receivedAt) {
  return [
    record.business_name,
    record.mobile,
    record.email,
    record.business_type,
    [record.city, record.district].filter(Boolean).join(' - '),
    campaignSource(record),
    `${receivedAt} (Riyadh)`,
    saved.id ? `#${saved.id}` : 'Not saved',
  ].map((v) => param(v))
}

async function sendOne(to, params) {
  const version = process.env.WHATSAPP_API_VERSION || 'v21.0'
  const url = `https://graph.facebook.com/${version}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to,
      type: 'template',
      template: {
        name: process.env.WHATSAPP_TEMPLATE || 'care_new_registration',
        language: { code: process.env.WHATSAPP_TEMPLATE_LANG || 'en' },
        components: [{ type: 'body', parameters: params }],
      },
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!res.ok) {
    const detail = await res.text().catch(() => '')
    throw new Error(`WhatsApp API ${res.status}: ${detail.slice(0, 500)}`)
  }
}

// Resolves when at least one team number received the message.
async function sendWhatsAppNotification(record, saved, receivedAt) {
  if (!whatsappConfigured()) throw new Error('WhatsApp is not configured')
  const params = templateParams(record, saved, receivedAt)
  const results = await Promise.allSettled(recipients().map((to) => sendOne(to, params)))
  results
    .filter((r) => r.status === 'rejected')
    .forEach((r) => console.error('[care] whatsapp failed', r.reason?.message || r.reason))
  if (!results.some((r) => r.status === 'fulfilled')) throw new Error('WhatsApp notification failed')
}

module.exports = { whatsappConfigured, sendWhatsAppNotification, campaignSource }
