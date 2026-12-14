const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '.env') })

const express = require('express')
const cors = require('cors')
const { sendLeadEmail } = require('./mail')
const { router: careRouter } = require('./care/routes')

const app = express()
const PORT = Number(process.env.PORT || 8787)

app.use(
  cors({
    origin: true,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'X-Admin-Key'],
  }),
)
app.use(express.json({ limit: '4mb' }))

app.get('/', (_req, res) => {
  res.json({
    ok: true,
    service: 'CULINOVA Mail API',
    endpoints: {
      health: 'GET /api/health',
      sendMail: 'POST /api/send-mail',
      careRegister: 'POST /api/care/register',
      careHealth: 'GET /api/care/health',
    },
  })
})

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'culinova-mail' })
})

app.use('/api/care', careRouter)

app.post('/api/send-mail', async (req, res) => {
  try {
    const body = req.body || {}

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
    console.error('[send-mail]', err)
    return res.status(500).json({
      ok: false,
      error: 'Failed to send email. Please try again or call us directly.',
    })
  }
})

// Local / traditional Node hosting
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`CULINOVA mail API listening on http://localhost:${PORT}`)
  })
}

// Vercel serverless entry
module.exports = app
