const nodemailer = require('nodemailer')
const path = require('path')
const { m365Configured, graphTransport } = require('./m365')

function mailConfigured() {
  return m365Configured() || Boolean(process.env.SMTP_PASS)
}

// Microsoft 365 (Graph) when M365_* is set, otherwise SMTP.
function getTransporter() {
  if (m365Configured()) return graphTransport

  const host = process.env.SMTP_HOST || 'mail.culinova.sa'
  const port = Number(process.env.SMTP_PORT || 465)
  const secure = String(process.env.SMTP_SECURE ?? 'true') !== 'false'
  const user = process.env.SMTP_USER || 'it@culinova.sa'
  const pass = process.env.SMTP_PASS

  if (!pass) {
    throw new Error('SMTP_PASS is not configured')
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    tls: {
      rejectUnauthorized: false,
    },
  })
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function isImageFile(filename = '', contentType = '') {
  const type = String(contentType).toLowerCase()
  if (type.startsWith('image/')) return true
  const ext = path.extname(filename).toLowerCase()
  return ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.bmp', '.svg'].includes(ext)
}

function guessContentType(filename = '', contentType = '') {
  if (contentType) return contentType
  const ext = path.extname(filename).toLowerCase()
  const map = {
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.bmp': 'image/bmp',
    '.svg': 'image/svg+xml',
    '.pdf': 'application/pdf',
    '.doc': 'application/msword',
    '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  }
  return map[ext] || 'application/octet-stream'
}

function row(label, valueHtml) {
  if (!valueHtml) return ''
  return `
    <tr>
      <td style="padding:14px 0;border-bottom:1px solid #e8ecef;width:150px;vertical-align:top;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#b87333;font-weight:700;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:14px 0;border-bottom:1px solid #e8ecef;font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#0c1219;line-height:1.55;">
        ${valueHtml}
      </td>
    </tr>`
}

function buildEmail({ badge, title, intro, fields, attachmentBlock, footerNote }) {
  const rows = fields.map(([label, valueHtml]) => row(label, valueHtml)).join('')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background:#eef1f4;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#eef1f4;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:680px;background:#ffffff;border-radius:18px;overflow:hidden;box-shadow:0 16px 48px rgba(12,18,25,0.1);">
          <tr>
            <td style="height:5px;background:linear-gradient(90deg,#8f5a28,#b87333,#d4a574,#b87333);"></td>
          </tr>
          <tr>
            <td style="padding:28px 32px 20px;background:#0c1219;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <p style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:#d4a574;font-weight:700;">
                      ${escapeHtml(badge)}
                    </p>
                    <h1 style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:24px;line-height:1.3;color:#ffffff;font-weight:700;">
                      ${escapeHtml(title)}
                    </h1>
                    <p style="margin:12px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.65;color:rgba(255,255,255,0.68);">
                      ${escapeHtml(intro)}
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 32px 10px;">
              <p style="margin:18px 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:0.16em;text-transform:uppercase;color:#7a8b9a;font-weight:700;">
                Customer details
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                ${rows}
              </table>
            </td>
          </tr>
          ${attachmentBlock || ''}
          <tr>
            <td style="padding:8px 32px 24px;">
              <p style="margin:8px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#7a8b9a;">
                ${escapeHtml(footerNote)}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 32px;background:#f6f8fa;border-top:1px solid #e8ecef;">
              <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#7a8b9a;line-height:1.5;">
                <strong style="color:#0c1219;">CULINOVA</strong> · it@culinova.sa · Automated website notification<br />
                Please reply directly to this email to contact the customer.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function textValue(value) {
  if (!value) return ''
  return escapeHtml(value)
}

function phoneValue(value) {
  if (!value) return ''
  return `<span dir="ltr" style="unicode-bidi:isolate;direction:ltr;">${escapeHtml(value)}</span>`
}

function emailValue(value) {
  if (!value) return ''
  return `<a href="mailto:${escapeHtml(value)}" style="color:#0c1219;text-decoration:none;">${escapeHtml(value)}</a>`
}

async function sendLeadEmail(payload) {
  const transporter = getTransporter()
  const to = process.env.MAIL_TO || 'it@culinova.sa'
  const from = process.env.MAIL_FROM || 'CULINOVA Website <it@culinova.sa>'
  const type = payload.type === 'appointment' ? 'appointment' : 'contact'
  const isAppointment = type === 'appointment'

  const subject = isAppointment
    ? `New Appointment · ${payload.name || 'Customer'}`
    : `New Contact Inquiry · ${payload.subject || payload.firstName || 'Website'}`

  const fields = isAppointment
    ? [
        ['Name', textValue(payload.name)],
        ['Phone', phoneValue(payload.phone)],
        ['Email', emailValue(payload.email)],
        ['Requirements', textValue(payload.requirements)],
        ['Notes', textValue(payload.notes)],
      ]
    : [
        ['First name', textValue(payload.firstName)],
        ['Phone', phoneValue(payload.phone)],
        ['Email', emailValue(payload.email)],
        ['Company', textValue(payload.company)],
        ['Subject', textValue(payload.subject)],
        ['Message', textValue(payload.message)],
      ]

  const attachments = []
  let attachmentBlock = ''

  if (payload.attachment?.content && payload.attachment?.filename) {
    const filename = payload.attachment.filename
    const contentType = guessContentType(filename, payload.attachment.contentType || payload.attachment.type)
    const image = isImageFile(filename, contentType)
    const cid = 'culinova-upload@culinova'

    // Always attach the file so it can be downloaded from the email
    attachments.push({
      filename,
      content: payload.attachment.content,
      encoding: payload.attachment.encoding || 'base64',
      contentType,
      cid: image ? cid : undefined,
      contentDisposition: image ? 'inline' : 'attachment',
    })

    if (image) {
      attachmentBlock = `
        <tr>
          <td style="padding:4px 32px 20px;">
            <p style="margin:0 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:0.16em;text-transform:uppercase;color:#7a8b9a;font-weight:700;">
              Uploaded file
            </p>
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f6f8fa;border:1px solid #e8ecef;border-radius:14px;">
              <tr>
                <td style="padding:16px;">
                  <p style="margin:0 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#0c1219;">
                    <strong>${escapeHtml(filename)}</strong>
                    <span style="color:#7a8b9a;"> · image attached</span>
                  </p>
                  <img
                    src="cid:${cid}"
                    alt="${escapeHtml(filename)}"
                    width="560"
                    style="display:block;width:100%;max-width:560px;height:auto;border-radius:10px;border:1px solid #e8ecef;background:#ffffff;"
                  />
                </td>
              </tr>
            </table>
          </td>
        </tr>`
    } else {
      attachmentBlock = `
        <tr>
          <td style="padding:4px 32px 20px;">
            <p style="margin:0 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:0.16em;text-transform:uppercase;color:#7a8b9a;font-weight:700;">
              Uploaded file
            </p>
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f6f8fa;border:1px solid #e8ecef;border-radius:14px;">
              <tr>
                <td style="padding:18px 16px;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#0c1219;">
                  📎 <strong>${escapeHtml(filename)}</strong>
                  <span style="color:#7a8b9a;"> — see email attachment</span>
                </td>
              </tr>
            </table>
          </td>
        </tr>`
    }
  }

  const html = buildEmail({
    badge: isAppointment ? 'Appointment request' : 'Contact form',
    title: isAppointment ? 'A customer booked an appointment' : 'A customer sent a message',
    intro: isAppointment
      ? 'Please review the customer details and uploaded file below, then contact them promptly.'
      : 'A new inquiry arrived from the Culinova website contact form.',
    fields,
    attachmentBlock,
    footerNote: `Received ${new Date().toLocaleString('en-GB', { timeZone: 'Asia/Riyadh' })} (Riyadh time)`,
  })

  const plainFields = isAppointment
    ? [
        ['Name', payload.name],
        ['Phone', payload.phone],
        ['Email', payload.email],
        ['Requirements', payload.requirements],
        ['Notes', payload.notes],
        ['Attachment', payload.attachment?.filename || payload.fileName || ''],
      ]
    : [
        ['First name', payload.firstName],
        ['Phone', payload.phone],
        ['Email', payload.email],
        ['Company', payload.company],
        ['Subject', payload.subject],
        ['Message', payload.message],
      ]

  const mail = {
    from,
    to,
    replyTo: payload.email || undefined,
    subject,
    html,
    text: plainFields
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n'),
    attachments: attachments.length ? attachments : undefined,
  }

  const info = await transporter.sendMail(mail)
  return { messageId: info.messageId, type }
}

module.exports = { sendLeadEmail, getTransporter, mailConfigured, buildEmail, escapeHtml, textValue, phoneValue, emailValue }
