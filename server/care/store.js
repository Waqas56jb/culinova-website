// Storage for CULINOVA CARE registrations.
//
// - DATABASE_URL set  -> PostgreSQL (e.g. Neon / Vercel Postgres / Supabase).
//   Required on Vercel, whose filesystem is not persistent.
// - otherwise         -> JSON-lines file (local dev or a normal VPS / Node host).
const fs = require('fs')
const path = require('path')

// Prefixed because the database is shared with other projects.
const TABLE = 'culinova_care_registrations'
const SETTINGS_TABLE = 'culinova_care_settings'

const COLUMNS = [
  'business_name',
  'mobile',
  'email',
  'business_type',
  'city',
  'district',
  'lang',
  'consent',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'referrer',
  'landing_url',
  'user_agent',
  'campaign',
]

function storageMode() {
  if (process.env.DATABASE_URL) return 'postgres'
  // Vercel functions cannot keep files between requests.
  if (process.env.VERCEL) return 'none'
  return 'file'
}

/* ---------------- PostgreSQL ---------------- */

let pool = null
let schemaReady = null

function getPool() {
  if (!pool) {
    const { Pool } = require('pg')
    const url = process.env.DATABASE_URL
    const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url)
    pool = new Pool({
      connectionString: url,
      max: 1,
      ssl: local || /sslmode=disable/.test(url) ? false : { rejectUnauthorized: false },
    })
    // Without a listener, a dropped idle connection would crash the process.
    pool.on('error', (err) => console.error('[care] idle db connection error', err.message))
  }
  return pool
}

function ensureSchema() {
  if (!schemaReady) {
    schemaReady = getPool()
      .query(
        `CREATE TABLE IF NOT EXISTS ${TABLE} (
          id BIGSERIAL PRIMARY KEY,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
          business_name TEXT,
          mobile TEXT NOT NULL,
          email TEXT NOT NULL,
          business_type TEXT,
          city TEXT,
          district TEXT,
          lang TEXT,
          consent BOOLEAN NOT NULL DEFAULT false,
          utm_source TEXT,
          utm_medium TEXT,
          utm_campaign TEXT,
          utm_term TEXT,
          utm_content TEXT,
          referrer TEXT,
          landing_url TEXT,
          user_agent TEXT,
          email_sent BOOLEAN NOT NULL DEFAULT false,
          whatsapp_sent BOOLEAN NOT NULL DEFAULT false,
          campaign TEXT
        )`,
      )
      .then(() =>
        getPool().query(
          `ALTER TABLE ${TABLE}
             ADD COLUMN IF NOT EXISTS whatsapp_sent BOOLEAN NOT NULL DEFAULT false,
             ADD COLUMN IF NOT EXISTS campaign TEXT`,
        ),
      )
      // Supabase exposes public tables through its Data API. RLS without policies blocks that;
      // this server connects as the table owner, which RLS does not restrict.
      .then(() => getPool().query(`ALTER TABLE ${TABLE} ENABLE ROW LEVEL SECURITY`))
      .catch((err) => {
        schemaReady = null
        throw err
      })
  }
  return schemaReady
}

/* ---------------- File ---------------- */

function dataFile() {
  return process.env.CARE_DATA_FILE || path.join(__dirname, '..', 'data', 'care-registrations.jsonl')
}

