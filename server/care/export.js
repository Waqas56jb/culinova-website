const ExcelJS = require('exceljs')

const HEADERS = [
  ['id', 'ID', 8],
  ['created_at_riyadh', 'Date & time (Riyadh)', 20],
  ['business_name', 'Business name', 28],
  ['mobile', 'Mobile', 16],
  ['email', 'Email', 30],
  ['business_type', 'Business type', 20],
  ['city', 'City', 12],
  ['district', 'District', 28],
  ['campaign', 'Offer', 34],
  ['lang', 'Page language', 10],
  ['consent', 'Consent to contact', 12],
  ['email_sent', 'Email sent', 10],
  ['whatsapp_sent', 'WhatsApp sent', 12],
  ['utm_source', 'UTM source', 16],
  ['utm_medium', 'UTM medium', 16],
  ['utm_campaign', 'UTM campaign', 20],
  ['utm_term', 'UTM term', 16],
  ['utm_content', 'UTM content', 16],
  ['referrer', 'Referrer', 30],
  ['landing_url', 'Landing URL', 40],
]

function riyadhTime(iso) {
  // Riyadh is UTC+3 all year (no daylight saving).
  const d = new Date(new Date(iso).getTime() + 3 * 60 * 60 * 1000)
  return d.toISOString().slice(0, 19).replace('T', ' ')
}

function withRiyadhTime(rows) {
  return rows.map((r) => ({ ...r, created_at_riyadh: riyadhTime(r.created_at) }))
}

async function buildWorkbook(rows) {
  const wb = new ExcelJS.Workbook()
  wb.creator = 'CULINOVA CARE'
  wb.created = new Date()
  const ws = wb.addWorksheet('Registrations', { views: [{ state: 'frozen', ySplit: 1 }] })

  ws.columns = HEADERS.map(([key, header, width]) => ({ key, header, width }))
  ws.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } }
  ws.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF111111' } }

  for (const r of withRiyadhTime(rows)) {
    ws.addRow({
      ...r,
      consent: r.consent ? 'Yes' : 'No',
      email_sent: r.email_sent ? 'Yes' : 'No',
      whatsapp_sent: r.whatsapp_sent ? 'Yes' : 'No',
    })
  }
  ws.autoFilter = { from: 'A1', to: { row: 1, column: HEADERS.length } }

  return wb.xlsx.writeBuffer()
}

module.exports = { buildWorkbook, riyadhTime, withRiyadhTime }
