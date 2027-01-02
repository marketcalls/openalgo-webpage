// Regenerates public/sitemap.xml.
// Keeps every URL already listed (with its priority and changefreq), adds any
// static route under app/ that is missing, and sets each <lastmod> to the date
// of the last git commit that touched the route's folder.
// Run with: npm run gen:sitemap
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SITE = 'https://openalgo.in'
const file = path.join(root, 'public', 'sitemap.xml')

// Pages that only redirect elsewhere are not pages to index.
const EXCLUDE = new Set(['/discord'])

const existing = new Map()
const xml = fs.readFileSync(file, 'utf8')
for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const get = (tag) => (m[1].match(new RegExp(`<${tag}>([^<]*)</${tag}>`)) || [])[1]
  const loc = get('loc')
  if (loc) existing.set(loc.replace(/\/$/, '') || SITE, { changefreq: get('changefreq') || 'weekly', priority: get('priority') || '0.6', lastmod: get('lastmod') })
}
// The script-library generator owns a marked block in the sitemap. Keep its
// markers, otherwise it inserts the whole library block again on the next run.
const LIB_START = '  <!-- script-library:start (written by scripts/script-library/gen-library.mjs) -->'
const LIB_END = '  <!-- script-library:end -->'

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue
    if (e.name.startsWith('[') || e.name.startsWith('(') || e.name.startsWith('_') || e.name === 'api') continue
    const full = path.join(dir, e.name)
    if (fs.existsSync(path.join(full, 'page.js')) || fs.existsSync(path.join(full, 'page.jsx'))) out.push(full)
    walk(full, out)
  }
  return out
}
const appDir = path.join(root, 'app')
for (const d of walk(appDir)) {
  const loc = SITE + '/' + path.relative(appDir, d).split(path.sep).join('/')
  if (!existing.has(loc)) existing.set(loc, { changefreq: 'weekly', priority: '0.6' })
}
for (const loc of [...existing.keys()]) if (EXCLUDE.has(loc.slice(SITE.length))) existing.delete(loc)
// The report PDF is a static file, not a route under app/, so list it by hand.
const REPORT_PDF = SITE + '/reports/state-of-algo-trading-india-2027.pdf'
if (fs.existsSync(path.join(root, 'public', 'reports', 'state-of-algo-trading-india-2027.pdf')) && !existing.has(REPORT_PDF)) {
  existing.set(REPORT_PDF, { changefreq: 'monthly', priority: '0.5' })
}
const REPORT_CSV = SITE + '/reports/state-of-algo-trading-india-2027-broker-matrix.csv'
if (fs.existsSync(path.join(root, 'public', 'reports', 'state-of-algo-trading-india-2027-broker-matrix.csv')) && !existing.has(REPORT_CSV)) {
  existing.set(REPORT_CSV, { changefreq: 'monthly', priority: '0.5' })
}
const REPORT_RELEASES = SITE + '/reports/state-of-algo-trading-india-2027-releases.csv'
if (fs.existsSync(path.join(root, 'public', 'reports', 'state-of-algo-trading-india-2027-releases.csv')) && !existing.has(REPORT_RELEASES)) {
  existing.set(REPORT_RELEASES, { changefreq: 'monthly', priority: '0.5' })
}

// A shallow clone only knows its newest commits, so every git date in it is too
// recent. There, keep the dates already in the file.
const shallow = (() => {
  try {
    return execFileSync('git', ['rev-parse', '--is-shallow-repository'], { cwd: root, encoding: 'utf8' }).trim() === 'true'
  } catch {
    return false
  }
})()

const today = new Date().toISOString().slice(0, 10)
function lastmod(loc) {
  // The script library's own generator owns these dates (git date of each
  // study's source); keep what it wrote.
  if (loc.startsWith(SITE + '/script/library') && existing.get(loc)?.lastmod) return existing.get(loc).lastmod
  const rel = loc.startsWith(SITE + '/reports/') ? 'public' + loc.slice(SITE.length) : loc === SITE ? 'app/page.js' : 'app' + loc.slice(SITE.length)
  if (shallow && existing.get(loc)?.lastmod) return existing.get(loc).lastmod
  if (!fs.existsSync(path.join(root, rel))) return today
  try {
    const d = execFileSync('git', ['log', '-1', '--format=%cs', '--', rel], { cwd: root, encoding: 'utf8' }).trim()
    return d || today
  } catch {
    return today
  }
}

const body = [...existing.entries()]
  .map(([loc, v]) => `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod(loc)}</lastmod>\n    <changefreq>${v.changefreq}</changefreq>\n    <priority>${v.priority}</priority>\n  </url>`)
  .map((u, i, all) => {
    const isLib = (s) => s.includes('<loc>https://openalgo.in/script/library')
    const out = []
    if (isLib(u) && (i === 0 || !isLib(all[i - 1])) && xml.includes(LIB_START)) out.push(LIB_START)
    out.push(u)
    if (isLib(u) && (i === all.length - 1 || !isLib(all[i + 1])) && xml.includes(LIB_START)) out.push(LIB_END)
    return out.join('\n')
  })
  .join('\n')
fs.writeFileSync(file, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`)
console.log(`sitemap.xml: ${existing.size} URLs`)
