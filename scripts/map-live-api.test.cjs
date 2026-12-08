#!/usr/bin/env node
'use strict'
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

// Exercise the real handlers with controlled providers and a manual deadline.
// No live provider requests or wall-clock timeout waits are used.
const root = path.resolve(process.argv[2] || process.cwd())
const routes = [
  {
    file: 'animals.js',
    build: 'buildInatAnimalsUrl',
    normalize: 'normalizeInatAnimals',
    ttl: 43200,
    swr: 604800,
  },
  {
    file: 'plants.js',
    build: 'buildInatUrl',
    normalize: 'normalizeInatPlants',
    ttl: 43200,
    swr: 604800,
  },
  { file: 'regions.js', census: true, ttl: 604800, swr: 2592000 },
].filter((route) => fs.existsSync(path.join(root, 'pages/api/map', route.file)))
assert(routes.length, 'No iNaturalist or TIGERweb map route found')

async function check(route, scenario) {
  const filename = path.join(root, 'pages/api/map', route.file)
  const source = fs
    .readFileSync(filename, 'utf8')
    .replace(/^import\s+[\s\S]*?\s+from\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace('export default async function handler', 'async function handler')
  const controller = new AbortController()
  const calls = []
  let deadlineCount = 0
  let normalized = false
  let bodyStarted
  const bodyReady = new Promise((resolve) => {
    bodyStarted = resolve
  })
  const response = {
    headers: {},
    setHeader(key, value) {
      this.headers[key] = value
      return this
    },
    status(code) {
      this.statusCode = code
      return this
    },
    json(payload) {
      this.payload = payload
      return this
    },
  }
  const aborted = (signal) =>
    new Promise((resolve, reject) => {
      if (signal.aborted) return reject(new Error('request deadline'))
      signal.addEventListener('abort', () => reject(new Error('request deadline')), { once: true })
    })
  const fetch = async (url, options) => {
    calls.push({ url, signal: options.signal })
    assert.equal(options.signal, controller.signal, 'all provider work shares one request budget')
    if (scenario === 'fetch-timeout') return aborted(options.signal)
    if (scenario === 'network-error') throw new Error('offline')
    if (scenario === 'county-error' && url.includes('/counties'))
      throw new Error('county unavailable')
    return {
      ok: scenario !== 'http-error',
      status: scenario === 'http-error' ? 502 : 200,
      async json() {
        bodyStarted()
        if (scenario === 'body-timeout') return aborted(options.signal)
        if (scenario === 'json-error') throw new SyntaxError('invalid JSON')
        if (scenario === 'provider-error') return { error: { message: 'provider failed' } }
        if (scenario === 'malformed') return { message: 'unexpected payload' }
        return {
          [route.census ? 'features' : 'results']: scenario === 'empty' ? [] : [{ id: url }],
        }
      },
    }
  }
  const imports = route.census
    ? {
        statesUrl: () => 'https://provider.example/states',
        countiesUrl: (bbox) => 'https://provider.example/counties?bbox=' + bbox,
        bboxIsLocal: (bbox) => bbox === '1,2,3,4',
        normalizeRegions: (states, counties) => {
          normalized = true
          return { points: [...states.features, ...(counties?.features || [])] }
        },
      }
    : {
        [route.build]: (bbox) => 'https://provider.example/observations?bbox=' + bbox,
        [route.normalize]: (json) => {
          normalized = true
          return { points: json.results }
        },
      }
  const routeModule = { exports: {} }
  vm.runInNewContext(
    source + '\nmodule.exports = handler',
    {
      module: routeModule,
      fetch,
      ...imports,
      AbortSignal: {
        timeout(ms) {
          assert.equal(ms, 10000)
          deadlineCount++
          return controller.signal
        },
      },
    },
    { filename, timeout: 5000 }
  )
  const local = scenario !== 'global'
  const pending = routeModule.exports(
    { query: { bbox: local ? '1,2,3,4' : '-90,-180,90,180' } },
    response
  )
  assert.equal(deadlineCount, 1, 'a route must not multiply timeout budgets')
  const expectedCalls = route.census && local ? 2 : 1
  assert.equal(
    calls.length,
    expectedCalls,
    'needed Census requests start concurrently; global views omit counties'
  )
  if (scenario === 'fetch-timeout') controller.abort()
  if (scenario === 'body-timeout') {
    await bodyReady
    controller.abort()
  }
  await pending
  const success = ['success', 'empty', 'global'].includes(scenario)
  assert.equal(
    normalized,
    success,
    'failed or malformed provider data must never become a cacheable success'
  )
  assert.equal(response.statusCode, 200, 'keep the existing live-data fallback response contract')
  assert.equal(
    response.headers['Cache-Control'],
    success
      ? `public, max-age=60, s-maxage=${route.ttl}, stale-while-revalidate=${route.swr}`
      : 'no-store'
  )
  assert.equal('error' in response.payload, !success)
  assert.equal(response.payload.points.length, success && scenario !== 'empty' ? expectedCalls : 0)
  assert.equal(controller.signal.aborted, scenario.endsWith('timeout'))
}

;(async () => {
  let count = 0
  for (const route of routes) {
    const scenarios = [
      'success',
      'empty',
      'http-error',
      'network-error',
      'json-error',
      'provider-error',
      'malformed',
      'fetch-timeout',
      'body-timeout',
    ]
    if (route.census) scenarios.push('global', 'county-error')
    for (const scenario of scenarios) {
      await check(route, scenario)
      count++
    }
    console.log(JSON.stringify({ route: route.file, passed: scenarios.length, scenarios }))
  }
  console.log(JSON.stringify({ passed: count, failed: 0, providerRequests: 0, realTimeWaits: 0 }))
})().catch((error) => {
  console.error(error.stack)
  process.exitCode = 1
})
