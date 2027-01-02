import { IMAGE_DIR, readPdfInfo, readImageInfo } from '../../lib/report-file-metadata.mjs'

// One place for everything about the report files, so a redesigned PDF or
// restyled charts can be dropped in under the same filenames. The PDF size and
// page count, and each image's width and height, are read from the files
// themselves at build time, so nothing about them is hard-coded in the page.
//
// Files to replace (keep the names):
//   public/reports/state-of-algo-trading-india-2027.pdf
//   public/assets/images/reports/2027/<name>.webp   (see IMAGES below)
//   public/assets/og/state-of-algo-trading-india-2027.png   (1200x630 share card, optional)


export { SITE, PAGE_PATH, PDF_PATH, OG_PATH, IMAGE_DIR } from '../../lib/report-file-metadata.mjs'

// Cloudflare renders this route at runtime and cannot read public/ from disk,
// so production uses the metadata collected by next.config.mjs during the build.
const snapshot = process.env.REPORT_FILE_METADATA ? JSON.parse(process.env.REPORT_FILE_METADATA) : null

export function pdfInfo() {
  if (process.env.NODE_ENV === 'development') return readPdfInfo()
  return snapshot ? snapshot.pdf : readPdfInfo()
}

export function imageInfo(name) {
  if (process.env.NODE_ENV === 'development') return readImageInfo(name)
  if (snapshot && snapshot.images[name]) return snapshot.images[name]
  if (snapshot) return { src: IMAGE_DIR + '/' + name + '.webp', width: 1600, height: 1173 }
  return readImageInfo(name)
}
