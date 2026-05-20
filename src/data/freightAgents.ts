export interface FreightAgent {
  name: string
  type: 'shipping_line' | 'freight_forwarder' | 'customs_broker' | 'chartering_agent'
  phone: string
  email: string
  address: string
  services: string[]
  specialization: string[]
  certifications: string[]
}

export interface PortFreightData {
  portId: string
  portName: string
  shippingLines: FreightAgent[]
  freightForwarders: FreightAgent[]
  customsBrokers: FreightAgent[]
  averageFreightRate: string
  transitTime: string
}

export const portFreightData: PortFreightData[] = [
  {
    portId: 'jnpt',
    portName: 'Jawaharlal Nehru Port (JNPT)',
    shippingLines: [
      { name: 'Maersk Line India', type: 'shipping_line', phone: '+91-22-27242000', email: 'india@maersk.com', address: 'JNPT, Navi Mumbai 400707', services: ['Container shipping', 'Reefer', 'Project cargo'], specialization: ['Global container services', 'Cold chain'], certifications: ['ISO 9001', 'CMA'] },
      { name: 'MSC India', type: 'shipping_line', phone: '+91-22-27642000', email: 'mumbai@msc.com', address: 'Sea Bird Bldg, JNPT, Navi Mumbai', services: ['Container', 'LCL', 'FCL'], specialization: ['Mediterranean routes', 'Global coverage'], certifications: ['ISO 9001'] },
      { name: 'CMA CGM India', type: 'shipping_line', phone: '+91-22-27662200', email: 'jnnpt@cmacgm.com', address: 'APM Terminals, JNPT, Navi Mumbai', services: ['Container', 'Reefer', 'OOG'], specialization: ['Europe routes', 'French connections'], certifications: ['CMA CGM certified'] },
      { name: 'Hapag-Lloyd India', type: 'shipping_line', phone: '+91-22-27242050', email: 'mumbai@hlag.com', address: 'JNPT Administrative Area, Navi Mumbai', services: ['Container', 'Project logistics'], specialization: ['Germany/Europe', 'Transatlantic'], certifications: ['ISO 28000'] },
      { name: 'Evergreen Line India', type: 'shipping_line', phone: '+91-22-27242200', email: 'jnpt@evergreen-shipping.com', address: 'JNPT, Sector 18, Navi Mumbai', services: ['Container', 'Heavy lift'], specialization: ['Asia routes', 'Taiwan connections'], certifications: [] },
    ],
    freightForwarders: [
      { name: 'MGL Logistics', type: 'freight_forwarder', phone: '+91-22-27600000', email: 'ops@mglindia.com', address: 'Sector 1, JNPT, Navi Mumbai 400707', services: ['EXIM handling', 'Project cargo', 'Warehousing'], specialization: ['Multi-modal logistics', 'Customs clearance'], certifications: ['FIEO member', 'ISO 9001'] },
      { name: 'N无法亚货运代理', type: 'freight_forwarder', phone: '+91-22-27614400', email: 'info@nmkl.in', address: 'JNPT Township, Navi Mumbai', services: ['Sea freight', 'Air freight', 'Customs'], specialization: ['China trade', 'Door-to-door'], certifications: ['IATA', 'CCTV'] },
      { name: 'Blue Dart Express', type: 'freight_forwarder', phone: '+91-22-66001100', email: 'corporate@bluedart.com', address: 'Plot 5, MIDC Talegaon, Pune', services: ['Express cargo', 'Air freight', 'Warehousing'], specialization: ['Time-critical shipments', 'E-commerce'], certifications: ['ISO 9001', 'IATA'] },
      { name: 'DB Schenker India', type: 'freight_forwarder', phone: '+91-22-67002800', email: 'info.in@dbschenker.com', address: 'Kochi Bhavan, Andheri E, Mumbai', services: ['Sea freight', 'Air freight', 'Road freight', 'Contract logistics'], specialization: ['Global network', 'Automotive logistics'], certifications: ['ISO 9001', 'TAPA-F'] },
      { name: 'Kuehne+Nagel India', type: 'freight_forwarder', phone: '+91-22-27574000', email: 'mumbai.india@kuehne-nagel.com', address: 'Ghatkopar Vidyavihar W, Mumbai 400086', services: ['Sea freight', 'Air freight', 'Contract logistics'], specialization: ['Pharma logistics', 'High-tech logistics'], certifications: ['GDP certified', 'ISO 28000'] },
    ],
    customsBrokers: [
      { name: 'Mohan Brokerage', type: 'customs_broker', phone: '+91-22-27641000', email: 'customs@mohanbrokerage.com', address: 'JNPT Custom House, Navi Mumbai', services: ['Import clearance', 'Export documentation', 'Duty calculation'], specialization: ['Container cargo', 'Project imports'], certifications: ['CHA license'] },
      { name: 'Linkshipping Customs', type: 'customs_broker', phone: '+91-22-27651100', email: 'ops@linkshipping.in', address: 'JNPT, Sector 5, Navi Mumbai', services: ['Customs clearance', 'Bonded cargo', 'DGFT licensing'], specialization: ['Chemical imports', 'Restricted items'], certifications: ['CHA licensed'] },
    ],
    averageFreightRate: '$1,800-3,200 per TEU',
    transitTime: '12-18 days to Singapore, 28-35 days to Europe',
  },
  {
    portId: 'mumbai',
    portName: 'Mumbai Port Trust (MbPT)',
    shippingLines: [
      { name: 'Shipping Corporation of India', type: 'shipping_line', phone: '+91-22-66602000', email: 'info@shipcorp.com', address: 'Shipping House, 245 President, Mumbai 400001', services: ['Liner services', 'Tanker', 'Dry cargo'], specialization: ['Indian coastal', 'Middle East routes'], certifications: ['ISO 9001'] },
      { name: 'OOCL India', type: 'shipping_line', phone: '+91-22-22070011', email: 'india@oocl.com', address: 'Pirojshanagar, Cuffe Parade, Mumbai 400005', services: ['Container', 'LCL consolidation'], specialization: ['Trans-Pacific', 'Intra-Asia'], certifications: [] },
      { name: 'Yang Ming India', type: 'shipping_line', phone: '+91-22-66306600', email: 'mumbai@yangming.com', address: 'World Trade Centre, Cuffe Parade, Mumbai', services: ['Container', 'Reefer'], specialization: ['Taiwan routes', 'Intra-Asia'], certifications: [] },
    ],
    freightForwarders: [
      { name: 'Apex Maritime', type: 'freight_forwarder', phone: '+91-22-66620000', email: 'mumbai@apexmaritime.com', address: 'Pirojshanagar, Mumbai 400079', services: ['Sea freight', 'Customs brokerage'], specialization: ['US trade', 'FDA compliance'], certifications: ['FIEO member'] },
      { name: 'Ocean Consolidators India', type: 'freight_forwarder', phone: '+91-22-22888000', email: 'info@oceanconindia.com', address: 'Churchgate Station Bldg, Mumbai 400020', services: ['NVOCC', 'LCL consolidation'], specialization: ['UK/Europe routes', 'LCL services'], certifications: [] },
    ],
    customsBrokers: [
      { name: 'Mumbai CHA Services', type: 'customs_broker', phone: '+91-22-22650000', email: 'customs@mcha.in', address: 'Mumbai Port Custom House, Mumbai 400001', services: ['All cargo clearance', 'Bonded warehouse'], specialization: ['Bulk cargo', 'Liquid chemicals'], certifications: ['CHA'] },
    ],
    averageFreightRate: '$1,600-2,800 per TEU',
    transitTime: 'Same as JNPT for most routes',
  },
  {
    portId: 'mundra',
    portName: 'Mundra Port',
    shippingLines: [
      { name: 'Adani Ports Logistics', type: 'shipping_line', phone: '+91-2836-260000', email: 'info@adaniports.com', address: 'Mundra Port, Kutch, Gujarat 370615', services: ['Container', 'Bulk', 'Liquid cargo'], specialization: ['Northern hinterland', 'Rail connectivity'], certifications: ['ISO 9001', 'ISO 14001'] },
      { name: 'MSC Mundra', type: 'shipping_line', phone: '+91-2836-260200', email: 'mundra@msc.com', address: 'Mundra Port SEZ, Gujarat', services: ['Container', 'Direct calls'], specialization: ['Direct Europe', 'Middle East'], certifications: [] },
    ],
    freightForwarders: [
      { name: 'Adani Logistics Services', type: 'freight_forwarder', phone: '+91-2836-270000', email: 'logistics@adani.com', address: 'Mundra Port Area, Kutch, Gujarat', services: ['Container freight', 'Rail freight', 'Warehousing'], specialization: ['Container trains', 'Northern India connectivity'], certifications: ['ISO 9001'] },
      { name: 'Gujarat Freight Services', type: 'freight_forwarder', phone: '+91-2836-220100', email: 'info@gujratfreight.com', address: 'Mundra, Kutch, Gujarat', services: ['EXIM handling', 'Door delivery'], specialization: ['Textile trade', 'Chemical logistics'], certifications: [] },
    ],
    customsBrokers: [
      { name: 'Mundra Customs Broker', type: 'customs_broker', phone: '+91-2836-260400', email: 'customs@mundraport.com', address: 'Mundra Port Custom House, Gujarat', services: ['Import', 'Export', 'Duty consultation'], specialization: ['Chemical cargo', 'Bulk imports'], certifications: ['CHA licensed'] },
    ],
    averageFreightRate: '$1,400-2,600 per TEU',
    transitTime: '2-3 days advantage over Mumbai for N India',
  },
  {
    portId: 'kandla',
    portName: 'Kandla Port (Deendayal)',
    shippingLines: [
      { name: 'Deendayal Port Authority Logistics', type: 'shipping_line', phone: '+91-2836-260150', email: 'info@deendayalports.gov.in', address: 'Kandla Port, Kutch, Gujarat 370201', services: ['Bulk cargo', 'Containers', 'Liquid terminal'], specialization: ['Chemical trade', 'Salt exports'], certifications: ['ISO 9001'] },
    ],
    freightForwarders: [
      { name: 'Kandla Freight Services', type: 'freight_forwarder', phone: '+91-2836-220200', email: 'ops@kandlafreight.in', address: 'Kandla Port Area, Gujarat', services: ['Bulk handling', 'Chemical logistics'], specialization: ['Salt', 'Chemical exports'], certifications: [] },
    ],
    customsBrokers: [
      { name: 'Gujarat Customs House', type: 'customs_broker', phone: '+91-2836-260300', email: 'kandla.customs@gov.in', address: 'Kandla Custom House, Gujarat', services: ['All cargo types'], specialization: ['Bulk liquid', 'Chemicals'], certifications: ['Government CHA'] },
    ],
    averageFreightRate: '$1,200-2,200 per TEU',
    transitTime: 'Rail to Delhi in 36-48 hours',
  },
  {
    portId: 'chennai',
    portName: 'Chennai Port (incl. Kattupalli)',
    shippingLines: [
      { name: 'Chennai Port Trust Shipping', type: 'shipping_line', phone: '+91-44-25362000', email: 'info@chennaiport.gov.in', address: 'Chennai Port Trust, Chennai 600001', services: ['Container', 'Automobile terminal', 'Bulk'], specialization: ['Auto exports', 'Tamil Nadu hinterland'], certifications: ['ISO 9001'] },
      { name: 'CMA CGM Chennai', type: 'shipping_line', phone: '+91-44-25258000', email: 'chennai@cmacgm.com', address: 'Chennai Port, Chennai', services: ['Container', 'Automotive logistics'], specialization: ['Bangalore tech corridor', 'Auto parts'], certifications: [] },
    ],
    freightForwarders: [
      { name: 'Chennai Freight Services', type: 'freight_forwarder', phone: '+91-44-25220000', email: 'info@chennaifreight.com', address: 'Rajaji Nagar, Chennai 600085', services: ['Sea freight', 'Multi-modal'], specialization: ['Auto parts logistics', 'IT hardware'], certifications: ['ISO 9001'] },
      { name: 'AAE Confair', type: 'freight_forwarder', phone: '+91-44-25331000', email: 'ops@aaeconfair.com', address: 'Nungambakkam, Chennai 600034', services: ['Air freight', 'Sea freight', 'Warehousing'], specialization: ['Perishables', 'Electronics'], certifications: ['IATA'] },
    ],
    customsBrokers: [
      { name: 'Chennai Customs House', type: 'customs_broker', phone: '+91-44-25232000', email: 'chennai.customs@gov.in', address: 'Chennai Port Trust, Chennai', services: ['All clearance', 'Auto imports'], specialization: ['Automotive', 'Electronics'], certifications: ['CHA licensed'] },
    ],
    averageFreightRate: '$1,500-2,700 per TEU',
    transitTime: '18-22 days to Singapore hub',
  },
  {
    portId: 'visakhapatnam',
    portName: 'Visakhapatnam Port',
    shippingLines: [
      { name: 'Visakhapatnam Port Shipping', type: 'shipping_line', phone: '+91-891-2561600', email: 'info@vizagport.com', address: 'Visakhapatnam Port Trust, Visakhapatnam 530017', services: ['Iron ore', 'Coal', 'Containers'], specialization: ['Steel corridor', 'Mining logistics'], certifications: ['ISO 9001'] },
    ],
    freightForwarders: [
      { name: 'Vizag Freight Services', type: 'freight_forwarder', phone: '+91-891-2523600', email: 'ops@vizagfreight.com', address: 'MVP Colony, Visakhapatnam 530017', services: ['Bulk cargo', 'Project logistics'], specialization: ['Steel imports', 'Mining equipment'], certifications: [] },
    ],
    customsBrokers: [
      { name: 'Vizag Customs House', type: 'customs_broker', phone: '+91-891-2561700', email: 'vizag.customs@gov.in', address: 'Visakhapatnam Port, AP', services: ['Ore clearance', 'Industrial imports'], specialization: ['Steel industry', 'Mining'], certifications: ['CHA'] },
    ],
    averageFreightRate: '$1,600-2,800 per TEU',
    transitTime: '3-4 days by rail to Hyderabad',
  },
  {
    portId: 'kolkata',
    portName: 'Kolkata Port Trust (incl. Haldia)',
    shippingLines: [
      { name: 'Kolkata Port Shipping', type: 'shipping_line', phone: '+91-33-22207000', email: 'info@kolkataport.com', address: 'Kolkata Port Trust, Kolkata 700001', services: ['Container', 'Bulk', 'River cargo'], specialization: ['Bengal/Bihar trade', 'Nepal route'], certifications: ['ISO 9001'] },
    ],
    freightForwarders: [
      { name: 'Kolkata Freight Services', type: 'freight_forwarder', phone: '+91-33-22215000', email: 'info@kgpfreight.com', address: 'BBD Bagh, Kolkata 700001', services: ['River logistics', 'Inland waterway'], specialization: ['Jute', 'Tea exports'], certifications: [] },
    ],
    customsBrokers: [
      { name: 'Kolkata Custom House', type: 'customs_broker', phone: '+91-33-22206000', email: 'kolkata.customs@gov.in', address: 'Kolkata Port, West Bengal', services: ['All types'], specialization: ['Tea', 'Jute'], certifications: ['CHA'] },
    ],
    averageFreightRate: '$1,700-3,000 per TEU',
    transitTime: 'Landlocked cargo via rail to Nepal',
  },
  {
    portId: 'paradip',
    portName: 'Paradip Port Trust',
    shippingLines: [
      { name: 'Paradip Port Authority', type: 'shipping_line', phone: '+91-672-2252000', email: 'info@paradipport.gov.in', address: 'Paradip Port Trust, Odisha 754142', services: ['Bulk', 'Coal', 'Iron ore'], specialization: ['Steel industry', 'Power plant cargo'], certifications: ['ISO 9001'] },
    ],
    freightForwarders: [
      { name: 'Paradip Freight Services', type: 'freight_forwarder', phone: '+91-672-2252500', email: 'ops@paradipfreight.com', address: 'Paradip, Odisha', services: ['Bulk handling', 'Coal logistics'], specialization: ['Coal imports', 'Steel exports'], certifications: [] },
    ],
    customsBrokers: [
      { name: 'Paradip Customs House', type: 'customs_broker', phone: '+91-672-2252300', email: 'paradip.customs@gov.in', address: 'Paradip Port, Odisha', services: ['Bulk clearance', 'Project cargo'], specialization: ['Coal', 'Steel'], certifications: ['CHA'] },
    ],
    averageFreightRate: '$1,300-2,200 per TEU',
    transitTime: 'Rail to Rourkela steel plants in 8 hours',
  },
  {
    portId: 'cochin',
    portName: 'Cochin Port (Kochi)',
    shippingLines: [
      { name: 'Cochin Port Shipping', type: 'shipping_line', phone: '+91-484-2666800', email: 'info@cochinport.gov.in', address: 'Cochin Port Trust, Kochi 682009', services: ['Container', 'Coir exports', 'Spice trade'], specialization: ['Pepper exports', 'Cashew imports'], certifications: ['ISO 9001'] },
    ],
    freightForwarders: [
      { name: 'Cochin Freight Services', type: 'freight_forwarder', phone: '+91-484-2221200', email: 'ops@cochinfreight.com', address: 'Willington Island, Kochi 682003', services: ['Spice logistics', 'Cashew imports'], specialization: ['Pepper trade', 'Marine exports'], certifications: ['FIEO member'] },
    ],
    customsBrokers: [
      { name: 'Cochin Customs House', type: 'customs_broker', phone: '+91-484-2666900', email: 'cochin.customs@gov.in', address: 'Kochi Port Area, Kerala', services: ['All cargo'], specialization: ['Spice exports', 'Cashew imports'], certifications: ['CHA'] },
    ],
    averageFreightRate: '$1,800-3,200 per TEU',
    transitTime: '18 days to UAE, 28 days to Europe',
  },
  {
    portId: 'tuticorin',
    portName: 'Tuticorin Port (V.O.C.)',
    shippingLines: [
      { name: 'V.O. Chidambaranar Port Trust', type: 'shipping_line', phone: '+91-461-2351300', email: 'info@vocport.gov.in', address: 'V.O.C. Port Trust, Tuticorin 628004', services: ['Container', 'Coal imports'], specialization: ['Tamil Nadu south', 'Auto parts corridor'], certifications: ['ISO 9001'] },
    ],
    freightForwarders: [
      { name: 'Tuticorin Freight Services', type: 'freight_forwarder', phone: '+91-461-2351500', email: 'ops@tuticorinfreight.com', address: 'Tuticorin, Tamil Nadu', services: ['EXIM handling'], specialization: ['Salt', 'Fertilizer imports'], certifications: [] },
    ],
    customsBrokers: [
      { name: 'Tuticorin Customs House', type: 'customs_broker', phone: '+91-461-2351400', email: 'tuticorin.customs@gov.in', address: 'V.O.C. Port, Tamil Nadu', services: ['All clearance'], specialization: ['Coal', 'Fertilizers'], certifications: ['CHA'] },
    ],
    averageFreightRate: '$1,500-2,600 per TEU',
    transitTime: 'Southern Tamil Nadu and Kerala coverage',
  },
  {
    portId: 'icd-kanpur',
    portName: 'ICD Kanpur',
    shippingLines: [],
    freightForwarders: [
      { name: 'CONCOR Kanpur Terminal', type: 'freight_forwarder', phone: '+91-512-2400800', email: 'kanpur@concorindia.com', address: 'ICD Kanpur, Northern Railway, Kanpur 208004', services: ['Rail freight', 'Container handling', 'Customs'], specialization: ['Leather exports', 'Textile corridor'], certifications: ['ISO 9001'] },
      { name: 'Northern Freight Services', type: 'freight_forwarder', phone: '+91-512-2400900', email: 'info@northernfreight.in', address: 'ICD Kanpur, GT Road, Kanpur', services: ['Door delivery', 'Rail transport'], specialization: ['Leather goods', 'Engineering exports'], certifications: [] },
    ],
    customsBrokers: [
      { name: 'Kanpur Customs Broker', type: 'customs_broker', phone: '+91-512-2401000', email: 'customs@kanpuricd.com', address: 'ICD Kanpur, UP', services: ['Container clearance', 'EXIM documentation'], specialization: ['Leather', 'Textile'], certifications: ['CHA'] },
    ],
    averageFreightRate: 'Rail to JNPT: $800-1,400 per TEU',
    transitTime: 'Rail transit to JNPT: 36 hours',
  },
  {
    portId: 'icd-tughlakabad',
    portName: 'ICD Tughlakabad (Delhi)',
    shippingLines: [],
    freightForwarders: [
      { name: 'CONCOR Tughlakabad Terminal', type: 'freight_forwarder', phone: '+91-11-26400000', email: 'tughlakabad@concorindia.com', address: 'ICD Tughlakabad, Mathura Road, Delhi 110044', services: ['Rail freight', 'Container yard', 'Customs clearance'], specialization: ['Electronics imports', 'Delhi NCR distribution'], certifications: ['ISO 9001'] },
      { name: 'Delhi Freight Services', type: 'freight_forwarder', phone: '+91-11-26409000', email: 'ops@delhifreight.com', address: 'Tughlakabad Industrial Area, Delhi', services: ['Air-sea interface', 'Door delivery'], specialization: ['Electronics', 'Pharma imports'], certifications: ['IATA'] },
    ],
    customsBrokers: [
      { name: 'Delhi Customs House (ICD)', type: 'customs_broker', phone: '+91-11-26407000', email: 'icd.customs@delhi.gov.in', address: 'ICD Tughlakabad, Delhi', services: ['All container types'], specialization: ['Electronics', 'Auto parts'], certifications: ['CHA licensed'] },
    ],
    averageFreightRate: 'Rail to Mumbai: $900-1,500 per TEU',
    transitTime: 'Rail to JNPT: 28-36 hours',
  },
]

