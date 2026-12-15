// The promotional campaign shown above the form on culinova.sa/care.
//
// It is edited, replaced or switched off on culinova.sa/care/admin and stored as one
// settings row, so changing the offer needs no code change. When it is inactive the
// page shows the same form as a general service request.
const { getSetting, setSetting } = require('./store')

const KEY = 'campaign'
const LANGS = ['en', 'ar']
const LIMITS = { label: 40, title: 90, subtitle: 200, submit: 40 }
const MAX_INCLUDES = 4

// Used until the campaign is first saved on the admin page.
const DEFAULT_CAMPAIGN = {
  active: true,
  en: {
    label: 'Current campaign',
    title: 'Book Your Free Equipment Inspection',
    subtitle: 'Available in Riyadh for all equipment brands, with no obligation to subscribe.',
    includes: ['Equipment condition report', 'Professional recommendations'],
    submit: 'Book My Free Inspection',
  },
  ar: {
    label: 'الحملة الحالية',
    title: 'احجز زيارة تقييم فني مجانية',
    subtitle: 'داخل مدينة الرياض، لجميع العلامات التجارية، دون إلزام بالتعاقد.',
    includes: ['تقرير عن حالة المعدات', 'توصيات فنية متخصصة'],
    submit: 'احجز زيارتي المجانية',
  },
}

function text(value, max) {
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .trim()
    .slice(0, max)
}

// Returns { campaign } or { missing: ['en.title', ...] }.
function parseCampaign(body) {
  const campaign = { active: body?.active === true }
  const missing = []
  for (const lang of LANGS) {
    const src = body?.[lang] || {}
    const out = {}
    for (const [key, max] of Object.entries(LIMITS)) out[key] = text(src[key], max)
    out.includes = (Array.isArray(src.includes) ? src.includes : [])
      .map((v) => text(v, 60))
      .filter(Boolean)
      .slice(0, MAX_INCLUDES)
    for (const key of ['title', 'submit']) if (!out[key]) missing.push(`${lang}.${key}`)
    campaign[lang] = out
  }
  return missing.length ? { missing } : { campaign }
}

async function getCampaign() {
  return (await getSetting(KEY)) || DEFAULT_CAMPAIGN
}

async function saveCampaign(campaign) {
  await setSetting(KEY, campaign)
  return campaign
}

module.exports = { getCampaign, saveCampaign, parseCampaign }
