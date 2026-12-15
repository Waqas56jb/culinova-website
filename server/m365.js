// Send mail through Microsoft 365 (Microsoft Graph, app-only / client credentials).
//
// Env: M365_TENANT_ID, M365_CLIENT_ID, M365_CLIENT_SECRET.
// The app's access is limited to one mailbox (Exchange Application RBAC scope), so every
// message is sent from that mailbox: M365_SENDER, else the address in MAIL_FROM
// (care@culinova.sa). The display name from each caller's `from` is kept.

const TIMEOUT_MS = 10000
let cached = null // { token, expiresAt }

function m365Configured() {
  return Boolean(process.env.M365_TENANT_ID && process.env.M365_CLIENT_ID && process.env.M365_CLIENT_SECRET)
}

async function getToken() {
  if (cached && cached.expiresAt > Date.now() + 60_000) return cached.token
  const res = await fetch(
    `https://login.microsoftonline.com/${encodeURIComponent(process.env.M365_TENANT_ID)}/oauth2/v2.0/token`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: process.env.M365_CLIENT_ID,
        client_secret: process.env.M365_CLIENT_SECRET,
        scope: 'https://graph.microsoft.com/.default',
        grant_type: 'client_credentials',
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    },
  )
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.access_token) {
    throw new Error(`M365 token error ${res.status}: ${data.error_description || data.error || 'unknown'}`)
  }
  cached = { token: data.access_token, expiresAt: Date.now() + (Number(data.expires_in) || 3600) * 1000 }
  return cached.token
}

// "Name <a@b.com>" -> { name, address }
function parseAddress(value) {
  const s = String(value || '').trim()
  const m = s.match(/^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/)
  return m ? { name: m[1].trim(), address: m[2].trim() } : { name: '', address: s }
}

function recipients(value) {
  return (Array.isArray(value) ? value : String(value || '').split(','))
    .map((v) => parseAddress(v))
    .filter((a) => a.address)
    .map((a) => ({ emailAddress: a.name ? { name: a.name, address: a.address } : { address: a.address } }))
}

function toGraphAttachment(a) {
  const content = Buffer.isBuffer(a.content)
    ? a.content.toString('base64')
    : Buffer.from(String(a.content || ''), a.encoding || 'utf8').toString('base64')
  return {
    '@odata.type': '#microsoft.graph.fileAttachment',
    name: a.filename || 'attachment',
    contentType: a.contentType || 'application/octet-stream',
    contentBytes: content,
    ...(a.cid ? { isInline: true, contentId: a.cid } : {}),
  }
}

function senderMailbox() {
  return parseAddress(process.env.M365_SENDER || process.env.MAIL_FROM).address
}

// Same shape as a nodemailer transporter, so callers don't change.
const graphTransport = {
  async sendMail(mail) {
    const mailbox = senderMailbox()
    if (!mailbox) throw new Error('M365: set M365_SENDER or MAIL_FROM to the allowed mailbox')
    const from = { name: parseAddress(mail.from).name, address: mailbox }
    const message = {
      subject: mail.subject || '',
      body: mail.html ? { contentType: 'HTML', content: mail.html } : { contentType: 'Text', content: mail.text || '' },
      from: { emailAddress: from.name ? from : { address: from.address } },
      toRecipients: recipients(mail.to),
      ...(mail.cc ? { ccRecipients: recipients(mail.cc) } : {}),
      ...(mail.replyTo ? { replyTo: recipients(mail.replyTo) } : {}),
      ...(mail.attachments?.length ? { attachments: mail.attachments.map(toGraphAttachment) } : {}),
    }
    const token = await getToken()
    const res = await fetch(
      `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(mailbox)}/sendMail`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, saveToSentItems: true }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      },
    )
    if (res.status !== 202) {
      const detail = await res.text().catch(() => '')
      throw new Error(`M365 sendMail ${res.status}: ${detail.slice(0, 500)}`)
    }
    return { messageId: res.headers.get('request-id') || 'graph' }
  },
}

module.exports = { m365Configured, graphTransport, parseAddress, senderMailbox }
