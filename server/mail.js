const nodemailer = require('nodemailer')

function getTransporter() {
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
      // Shared hosting (oxa.host) often serves a different cert hostname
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

function row(label, value) {
  if (!value) return ''
  return `
    <tr>
      <td style="padding:12px 0;border-bottom:1px solid #e8ecef;width:140px;vertical-align:top;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#b87333;font-weight:600;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:12px 0;border-bottom:1px solid #e8ecef;font-size:15px;color:#0c1219;line-height:1.55;">
        ${escapeHtml(value)}
      </td>
    </tr>`
}

function buildEmail({ badge, title, intro, fields, footerNote }) {
  const rows = fields.map(([label, value]) => row(label, value)).join('')

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
<body style="margin:0;padding:0;background:#f6f8fa;font-family:Georgia,'Times New Roman',serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f6f8fa;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 12px 40px rgba(12,18,25,0.08);">
          <tr>
            <td style="height:4px;background:linear-gradient(90deg,#b87333,#d4a574,#b87333);"></td>
          </tr>
          <tr>
            <td style="padding:32px 36px 12px;background:#0c1219;">
              <p style="margin:0 0 10px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#d4a574;">
                ${escapeHtml(badge)}
              </p>
              <h1 style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:26px;line-height:1.25;color:#ffffff;font-weight:700;">
                ${escapeHtml(title)}
              </h1>
              <p style="margin:14px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:rgba(255,255,255,0.65);">
                ${escapeHtml(intro)}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 36px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-family:Arial,Helvetica,sans-serif;">
                ${rows}
              </table>
              <p style="margin:24px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#7a8b9a;">
                ${escapeHtml(footerNote)}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 36px;background:#f6f8fa;border-top:1px solid #e8ecef;">
              <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#7a8b9a;">
                CULINOVA · it@culinova.sa · Automated website notification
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
        ['Name', payload.name],
        ['Phone', payload.phone],
        ['Email', payload.email],
        ['Requirements', payload.requirements],
        ['Notes', payload.notes],
        ['Attachment', payload.fileName || (payload.attachment ? payload.attachment.filename : '')],
      ]
    : [
        ['First name', payload.firstName],
        ['Phone', payload.phone],
        ['Email', payload.email],
        ['Company', payload.company],
        ['Subject', payload.subject],
        ['Message', payload.message],
      ]

  const html = buildEmail({
    badge: isAppointment ? 'Appointment request' : 'Contact form',
    title: isAppointment ? 'A customer booked an appointment' : 'A customer sent a message',
    intro: isAppointment
      ? 'Please review the details below and contact the customer promptly.'
      : 'A new inquiry arrived from the Culinova website contact form.',
    fields,
    footerNote: `Received ${new Date().toLocaleString('en-GB', { timeZone: 'Asia/Riyadh' })} (Riyadh time)`,
  })

  const mail = {
    from,
    to,
    replyTo: payload.email || undefined,
    subject,
    html,
    text: fields
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n'),
  }

  if (payload.attachment?.content && payload.attachment?.filename) {
    mail.attachments = [
      {
        filename: payload.attachment.filename,
        content: payload.attachment.content,
        encoding: payload.attachment.encoding || 'base64',
      },
    ]
  }

  const info = await transporter.sendMail(mail)
  return { messageId: info.messageId, type }
}

module.exports = { sendLeadEmail, getTransporter }
