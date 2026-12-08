// National e-procurement portals plus multinational tender platforms, shown as
// map points beside the Census state layer. Each portal was checked against its
// own site or an official/trade.gov reference (Dec 2026). Points sit on the
// capital (or the platform's seat for multinational ones). Static data: it adds
// no network requests and is frozen so callers can't mutate it.
//
// Excluded on purpose: China, Kosovo, Malaysia, Russia, Tajikistan and the
// Middle East (Saudi Arabia, UAE, Qatar, Kuwait, Bahrain, Oman, Jordan, Israel,
// Lebanon).

export const COUNTRY = { id: 'country', label: 'Country', color: '#6366f1', glyph: '🏛️' }
export const MULTILATERAL = {
  id: 'multilateral',
  label: 'Multinational',
  color: '#8b5cf6',
  glyph: '🌐',
}
export const COUNTRY_LINK_LABEL = 'National procurement portal ↗'
export const MULTILATERAL_LINK_LABEL = 'Tender platform ↗'

// [ISO code, name, lat, lng, portal url, portal name]
// prettier-ignore
const COUNTRIES = [
  // Americas
  ['US', 'United States', 38.9, -77.04, 'https://sam.gov/', 'SAM.gov'],
  ['CA', 'Canada', 45.42, -75.7, 'https://canadabuys.canada.ca/', 'CanadaBuys'],
  ['MX', 'Mexico', 19.43, -99.13, 'https://comprasmx.buengobierno.gob.mx/', 'ComprasMX'],
  ['GT', 'Guatemala', 14.63, -90.51, 'https://www.guatecompras.gt/', 'Guatecompras'],
  ['BZ', 'Belize', 17.25, -88.77, 'https://www.procurement.gov.bz/', 'Belize Procurement Portal'],
  ['SV', 'El Salvador', 13.69, -89.22, 'https://www.comprasal.gob.sv/', 'COMPRASAL'],
  ['HN', 'Honduras', 14.07, -87.19, 'https://www.honducompras.gob.hn/', 'HonduCompras'],
  ['NI', 'Nicaragua', 12.11, -86.24, 'https://www.nicaraguacompra.gob.ni/', 'NicaraguaCompra'],
  ['CR', 'Costa Rica', 9.93, -84.08, 'https://www.sicop.go.cr/', 'SICOP'],
  ['PA', 'Panama', 8.98, -79.52, 'https://www.panamacompra.gob.pa/', 'PanamaCompra'],
  ['BS', 'Bahamas', 25.05, -77.35, 'https://bahamas.bonfirehub.com/', 'Bahamas eProcurement Portal'],
  ['JM', 'Jamaica', 18.0, -76.79, 'https://www.gojep.gov.jm/', 'GOJEP'],
  ['HT', 'Haiti', 18.54, -72.34, 'https://www.cnmp.gouv.ht/', 'CNMP'],
  ['DO', 'Dominican Republic', 18.47, -69.9, 'https://www.dgcp.gob.do/', 'Contrataciones Públicas (DGCP)'],
  ['BB', 'Barbados', 13.1, -59.62, 'https://gov-bb.bonfirehub.com/portal/?tab=openOpportunities', 'Barbados eProcurement Portal'],
  ['GY', 'Guyana', 6.8, -58.16, 'https://www.npta.gov.gy/', 'NPTA'],
  ['CO', 'Colombia', 4.71, -74.07, 'https://www.colombiacompra.gov.co/', 'Colombia Compra Eficiente (SECOP)'],
  ['EC', 'Ecuador', -0.18, -78.47, 'https://www.compraspublicas.gob.ec/', 'Compras Públicas (SERCOP)'],
  ['PE', 'Peru', -12.05, -77.04, 'https://www.gob.pe/oece', 'OECE / SEACE'],
  ['BO', 'Bolivia', -16.5, -68.15, 'https://www.sicoes.gob.bo/', 'SICOES'],
  ['BR', 'Brazil', -15.79, -47.88, 'https://www.gov.br/compras/', 'Compras.gov.br'],
  ['PY', 'Paraguay', -25.26, -57.58, 'https://www.contrataciones.gov.py/', 'Contrataciones Públicas (DNCP)'],
  ['UY', 'Uruguay', -34.9, -56.16, 'https://www.gub.uy/agencia-reguladora-compras-estatales/', 'Compras Estatales (ARCE)'],
  ['AR', 'Argentina', -34.6, -58.38, 'https://comprar.gob.ar/', 'COMPR.AR'],
  ['CL', 'Chile', -33.45, -70.67, 'https://www.mercadopublico.cl/', 'Mercado Público'],
  // Europe
  ['GB', 'United Kingdom', 51.51, -0.13, 'https://www.find-tender.service.gov.uk/', 'Find a Tender'],
  ['IE', 'Ireland', 53.35, -6.26, 'https://www.etenders.gov.ie/', 'eTenders'],
  ['IS', 'Iceland', 64.15, -21.94, 'https://www.utbodsvefur.is/', 'Útboðsvefur'],
  ['NO', 'Norway', 59.91, 10.75, 'https://www.doffin.no/', 'Doffin'],
  ['SE', 'Sweden', 59.33, 18.07, 'https://www.upphandlingsmyndigheten.se/', 'Upphandlingsmyndigheten'],
  ['FI', 'Finland', 60.17, 24.94, 'https://www.hankintailmoitukset.fi/', 'Hilma'],
  ['DK', 'Denmark', 55.68, 12.57, 'https://www.udbud.dk/', 'udbud.dk'],
  ['EE', 'Estonia', 59.44, 24.75, 'https://riigihanked.riik.ee/', 'Riigihangete register'],
  ['LV', 'Latvia', 56.95, 24.11, 'https://www.eis.gov.lv/', 'EIS'],
  ['LT', 'Lithuania', 54.69, 25.28, 'https://viesiejipirkimai.lt/', 'CVP IS'],
  ['PL', 'Poland', 52.23, 21.01, 'https://ezamowienia.gov.pl/', 'e-Zamówienia'],
  ['DE', 'Germany', 52.52, 13.4, 'https://www.oeffentlichevergabe.de/', 'oeffentlichevergabe.de'],
  ['NL', 'Netherlands', 52.37, 4.9, 'https://www.tenderned.nl/', 'TenderNed'],
  ['BE', 'Belgium', 50.85, 4.35, 'https://www.publicprocurement.be/', 'BOSA e-Procurement'],
  ['LU', 'Luxembourg', 49.61, 6.13, 'https://pmp.b2g.etat.lu/', 'Portail des marchés publics'],
  ['FR', 'France', 48.86, 2.35, 'https://www.boamp.fr/', 'BOAMP'],
  ['CH', 'Switzerland', 46.95, 7.45, 'https://www.simap.ch/', 'simap.ch'],
  ['AT', 'Austria', 48.21, 16.37, 'https://www.bbg.gv.at/', 'Bundesbeschaffung (BBG)'],
  ['CZ', 'Czechia', 50.08, 14.44, 'https://nen.nipez.cz/', 'NEN'],
  ['SK', 'Slovakia', 48.15, 17.11, 'https://www.uvo.gov.sk/', 'ÚVO'],
  ['HU', 'Hungary', 47.5, 19.04, 'https://ekr.gov.hu/', 'EKR'],
  ['SI', 'Slovenia', 46.06, 14.51, 'https://www.enarocanje.si/', 'e-Naročanje'],
  ['HR', 'Croatia', 45.81, 15.98, 'https://eojn.hr/', 'EOJN RH'],
  ['IT', 'Italy', 41.9, 12.5, 'https://www.acquistinretepa.it/', 'Acquisti in Rete PA'],
  ['MT', 'Malta', 35.9, 14.51, 'https://www.etenders.gov.mt/', 'eTenders Malta'],
  ['ES', 'Spain', 40.42, -3.7, 'https://contrataciondelestado.es/', 'Plataforma de Contratación del Sector Público'],
  ['PT', 'Portugal', 38.72, -9.14, 'https://www.base.gov.pt/', 'Portal BASE'],
  ['GR', 'Greece', 37.98, 23.73, 'https://portal.eprocurement.gov.gr/', 'ESIDIS'],
  ['CY', 'Cyprus', 35.17, 33.36, 'https://www.eprocurement.gov.cy/', 'e-PPS'],
  ['RO', 'Romania', 44.43, 26.1, 'https://www.e-licitatie.ro/', 'SEAP / SICAP'],
  ['BG', 'Bulgaria', 42.7, 23.32, 'https://app.eop.bg/', 'CAIS EOP'],
  ['RS', 'Serbia', 44.79, 20.45, 'https://jnportal.ujn.gov.rs/', 'Portal javnih nabavki'],
  ['BA', 'Bosnia and Herzegovina', 43.86, 18.41, 'https://www.ejn.gov.ba/', 'e-Nabavke'],
  ['ME', 'Montenegro', 42.44, 19.26, 'https://cejn.gov.me/', 'CEJN'],
  ['MK', 'North Macedonia', 42.0, 21.43, 'https://e-nabavki.gov.mk/', 'ESJN'],
  ['AL', 'Albania', 41.33, 19.82, 'https://www.app.gov.al/', 'Agjencia e Prokurimit Publik'],
  ['MD', 'Moldova', 47.01, 28.86, 'https://mtender.gov.md/', 'MTender'],
  ['UA', 'Ukraine', 50.45, 30.52, 'https://prozorro.gov.ua/', 'Prozorro'],
  ['BY', 'Belarus', 53.9, 27.56, 'https://www.icetrade.by/', 'IceTrade'],
  ['TR', 'Türkiye', 39.93, 32.86, 'https://ekap.kik.gov.tr/', 'EKAP'],
  // Caucasus & Central Asia
  ['GE', 'Georgia', 41.72, 44.79, 'https://tenders.procurement.gov.ge/', 'Ge-GP'],
  ['AM', 'Armenia', 40.18, 44.51, 'https://armeps.am/', 'ARMEPS'],
  ['AZ', 'Azerbaijan', 40.41, 49.87, 'https://www.etender.gov.az/', 'e-Tender'],
  ['KZ', 'Kazakhstan', 51.17, 71.45, 'https://goszakup.gov.kz/', 'Goszakup'],
  ['KG', 'Kyrgyzstan', 42.87, 74.59, 'http://zakupki.gov.kg/', 'Zakupki.gov.kg'],
  ['UZ', 'Uzbekistan', 41.3, 69.24, 'https://xarid.uzex.uz/', 'Davlat Xaridlari'],
  ['MN', 'Mongolia', 47.92, 106.92, 'https://www.tender.gov.mn/', 'Tender.gov.mn'],
  // Asia-Pacific
  ['JP', 'Japan', 35.68, 139.69, 'https://www.p-portal.go.jp/', 'Government Procurement Portal'],
  ['KR', 'South Korea', 37.57, 126.98, 'https://www.g2b.go.kr/', 'KONEPS'],
  ['TW', 'Taiwan', 25.03, 121.57, 'https://web.pcc.gov.tw/', 'Government e-Procurement System'],
  ['IN', 'India', 28.61, 77.21, 'https://eprocure.gov.in/', 'CPPP'],
  ['PK', 'Pakistan', 33.69, 73.04, 'https://eprocure.gov.pk/', 'EPADS'],
  ['BD', 'Bangladesh', 23.81, 90.41, 'https://www.eprocure.gov.bd/', 'e-GP'],
  ['NP', 'Nepal', 27.72, 85.32, 'https://www.bolpatra.gov.np/', 'Bolpatra e-GP'],
  ['BT', 'Bhutan', 27.47, 89.64, 'https://www.egp.gov.bt/', 'e-GP Bhutan'],
  ['LK', 'Sri Lanka', 6.93, 79.85, 'https://www.promise.lk/', 'PROMISe'],
  ['TH', 'Thailand', 13.76, 100.5, 'https://www.gprocurement.go.th/', 'e-GP Thailand'],
  ['VN', 'Vietnam', 21.03, 105.85, 'https://muasamcong.mof.gov.vn/', 'National E-Procurement System'],
  ['PH', 'Philippines', 14.6, 120.98, 'https://www.philgeps.gov.ph/', 'PhilGEPS'],
  ['SG', 'Singapore', 1.35, 103.82, 'https://www.gebiz.gov.sg/', 'GeBIZ'],
  ['ID', 'Indonesia', -6.21, 106.85, 'https://inaproc.id/', 'INAPROC'],
  ['AU', 'Australia', -35.28, 149.13, 'https://www.tenders.gov.au/', 'AusTender'],
  ['NZ', 'New Zealand', -41.29, 174.78, 'https://www.gets.govt.nz/', 'GETS'],
  // Africa
  ['MA', 'Morocco', 34.02, -6.83, 'https://www.marchespublics.gov.ma/', 'Portail marocain des marchés publics'],
  ['TN', 'Tunisia', 36.81, 10.18, 'https://www.tuneps.tn/', 'TUNEPS'],
  ['EG', 'Egypt', 30.04, 31.24, 'https://www.etenders.gov.eg/', 'Egypt e-Tenders'],
  ['SN', 'Senegal', 14.72, -17.47, 'https://www.marchespublics.sn/', 'Marchés publics du Sénégal'],
  ['SL', 'Sierra Leone', 8.48, -13.23, 'https://www.nppa.gov.sl/', 'NPPA'],
  ['LR', 'Liberia', 6.3, -10.8, 'https://www.ppcc.gov.lr/', 'PPCC'],
  ['CI', "Côte d'Ivoire", 5.36, -4.01, 'https://www.marchespublics.ci/', 'DGMP'],
  ['GH', 'Ghana', 5.6, -0.19, 'https://www.ghaneps.gov.gh/', 'GHANEPS'],
  ['BJ', 'Benin', 6.5, 2.63, 'https://www.marches-publics.bj/', 'Portail des marchés publics'],
  ['NG', 'Nigeria', 9.08, 7.4, 'https://www.bpp.gov.ng/', 'Bureau of Public Procurement'],
  ['CM', 'Cameroon', 3.85, 11.5, 'https://www.marchespublics.cm/', 'COLEPS'],
  ['ET', 'Ethiopia', 9.03, 38.74, 'https://egp.ppa.gov.et/egp/home', 'e-GP Ethiopia'],
  ['UG', 'Uganda', 0.35, 32.58, 'https://egpuganda.go.ug/', 'e-GP Uganda'],
  ['KE', 'Kenya', -1.29, 36.82, 'https://tenders.go.ke/', 'PPIP'],
  ['RW', 'Rwanda', -1.94, 30.06, 'https://www.umucyo.gov.rw/', 'Umucyo'],
  ['TZ', 'Tanzania', -6.16, 35.75, 'https://nest.go.tz/', 'NeST'],
  ['MW', 'Malawi', -13.96, 33.79, 'https://www.ppda.mw/', 'PPDA'],
  ['ZM', 'Zambia', -15.39, 28.32, 'https://www.zppa.org.zm/', 'ZPPA'],
  ['ZW', 'Zimbabwe', -17.83, 31.05, 'https://egp.praz.org.zw/', 'PRAZ e-GP'],
  ['ZA', 'South Africa', -25.75, 28.19, 'https://www.etenders.gov.za/', 'eTenders'],
  ['SZ', 'Eswatini', -26.31, 31.14, 'https://www.esppra.co.sz/', 'ESPPRA'],
  ['MU', 'Mauritius', -20.16, 57.5, 'https://publicprocurement.govmu.org/', 'Public Procurement Portal'],
]

