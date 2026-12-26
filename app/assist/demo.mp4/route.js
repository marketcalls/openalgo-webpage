import { getCloudflareContext } from '@opennextjs/cloudflare'

// The OpenAlgo Assist demo video, at https://openalgo.in/assist/demo.mp4.
//
// Cloudflare answers every request for a static asset with the whole file, even
// when a part was asked for. Safari, and every browser on iPhone and iPad, asks
// for parts and does not play a video without them. So this route reads the
// asset and answers the byte range itself. Link to this address, not to the file.
export const dynamic = 'force-dynamic'

const FILE = '/assist/openalgo-assist-demo.mp4'

/** The first and last byte asked for, null for the whole file, false when it lies outside. */
function byteRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header ?? '')
  if (!match || (!match[1] && !match[2])) return null
  const first = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]))
  const last = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1
  if (match[1] && match[2] && Number(match[2]) < first) return null
  return first > last ? false : [first, last]
}

export async function GET(request) {
  const { env } = getCloudflareContext()
  const asset = await env.ASSETS.fetch(new URL(FILE, request.url))
  if (!asset.ok) return new Response('Not found', { status: 404 })
  const bytes = await asset.arrayBuffer()
  const size = bytes.byteLength
  const headers = {
    'Content-Type': 'video/mp4',
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=3600',
  }
  const range = byteRange(request.headers.get('range'), size)
  if (range === false) {
    return new Response(null, { status: 416, headers: { ...headers, 'Content-Range': `bytes */${size}` } })
  }
  if (!range) return new Response(bytes, { headers: { ...headers, 'Content-Length': String(size) } })
  const [first, last] = range
  return new Response(bytes.slice(first, last + 1), {
    status: 206,
    headers: { ...headers, 'Content-Length': String(last - first + 1), 'Content-Range': `bytes ${first}-${last}/${size}` },
  })
}
