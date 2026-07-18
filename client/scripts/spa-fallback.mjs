import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const dist = resolve(process.cwd(), 'dist')
const indexHtml = resolve(dist, 'index.html')
const fallback404 = resolve(dist, '404.html')

if (!existsSync(indexHtml)) {
  console.error('spa-fallback: dist/index.html not found')
  process.exit(1)
}

copyFileSync(indexHtml, fallback404)
console.log('spa-fallback: wrote dist/404.html for refresh-safe hosting')
