import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const brandsDir = path.resolve(__dirname, '../public/brands')

/** Near-white / light-gray / light-beige page backgrounds → transparent */
function shouldPunch(r, g, b, a) {
  if (a < 8) return true
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const sat = max - min
  const lum = 0.299 * r + 0.587 * g + 0.114 * b
  // Soft gray logo "cards" and white pads
  if (lum >= 205 && sat <= 45) return true
  // Slightly darker gray frames still close to white
  if (lum >= 190 && sat <= 18) return true
  return false
}

async function processFile(filePath) {
  const { data, info } = await sharp(filePath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const channels = info.channels
  let punched = 0

  for (let i = 0; i < data.length; i += channels) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const a = channels === 4 ? data[i + 3] : 255

    if (shouldPunch(r, g, b, a)) {
      data[i + 3] = 0
      punched++
    }
  }

  const out = await sharp(data, {
    raw: {
      width: info.width,
      height: info.height,
      channels: 4,
    },
  })
    .trim({ threshold: 10 })
    .png({ compressionLevel: 9 })
    .toBuffer()

  await fs.promises.writeFile(filePath, out)
  return { punched, total: data.length / channels }
}

const files = (await fs.promises.readdir(brandsDir))
  .filter((f) => /^brand\d+\.png$/i.test(f))
  .sort((a, b) => {
    const na = Number(a.match(/\d+/)[0])
    const nb = Number(b.match(/\d+/)[0])
    return na - nb
  })

console.log(`Processing ${files.length} brand logos…`)

for (const file of files) {
  const filePath = path.join(brandsDir, file)
  const { punched, total } = await processFile(filePath)
  const pct = ((punched / total) * 100).toFixed(1)
  console.log(`✓ ${file} — removed ${pct}% background pixels`)
}

console.log('Done.')