function readFileRows() {
  const file = dataFile()
  if (!fs.existsSync(file)) return []
  return fs
    .readFileSync(file, 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((line) => JSON.parse(line))
}

/* ---------------- Public API ---------------- */

async function saveRegistration(record) {
  const mode = storageMode()

  if (mode === 'postgres') {
    await ensureSchema()
    const values = COLUMNS.map((c) => record[c] ?? null)
    const placeholders = COLUMNS.map((_, i) => `$${i + 1}`).join(', ')
    const { rows } = await getPool().query(
      `INSERT INTO ${TABLE} (${COLUMNS.join(', ')}) VALUES (${placeholders})
       RETURNING id, created_at`,
      values,
    )
    return { id: String(rows[0].id), created_at: new Date(rows[0].created_at).toISOString() }
  }

  if (mode === 'file') {
    const file = dataFile()
    fs.mkdirSync(path.dirname(file), { recursive: true })
    const rows = readFileRows()
    const id = String(rows.reduce((max, r) => Math.max(max, Number(r.id) || 0), 0) + 1)
    const created_at = new Date().toISOString()
    const row = { id, created_at, ...pick(record), email_sent: false, whatsapp_sent: false }
    fs.appendFileSync(file, `${JSON.stringify(row)}\n`, 'utf8')
    return { id, created_at }
  }

  throw new Error('No persistent storage configured (set DATABASE_URL)')
}

async function markNotified(id, { email = false, whatsapp = false } = {}) {
  const mode = storageMode()
  if (mode === 'postgres') {
    await getPool().query(
      `UPDATE ${TABLE}
       SET email_sent = email_sent OR $2, whatsapp_sent = whatsapp_sent OR $3
       WHERE id = $1`,
      [id, email, whatsapp],
    )
  } else if (mode === 'file') {
    const rows = readFileRows().map((r) =>
      r.id === id ? { ...r, email_sent: r.email_sent || email, whatsapp_sent: r.whatsapp_sent || whatsapp } : r,
    )
    fs.writeFileSync(dataFile(), rows.map((r) => JSON.stringify(r)).join('\n') + '\n', 'utf8')
  }
}

async function listRegistrations() {
  const mode = storageMode()
  if (mode === 'postgres') {
    await ensureSchema()
    const { rows } = await getPool().query(`SELECT * FROM ${TABLE} ORDER BY id DESC`)
    return rows.map((r) => ({
      ...r,
      id: String(r.id),
      created_at: new Date(r.created_at).toISOString(),
    }))
  }
  if (mode === 'file') {
    return readFileRows().reverse()
  }
  return []
}

/* ---------------- Settings (small JSON values) ---------------- */

function settingsFile() {
  return path.join(path.dirname(dataFile()), 'care-settings.json')
}

function readFileSettings() {
  return fs.existsSync(settingsFile()) ? JSON.parse(fs.readFileSync(settingsFile(), 'utf8')) : {}
}

// Returns null when the setting was never saved.
async function getSetting(key) {
  const mode = storageMode()
  if (mode === 'postgres') {
    try {
      const { rows } = await getPool().query(`SELECT value FROM ${SETTINGS_TABLE} WHERE key = $1`, [key])
      return rows[0]?.value ?? null
    } catch (err) {
      if (err.code === '42P01') return null // table is created on the first save
      throw err
    }
  }
  return mode === 'file' ? (readFileSettings()[key] ?? null) : null
}

async function setSetting(key, value) {
  const mode = storageMode()
  if (mode === 'postgres') {
    await getPool().query(
      `CREATE TABLE IF NOT EXISTS ${SETTINGS_TABLE} (
        key TEXT PRIMARY KEY,
        value JSONB NOT NULL,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
      )`,
    )
    await getPool().query(`ALTER TABLE ${SETTINGS_TABLE} ENABLE ROW LEVEL SECURITY`)
    await getPool().query(
      `INSERT INTO ${SETTINGS_TABLE} (key, value) VALUES ($1, $2::jsonb)
       ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`,
      [key, JSON.stringify(value)],
    )
    return
  }
  if (mode === 'file') {
    fs.mkdirSync(path.dirname(settingsFile()), { recursive: true })
    fs.writeFileSync(settingsFile(), JSON.stringify({ ...readFileSettings(), [key]: value }, null, 2), 'utf8')
    return
  }
  throw new Error('No persistent storage configured (set DATABASE_URL)')
}

function pick(record) {
  const out = {}
  for (const c of COLUMNS) out[c] = record[c] ?? null
  return out
}

module.exports = { storageMode, saveRegistration, markNotified, listRegistrations, getSetting, setSetting }
