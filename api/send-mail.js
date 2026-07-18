const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '..', 'server', '.env') })

const { sendLeadEmail } = require('../server/mail')

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(204).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}

    if (!body.type || !['contact', 'appointment'].includes(body.type)) {
      return res.status(400).json({ ok: false, error: 'Invalid type' })
    }

    if (body.type === 'contact') {
      if (!body.firstName || !body.email || !body.phone || !body.subject || !body.message) {
        return res.status(400).json({ ok: false, error: 'Missing required contact fields' })
      }
    }

    if (body.type === 'appointment') {
      if (!body.name || !body.email || !body.phone) {
        return res.status(400).json({ ok: false, error: 'Missing required appointment fields' })
      }
    }

    const result = await sendLeadEmail(body)
    return res.status(200).json({ ok: true, ...result })
  } catch (err) {
    console.error('[api/send-mail]', err)
    return res.status(500).json({
      ok: false,
      error: 'Failed to send email. Please try again or call us directly.',
    })
  }
}