// [id, name, lat, lng, url, blurb]
// prettier-ignore
const MULTILATERALS = [
  ['EU', 'European Union (TED)', 49.61, 6.13, 'https://ted.europa.eu/', 'Tenders Electronic Daily, the EU-wide notice journal.'],
  ['UN', 'United Nations (UNGM)', 40.75, -73.97, 'https://www.ungm.org/', 'UN Global Marketplace, the common UN agency tender portal.'],
  ['IDB', 'Inter-American Development Bank', 38.9, -77.04, 'https://www.iadb.org/en/how-we-can-work-together/procurement', 'IDB-financed project procurement across Latin America.'],
]

const freeze = (rows, map) => Object.freeze(rows.map((row) => Object.freeze(map(row))))

export const COUNTRY_SITES = freeze(COUNTRIES, ([code, name, lat, lng, url, portal]) => ({
  code,
  name,
  lat,
  lng,
  url,
  portal,
}))

export const MULTILATERAL_SITES = freeze(MULTILATERALS, ([code, name, lat, lng, url, blurb]) => ({
  code,
  name,
  lat,
  lng,
  url,
  blurb,
}))

// Built once; every regions response reuses the same array (cheap, cacheable).
export const COUNTRY_POINTS = Object.freeze([
  ...COUNTRY_SITES.map((c) => ({
    id: `country-${c.code}`,
    title: c.name,
    lat: c.lat,
    lng: c.lng,
    category: COUNTRY.id,
    blurb: `${c.name} — national government procurement.`,
    url: c.url,
    linkLabel: COUNTRY_LINK_LABEL,
    facts: { Tier: 'country', Code: c.code, Portal: c.portal },
  })),
  ...MULTILATERAL_SITES.map((m) => ({
    id: `multilateral-${m.code}`,
    title: m.name,
    lat: m.lat,
    lng: m.lng,
    category: MULTILATERAL.id,
    blurb: m.blurb,
    url: m.url,
    linkLabel: MULTILATERAL_LINK_LABEL,
    facts: { Tier: 'multinational' },
  })),
])
