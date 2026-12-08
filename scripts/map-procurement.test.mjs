import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

// Load the ESM map helpers without changing the blog's package type.
const moduleUrl = (source) => `data:text/javascript,${encodeURIComponent(source)}`
const root = new URL('../', import.meta.url)
const procurementSource = await readFile(new URL('lib/map/procurement.js', root), 'utf8')
const procurementUrl = moduleUrl(procurementSource)
const procurement = await import(procurementUrl)
const countriesUrl = moduleUrl(await readFile(new URL('lib/map/countries.js', root), 'utf8'))
const countries = await import(countriesUrl)
const censusSource = await readFile(new URL('lib/map/census.js', root), 'utf8')
const census = await import(
  moduleUrl(
    censusSource
      .replace("'./procurement'", JSON.stringify(procurementUrl))
      .replace("'./countries'", JSON.stringify(countriesUrl))
  )
)

// Every NAME returned by TIGERweb State_County layer 0.
const TIGER_NAMES = [
  'Alabama',
  'Alaska',
  'Arizona',
  'Arkansas',
  'California',
  'Colorado',
  'Connecticut',
  'Delaware',
  'District of Columbia',
  'Florida',
  'Georgia',
  'Hawaii',
  'Idaho',
  'Illinois',
  'Indiana',
  'Iowa',
  'Kansas',
  'Kentucky',
  'Louisiana',
  'Maine',
  'Maryland',
  'Massachusetts',
  'Michigan',
  'Minnesota',
  'Mississippi',
  'Missouri',
  'Montana',
  'Nebraska',
  'Nevada',
  'New Hampshire',
  'New Jersey',
  'New Mexico',
  'New York',
  'North Carolina',
  'North Dakota',
  'Ohio',
  'Oklahoma',
  'Oregon',
  'Pennsylvania',
  'Rhode Island',
  'South Carolina',
  'South Dakota',
  'Tennessee',
  'Texas',
  'Utah',
  'Vermont',
  'Virginia',
  'Washington',
  'West Virginia',
  'Wisconsin',
  'Wyoming',
  'Puerto Rico',
  'United States Virgin Islands',
  'Guam',
  'Commonwealth of the Northern Mariana Islands',
  'American Samoa',
]

test('every Census state/territory has an https contracting site', () => {
  assert.equal(TIGER_NAMES.length, 56)
  assert.deepEqual(Object.keys(procurement.PROCUREMENT_SITES).sort(), [...TIGER_NAMES].sort())
  for (const name of TIGER_NAMES) {
    const site = procurement.procurementSite(name)
    assert.ok(site, name)
    assert.equal(new URL(site.url).protocol, 'https:', name)
    assert.ok(site.agency.length > 2, name)
  }
})

test('lookup is tolerant and rejects junk', () => {
  assert.equal(procurement.procurementSite('  texas '), procurement.PROCUREMENT_SITES.Texas)
  assert.equal(procurement.procurementSite('Atlantis'), null)
  assert.equal(procurement.procurementSite(undefined), null)
  assert.throws(() => {
    'use strict'
    procurement.PROCUREMENT_SITES.Texas.url = 'https://evil.example'
  })
})

test('state points carry the link; counties do not', () => {
  const feature = (NAME) => ({ attributes: { NAME, INTPTLAT: '31.4', INTPTLON: '-99.3' } })
  const { points } = census.normalizeRegions(
    { features: [feature('Texas')] },
    { features: [feature('Travis')] }
  )
  const state = points.find((p) => p.category === 'state')
  const county = points.find((p) => p.category === 'county')
  assert.equal(state.url, 'https://comptroller.texas.gov/purchasing/')
  assert.equal(state.linkLabel, procurement.PROCUREMENT_LINK_LABEL)
  assert.equal(state.facts.Contracting, 'Comptroller — State Purchasing')
  assert.equal(county.url, undefined)
  assert.equal(county.linkLabel, undefined)
})

test('country portals are well-formed and unique', () => {
  const sites = countries.COUNTRY_SITES
  assert.ok(sites.length >= 100, `only ${sites.length} countries`)
  const codes = new Set()
  for (const c of sites) {
    assert.match(c.code, /^[A-Z]{2}$/, c.name)
    assert.ok(!codes.has(c.code), `duplicate ${c.code}`)
    codes.add(c.code)
    assert.ok(['https:', 'http:'].includes(new URL(c.url).protocol), c.name)
    assert.ok(Math.abs(c.lat) <= 90 && Math.abs(c.lng) <= 180, c.name)
    assert.ok(c.portal.length > 1, c.name)
  }
  // Deliberately excluded: China, Kosovo, Malaysia, Russia, Tajikistan, Middle East.
  for (const code of [
    'CN',
    'XK',
    'MY',
    'RU',
    'TJ',
    'SA',
    'AE',
    'QA',
    'KW',
    'BH',
    'OM',
    'JO',
    'IL',
    'LB',
  ])
    assert.ok(!codes.has(code), `${code} should be excluded`)
  for (const m of countries.MULTILATERAL_SITES)
    assert.equal(new URL(m.url).protocol, 'https:', m.name)
})

test('every live response carries the country and multinational layer', () => {
  const { points, categories } = census.normalizeRegions({ features: [] }, null)
  const ids = categories.map((c) => c.id)
  assert.ok(ids.includes('country') && ids.includes('multilateral'))
  const us = points.find((p) => p.id === 'country-US')
  assert.equal(us.url, 'https://sam.gov/')
  assert.equal(us.linkLabel, countries.COUNTRY_LINK_LABEL)
  assert.equal(
    points.filter((p) => p.category === 'country').length,
    countries.COUNTRY_SITES.length
  )
  assert.ok(points.some((p) => p.id === 'multilateral-EU'))
})
