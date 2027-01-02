import fs from 'node:fs'
import path from 'node:path'

export const SITE = 'https://openalgo.in'
export const PAGE_PATH = '/state-of-algo-trading-india-2027'
export const PDF_PATH = '/reports/state-of-algo-trading-india-2027.pdf'
export const OG_PATH = '/assets/og/state-of-algo-trading-india-2027.png'
export const IMAGE_DIR = '/assets/images/reports/2027'

const PUBLIC = path.join(process.cwd(), 'public')

function formatBytes(bytes) {
  const mb = bytes / (1024 * 1024)
  if (mb >= 1) return mb.toFixed(1) + ' MB'
  return Math.round(bytes / 1024) + ' KB'
}

export function readPdfInfo() {
  try {
    const buf = fs.readFileSync(path.join(PUBLIC, ...PDF_PATH.split('/').filter(Boolean)))
    const text = buf.toString('latin1')
    const pages = (text.match(/\/Type\s*\/Page(?![s])/g) || []).length
    return { size: formatBytes(buf.length), bytes: buf.length, pages: pages || null }
  } catch {
    return { size: null, bytes: null, pages: null }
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

export function readImageInfo(name) {
  const src = IMAGE_DIR + '/' + name + '.webp'
  let size = null
  try {
    size = webpSize(fs.readFileSync(path.join(PUBLIC, ...src.split('/').filter(Boolean))))
  } catch {
    size = null
  }
  return { src, width: size?.width || 1600, height: size?.height || 1173 }
}

// Next.js embeds this small snapshot in the bundle, including the Cloudflare
// Worker, where the public directory is not available on the filesystem.
export function readReportFiles() {
  const images = {}
  const dir = path.join(PUBLIC, ...IMAGE_DIR.split('/').filter(Boolean))
  try {
    for (const file of fs.readdirSync(dir)) {
      if (file.endsWith('.webp')) {
        const name = file.slice(0, -5)
        images[name] = readImageInfo(name)
      }
    }
  } catch {
    // Missing images use the default dimensions.
  }
  return { pdf: readPdfInfo(), images }
}
