// Live civic-region data — US Census TIGERweb (public domain), server-side.
// Always returns the 50 states; adds counties when the viewport is local.
import { statesUrl, countiesUrl, bboxIsLocal, normalizeRegions } from '@/lib/map/census'

async function getJson(url, signal) {
  const r = await fetch(url, { signal, headers: { Accept: 'application/json' } })
  if (!r.ok) throw new Error('tigerweb ' + r.status)
  const json = await r.json()
  if (!json || json.error || !Array.isArray(json.features))
    throw new Error('tigerweb invalid response')
  return json
}

export default async function handler(req, res) {
  const bbox = req.query.bbox
  // Four numbers and nothing else. Text from the address bar must never become part of the
  // request this route sends on.
  if (bbox !== undefined && !/^-?\d{1,3}(\.\d{1,8})?(,-?\d{1,3}(\.\d{1,8})?){3}$/.test(String(bbox))) {
    res.setHeader('Cache-Control', 'no-store')
    return res.status(400).json({ error: 'bbox must be four numbers', points: [] })
  }
  try {
    // One deadline covers both concurrent requests and their response bodies.
    // A failed local county query must not cache an incomplete viewport for a week.
    const signal = AbortSignal.timeout(10000)
    const [statesJson, countiesJson] = await Promise.all([
      getJson(statesUrl(), signal),
      bbox && bboxIsLocal(bbox) ? getJson(countiesUrl(bbox), signal) : null,
    ])
    res.setHeader(
      'Cache-Control',
      'public, max-age=60, s-maxage=604800, stale-while-revalidate=2592000'
    )
    res.status(200).json(normalizeRegions(statesJson, countiesJson))
  } catch (e) {
    res.setHeader('Cache-Control', 'no-store')
    res.status(200).json({ error: String(e.message || e), points: [] })
  }
}