export function getPortFreightData(portId: string): PortFreightData | undefined {
  return portFreightData.find(p => p.portId === portId)
}

export function getAllFreightAgents(): FreightAgent[] {
  return portFreightData.flatMap(p => [
    ...p.shippingLines,
    ...p.freightForwarders,
    ...p.customsBrokers,
  ])
}

export const commonShippingRoutes = [
  { route: 'Mumbai/JNPT - Dubai', transitDays: 7, freightRate: '$600-1,200 per TEU' },
  { route: 'Mumbai/JNPT - Singapore', transitDays: 14, freightRate: '$1,000-1,800 per TEU' },
  { route: 'Mumbai/JNPT - Rotterdam', transitDays: 28, freightRate: '$2,200-3,800 per TEU' },
  { route: 'Mumbai/JNPT - New York', transitDays: 32, freightRate: '$3,000-4,500 per TEU' },
  { route: 'Mumbai/JNPT - Shanghai', transitDays: 12, freightRate: '$1,200-2,000 per TEU' },
  { route: 'Chennai - Singapore', transitDays: 10, freightRate: '$800-1,400 per TEU' },
  { route: 'Chennai - Rotterdam', transitDays: 26, freightRate: '$2,000-3,400 per TEU' },
  { route: 'Kolkata - Singapore', transitDays: 16, freightRate: '$1,200-2,000 per TEU' },
  { route: 'Cochin - Dubai', transitDays: 5, freightRate: '$500-900 per TEU' },
  { route: 'Mundra - Jeddah', transitDays: 10, freightRate: '$900-1,500 per TEU' },
]