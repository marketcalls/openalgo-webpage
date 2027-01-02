import fs from 'node:fs'
import path from 'node:path'

// One place for everything about the report files, so a redesigned PDF or
// restyled charts can be dropped in under the same filenames. The PDF size and
// page count, and each image's width and height, are read from the files
// themselves at build time, so nothing about them is hard-coded in the page.
//
// Files to replace (keep the names):
//   public/reports/state-of-algo-trading-india-2027.pdf
//   public/reports/state-of-algo-trading-india-2027-broker-matrix.csv
//   public/reports/state-of-algo-trading-india-2027-releases.csv
//   public/assets/images/reports/2027/<name>.webp   (see IMAGES below)
//   public/assets/og/state-of-algo-trading-india-2027.png   (1200x630 share card, optional)

export const SITE = 'https://openalgo.in'
export const PAGE_PATH = '/state-of-algo-trading-india-2027'
export const PDF_PATH = '/reports/state-of-algo-trading-india-2027.pdf'
export const CSV_PATH = '/reports/state-of-algo-trading-india-2027-broker-matrix.csv'
export const RELEASES_PATH = '/reports/state-of-algo-trading-india-2027-releases.csv'
export const OG_PATH = '/assets/og/state-of-algo-trading-india-2027.png'
export const IMAGE_DIR = '/assets/images/reports/2027'

const PUBLIC = path.join(process.cwd(), 'public')

function formatBytes(bytes) {
  const mb = bytes / (1024 * 1024)
  if (mb >= 1) return mb.toFixed(1) + ' MB'
  return Math.round(bytes / 1024) + ' KB'
}

export function pdfInfo() {
  try {
    const buf = fs.readFileSync(path.join(PUBLIC, PDF_PATH))
    const text = buf.toString('latin1')
    const pages = (text.match(/\/Type\s*\/Page(?![s])/g) || []).length
    return { size: formatBytes(buf.length), bytes: buf.length, pages: pages || null }
  } catch {
    return { size: null, bytes: null, pages: null }
  }
}

export function csvInfo(file = CSV_PATH) {
  try {
    const bytes = fs.statSync(path.join(PUBLIC, file)).size
    return { size: formatBytes(bytes), bytes }
  } catch {
    return { size: null, bytes: null }
  }
}

// Reads width and height from a WebP file header (VP8, VP8L or VP8X).
function webpSize(buf) {
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null
  const chunk = buf.toString('ascii', 12, 16)
  if (chunk === 'VP8X') return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) }
  if (chunk === 'VP8L') {
    const b = buf.readUInt32LE(21)
    return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 }
  }
  if (chunk === 'VP8 ') return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff }
  return null
}

export function imageInfo(name) {
  const src = IMAGE_DIR + '/' + name + '.webp'
  let size = null
  try {
    size = webpSize(fs.readFileSync(path.join(PUBLIC, src)))
  } catch {
    size = null
  }
  return { src, width: size?.width || 1600, height: size?.height || 1173 }
}
