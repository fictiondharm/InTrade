export interface CommodityCategory {
  id: string
  name: string
  hsChapters: string[]
  description: string
  manufacturers: Manufacturer[]
  buyers: Buyer[]
  regulations: Regulation[]
  priceBenchmarks: PriceBenchmark[]
  tradeData: CommodityTradeData
}
export interface Manufacturer {
  name: string
  location: string
  state: string
  annualCapacity: string
  certifications: string[]
  exportMarkets: string[]
  contactEmail: string
  phone: string
}
export interface Buyer {
  name: string
  country: string
  type: string
  annualVolume: string
  keyProducts: string[]
  paymentTerms: string
  lastImportDate: string
}
export interface Regulation {
  type: string
  agency: string
  description: string
  complianceRequired: boolean
  notes: string
}
export interface PriceBenchmark {
  commodity: string
  pricePerKg: string
  currency: string
  basis: string
  lastUpdated: string
  trend: string
}
export interface CommodityTradeData {
  globalDemand: string
  globalSupply: string
  topProducers: string[]
  topConsumers: string[]
  avgImportDuty: string
  freightCostPerTEU: string
  leadTime: string
}

export const commodityDeepDrill: CommodityCategory[] = [
  {
    id: 'cotton-textiles',
    name: 'Cotton and Textiles',
    hsChapters: ['52', '61', '62'],
    description: "India is the world's largest producer of cotton and a leading exporter of cotton yarn, fabrics, and garments. The textile sector contributes 2% to GDP and employs 45 million people.",
    manufacturers: [
      { name: 'Reliance Industries - Textile Division', location: 'Mumbai', state: 'Maharashtra', annualCapacity: '500,000 spindles', certifications: ['OEKO-TEX', 'GOTS', 'ISO 9001'], exportMarkets: ['USA', 'EU', 'Bangladesh', 'UAE'], contactEmail: 'textiles@ril.com', phone: '022-3555-0000' },
      { name: 'Arvind Limited', location: 'Ahmedabad', state: 'Gujarat', annualCapacity: '110 million meters of fabric', certifications: ['OEKO-TEX 100', 'GOTS', 'Fair Trade'], exportMarkets: ['USA', 'EU', 'Japan'], contactEmail: 'exports@arvind.in', phone: '079-2550-7100' },
      { name: 'Raymond Ltd', location: 'Thane', state: 'Maharashtra', annualCapacity: '60 million meters', certifications: ['ISO 14001', 'ISO 9001'], exportMarkets: ['USA', 'EU', 'Middle East'], contactEmail: 'corp@raymond.in', phone: '022-6770-6300' },
      { name: 'Welspun India', location: 'Mumbai', state: 'Maharashtra', annualCapacity: '100 million square meters', certifications: ['OEKO-TEX', 'B SCI', 'ISO 14001'], exportMarkets: ['USA', 'UK', 'Australia'], contactEmail: 'welspun@welspun.com', phone: '022-6660-7200' },
      { name: 'Trident Group', location: 'Bathinda', state: 'Punjab', annualCapacity: '30,000 tonnes yarn', certifications: ['GOTS', 'OCS', 'ISO 9001'], exportMarkets: ['USA', 'EU', 'Canada'], contactEmail: 'trident@tridentgroup.in', phone: '0161-398-0000' },
      { name: 'Vardhman Textiles', location: 'Ludhiana', state: 'Punjab', annualCapacity: '200,000 spindles', certifications: ['OEKO-TEX', 'ISO 9001', 'GOTS'], exportMarkets: ['USA', 'EU', 'Bangladesh'], contactEmail: 'info@vardhtex.com', phone: '0161-222-8900' },
      { name: 'Grasim Industries - Aditya Birla', location: 'Nagda', state: 'Madhya Pradesh', annualCapacity: '300,000 spindles', certifications: ['ISO 9001', 'ISO 14001', 'GOTS'], exportMarkets: ['USA', 'EU', 'Turkey'], contactEmail: 'birla@adityabirla.com', phone: '022-5679-1000' },
      { name: 'RSWM Limited', location: 'Bhilwada', state: 'Rajasthan', annualCapacity: '140,000 spindles', certifications: ['OEKO-TEX', 'ISO 9001'], exportMarkets: ['USA', 'EU', 'Bangladesh'], contactEmail: 'rswm@rswm.in', phone: '01482-245-001' }
    ],
    buyers: [
      { name: 'Target Corporation', country: 'USA', type: 'Retailer', annualVolume: '$500M+', keyProducts: ['Bed linen', 'Bath towels', 'Fabric'], paymentTerms: 'Net 60', lastImportDate: '2024-12' },
      { name: 'Walmart Global Sourcing', country: 'USA', type: 'Retailer', annualVolume: '$800M+', keyProducts: ['Cotton yarn', 'Grey fabric', 'Garments'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'H and M Group', country: 'Sweden', type: 'Retailer', annualVolume: '$300M+', keyProducts: ['Knitwear', 'Woven garments', 'Fabric'], paymentTerms: 'Net 30', lastImportDate: '2024-11' },
      { name: 'PVH Corp (Tommy Hilfiger)', country: 'USA', type: 'Brand', annualVolume: '$200M+', keyProducts: ['Shirts', 'Trousers', 'Jackets'], paymentTerms: 'Net 45', lastImportDate: '2024-10' },
      { name: 'Li and Fung Limited', country: 'Hong Kong', type: 'Trading House', annualVolume: '$600M+', keyProducts: ['All categories', 'Yarn', 'Fabric'], paymentTerms: 'Net 60', lastImportDate: '2024-12' },
      { name: 'Next Retail', country: 'UK', type: 'Retailer', annualVolume: '$150M+', keyProducts: ['Knitwear', 'Wovens'], paymentTerms: 'Net 45', lastImportDate: '2024-11' },
      { name: 'GAP Inc', country: 'USA', type: 'Brand', annualVolume: '$250M+', keyProducts: ['T-shirts', 'Denim', 'Polo shirts'], paymentTerms: 'Net 45', lastImportDate: '2024-10' }
    ],
    regulations: [
      { type: 'Textile Labelling', agency: 'BIS', description: 'Mandatory fiber content and country of origin labeling', complianceRequired: true, notes: 'All garments must carry BIS compliant labels' },
      { type: 'REACH Compliance', agency: 'EU', description: 'Chemical restrictions in textiles for EU market', complianceRequired: true, notes: 'AZO dyes, PCP, cadmium restricted' },
      { type: 'Customs Valuation', agency: 'CBIC', description: 'Transaction value based customs clearance', complianceRequired: true, notes: 'RCAF required for export to certain countries' },
      { type: 'Quality Certification', agency: 'Export Promotion Councils', description: 'Export quality certification', complianceRequired: true, notes: 'Apeda for organic, Tea Board for tea-specific textiles' },
      { type: 'Anti-Dumping Duties', agency: 'DGTR', description: 'Countervailing measures on Chinese textiles', complianceRequired: true, notes: 'Duty on certain yarn and fabric imports' }
    ],
    priceBenchmarks: [
      { commodity: 'Raw Cotton (Shankar-6)', pricePerKg: 'Rs 68-72', currency: 'INR', basis: 'Gujarat market', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Cotton Yarn (Ne 30s)', pricePerKg: 'Rs 210-220', currency: 'INR', basis: 'Ludhiana market', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Cotton Grey Fabric (60x60)', pricePerKg: 'Rs 38-42', currency: 'INR', basis: 'Bhilwada market', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Cotton T-shirt (knitted)', pricePerKg: '$2.50-4.00', currency: 'USD', basis: 'FOB Tirupur', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Denim Fabric', pricePerKg: '$2.80-4.50', currency: 'USD', basis: 'FOB Ahmedabad', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Cotton Bed Sheet', pricePerKg: '$3.00-6.00', currency: 'USD', basis: 'FOB Mumbai', lastUpdated: '2025-01', trend: 'Stable' }
    ],
    tradeData: { globalDemand: '80 million bales/year', globalSupply: '26 million bales (India)', topProducers: ['India', 'China', 'USA', 'Pakistan', 'Brazil'], topConsumers: ['China', 'India', 'Pakistan', 'Turkey', 'Bangladesh'], avgImportDuty: '10-15% (varies by country)', freightCostPerTEU: '$1500-2500 (to USA)', leadTime: '35-45 days (to USA East Coast)' }
  },
  {
    id: 'pharmaceuticals',
    name: 'Pharmaceuticals',
    hsChapters: ['29', '30'],
    description: "India is the pharmacy of the world, known as the 'pharmacy of generics'. It is the largest provider of generic medicines globally, accounting for 20% of global generic supply by volume. Exports to over 200 countries.",
    manufacturers: [
      { name: 'Sun Pharmaceutical Industries', location: 'Gujarat', state: 'Gujarat', annualCapacity: '10,000+ formulations', certifications: ['US FDA', 'EMA', 'TGA', 'WHO-GMP'], exportMarkets: ['USA', 'EU', 'Russia', 'South Africa'], contactEmail: 'info@sunpharma.com', phone: '079-2770-2000' },
      { name: 'Cipla Limited', location: 'Mumbai', state: 'Maharashtra', annualCapacity: '35 billion tablets/year', certifications: ['US FDA', 'WHO-GMP', 'ISO 9001'], exportMarkets: ['USA', 'Europe', 'Africa', 'CIS'], contactEmail: 'export@cipla.com', phone: '022-2482-1000' },
      { name: "Dr. Reddy's Laboratories", location: 'Hyderabad', state: 'Telangana', annualCapacity: 'Formulations + APIs', certifications: ['US FDA', 'EMA', 'PMDA Japan', 'WHO-GMP'], exportMarkets: ['USA', 'Europe', 'Russia', 'LatAm'], contactEmail: 'corporate@drreddys.com', phone: '040-4900-3000' },
      { name: 'Lupin Limited', location: 'Mumbai', state: 'Maharashtra', annualCapacity: 'APIs and formulations', certifications: ['US FDA', 'WHO-GMP', 'ISO 14001'], exportMarkets: ['USA', 'South Africa', 'Japan', 'Philippines'], contactEmail: 'info@lupin.com', phone: '022-6648-1000' },
      { name: 'Zydus Lifesciences', location: 'Ahmedabad', state: 'Gujarat', annualCapacity: 'Large scale formulations', certifications: ['US FDA', 'EMA', 'TGA', 'WHO-GMP'], exportMarkets: ['USA', 'EU', 'Africa', 'Latin America'], contactEmail: 'corporate@zydus.com', phone: '079-2741-0400' },
      { name: 'Aurobindo Pharma', location: 'Hyderabad', state: 'Telangana', annualCapacity: 'Bulk APIs and formulations', certifications: ['US FDA', 'WHO-GMP', 'ISO 9001'], exportMarkets: ['USA', 'Europe', 'South Africa', 'Australia'], contactEmail: 'info@aurobindo.com', phone: '040-6674-0000' },
      { name: 'Mankind Pharma', location: 'New Delhi', state: 'Delhi', annualCapacity: '6 billion tablets/year', certifications: ['WHO-GMP', 'ISO 9001'], exportMarkets: ['Africa', 'South Asia', 'Southeast Asia'], contactEmail: 'export@mankindpharma.com', phone: '011-4320-4000' },
      { name: 'Biocon Biologics', location: 'Bangalore', state: 'Karnataka', annualCapacity: 'Biosimilar manufacturing', certifications: ['US FDA', 'EMA', 'WHO-GMP'], exportMarkets: ['USA', 'EU', 'Australia', 'Emerging markets'], contactEmail: 'info@biocon.com', phone: '080-2808-2000' },
      { name: 'Serum Institute of India', location: 'Pune', state: 'Maharashtra', annualCapacity: '1.5 billion vaccine doses/year', certifications: ['WHO-GMP', 'ISO 9001', 'EMA'], exportMarkets: ['170+ countries'], contactEmail: 'info@seruminstitute.com', phone: '020-2698-8000' },
      { name: 'Bharat Biotech', location: 'Hyderabad', state: 'Telangana', annualCapacity: 'Vaccines and biologics', certifications: ['WHO-GMP', 'DCGI', 'EMA'], exportMarkets: ['Global', 'UNICEF suppliers'], contactEmail: 'info@bharatbiotech.com', phone: '040-2788-0137' }
    ],
    buyers: [
      { name: 'Walgreens Boots Alliance', country: 'USA', type: 'Retailer/Wholesaler', annualVolume: '$1B+', keyProducts: ['Generic medicines', 'OTC products', 'Nutraceuticals'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'McKesson Corporation', country: 'USA', type: 'Distributor', annualVolume: '$800M+', keyProducts: ['Generic drugs', 'Oncology products'], paymentTerms: 'Net 60', lastImportDate: '2024-12' },
      { name: 'AmerisourceBergen', country: 'USA', type: 'Distributor', annualVolume: '$600M+', keyProducts: ['Generics', 'Specialty pharma'], paymentTerms: 'Net 45', lastImportDate: '2024-11' },
      { name: 'Teva Pharmaceutical', country: 'Israel', type: 'Manufacturer', annualVolume: '$500M+', keyProducts: ['API', 'Formulations', 'Generics'], paymentTerms: 'Net 60', lastImportDate: '2024-10' },
      { name: 'Viatris Inc', country: 'USA', type: 'Pharma Company', annualVolume: '$700M+', keyProducts: ['Generic formulations', 'APIs'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Aspen Pharmacare', country: 'South Africa', type: 'Distributor', annualVolume: '$400M+', keyProducts: ['Generics', 'OTC', 'API'], paymentTerms: 'Net 60', lastImportDate: '2024-11' },
      { name: 'Abbott Laboratories', country: 'USA', type: 'Pharma Company', annualVolume: '$600M+', keyProducts: ['Generics', 'Diagnostics', 'Nutritionals'], paymentTerms: 'Net 45', lastImportDate: '2024-12' }
    ],
    regulations: [
      { type: 'US FDA Approval', agency: 'FDA (USA)', description: 'ANDA approval for US market entry', complianceRequired: true, notes: 'Strict cGMP compliance required; US FDA inspections every 2-3 years' },
      { type: 'EMA Approval', agency: 'EMA (EU)', description: 'Marketing Authorization for Europe', complianceRequired: true, notes: 'CEP and ASMF required for APIs' },
      { type: 'CDSCO Approval', agency: 'CDSCO (India)', description: 'Marketing and manufacturing approval in India', complianceRequired: true, notes: 'DCGI regulates manufacturing and marketing' },
      { type: 'WHO-GMP Certification', agency: 'WHO', description: 'Pre-qualification for UN agencies and international markets', complianceRequired: true, notes: 'Required for UNICEF, PAHO, Global Fund suppliers' },
      { type: 'Drug Price Control', agency: 'NPPA (India)', description: 'Price caps on essential medicines under DPCO 2013', complianceRequired: true, notes: 'National List of Essential Medicines (NLEM) based pricing' },
      { type: 'IPC/Pharmacopoeia', agency: 'IPC', description: 'Indian Pharmacopoeia compliance for domestic and export', complianceRequired: true, notes: 'Mandatory testing against IP standards' }
    ],
    priceBenchmarks: [
      { commodity: 'Paracetamol API', pricePerKg: '$8-12', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Metformin HCl API', pricePerKg: '$25-35', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Amoxicillin API', pricePerKg: '$35-50', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Atorvastatin API', pricePerKg: '$80-120', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Generic Tablet (average)', pricePerKg: '$0.50-2.00', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Vaccine Dose (average)', pricePerKg: '$0.50-15.00', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' }
    ],
    tradeData: { globalDemand: '$1.4 trillion/year', globalSupply: '$42 billion exports (India)', topProducers: ['USA', 'Switzerland', 'Germany', 'China', 'India'], topConsumers: ['USA', 'China', 'Japan', 'Germany', 'India'], avgImportDuty: '0% (generics exemption in many markets)', freightCostPerTEU: '$3000-6000 (air freight for temp-sensitive)', leadTime: '30-45 days sea; 5-7 days air' }
  },
  {
    id: 'chemicals-plastics',
    name: 'Chemicals and Plastics',
    hsChapters: ['29', '32', '39'],
    description: "India's chemical industry is the 6th largest in the world and 3rd largest in Asia. The sector includes petrochemicals, specialty chemicals, agrochemicals, and plastics. India is a major exporter of dyes, pigments, and agrochemicals.",
    manufacturers: [
      { name: 'Reliance Industries - Chemical Division', location: 'Jamnagar', state: 'Gujarat', annualCapacity: '15 million tonnes petrochemicals', certifications: ['ISO 9001', 'ISO 14001', 'OHSAS 18001'], exportMarkets: ['China', 'USA', 'Europe', 'Southeast Asia'], contactEmail: 'petrochem@ril.com', phone: '022-3555-0000' },
      { name: 'UPL Limited', location: 'Mumbai', state: 'Maharashtra', annualCapacity: 'Agrochemicals and specialty chemicals', certifications: ['ISO 9001', 'ISO 14001', 'WHO-GMP'], exportMarkets: ['USA', 'Brazil', 'Europe', 'Africa'], contactEmail: 'info@upl-ltd.com', phone: '022-2683-0400' },
      { name: 'SRF Limited', location: 'Gurgaon', state: 'Haryana', annualCapacity: 'Chemicals and polymers', certifications: ['ISO 9001', 'ISO 14001', 'ISO 45001'], exportMarkets: ['USA', 'Europe', 'Japan', 'Korea'], contactEmail: 'contact@srfltd.com', phone: '0124-435-7000' },
      { name: 'Tata Chemicals', location: 'Mumbai', state: 'Maharashtra', annualCapacity: 'Basic chemicals, salts, fertilizers', certifications: ['ISO 9001', 'ISO 14001'], exportMarkets: ['USA', 'Europe', 'Asia'], contactEmail: 'info@tatachem.com', phone: '022-6665-8282' },
      { name: 'Aarti Industries', location: 'Mumbai', state: 'Maharashtra', annualCapacity: 'Specialty chemicals, pharma intermediates', certifications: ['ISO 9001', 'ISO 14001', 'WHO-GMP'], exportMarkets: ['USA', 'EU', 'Japan', 'Korea'], contactEmail: 'info@aartiindustries.com', phone: '022-6761-2000' },
      { name: 'Fine Organic Industries', location: 'Mumbai', state: 'Maharashtra', annualCapacity: 'Oleochemicals and FMCG additives', certifications: ['ISO 9001', 'ISO 22000'], exportMarkets: ['USA', 'Europe', 'Southeast Asia'], contactEmail: 'info@fineorganics.com', phone: '022-2687-0700' },
      { name: 'IG Petrochemicals', location: 'Mumbai', state: 'Maharashtra', annualCapacity: 'Maleic Anhydride 50,000 TPA', certifications: ['ISO 9001', 'ISO 14001'], exportMarkets: ['China', 'Southeast Asia', 'Europe'], contactEmail: 'info@igpetro.com', phone: '022-2204-3000' },
      { name: 'GACL (Gujarat Alkalies and Chemicals)', location: 'Vadodara', state: 'Gujarat', annualCapacity: 'Caustic soda 240,000 TPA', certifications: ['ISO 9001', 'ISO 14001', 'ISO 45001'], exportMarkets: ['USA', 'Europe', 'Africa', 'Southeast Asia'], contactEmail: 'info@gacl.co.in', phone: '0265-278-3000' }
    ],
    buyers: [
      { name: 'BASF SE', country: 'Germany', type: 'Chemical Company', annualVolume: '$400M+', keyProducts: ['Intermediates', 'Specialty chemicals', 'Polymers'], paymentTerms: 'Net 60', lastImportDate: '2024-12' },
      { name: 'Dow Chemical', country: 'USA', type: 'Chemical Company', annualVolume: '$300M+', keyProducts: ['Chemical intermediates', 'Polyethylene', 'Propylene'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Eastman Chemical', country: 'USA', type: 'Manufacturer', annualVolume: '$150M+', keyProducts: ['Chemical intermediates', 'Dyes', 'Pigments'], paymentTerms: 'Net 60', lastImportDate: '2024-11' },
      { name: 'Huntsman Corporation', country: 'USA', type: 'Chemical Company', annualVolume: '$200M+', keyProducts: ['Specialty chemicals', 'Dyes', 'Textile chemicals'], paymentTerms: 'Net 45', lastImportDate: '2024-10' },
      { name: 'Samsung SDI', country: 'South Korea', type: 'Electronics/Materials', annualVolume: '$100M+', keyProducts: ['Chemicals', 'Electronic materials'], paymentTerms: 'Net 60', lastImportDate: '2024-12' },
      { name: 'LG Chem', country: 'South Korea', type: 'Chemical Company', annualVolume: '$250M+', keyProducts: ['Polymers', 'Chemical intermediates'], paymentTerms: 'Net 45', lastImportDate: '2024-11' },
      { name: 'Shin-Etsu Chemical', country: 'Japan', type: 'Manufacturer', annualVolume: '$100M+', keyProducts: ['Silicones', 'Chemicals', 'Plastics'], paymentTerms: 'Net 60', lastImportDate: '2024-10' },
      { name: 'Bayer AG', country: 'Germany', type: 'Life Science', annualVolume: '$300M+', keyProducts: ['Agrochemicals', 'Pharma intermediates', 'Specialty chemicals'], paymentTerms: 'Net 60', lastImportDate: '2024-12' }
    ],
    regulations: [
      { type: 'REACH Compliance', agency: 'ECHA (EU)', description: 'Registration, Evaluation, Authorisation of Chemicals in EU', complianceRequired: true, notes: 'Pre-registration required; Full registration by deadline' },
      { type: 'TSCA Compliance', agency: 'EPA (USA)', description: 'Toxic Substances Control Act for US market', complianceRequired: true, notes: 'Chemical inventory reporting mandatory' },
      { type: 'Environmental Clearance', agency: 'MoEFCC (India)', description: 'Environmental clearance for chemical manufacturing', complianceRequired: true, notes: 'Consent from SPCB required; EIA notification 2006' },
      { type: 'BIS Standards', agency: 'BIS (India)', description: 'Bureau of Indian Standards for chemical products', complianceRequired: true, notes: 'Mandatory for certain hazardous chemicals' },
      { type: 'GHS Implementation', agency: 'MoEFCC (India)', description: 'Globally Harmonized System of classification and labeling', complianceRequired: true, notes: 'Mandatory SDS and label compliance for exports' }
    ],
    priceBenchmarks: [
      { commodity: 'Caustic Soda (Flakes)', pricePerKg: 'Rs 18-22', currency: 'INR', basis: 'FOB Kandla', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Methanol', pricePerKg: 'Rs 28-32', currency: 'INR', basis: 'FOB Mumbai', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Ethylene', pricePerKg: '$900-1100', currency: 'USD', basis: 'CFR India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Maleic Anhydride', pricePerKg: '$800-1000', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'HDPE Granules', pricePerKg: '$1000-1200', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Dyes (Reactive Blue)', pricePerKg: '$4-7', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' }
    ],
    tradeData: { globalDemand: '$4.5 trillion/year', globalSupply: '$70 billion exports (India)', topProducers: ['China', 'USA', 'Germany', 'Japan', 'India'], topConsumers: ['China', 'USA', 'India', 'Germany', 'Japan'], avgImportDuty: '5-10% (varies by chemical)', freightCostPerTEU: '$1500-3000', leadTime: '30-45 days to major markets' }
  },
  {
    id: 'auto-components',
    name: 'Automotive Components',
    hsChapters: ['84', '87'],
    description: 'India is the 5th largest automotive market globally and a major exporter of auto components. The sector is worth $56 billion and exports $19 billion annually. India is a critical supplier for global OEMs with strong presence in engine components, suspension parts, and electrical systems.',
    manufacturers: [
      { name: 'Motherson Sumi Systems (MSSL)', location: 'Noida', state: 'UP', annualCapacity: 'Global tier-1 supplier', certifications: ['IATF 16949', 'ISO 9001', 'ISO 14001'], exportMarkets: ['USA', 'Europe', 'Japan', 'China'], contactEmail: 'info@motherson.com', phone: '0120-478-5000' },
      { name: 'Bosch India', location: 'Bangalore', state: 'Karnataka', annualCapacity: 'Automotive components and electronics', certifications: ['IATF 16949', 'ISO 9001', 'ISO 14001'], exportMarkets: ['USA', 'Europe', 'Japan', 'Southeast Asia'], contactEmail: 'info@in.bosch.com', phone: '080-6658-1000' },
      { name: 'Endurance Technologies', location: 'Aurangabad', state: 'Maharashtra', annualCapacity: 'Aluminum die casting and suspension', certifications: ['IATF 16949', 'ISO 9001'], exportMarkets: ['USA', 'Europe', 'Japan'], contactEmail: 'info@endurance.com', phone: '0240-665-1000' },
      { name: 'Jamna Auto Industries', location: 'Gurgaon', state: 'Haryana', annualCapacity: 'Suspension components', certifications: ['IATF 16949', 'ISO 9001'], exportMarkets: ['USA', 'Europe', 'Thailand'], contactEmail: 'info@jamnaauto.com', phone: '0124-448-4000' },
      { name: 'Sona Comstar', location: 'Gurgaon', state: 'Haryana', annualCapacity: 'EV components and precision parts', certifications: ['IATF 16949', 'ISO 9001', 'ISO 14001'], exportMarkets: ['USA', 'Europe', 'Japan', 'Thailand'], contactEmail: 'info@sonacomstar.com', phone: '0124-448-8000' },
      { name: 'Varroc Group', location: 'Pune', state: 'Maharashtra', annualCapacity: 'Lighting, electricals, polymer components', certifications: ['IATF 16949', 'ISO 9001'], exportMarkets: ['USA', 'Europe', 'Japan'], contactEmail: 'info@varroc.com', phone: '020-6680-8000' },
      { name: 'Lumax Industries', location: 'Gurgaon', state: 'Haryana', annualCapacity: 'Automotive lighting systems', certifications: ['IATF 16949', 'ISO 9001'], exportMarkets: ['USA', 'Europe', 'Japan', 'Thailand'], contactEmail: 'info@lumaxindustries.com', phone: '0124-449-1000' },
      { name: 'Subros Limited', location: 'Gurgaon', state: 'Haryana', annualCapacity: 'Automotive air conditioning', certifications: ['IATF 16949', 'ISO 9001'], exportMarkets: ['Japan', 'Thailand', 'Indonesia'], contactEmail: 'info@subros.com', phone: '0124-448-5000' }
    ],
    buyers: [
      { name: 'Toyota Motor Corporation', country: 'Japan', type: 'OEM', annualVolume: '$400M+', keyProducts: ['Engine components', 'Transmission parts', 'Electronics'], paymentTerms: 'Net 60', lastImportDate: '2024-12' },
      { name: 'Hyundai Motor India', country: 'South Korea', type: 'OEM', annualVolume: '$300M+', keyProducts: ['Body parts', 'Chassis components', 'Electronics'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Ford India', country: 'USA', type: 'OEM', annualVolume: '$200M+', keyProducts: ['Engine components', 'Brake systems', 'Electrical'], paymentTerms: 'Net 60', lastImportDate: '2024-10' },
      { name: 'Maruti Suzuki India', country: 'Japan', type: 'OEM', annualVolume: '$500M+', keyProducts: ['All component categories'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Honda Cars India', country: 'Japan', type: 'OEM', annualVolume: '$150M+', keyProducts: ['Engine parts', 'Body components'], paymentTerms: 'Net 45', lastImportDate: '2024-11' },
      { name: 'Bosch Global', country: 'Germany', type: 'Tier-1', annualVolume: '$600M+', keyProducts: ['Electronics', 'Sensors', 'Fuel systems'], paymentTerms: 'Net 60', lastImportDate: '2024-12' },
      { name: 'Continental AG', country: 'Germany', type: 'Tier-1', annualVolume: '$350M+', keyProducts: ['Electronics', 'Safety systems', 'Powertrain'], paymentTerms: 'Net 60', lastImportDate: '2024-11' },
      { name: 'Denso Corporation', country: 'Japan', type: 'Tier-1', annualVolume: '$400M+', keyProducts: ['Electrical components', 'Thermal systems', 'Electronics'], paymentTerms: 'Net 60', lastImportDate: '2024-12' }
    ],
    regulations: [
      { type: 'IATF 16949 Certification', agency: 'IATF', description: 'Quality management system for automotive industry', complianceRequired: true, notes: 'Mandatory for automotive supply chain globally' },
      { type: 'AIS/ARAI Testing', agency: 'ARAI', description: 'Vehicle type approval testing in India', complianceRequired: true, notes: 'BIS standards for components also mandatory' },
      { type: 'ELV Directive', agency: 'EU', description: 'End-of-Life Vehicle directive compliance for EU exports', complianceRequired: true, notes: 'Hazardous substances restricted; recyclability required' },
      { type: 'US EPA Emissions', agency: 'EPA (USA)', description: 'Emission standards for automotive components', complianceRequired: true, notes: 'CARB compliance for California market' },
      { type: 'China GB Standards', agency: 'SAC (China)', description: 'GB standards for auto components in China', complianceRequired: true, notes: 'Required for China market export' }
    ],
    priceBenchmarks: [
      { commodity: 'Aluminum Die Casting (avg)', pricePerKg: '$3-6', currency: 'USD', basis: 'EXW India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Steel Forgings (avg)', pricePerKg: '$2-5', currency: 'USD', basis: 'EXW India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Auto Wiring Harness', pricePerKg: '$15-35', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Brake Components (disc pads)', pricePerKg: '$5-12', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'LED Headlamps', pricePerKg: '$25-60', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Engine Components (pistons)', pricePerKg: '$4-10', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' }
    ],
    tradeData: { globalDemand: '$800 billion auto components globally', globalSupply: '$19 billion exports (India)', topProducers: ['China', 'Japan', 'USA', 'Germany', 'India'], topConsumers: ['China', 'USA', 'Japan', 'Germany', 'India'], avgImportDuty: '2.5-7.5% (varies by component)', freightCostPerTEU: '$2000-4000 (air freight for JIT)', leadTime: '20-35 days (sea); 5-7 days (air for JIT)' }
  },
  {
    id: 'steel-metals',
    name: 'Steel and Metals',
    hsChapters: ['72', '73', '76'],
    description: "India is the world's 2nd largest producer of steel and a major exporter. The sector includes primary steel, long products, flat products, and specialty steel. India aims to reach 300 million tonnes capacity by 2030.",
    manufacturers: [
      { name: 'Tata Steel Limited', location: 'Jamshedpur', state: 'Jharkhand', annualCapacity: '35 million tonnes (global)', certifications: ['ISO 9001', 'ISO 14001', 'ISO 45001', 'IATF 16949'], exportMarkets: ['USA', 'Europe', 'Southeast Asia', 'Middle East'], contactEmail: 'info@tatasteel.com', phone: '0657-231-0000' },
      { name: 'Jindal Steel and Power (JSPL)', location: 'Raigarh', state: 'Chhattisgarh', annualCapacity: '12 million tonnes', certifications: ['ISO 9001', 'ISO 14001', 'ISO 45001'], exportMarkets: ['USA', 'Europe', 'South Asia', 'Africa'], contactEmail: 'info@jindalsteel.com', phone: '0771-405-4000' },
      { name: 'Steel Authority of India (SAIL)', location: 'New Delhi', state: 'Delhi', annualCapacity: '17 million tonnes', certifications: ['ISO 9001', 'ISO 14001', 'ISO 45001'], exportMarkets: ['USA', 'Europe', 'Southeast Asia'], contactEmail: 'info@sail.in', phone: '011-2436-7481' },
      { name: 'JSW Steel', location: 'Mumbai', state: 'Maharashtra', annualCapacity: '27 million tonnes', certifications: ['ISO 9001', 'ISO 14001', 'ISO 45001'], exportMarkets: ['USA', 'Europe', 'Southeast Asia', 'Middle East'], contactEmail: 'info@jsw.in', phone: '022-4286-1000' },
      { name: 'Vedanta Limited (Aluminum and Zinc)', location: 'Mumbai', state: 'Maharashtra', annualCapacity: 'Aluminum 3 million TPA', certifications: ['ISO 9001', 'ISO 14001'], exportMarkets: ['USA', 'Europe', 'Asia'], contactEmail: 'info@vedantalimited.com', phone: '022-6643-4000' },
      { name: 'National Aluminium Company (NALCO)', location: 'Bhubaneswar', state: 'Odisha', annualCapacity: 'Aluminum 680,000 TPA', certifications: ['ISO 9001', 'ISO 14001', 'ISO 45001'], exportMarkets: ['USA', 'Europe', 'Japan', 'Southeast Asia'], contactEmail: 'nalco@nalcoindia.co.in', phone: '0674-242-1000' }
    ],
    buyers: [
      { name: 'Samsung C and T', country: 'South Korea', type: 'Trading/Construction', annualVolume: '$300M+', keyProducts: ['Steel coils', 'Structural steel', 'Long products'], paymentTerms: 'Net 60', lastImportDate: '2024-12' },
      { name: 'POSCO', country: 'South Korea', type: 'Steel Manufacturer', annualVolume: '$200M+', keyProducts: ['Steel slabs', 'Hot rolled coil'], paymentTerms: 'Net 45', lastImportDate: '2024-11' },
      { name: 'ArcelorMittal', country: 'Luxembourg', type: 'Steel Company', annualVolume: '$400M+', keyProducts: ['Steel coils', 'Long products'], paymentTerms: 'Net 60', lastImportDate: '2024-12' },
      { name: 'Hyundai Steel', country: 'South Korea', type: 'Steel Manufacturer', annualVolume: '$150M+', keyProducts: ['Steel slabs', 'Hot rolled'], paymentTerms: 'Net 60', lastImportDate: '2024-10' },
      { name: 'Vestas Wind Systems', country: 'Denmark', type: 'Wind Energy', annualVolume: '$100M+', keyProducts: ['Structural steel', 'Towers'], paymentTerms: 'Net 60', lastImportDate: '2024-11' },
      { name: 'Caterpillar Inc', country: 'USA', type: 'Heavy Equipment', annualVolume: '$200M+', keyProducts: ['Specialty steel', 'Bright bars', 'Forgings'], paymentTerms: 'Net 60', lastImportDate: '2024-12' },
      { name: 'John Deere', country: 'USA', type: 'Agriculture Equipment', annualVolume: '$150M+', keyProducts: ['Specialty steel', 'Forgings', 'Bright bars'], paymentTerms: 'Net 60', lastImportDate: '2024-11' }
    ],
    regulations: [
      { type: 'BIS Steel Standards', agency: 'BIS', description: 'Bureau of Indian Standards for steel products', complianceRequired: true, notes: 'IS marking mandatory for domestic; voluntary for export' },
      { type: 'Export Quality Control', agency: 'DGFT', description: 'Export quality certification and inspection', complianceRequired: true, notes: 'Handbook of Procedures under FTP' },
      { type: 'Anti-Dumping Safeguard', agency: 'DGTR', description: 'Safeguard and anti-dumping duties on steel imports', complianceRequired: true, notes: 'India imposes anti-dumping on Chinese, Vietnamese steel' },
      { type: 'REACH/RoHS', agency: 'EU', description: 'Chemical safety compliance for metal products in EU', complianceRequired: true, notes: 'REACH compliance for steel components' }
    ],
    priceBenchmarks: [
      { commodity: 'Hot Rolled Coil (HRC)', pricePerKg: 'Rs 55-62', currency: 'INR', basis: 'EXW India mill', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Cold Rolled Coil (CRC)', pricePerKg: 'Rs 65-75', currency: 'INR', basis: 'EXW India mill', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'TMT Bars (Fe500)', pricePerKg: 'Rs 52-58', currency: 'INR', basis: 'EXW India mill', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Aluminum Ingots', pricePerKg: 'Rs 210-225', currency: 'INR', basis: 'EXW India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Zinc Ingots', pricePerKg: 'Rs 235-250', currency: 'INR', basis: 'EXW India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Steel Billets', pricePerKg: 'Rs 42-48', currency: 'INR', basis: 'EXW India mill', lastUpdated: '2025-01', trend: 'Stable' }
    ],
    tradeData: { globalDemand: '2 billion tonnes steel/year', globalSupply: '$18 billion exports (India)', topProducers: ['China', 'India', 'Japan', 'Russia', 'USA'], topConsumers: ['China', 'India', 'USA', 'Japan', 'South Korea'], avgImportDuty: '0-7.5% (varies by product)', freightCostPerTEU: '$1500-2500 (bulk steel break bulk)', leadTime: '40-60 days (sea); 20-30 days (to nearby markets)' }
  },
  {
    id: 'electronics-semiconductors',
    name: 'Electronics and IT Hardware',
    hsChapters: ['84', '85'],
    description: 'India is rapidly emerging as a global electronics manufacturing hub with PLI schemes for smartphones, IT hardware, and semiconductors. The sector aims to reach $300 billion by 2026. Currently India imports most high-end electronics but local manufacturing is growing.',
    manufacturers: [
      { name: 'Samsung Electronics India', location: 'Noida', state: 'UP', annualCapacity: 'Smartphones, TVs, appliances', certifications: ['ISO 9001', 'ISO 14001'], exportMarkets: ['USA', 'Europe', 'Middle East', 'Southeast Asia'], contactEmail: 'info@samsung.com/in', phone: '0120-447-7000' },
      { name: 'Foxconn India (Hon Hai)', location: 'Sriperumbudur', state: 'Tamil Nadu', annualCapacity: 'Smartphones, electronics', certifications: ['ISO 9001', 'ISO 14001'], exportMarkets: ['USA', 'Europe', 'Asia'], contactEmail: 'info@foxconn.com', phone: '044-6710-2000' },
      { name: 'Dell Technologies India', location: 'Bangalore', state: 'Karnataka', annualCapacity: 'Laptops, desktops, servers', certifications: ['ISO 9001', 'ISO 14001'], exportMarkets: ['USA', 'Europe', 'Asia'], contactEmail: 'india@dell.com', phone: '080-2500-0800' },
      { name: 'HP India', location: 'Pune', state: 'Maharashtra', annualCapacity: 'Laptops, printers, PCs', certifications: ['ISO 9001', 'ISO 14001'], exportMarkets: ['USA', 'Europe', 'Middle East'], contactEmail: 'info@hp.com/in', phone: '020-4011-1000' },
      { name: 'Apple Contract Manufacturers (Foxconn, Pegatron, Wistron)', location: 'Tamil Nadu', state: 'Tamil Nadu', annualCapacity: 'iPhone manufacturing for India', certifications: ['ISO 9001'], exportMarkets: ['USA', 'Europe', 'Global'], contactEmail: 'N/A', phone: 'N/A' },
      { name: 'Lava International', location: 'Noida', state: 'UP', annualCapacity: 'Mobile phones 30 million units/year', certifications: ['ISO 9001'], exportMarkets: ['USA', 'Europe', 'South Asia', 'Africa'], contactEmail: 'info@lavainternational.in', phone: '0120-474-4000' },
      { name: 'Boat (Imagine Marketing)', location: 'Gurugram', state: 'Haryana', annualCapacity: 'Audio products, wearables', certifications: ['ISO 9001'], exportMarkets: ['USA', 'Europe', 'Southeast Asia'], contactEmail: 'info@boat-lifestyle.com', phone: '0124-401-5200' },
      { name: 'Optiemus Infracom', location: 'Noida', state: 'UP', annualCapacity: 'Mobile phones, electronics', certifications: ['ISO 9001'], exportMarkets: ['USA', 'Europe', 'Africa'], contactEmail: 'info@optiemus.com', phone: '0120-466-8000' }
    ],
    buyers: [
      { name: 'Apple Inc', country: 'USA', type: 'Brand', annualVolume: '$5B+ (India production target)', keyProducts: ['iPhone', 'iPad', 'Mac', 'Electronics'], paymentTerms: 'Net 30', lastImportDate: '2024-12' },
      { name: 'Amazon Devices', country: 'USA', type: 'Tech Company', annualVolume: '$500M+', keyProducts: ['Echo devices', 'Kindles', 'Tablets'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Google Nest', country: 'USA', type: 'Tech Company', annualVolume: '$200M+', keyProducts: ['Smart speakers', 'Home devices'], paymentTerms: 'Net 45', lastImportDate: '2024-11' },
      { name: 'Best Buy', country: 'USA', type: 'Retailer', annualVolume: '$300M+', keyProducts: ['Consumer electronics', 'PCs', 'Phones'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Walmart', country: 'USA', type: 'Retailer', annualVolume: '$400M+', keyProducts: ['Consumer electronics', 'Phones', 'Tablets'], paymentTerms: 'Net 60', lastImportDate: '2024-12' },
      { name: 'Flipkart (Walmart)', country: 'India', type: 'E-commerce', annualVolume: '$600M+', keyProducts: ['Phones', 'Electronics', 'Appliances'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Reliance Retail', country: 'India', type: 'Retailer', annualVolume: '$500M+', keyProducts: ['Consumer electronics', 'Phones', 'Appliances'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Croma (Tata)', country: 'India', type: 'Retailer', annualVolume: '$200M+', keyProducts: ['Consumer electronics', 'Smartphones'], paymentTerms: 'Net 45', lastImportDate: '2024-11' }
    ],
    regulations: [
      { type: 'BIS CRS (Compulsory Registration Scheme)', agency: 'BIS', description: 'Mandatory registration for electronics safety', complianceRequired: true, notes: 'Expanded to cover more electronics categories' },
      { type: 'PLI Scheme Compliance', agency: 'DPIIT', description: 'Production Linked Incentive scheme compliance', complianceRequired: true, notes: 'Mandatory reporting and investment milestones' },
      { type: 'E-waste Management', agency: 'MoEFCC', description: 'E-waste (Management) Rules 2022', complianceRequired: true, notes: 'Extended Producer Responsibility (EPR) mandatory' },
      { type: 'Cybersecurity Requirements', agency: 'MeitY', description: 'IT hardware cybersecurity guidelines', complianceRequired: true, notes: 'Testing and certification for government procurement' },
      { type: 'RoHS Compliance', agency: 'EU Standards', description: 'Restriction of Hazardous Substances', complianceRequired: true, notes: 'Required for European export market' }
    ],
    priceBenchmarks: [
      { commodity: 'Smartphone (budget, 4G)', pricePerKg: '$50-100', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Smartphone (mid-range, 5G)', pricePerKg: '$150-300', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Laptop (entry level)', pricePerKg: '$300-500', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'LED TV (32 inch)', pricePerKg: '$150-250', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Earbuds/TWS', pricePerKg: '$20-60', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Printed Circuit Boards (PCB)', pricePerKg: '$5-30', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' }
    ],
    tradeData: { globalDemand: '$3 trillion electronics globally', globalSupply: '$10 billion IT hardware exports (India)', topProducers: ['China', 'USA', 'South Korea', 'Vietnam', 'India'], topConsumers: ['USA', 'China', 'India', 'Germany', 'Japan'], avgImportDuty: '0% (electronics under PLI)', freightCostPerTEU: '$2000-4000 (air freight for high-value)', leadTime: '25-40 days (sea); 5-10 days (air for prototypes)' }
  },
  {
    id: 'agriculture-spices',
    name: 'Agriculture and Spices',
    hsChapters: ['07', '09', '10', '12'],
    description: 'India is the largest producer and exporter of spices globally, contributing 70% of world spice production. Agriculture employs 50% of the workforce and India is a top producer of rice, wheat, pulses, fruits, and vegetables.',
    manufacturers: [
      { name: 'Amul (GCMMF)', location: 'Anand', state: 'Gujarat', annualCapacity: 'Dairy products 20 million litres/day', certifications: ['ISO 9001', 'ISO 22000', 'FSSAI', 'Halal'], exportMarkets: ['USA', 'Europe', 'Middle East', 'Asia'], contactEmail: 'info@amul.com', phone: '02692-221-500' },
      { name: 'ITC Limited - Agri Division', location: 'Hyderabad', state: 'Telangana', annualCapacity: 'Food grains, spices, value added agri', certifications: ['ISO 9001', 'ISO 14001', 'FSSAI'], exportMarkets: ['USA', 'Europe', 'Middle East', 'Southeast Asia'], contactEmail: 'info@itc.in', phone: '040-2317-1000' },
      { name: 'Tata Consumer Products', location: 'Mumbai', state: 'Maharashtra', annualCapacity: 'Tea, coffee, salt, pulses', certifications: ['ISO 9001', 'ISO 22000', 'FSSAI'], exportMarkets: ['USA', 'EU', 'Middle East', 'UK'], contactEmail: 'info@tataconsumer.com', phone: '022-6660-8282' },
      { name: 'McCormick India (formerly Kohinoor)', location: 'Mumbai', state: 'Maharashtra', annualCapacity: 'Spice blends, ready-to-eat', certifications: ['ISO 9001', 'ISO 22000', 'FSSAI', 'Halal', 'Kosher'], exportMarkets: ['USA', 'EU', 'Middle East', 'Southeast Asia'], contactEmail: 'india@mccormick.com', phone: '022-2762-5000' },
      { name: 'Aachi Spices', location: 'Chennai', state: 'Tamil Nadu', annualCapacity: 'Ground spices 50,000 TPA', certifications: ['ISO 9001', 'ISO 22000', 'FSSAI'], exportMarkets: ['USA', 'UK', 'Middle East', 'Australia'], contactEmail: 'info@aachi.in', phone: '044-4288-2000' },
      { name: 'MTR Foods', location: 'Bangalore', state: 'Karnataka', annualCapacity: 'Ready-to-eat, spice mixes', certifications: ['ISO 9001', 'ISO 22000', 'FSSAI'], exportMarkets: ['USA', 'UK', 'Australia', 'Middle East'], contactEmail: 'info@mtrfoods.com', phone: '080-2658-2000' },
      { name: 'Adani Wilmar (Fortune)', location: 'Ahmedabad', state: 'Gujarat', annualCapacity: 'Edible oils, pulses, rice', certifications: ['ISO 9001', 'ISO 22000', 'FSSAI'], exportMarkets: ['USA', 'Middle East', 'Africa', 'Southeast Asia'], contactEmail: 'info@adaniwilmar.com', phone: '079-2656-5000' },
      { name: 'Basmati exporters (Kohinoor, India Gate)', location: 'Various', state: 'Haryana/Punjab', annualCapacity: 'Basmati rice 1 million tonnes/year', certifications: ['ISO 9001', 'ISO 22000', 'FSSAI', 'APEDA registered'], exportMarkets: ['USA', 'EU', 'Middle East', 'Saudi Arabia'], contactEmail: 'N/A', phone: 'N/A' }
    ],
    buyers: [
      { name: 'Walmart (Global Sourcing)', country: 'USA', type: 'Retailer', annualVolume: '$400M+', keyProducts: ['Spices', 'Rice', 'Tea', 'Processed foods'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Target Corporation', country: 'USA', type: 'Retailer', annualVolume: '$200M+', keyProducts: ['Spices', 'Ready-to-eat', 'Tea'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Kroger Co', country: 'USA', type: 'Retailer', annualVolume: '$150M+', keyProducts: ['Spices', 'Rice', 'Dairy'], paymentTerms: 'Net 45', lastImportDate: '2024-11' },
      { name: 'Tesco Global Sourcing', country: 'UK', type: 'Retailer', annualVolume: '$200M+', keyProducts: ['Tea', 'Rice', 'Spices', 'Ready meals'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Unilever (GB)', country: 'UK/Netherlands', type: 'FMCG Company', annualVolume: '$300M+', keyProducts: ['Tea', 'Spice blends', 'Ingredient solutions'], paymentTerms: 'Net 60', lastImportDate: '2024-12' },
      { name: 'Nestle Global', country: 'Switzerland', type: 'FMCG Company', annualVolume: '$250M+', keyProducts: ['Coffee', 'Dairy ingredients', 'Spice extracts'], paymentTerms: 'Net 60', lastImportDate: '2024-11' },
      { name: 'Almarai (Saudi)', country: 'Saudi Arabia', type: 'Food Company', annualVolume: '$100M+', keyProducts: ['Dairy', 'Spices', 'Rice'], paymentTerms: 'Net 60', lastImportDate: '2024-10' },
      { name: 'MTI Foods (UAE)', country: 'UAE', type: 'Trading House', annualVolume: '$150M+', keyProducts: ['Rice', 'Spices', 'Pulses'], paymentTerms: 'Net 30', lastImportDate: '2024-12' }
    ],
    regulations: [
      { type: 'FSSAI Licensing', agency: 'FSSAI', description: 'Food Safety and Standards Authority of India licensing', complianceRequired: true, notes: 'Mandatory for all food processing and exports' },
      { type: 'APEDA Registration', agency: 'APEDA', description: 'Agricultural and Processed Food Products Export Development Authority', complianceRequired: true, notes: 'Mandatory for 200+ scheduled products' },
      { type: 'Spice Board Certification', agency: 'Spice Board India', description: 'Quality certification for spice exports', complianceRequired: true, notes: 'Spice Board of India standards mandatory for spices' },
      { type: 'USDA Organic', agency: 'USDA (USA)', description: 'Organic certification for US market', complianceRequired: true, notes: 'NOP certification required for organic exports' },
      { type: 'EU Organic', agency: 'EU', description: 'Organic certification for European market', complianceRequired: true, notes: 'EC 834/2007 compliance required' },
      { type: 'Phytosanitary Certificate', agency: 'DAHD/FSSAI', description: 'Plant quarantine and phytosanitary requirements', complianceRequired: true, notes: 'Issued by PPQ&A section of Directorate of Plant Protection' }
    ],
    priceBenchmarks: [
      { commodity: 'Turmeric Powder (Nagpur)', pricePerKg: 'Rs 120-160', currency: 'INR', basis: 'EXW India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Red Chilli (Guntur S4)', pricePerKg: 'Rs 150-200', currency: 'INR', basis: 'EXW India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Cumin Seed (Jeera)', pricePerKg: 'Rs 180-230', currency: 'INR', basis: 'EXW India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Black Pepper (Malabar)', pricePerKg: 'Rs 500-600', currency: 'INR', basis: 'EXW India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Basmati Rice (1121)', pricePerKg: 'Rs 75-95', currency: 'INR', basis: 'EXW India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Tea (Assam Orthodox)', pricePerKg: 'Rs 200-300', currency: 'INR', basis: 'EXW India', lastUpdated: '2025-01', trend: 'Stable' }
    ],
    tradeData: { globalDemand: '$1.8 trillion food/agriculture globally', globalSupply: '$50 billion exports (India)', topProducers: ['China', 'USA', 'India', 'Brazil', 'Argentina'], topConsumers: ['China', 'USA', 'India', 'EU', 'Russia'], avgImportDuty: '0-30% (varies by product and country)', freightCostPerTEU: '$1500-3000 (reefer for perishables)', leadTime: '30-50 days (sea); 3-5 days (air for perishables)' }
  },
  {
    id: 'leather-footwear',
    name: 'Leather and Footwear',
    hsChapters: ['41', '42', '64'],
    description: 'India is the 2nd largest producer of footwear and the largest producer of leather goods globally. The sector exports $6 billion annually, with major markets being EU, USA, and China. Kanpur, Chennai, and Kolkata are major leather manufacturing clusters.',
    manufacturers: [
      { name: 'Bata India', location: 'Kolkata', state: 'West Bengal', annualCapacity: '200 million pairs/year', certifications: ['ISO 9001', 'ISO 14001', 'ISO 45001'], exportMarkets: ['USA', 'Europe', 'Middle East'], contactEmail: 'info@bata.in', phone: '033-2287-0000' },
      { name: 'Liberty Shoes', location: 'Karnal', state: 'Haryana', annualCapacity: '50 million pairs/year', certifications: ['ISO 9001', 'ISO 14001', 'ISO 45001'], exportMarkets: ['USA', 'EU', 'Russia', 'Middle East'], contactEmail: 'info@libertyshoes.com', phone: '0184-226-8000' },
      { name: 'Relaxo Footwears', location: 'Faridabad', state: 'Haryana', annualCapacity: '100 million pairs/year', certifications: ['ISO 9001', 'ISO 14001'], exportMarkets: ['USA', 'Middle East', 'Africa'], contactEmail: 'info@relaxo.net', phone: '0129-225-0000' },
      { name: 'Superhouse Limited', location: 'Kanpur', state: 'UP', annualCapacity: 'Leather goods and footwear', certifications: ['ISO 9001', 'ISO 14001', 'LWG Gold'], exportMarkets: ['USA', 'EU', 'Japan'], contactEmail: 'info@superhousegroup.com', phone: '0512-254-0000' },
      { name: 'Tata International (Leather)', location: 'Lucknow', state: 'UP', annualCapacity: 'Leather footwear and goods', certifications: ['ISO 9001', 'ISO 14001', 'LWG'], exportMarkets: ['USA', 'EU', 'Japan'], contactEmail: 'info@tatainternational.com', phone: '0522-272-0000' },
      { name: 'Mayur Uniquoters', location: 'Jaipur', state: 'Rajasthan', annualCapacity: 'Synthetic leather 20 million meters/year', certifications: ['ISO 9001', 'ISO 14001'], exportMarkets: ['USA', 'EU', 'Southeast Asia'], contactEmail: 'info@mayur.com', phone: '0141-407-0000' }
    ],
    buyers: [
      { name: 'Clarks (UK)', country: 'UK', type: 'Footwear Brand', annualVolume: '$100M+', keyProducts: ['Leather shoes', 'Sandals', 'Boots'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Steve Madden', country: 'USA', type: 'Footwear Brand', annualVolume: '$80M+', keyProducts: ['Fashion shoes', 'Sandals', 'Boots'], paymentTerms: 'Net 45', lastImportDate: '2024-11' },
      { name: 'Crocs Inc', country: 'USA', type: 'Footwear Brand', annualVolume: '$150M+', keyProducts: ['Croslite footwear', 'Sandals'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Tarte Inc', country: 'USA', type: 'Fashion Brand', annualVolume: '$50M+', keyProducts: ['Leather handbags', 'Accessories'], paymentTerms: 'Net 30', lastImportDate: '2024-10' },
      { name: 'Deckers Outdoor', country: 'USA', type: 'Footwear Brand', annualVolume: '$100M+', keyProducts: ['UGG boots', 'Sanuk sandals'], paymentTerms: 'Net 45', lastImportDate: '2024-11' },
      { name: 'Skechers USA', country: 'USA', type: 'Footwear Brand', annualVolume: '$200M+', keyProducts: ['Athletic shoes', 'Casual footwear'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Cole Haan', country: 'USA', type: 'Footwear Brand', annualVolume: '$80M+', keyProducts: ['Leather dress shoes', 'Athletic shoes'], paymentTerms: 'Net 45', lastImportDate: '2024-10' }
    ],
    regulations: [
      { type: 'REACH Compliance', agency: 'ECHA (EU)', description: 'Chemical restrictions in leather for EU market', complianceRequired: true, notes: 'Chromium VI, AZO dyes, PCP restricted in leather' },
      { type: 'CPSIA Testing', agency: 'CPSC (USA)', description: 'Consumer Product Safety Improvement Act for footwear', complianceRequired: true, notes: 'Lead, phthalates testing mandatory for children footwear' },
      { type: 'Leather Working Group (LWG)', agency: 'LWG', description: 'Environmental audit protocol for leather manufacturers', complianceRequired: true, notes: 'Gold/Silver/Bronze rating for eco-performance' },
      { type: 'BIS Standards for Footwear', agency: 'BIS', description: 'IS standards for footwear quality', complianceRequired: true, notes: 'IS 5557, IS 567 standards for safety footwear' }
    ],
    priceBenchmarks: [
      { commodity: 'Leather Upper (Cow)', pricePerKg: 'Rs 350-500', currency: 'INR', basis: 'EXW Kanpur', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Leather Sole (Buff)', pricePerKg: 'Rs 300-400', currency: 'INR', basis: 'EXW Kanpur', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Formal Leather Shoes (Men)', pricePerKg: '$8-15', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Casual Leather Shoes (Men)', pricePerKg: '$6-12', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Sandals (Leather)', pricePerKg: '$4-8', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Leather Handbags', pricePerKg: '$10-25', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' }
    ],
    tradeData: { globalDemand: '$350 billion footwear globally', globalSupply: '$6 billion exports (India)', topProducers: ['China', 'Vietnam', 'India', 'Indonesia', 'Bangladesh'], topConsumers: ['USA', 'China', 'India', 'EU', 'Japan'], avgImportDuty: '10-15% (varies by footwear type)', freightCostPerTEU: '$2000-3500', leadTime: '30-45 days (sea); 7-10 days (air for samples)' }
  },
  {
    id: 'gems-jewelry',
    name: 'Gems and Jewelry',
    hsChapters: ['71'],
    description: "India is the world's largest cutting and polishing center for diamonds and colored gemstones, handling 90% of global polished diamond trade by volume. The sector exports $40 billion annually, making India the 3rd largest jewelry exporter globally.",
    manufacturers: [
      { name: 'Kalyan Jewellers', location: 'Mumbai', state: 'Maharashtra', annualCapacity: 'Large scale gold and diamond jewelry', certifications: ['BIS Hallmark', 'ISO 9001'], exportMarkets: ['USA', 'Middle East', 'Southeast Asia'], contactEmail: 'info@kalyanjewellers.net', phone: '022-6611-5000' },
      { name: 'Tanishq (Titan Company)', location: 'Bangalore', state: 'Karnataka', annualCapacity: 'Gold and diamond jewelry', certifications: ['BIS Hallmark', 'ISO 9001', 'ISO 14001'], exportMarkets: ['USA', 'Middle East', 'Singapore'], contactEmail: 'info@tanishq.in', phone: '080-6706-9000' },
      { name: 'Malabar Gold and Diamonds', location: 'Kozhikode', state: 'Kerala', annualCapacity: 'Gold and diamond jewelry', certifications: ['BIS Hallmark', 'ISO 9001'], exportMarkets: ['USA', 'Middle East', 'Asia'], contactEmail: 'info@malabargoldanddiamonds.com', phone: '0495-276-8000' },
      { name: 'Jos Alukkas', location: 'Thrissur', state: 'Kerala', annualCapacity: 'Gold and diamond jewelry', certifications: ['BIS Hallmark', 'ISO 9001'], exportMarkets: ['Middle East', 'USA', 'UK'], contactEmail: 'info@josalukkas.com', phone: '0487-238-0000' },
      { name: 'Rosy Blue (Diamond Trading)', location: 'Mumbai', state: 'Maharashtra', annualCapacity: 'Polished diamonds 2 million carats/year', certifications: ['ISO 9001', 'RJC'], exportMarkets: ['USA', 'Europe', 'Hong Kong'], contactEmail: 'info@rosyblue.com', phone: '022-6660-0000' },
      { name: 'Gitanjali Gems', location: 'Mumbai', state: 'Maharashtra', annualCapacity: 'Diamonds and jewelry', certifications: ['ISO 9001', 'RJC'], exportMarkets: ['USA', 'Middle East', 'Europe'], contactEmail: 'info@gitanjali.com', phone: '022-4066-0000' }
    ],
    buyers: [
      { name: 'Signet Jewelers', country: 'USA', type: 'Retailer', annualVolume: '$500M+', keyProducts: ['Diamond jewelry', 'Gold jewelry', 'Bridal sets'], paymentTerms: 'Net 60', lastImportDate: '2024-12' },
      { name: 'LVMH (Bulgari, Tag Heuer)', country: 'France', type: 'Luxury Group', annualVolume: '$200M+', keyProducts: ['Fine jewelry', 'Watches', 'Diamonds'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Richemont (Cartier, Van Cleef)', country: 'Switzerland', type: 'Luxury Group', annualVolume: '$300M+', keyProducts: ['High jewelry', 'Fine watches', 'Diamonds'], paymentTerms: 'Net 60', lastImportDate: '2024-11' },
      { name: 'Kering (Gucci, Pomellato)', country: 'France', type: 'Luxury Group', annualVolume: '$150M+', keyProducts: ['Fine jewelry', 'Diamonds'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Chow Tai Fook', country: 'Hong Kong', type: 'Retailer', annualVolume: '$400M+', keyProducts: ['Gold jewelry', 'Diamond jewelry'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Graff Diamonds', country: 'UK', type: 'Luxury Brand', annualVolume: '$200M+', keyProducts: ['High diamonds', 'Bespoke jewelry'], paymentTerms: 'Net 60', lastImportDate: '2024-10' },
      { name: 'Harry Winston', country: 'USA', type: 'Luxury Brand', annualVolume: '$150M+', keyProducts: ['Diamond jewelry', 'Bridal sets'], paymentTerms: 'Net 45', lastImportDate: '2024-11' },
      { name: 'Pandora (Denmark)', country: 'Denmark', type: 'Jewelry Brand', annualVolume: '$100M+', keyProducts: ['Silver jewelry', 'Charm bracelets', 'Diamond jewelry'], paymentTerms: 'Net 45', lastImportDate: '2024-12' }
    ],
    regulations: [
      { type: 'BIS Hallmarking', agency: 'BIS', description: 'Gold hallmarking mandatory in India for 14,18,22,23 carat gold', complianceRequired: true, notes: 'Hallmarking for gold jewelry exports optional but valued' },
      { type: 'Kimberley Process', agency: 'KP Secretariat', description: 'Certification scheme for rough diamonds', complianceRequired: true, notes: 'KP certification mandatory for all diamond imports/exports' },
      { type: 'RJC (Responsible Jewellery Council)', agency: 'RJC', description: 'Ethical sourcing and responsible business practices', complianceRequired: true, notes: 'RJC Code of Practices for diamonds, gold, platinum' },
      { type: 'GIA Certification', agency: 'GIA', description: 'Gemological Institute of America grading', complianceRequired: true, notes: 'GIA certification for high-value diamonds in US market' },
      { type: 'CIBJO Standards', agency: 'CIBJO', description: 'World Jewellery Confederation standards', complianceRequired: true, notes: 'Industry standards for gem and jewelry naming' },
      { type: 'Customs Valuation', agency: 'CBIC', description: 'Assaying and hallmarking for export customs', complianceRequired: true, notes: 'Assaying certificate required for gold export' }
    ],
    priceBenchmarks: [
      { commodity: 'Gold 24K (per 10gm)', pricePerKg: 'Rs 73,000-75,000', currency: 'INR', basis: 'MCX/National Average', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Gold 22K (per 10gm)', pricePerKg: 'Rs 66,000-68,000', currency: 'INR', basis: 'Domestic market', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Diamond (1 carat, VS1 G)', pricePerKg: '$4000-8000', currency: 'USD', basis: 'FOB India (polished)', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Silver (per kg)', pricePerKg: 'Rs 84,000-88,000', currency: 'INR', basis: 'MCX/National Average', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Polished Diamond (0.50ct, VS1 H)', pricePerKg: '$1500-2500', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Gold Jewelry (22K, avg)', pricePerKg: '$35-55', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' }
    ],
    tradeData: { globalDemand: '$250 billion gems/jewelry globally', globalSupply: '$40 billion exports (India)', topProducers: ['China', 'India', 'Thailand', 'Italy', 'USA'], topConsumers: ['USA', 'China', 'India', 'Middle East', 'Europe'], avgImportDuty: '0% (Gold/Diamond under treaty)', freightCostPerTEU: '$5000-15000 (vault transport)', leadTime: '5-10 days (air for high value); 30-40 days (sea)' }
  },
  {
    id: 'tea-coffee',
    name: 'Tea and Coffee',
    hsChapters: ['09'],
    description: 'India is the 2nd largest tea producer and 6th largest coffee producer globally. Darjeeling, Assam, and Nilgiris are world-renowned for specialty teas. India exports $800 million of tea and $1 billion of coffee annually.',
    manufacturers: [
      { name: 'Tata Tea (Tata Consumer)', location: 'Kolkata', state: 'West Bengal', annualCapacity: 'Tea 100,000 tonnes, Coffee 10,000 tonnes', certifications: ['ISO 9001', 'ISO 22000', 'Rainforest Alliance', 'Fair Trade'], exportMarkets: ['USA', 'UK', 'Russia', 'Middle East'], contactEmail: 'info@tatatea.com', phone: '033-2337-5000' },
      { name: 'Lipton (Hindustan Unilever)', location: 'Kolkata', state: 'West Bengal', annualCapacity: 'Tea 100,000+ tonnes', certifications: ['ISO 9001', 'ISO 22000', 'Rainforest Alliance'], exportMarkets: ['USA', 'EU', 'Middle East', 'South Asia'], contactEmail: 'info@unilever.com', phone: '022-3783-8000' },
      { name: 'Ahlcon Parenterals (Tea)', location: 'Kolkata', state: 'West Bengal', annualCapacity: 'Tea 50,000 tonnes', certifications: ['ISO 9001', 'ISO 22000'], exportMarkets: ['USA', 'EU', 'Middle East'], contactEmail: 'info@ahlcon.com', phone: '033-2283-5000' },
      { name: 'Naini Group (Coffee)', location: 'Coorg', state: 'Karnataka', annualCapacity: 'Coffee 10,000 tonnes', certifications: ['ISO 9001', '4C', 'UTZ', 'Rainforest Alliance'], exportMarkets: ['USA', 'Germany', 'Italy', 'Belgium'], contactEmail: 'info@nainiscoffee.com', phone: '08272-200-500' },
      { name: 'Coorg Coffee Co (Coffee)', location: 'Coorg', state: 'Karnataka', annualCapacity: 'Coffee 5,000 tonnes', certifications: ['ISO 9001', 'Organic', 'Fair Trade'], exportMarkets: ['USA', 'UK', 'Japan', 'Australia'], contactEmail: 'info@coorgcoffee.com', phone: '08272-280-400' },
      { name: 'Goodric Group (Tea)', location: 'Kolkata', state: 'West Bengal', annualCapacity: 'Tea 45,000 tonnes', certifications: ['ISO 9001', 'ISO 22000', 'Rainforest Alliance'], exportMarkets: ['USA', 'UK', 'Russia', 'Japan'], contactEmail: 'info@goodricgroup.com', phone: '033-2283-5000' },
      { name: 'Tata Coffee (Tata Consumer)', location: 'Coorg', state: 'Karnataka', annualCapacity: 'Coffee 15,000 tonnes', certifications: ['ISO 9001', '4C', 'Rainforest Alliance', 'UTZ'], exportMarkets: ['USA', 'Germany', 'Italy', 'Japan'], contactEmail: 'info@tatacoffee.com', phone: '08272-244-500' }
    ],
    buyers: [
      { name: 'Unilever (Lipton/Global)', country: 'Netherlands/UK', type: 'FMCG Company', annualVolume: '$300M+', keyProducts: ['Black tea', 'Green tea', 'RTD tea'], paymentTerms: 'Net 60', lastImportDate: '2024-12' },
      { name: 'Nestle (Nescafe)', country: 'Switzerland', type: 'FMCG Company', annualVolume: '$200M+', keyProducts: ['Instant coffee', 'Roasted coffee', 'Coffee pods'], paymentTerms: 'Net 60', lastImportDate: '2024-12' },
      { name: 'JDE Peet\'s (Jacobs Douwe)', country: 'Netherlands', type: 'Coffee Company', annualVolume: '$150M+', keyProducts: ['Coffee beans', 'Instant coffee', 'Roasted coffee'], paymentTerms: 'Net 60', lastImportDate: '2024-11' },
      { name: 'Starbucks Coffee', country: 'USA', type: 'Coffee Chain', annualVolume: '$100M+', keyProducts: ['Arabica coffee', 'Tea'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'McLane Company', country: 'USA', type: 'Distributor', annualVolume: '$150M+', keyProducts: ['Tea', 'Coffee', 'RTD beverages'], paymentTerms: 'Net 60', lastImportDate: '2024-11' },
      { name: 'Tetley (Tata Tea Global)', country: 'UK', type: 'Tea Company', annualVolume: '$200M+', keyProducts: ['Black tea', 'Green tea', 'Herbal tea'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Keurig Dr Pepper', country: 'USA', type: 'Beverage Company', annualVolume: '$80M+', keyProducts: ['Coffee', 'RTD coffee', 'Tea'], paymentTerms: 'Net 45', lastImportDate: '2024-10' }
    ],
    regulations: [
      { type: 'Tea Board Registration', agency: 'Tea Board India', description: 'Mandatory registration for tea exporters', complianceRequired: true, notes: 'Tea Board export clearance required; quality monitoring' },
      { type: 'Coffee Board Registration', agency: 'Coffee Board India', description: 'Registration for coffee exporters', complianceRequired: true, notes: 'Coffee Board quality certification and export registration' },
      { type: 'FSSAI Licensing', agency: 'FSSAI', description: 'Food Safety license for tea and coffee processing', complianceRequired: true, notes: 'Mandatory for all tea and coffee processing and exports' },
      { type: 'Organic Certification', agency: 'APEDA/NPOP', description: 'Organic certification for tea and coffee exports', complianceRequired: true, notes: 'USDA Organic, EU Organic for premium markets' },
      { type: 'Rainforest Alliance', agency: 'Rainforest Alliance', description: 'Sustainable farming certification', complianceRequired: true, notes: 'Required by major retailers for sustainability compliance' },
      { type: 'HACCP Certification', agency: 'Food Safety Authority', description: 'Hazard Analysis Critical Control Point', complianceRequired: true, notes: 'Mandatory for processed tea and coffee exports' }
    ],
    priceBenchmarks: [
      { commodity: 'Assam CTC Tea (per kg)', pricePerKg: 'Rs 200-280', currency: 'INR', basis: 'Guwahati Tea Auction', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Darjeeling Tea (per kg)', pricePerKg: 'Rs 400-800', currency: 'INR', basis: 'Kolkata Tea Auction', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Nilgiri Orthodox Tea (per kg)', pricePerKg: 'Rs 180-250', currency: 'INR', basis: 'Cochin Tea Auction', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Arabica Coffee (per kg)', pricePerKg: 'Rs 350-450', currency: 'INR', basis: 'India arabica price', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Robusta Coffee (per kg)', pricePerKg: 'Rs 180-250', currency: 'INR', basis: 'India robusta price', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Green Tea (per kg)', pricePerKg: 'Rs 300-500', currency: 'INR', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' }
    ],
    tradeData: { globalDemand: '$25 billion tea, $100 billion coffee globally', globalSupply: '$800M tea, $1B coffee exports (India)', topProducers: ['China', 'India', 'Kenya', 'Sri Lanka', 'Vietnam'], topConsumers: ['Turkey', 'Ireland', 'Pakistan', 'USA', 'Russia'], avgImportDuty: '5-10% (varies by destination)', freightCostPerTEU: '$1500-2500 (tea); $2000-3000 (coffee)', leadTime: '30-45 days (sea); 5-10 days (air for samples)' }
  },
  {
    id: 'marine-products',
    name: 'Marine Products (Seafood)',
    hsChapters: ['03'],
    description: 'India is the 4th largest fish producer and 7th largest seafood exporter globally. The sector exports $7 billion annually, with shrimp being the top export. Kerala, Andhra Pradesh, Gujarat, and Tamil Nadu are major seafood processing hubs.',
    manufacturers: [
      { name: 'Mangalore Marine Exports', location: 'Mangalore', state: 'Karnataka', annualCapacity: 'Frozen shrimp, fish 10,000 tonnes', certifications: ['ISO 9001', 'ISO 22000', 'BRC', 'HACCP'], exportMarkets: ['USA', 'EU', 'Japan', 'Southeast Asia'], contactEmail: 'info@mangaloremarine.com', phone: '0824-242-3000' },
      { name: 'Kanner Fish Products', location: 'Chennai', state: 'Tamil Nadu', annualCapacity: 'Frozen shrimp, seer fish 8,000 tonnes', certifications: ['ISO 9001', 'ISO 22000', 'BRC', 'HACCP'], exportMarkets: ['USA', 'EU', 'Japan'], contactEmail: 'info@kannerfish.com', phone: '044-2538-5000' },
      { name: 'Apex Marine Exports', location: 'Kochi', state: 'Kerala', annualCapacity: 'Black Tiger shrimp, pearl spot 12,000 tonnes', certifications: ['ISO 9001', 'ISO 22000', 'BRC', 'HACCP'], exportMarkets: ['USA', 'EU', 'Middle East'], contactEmail: 'info@apexmarine.com', phone: '0484-235-0000' },
      { name: 'Bumble Bee Seafoods (India)', location: 'Chennai', state: 'Tamil Nadu', annualCapacity: 'Canned tuna, shrimp products', certifications: ['ISO 9001', 'ISO 22000', 'BRC'], exportMarkets: ['USA', 'EU', 'Japan'], contactEmail: 'india@bumblebee.com', phone: '044-4285-5000' },
      { name: 'Sandhya Marines', location: 'Kakinada', state: 'Andhra Pradesh', annualCapacity: 'Vannamei shrimp, squid 15,000 tonnes', certifications: ['ISO 9001', 'ISO 22000', 'BRC', 'HACCP'], exportMarkets: ['USA', 'EU', 'China', 'Japan'], contactEmail: 'info@sandhyamarine.com', phone: '0884-236-5000' },
      { name: 'Nekkanti Sea Foods', location: 'Visakhapatnam', state: 'Andhra Pradesh', annualCapacity: 'Shrimp, fish 20,000 tonnes', certifications: ['ISO 9001', 'ISO 22000', 'BRC', 'HACCP'], exportMarkets: ['USA', 'EU', 'Japan', 'China'], contactEmail: 'info@nekkanti.com', phone: '0891-275-8000' }
    ],
    buyers: [
      { name: 'Wal-Mart (SeaBest)', country: 'USA', type: 'Retailer', annualVolume: '$200M+', keyProducts: ['Frozen shrimp', 'Tilapia', 'Value-added seafood'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Costco Wholesale', country: 'USA', type: 'Retailer', annualVolume: '$150M+', keyProducts: ['Frozen shrimp', 'Fish fillets', 'Value-added seafood'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Thai Union Group', country: 'Thailand', type: 'Seafood Company', annualVolume: '$200M+', keyProducts: ['Shrimp', 'Tuna', 'Canned seafood'], paymentTerms: 'Net 60', lastImportDate: '2024-11' },
      { name: 'Maruha Nichiro', country: 'Japan', type: 'Seafood Company', annualVolume: '$150M+', keyProducts: ['Shrimp', 'Fish', 'Prepared seafood'], paymentTerms: 'Net 45', lastImportDate: '2024-12' },
      { name: 'Nippon Suisan Kaisha (Nissui)', country: 'Japan', type: 'Seafood Company', annualVolume: '$100M+', keyProducts: ['Surimi', 'Shrimp', 'Fish fillets'], paymentTerms: 'Net 60', lastImportDate: '2024-11' },
      { name: 'Mitsubishi Corporation (Food)', country: 'Japan', type: 'Trading Company', annualVolume: '$200M+', keyProducts: ['Shrimp', 'Tuna', 'Value-added'], paymentTerms: 'Net 60', lastImportDate: '2024-12' },
      { name: 'Nomad Foods (Europe)', country: 'UK', type: 'Food Company', annualVolume: '$80M+', keyProducts: ['Fish fingers', 'Breaded fish', 'Seafood meals'], paymentTerms: 'Net 45', lastImportDate: '2024-10' },
      { name: 'Findus (Europe)', country: 'Sweden', type: 'Food Company', annualVolume: '$50M+', keyProducts: ['Frozen seafood', 'Fish products', 'Ready meals'], paymentTerms: 'Net 45', lastImportDate: '2024-11' }
    ],
    regulations: [
      { type: 'MPEDA Registration', agency: 'MPEDA', description: 'Marine Products Export Development Authority registration', complianceRequired: true, notes: 'Mandatory for all seafood exporters; annual renewal' },
      { type: 'EU Hazard Analysis', agency: 'EU', description: 'EU food safety regulations for seafood imports', complianceRequired: true, notes: 'Regulation (EC) No 853/2004; establishment approval required' },
      { type: 'US FDA Seafood HACCP', agency: 'FDA (USA)', description: 'HACCP requirements for seafood imported into USA', complianceRequired: true, notes: '21 CFR Part 123; FDA inspection required' },
      { type: 'BRC Global Standards', agency: 'BRCGS', description: 'British Retail Consortium food safety certification', complianceRequired: true, notes: 'Required by major UK and EU retailers' },
      { type: 'HACCP Certification', agency: 'FAO/WHO', description: 'Hazard Analysis Critical Control Point for seafood', complianceRequired: true, notes: 'Mandatory for seafood processing establishments' }
    ],
    priceBenchmarks: [
      { commodity: 'Black Tiger Shrimp (16-20)', pricePerKg: '$8-12', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Vannamei Shrimp (26-30)', pricePerKg: '$5-8', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Yellow Fin Tuna', pricePerKg: '$6-10', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Squid (Loligo)', pricePerKg: '$4-7', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Seer Fish (King Mackerel)', pricePerKg: '$5-9', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' },
      { commodity: 'Sardine (Mackerel)', pricePerKg: '$2-4', currency: 'USD', basis: 'FOB India', lastUpdated: '2025-01', trend: 'Stable' }
    ],
    tradeData: { globalDemand: '$160 billion seafood globally', globalSupply: '$7 billion exports (India)', topProducers: ['China', 'India', 'Indonesia', 'Vietnam', 'Thailand'], topConsumers: ['China', 'USA', 'Japan', 'EU', 'Southeast Asia'], avgImportDuty: '0-10% (varies by product and market)', freightCostPerTEU: '$3000-5000 (reefer)', leadTime: '30-40 days (sea); 3-5 days (air for fresh)' }
  }
]

export function getCommodityById(id: string): CommodityCategory | undefined {
  return commodityDeepDrill.find(c => c.id === id)
}

export function searchCommodity(query: string): CommodityCategory[] {
  const q = query.toLowerCase()
  return commodityDeepDrill.filter(c =>
    c.name.toLowerCase().includes(q) ||
    c.id.includes(q) ||
    c.description.toLowerCase().includes(q) ||
    c.hsChapters.some(h => h.includes(query))
  )
}

export function getManufacturerById(commodityId: string, name: string): Manufacturer | undefined {
  const commodity = getCommodityById(commodityId)
  return commodity?.manufacturers.find(m => m.name === name)
}