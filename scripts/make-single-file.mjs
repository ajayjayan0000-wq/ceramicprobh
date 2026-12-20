// Packs the single-mode build (dist-single/) into ONE standalone file:
//   single-file/index.html
// Styles, scripts, the favicon and one well-sized copy of every photo are
// embedded, so the file works on its own: upload it to GitHub (Pages),
// any web host, or just double-click it. Run via `npm run build:single`.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist-single')
const imagesDir = join(root, 'public', 'images')
const outDir = join(root, 'single-file')

// Full-width photos get a larger copy; everything else a mid-size one.
const FULL_BLEED = new Set(['hero', 'protection-banner', 'contact', 'process'])
const cap = (name) => (FULL_BLEED.has(name) ? 1600 : 1024)

const byName = {}
for (const file of readdirSync(imagesDir)) {
  const m = file.match(/^(.+)-(\d+)\.webp$/)
  if (m) (byName[m[1]] ??= []).push(Number(m[2]))
}
const images = {}
let imageBytes = 0
for (const [name, widths] of Object.entries(byName)) {
  widths.sort((a, b) => a - b)
  const w = [...widths].reverse().find((x) => x <= cap(name)) ?? widths[0]
  const buf = readFileSync(join(imagesDir, `${name}-${w}.webp`))
  imageBytes += buf.length
  images[name] = `data:image/webp;base64,${buf.toString('base64')}`
}

// Keep inline code from closing its own <script> tag early.
const safe = (code) => code.replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--')

let html = readFileSync(join(dist, 'index.html'), 'utf8')

// Hero preload points at /images/... which won't exist next to a lone file.
html = html.replace(/\s*<!-- Hero image[\s\S]*?<link\s+rel="preload"[\s\S]*?\/>/, '')

// Favicon -> data URI
const favicon = readFileSync(join(root, 'public', 'favicon.svg'))
html = html.replace(
  /href="\/favicon\.svg"/,
  `href="data:image/svg+xml;base64,${favicon.toString('base64')}"`,
)

// Stylesheets -> <style>
html = html.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g, (_, href) => {
  const css = readFileSync(join(dist, href), 'utf8')
  return `<style>${css.replace(/<\/(style)/gi, '<\\/$1')}</style>`
})

// Module script -> inline, preceded by the embedded photos
let scripts = 0
html = html.replace(/<script type="module"[^>]*src="(\/assets\/[^"]+\.js)"[^>]*><\/script>/g, (_, src) => {
  scripts++
  const js = readFileSync(join(dist, src), 'utf8')
  return `<script type="module">${safe(js)}</script>`
})
if (scripts !== 1) throw new Error(`Expected 1 bundled script, found ${scripts}`)

// The app reads the photos when it renders, so define them first, in <head>.
html = html.replace('</head>', `<script>window.__CP_IMAGES=${JSON.stringify(images)}</script>\n</head>`)

if (/(src|href)="\/(assets|images)\//.test(html)) throw new Error('A local asset reference was left in the file')

mkdirSync(outDir, { recursive: true })
writeFileSync(join(outDir, 'index.html'), html)
const mb = (n) => (n / 1024 / 1024).toFixed(2)
console.log(`single-file/index.html  ${mb(Buffer.byteLength(html))} MB  (${Object.keys(images).length} photos, ${mb(imageBytes)} MB before encoding)`)
