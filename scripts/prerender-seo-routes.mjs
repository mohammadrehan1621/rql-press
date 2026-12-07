import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const indexPath = path.join(distDir, 'index.html')
if (!fs.existsSync(indexPath)) process.exit(1)
const baseHtml = fs.readFileSync(indexPath, 'utf8')

const ROUTES = [
  {
    "path": "/",
    "title": "RQL Press — Sovereign Publishing",
    "description": "Read The Fuse and Rehan Quant Lab publications on a zero-lock-in Cloudflare edge publishing platform.",
    "priority": "1.00",
    "changefreq": "weekly"
  }
]
const PRIVATE_ROUTES = []
const ORIGIN = "https://press.rehanquantlab.com"

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

for (const r of ROUTES) {
  const clean = r.path.replace(/^\/+|\/+$/g, '')
  if (!clean) continue
  const fullUrl = `${ORIGIN}/${clean}`
  const bc = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: "RQL Press — Sovereign Publishing Platform", item: `${ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: r.title, item: fullUrl },
    ],
  }
  const html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(r.title)} | ${esc("RQL Press — Sovereign Publishing Platform")}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${esc(r.description)}" />`)
    .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${fullUrl}" />`)
    .replace('</head>', `  <script type="application/ld+json">${JSON.stringify(bc)}</script>\n  </head>`)
  const dir = path.join(distDir, clean)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8')
}

for (const priv of PRIVATE_ROUTES) {
  const clean = priv.replace(/^\/+|\/+$/g, '')
  if (!clean || clean.includes('*')) continue
  const noindexHtml = baseHtml
    .replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i, '<meta name="robots" content="noindex, nofollow" />')
  const dir = path.join(distDir, clean)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), noindexHtml, 'utf8')
}
