// Official state / territory government-contracting sites, keyed by the exact
// US Census TIGERweb NAME. Each URL was checked against the agency's own .gov
// page (Dec 2026). Frozen so callers can't mutate the shared table.
const SITES = {
  Alabama: ['https://purchasing.alabama.gov/', 'Division of Procurement'],
  Alaska: ['https://oppm.doa.alaska.gov/', 'Office of Procurement and Property Management'],
  Arizona: ['https://spo.az.gov/', 'State Procurement Office'],
  Arkansas: ['https://sas.arkansas.gov/procurement/', 'Office of State Procurement'],
  California: ['https://caleprocure.ca.gov/', 'Cal eProcure (DGS)'],
  Colorado: ['https://osc.colorado.gov/spco', 'State Purchasing & Contracts Office'],
  Connecticut: ['https://portal.ct.gov/das/ctsource', 'CTsource (DAS)'],
  Delaware: ['https://mmp.delaware.gov/', 'Mymarketplace (OMB)'],
  'District of Columbia': ['https://ocp.dc.gov/', 'Office of Contracting and Procurement'],
  Florida: [
    'https://www.dms.myflorida.com/business_operations/state_purchasing',
    'State Purchasing (DMS)',
  ],
  Georgia: ['https://doas.ga.gov/state-purchasing', 'State Purchasing (DOAS)'],
  Hawaii: ['https://spo.hawaii.gov/', 'State Procurement Office'],
  Idaho: ['https://purchasing.idaho.gov/', 'Division of Purchasing'],
  Illinois: ['https://cpo.illinois.gov/', 'Chief Procurement Office'],
  Indiana: ['https://www.in.gov/idoa/procurement/', 'IDOA Procurement'],
  Iowa: ['https://das.iowa.gov/procurement', 'DAS Procurement'],
  Kansas: [
    'https://admin.ks.gov/offices/procurement-and-contracts',
    'Office of Procurement and Contracts',
  ],
  Kentucky: [
    'https://finance.ky.gov/office-of-the-controller/office-of-procurement-services',
    'Office of Procurement Services',
  ],
  Louisiana: ['https://www.doa.la.gov/doa/osp/', 'Office of State Procurement'],
  Maine: ['https://www.maine.gov/dafs/procurementservices/', 'Division of Procurement Services'],
  Maryland: ['https://procurement.maryland.gov/', 'Office of State Procurement'],
  Massachusetts: ['https://www.commbuys.com/', 'COMMBUYS (OSD)'],
  Michigan: ['https://www.michigan.gov/dtmb/procurement', 'DTMB Procurement'],
  Minnesota: ['https://mn.gov/admin/osp/', 'Office of State Procurement'],
  Mississippi: [
    'https://www.dfa.ms.gov/purchasing-travel-and-fleet-management',
    'Office of Purchasing, Travel and Fleet Management',
  ],
  Missouri: ['https://purch.oa.mo.gov/', 'Division of Purchasing'],
  Montana: ['https://doa.mt.gov/spsd/', 'State Procurement Services Division'],
  Nebraska: ['https://das.nebraska.gov/materiel/purchasing.html', 'Materiel Purchasing Bureau'],
  Nevada: ['https://purchasing.nv.gov/', 'State Purchasing Division'],
  'New Hampshire': ['https://das.nh.gov/purchasing/', 'Bureau of Purchase and Property'],
  'New Jersey': ['https://www.nj.gov/treasury/purchase/', 'Division of Purchase and Property'],
  'New Mexico': [
    'https://www.generalservices.state.nm.us/state-purchasing/',
    'State Purchasing Division',
  ],
  'New York': ['https://ogs.ny.gov/procurement', 'OGS Procurement Services'],
  'North Carolina': [
    'https://www.doa.nc.gov/divisions/purchase-contract',
    'Division of Purchase & Contract',
  ],
  'North Dakota': [
    'https://www.omb.nd.gov/doing-business-state/procurement',
    'OMB State Procurement',
  ],
  Ohio: ['https://procure.ohio.gov/', 'Ohio Procurement (DAS)'],
  Oklahoma: [
    'https://oklahoma.gov/omes/divisions/central-purchasing.html',
    'OMES Central Purchasing',
  ],
  Oregon: ['https://oregonbuys.gov/', 'OregonBuys (DAS)'],
  Pennsylvania: [
    'https://www.pa.gov/agencies/dgs/doing-business-with-the-commonwealth',
    'DGS — Doing Business with the Commonwealth',
  ],
  'Rhode Island': ['https://ridop.ri.gov/', 'Division of Purchases'],
  'South Carolina': ['https://procurement.sc.gov/', 'Division of Procurement Services'],
  'South Dakota': [
    'https://boa.sd.gov/central-services/procurement-management/',
    'Office of Procurement Management',
  ],
  Tennessee: ['https://www.tn.gov/generalservices/procurement.html', 'Central Procurement Office'],
  Texas: ['https://comptroller.texas.gov/purchasing/', 'Comptroller — State Purchasing'],
  Utah: ['https://purchasing.utah.gov/', 'Division of Purchasing'],
  Vermont: ['https://bgs.vermont.gov/purchasing', 'Office of Purchasing & Contracting'],
  Virginia: ['https://eva.virginia.gov/', 'eVA (DGS)'],
  Washington: ['https://des.wa.gov/sell/how-work-state', 'Department of Enterprise Services'],
  'West Virginia': ['https://www.state.wv.us/admin/purchase/', 'Purchasing Division'],
  Wisconsin: ['https://vendornet.wi.gov/', 'VendorNet (State Bureau of Procurement)'],
  Wyoming: ['https://ai.wyo.gov/divisions/general-services/purchasing', 'A&I Purchasing'],
  'Puerto Rico': ['https://www.asg.pr.gov/', 'Administración de Servicios Generales'],
  'United States Virgin Islands': ['https://dpp.vi.gov/', 'Department of Property & Procurement'],
  Guam: ['https://gsa.doa.guam.gov/', 'General Services Agency'],
  'Commonwealth of the Northern Mariana Islands': [
    'https://finance.gov.mp/procurement-supply.php',
    'Division of Procurement and Supply',
  ],
  'American Samoa': ['https://procurement.as.gov/', 'Office of Procurement'],
}

export const PROCUREMENT_LINK_LABEL = 'State contracting site ↗'

export const PROCUREMENT_SITES = Object.freeze(
  Object.fromEntries(
    Object.entries(SITES).map(([name, [url, agency]]) => [name, Object.freeze({ url, agency })])
  )
)

// O(1) lookup; tolerant of stray whitespace/case from upstream data.
const BY_KEY = new Map(
  Object.entries(PROCUREMENT_SITES).map(([name, site]) => [name.trim().toLowerCase(), site])
)

export function procurementSite(name) {
  if (typeof name !== 'string') return null
  return BY_KEY.get(name.trim().toLowerCase()) || null
}
