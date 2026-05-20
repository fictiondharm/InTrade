export type SearchItemType = 'commodity' | 'country' | 'port' | 'state' | 'hscode' | 'exporter' | 'importer' | 'category';

export interface SearchItem {
  id: string;
  type: SearchItemType;
  label: string;
  sublabel?: string;
  category: string;
  href?: string;
}

export const categoryColors: Record<string, string> = {
  'Export Commodities': '#CC0000',
  'Import Commodities': '#2D5016',
  'Trade Partners': '#1F6C9F',
  'Indian Ports': '#7B3F00',
  'Indian States': '#4A4A4A',
};

export const categoryIcons: Record<string, string> = {
  'Export Commodities': '↑',
  'Import Commodities': '↓',
  'Trade Partners': '◎',
  'Indian Ports': '⚓',
  'Indian States': '◆',
};

const exportCommodities: SearchItem[] = [
  { id: 'petroleum', type: 'category', label: 'Petroleum Products', sublabel: '15+ items', category: 'Export Commodities' },
  { id: 'pet-motor-spirit', type: 'commodity', label: 'Motor Spirit', sublabel: 'Petroleum Products', category: 'Export Commodities', href: '/commodity/pet-motor-spirit' },
  { id: 'pet-hsd-diesel', type: 'commodity', label: 'HSD Diesel', sublabel: 'Petroleum Products', category: 'Export Commodities', href: '/commodity/pet-hsd-diesel' },
  { id: 'pet-naphtha', type: 'commodity', label: 'Naphtha', sublabel: 'Petroleum Products', category: 'Export Commodities', href: '/commodity/pet-naphtha' },
  { id: 'pet-jet-fuel', type: 'commodity', label: 'Jet Fuel', sublabel: 'Petroleum Products', category: 'Export Commodities', href: '/commodity/pet-jet-fuel' },
  { id: 'pet-fuel-oil', type: 'commodity', label: 'Fuel Oil', sublabel: 'Petroleum Products', category: 'Export Commodities', href: '/commodity/pet-fuel-oil' },
  { id: 'pet-lubricants', type: 'commodity', label: 'Lubricants', sublabel: 'Petroleum Products', category: 'Export Commodities', href: '/commodity/pet-lubricants' },
  { id: 'pet-petroleum-wax', type: 'commodity', label: 'Petroleum Wax', sublabel: 'Petroleum Products', category: 'Export Commodities', href: '/commodity/pet-petroleum-wax' },
  { id: 'pet-lpg', type: 'commodity', label: 'LPG', sublabel: 'Petroleum Products', category: 'Export Commodities', href: '/commodity/pet-lpg' },
  { id: 'pet-bitumen', type: 'commodity', label: 'Bitumen', sublabel: 'Petroleum Products', category: 'Export Commodities', href: '/commodity/pet-bitumen' },

  { id: 'gems-jewellery', type: 'category', label: 'Gems & Jewellery', sublabel: '8+ items', category: 'Export Commodities' },
  { id: 'gj-cut-diamonds', type: 'commodity', label: 'Cut Diamonds', sublabel: 'Gems & Jewellery', category: 'Export Commodities', href: '/commodity/gj-cut-diamonds' },
  { id: 'gj-gold-jewellery', type: 'commodity', label: 'Gold Jewellery', sublabel: 'Gems & Jewellery', category: 'Export Commodities', href: '/commodity/gj-gold-jewellery' },
  { id: 'gj-coloured-gems', type: 'commodity', label: 'Coloured Gems', sublabel: 'Gems & Jewellery', category: 'Export Commodities', href: '/commodity/gj-coloured-gems' },
  { id: 'gj-silver-jewellery', type: 'commodity', label: 'Silver Jewellery', sublabel: 'Gems & Jewellery', category: 'Export Commodities', href: '/commodity/gj-silver-jewellery' },
  { id: 'gj-pearls', type: 'commodity', label: 'Pearls', sublabel: 'Gems & Jewellery', category: 'Export Commodities', href: '/commodity/gj-pearls' },
  { id: 'gj-studded-jewellery', type: 'commodity', label: 'Studded Jewellery', sublabel: 'Gems & Jewellery', category: 'Export Commodities', href: '/commodity/gj-studded-jewellery' },
  { id: 'gj-imitation-jewellery', type: 'commodity', label: 'Imitation Jewellery', sublabel: 'Gems & Jewellery', category: 'Export Commodities', href: '/commodity/gj-imitation-jewellery' },
  { id: 'gj-gold-coins', type: 'commodity', label: 'Gold Coins', sublabel: 'Gems & Jewellery', category: 'Export Commodities', href: '/commodity/gj-gold-coins' },

  { id: 'pharmaceuticals', type: 'category', label: 'Pharmaceuticals', sublabel: '7+ items', category: 'Export Commodities' },
  { id: 'ph-generic-medicines', type: 'commodity', label: 'Generic Medicines', sublabel: 'Pharmaceuticals', category: 'Export Commodities', href: '/commodity/ph-generic-medicines' },
  { id: 'ph-api', type: 'commodity', label: 'API', sublabel: 'Pharmaceuticals', category: 'Export Commodities', href: '/commodity/ph-api' },
  { id: 'ph-biosimilars', type: 'commodity', label: 'Biosimilars', sublabel: 'Pharmaceuticals', category: 'Export Commodities', href: '/commodity/ph-biosimilars' },
  { id: 'ph-surgical-dressings', type: 'commodity', label: 'Surgical Dressings', sublabel: 'Pharmaceuticals', category: 'Export Commodities', href: '/commodity/ph-surgical-dressings' },
  { id: 'ph-ayush', type: 'commodity', label: 'Ayush', sublabel: 'Pharmaceuticals', category: 'Export Commodities', href: '/commodity/ph-ayush' },
  { id: 'ph-veterinary', type: 'commodity', label: 'Veterinary', sublabel: 'Pharmaceuticals', category: 'Export Commodities', href: '/commodity/ph-veterinary' },
  { id: 'ph-nutraceuticals', type: 'commodity', label: 'Nutraceuticals', sublabel: 'Pharmaceuticals', category: 'Export Commodities', href: '/commodity/ph-nutraceuticals' },
  { id: 'ph-medical-devices', type: 'commodity', label: 'Medical Devices', sublabel: 'Pharmaceuticals', category: 'Export Commodities', href: '/commodity/ph-medical-devices' },

  { id: 'engineering-goods', type: 'category', label: 'Engineering Goods', sublabel: '9+ items', category: 'Export Commodities' },
  { id: 'eg-auto-components', type: 'commodity', label: 'Auto Components', sublabel: 'Engineering Goods', category: 'Export Commodities', href: '/commodity/eg-auto-components' },
  { id: 'eg-steel-structures', type: 'commodity', label: 'Steel Structures', sublabel: 'Engineering Goods', category: 'Export Commodities', href: '/commodity/eg-steel-structures' },
  { id: 'eg-industrial-machinery', type: 'commodity', label: 'Industrial Machinery', sublabel: 'Engineering Goods', category: 'Export Commodities', href: '/commodity/eg-industrial-machinery' },
  { id: 'eg-electrical-machinery', type: 'commodity', label: 'Electrical Machinery', sublabel: 'Engineering Goods', category: 'Export Commodities', href: '/commodity/eg-electrical-machinery' },
  { id: 'eg-two-wheelers', type: 'commodity', label: 'Two-Wheelers', sublabel: 'Engineering Goods', category: 'Export Commodities', href: '/commodity/eg-two-wheelers' },
  { id: 'eg-bicycle', type: 'commodity', label: 'Bicycle', sublabel: 'Engineering Goods', category: 'Export Commodities', href: '/commodity/eg-bicycle' },
  { id: 'eg-aluminum', type: 'commodity', label: 'Aluminum', sublabel: 'Engineering Goods', category: 'Export Commodities', href: '/commodity/eg-aluminum' },
  { id: 'eg-copper', type: 'commodity', label: 'Copper', sublabel: 'Engineering Goods', category: 'Export Commodities', href: '/commodity/eg-copper' },
  { id: 'eg-wind-parts', type: 'commodity', label: 'Wind Parts', sublabel: 'Engineering Goods', category: 'Export Commodities', href: '/commodity/eg-wind-parts' },

  { id: 'textiles-apparel', type: 'category', label: 'Textiles & Apparel', sublabel: '9+ items', category: 'Export Commodities' },
  { id: 'ta-rmg', type: 'commodity', label: 'RMG', sublabel: 'Textiles & Apparel', category: 'Export Commodities', href: '/commodity/ta-rmg' },
  { id: 'ta-cotton-yarn', type: 'commodity', label: 'Cotton Yarn', sublabel: 'Textiles & Apparel', category: 'Export Commodities', href: '/commodity/ta-cotton-yarn' },
  { id: 'ta-mmf', type: 'commodity', label: 'MMF', sublabel: 'Textiles & Apparel', category: 'Export Commodities', href: '/commodity/ta-mmf' },
  { id: 'ta-carpets', type: 'commodity', label: 'Carpets', sublabel: 'Textiles & Apparel', category: 'Export Commodities', href: '/commodity/ta-carpets' },
  { id: 'ta-jute', type: 'commodity', label: 'Jute', sublabel: 'Textiles & Apparel', category: 'Export Commodities', href: '/commodity/ta-jute' },
  { id: 'ta-silk', type: 'commodity', label: 'Silk', sublabel: 'Textiles & Apparel', category: 'Export Commodities', href: '/commodity/ta-silk' },
  { id: 'ta-technical-textiles', type: 'commodity', label: 'Technical Textiles', sublabel: 'Textiles & Apparel', category: 'Export Commodities', href: '/commodity/ta-technical-textiles' },
  { id: 'ta-home-textiles', type: 'commodity', label: 'Home Textiles', sublabel: 'Textiles & Apparel', category: 'Export Commodities', href: '/commodity/ta-home-textiles' },
  { id: 'ta-handloom', type: 'commodity', label: 'Handloom', sublabel: 'Textiles & Apparel', category: 'Export Commodities', href: '/commodity/ta-handloom' },

  { id: 'electronic-goods', type: 'category', label: 'Electronic Goods', sublabel: '7+ items', category: 'Export Commodities' },
  { id: 'el-mobile-phones', type: 'commodity', label: 'Mobile Phones', sublabel: 'Electronic Goods', category: 'Export Commodities', href: '/commodity/el-mobile-phones' },
  { id: 'el-consumer-electronics', type: 'commodity', label: 'Consumer Electronics', sublabel: 'Electronic Goods', category: 'Export Commodities', href: '/commodity/el-consumer-electronics' },
  { id: 'el-it-hardware', type: 'commodity', label: 'IT Hardware', sublabel: 'Electronic Goods', category: 'Export Commodities', href: '/commodity/el-it-hardware' },
  { id: 'el-electronic-components', type: 'commodity', label: 'Electronic Components', sublabel: 'Electronic Goods', category: 'Export Commodities', href: '/commodity/el-electronic-components' },
  { id: 'el-industrial-electronics', type: 'commodity', label: 'Industrial Electronics', sublabel: 'Electronic Goods', category: 'Export Commodities', href: '/commodity/el-industrial-electronics' },
  { id: 'el-led-lighting', type: 'commodity', label: 'LED Lighting', sublabel: 'Electronic Goods', category: 'Export Commodities', href: '/commodity/el-led-lighting' },
  { id: 'el-smart-watches', type: 'commodity', label: 'Smart Watches', sublabel: 'Electronic Goods', category: 'Export Commodities', href: '/commodity/el-smart-watches' },

  { id: 'chemicals', type: 'category', label: 'Chemicals', sublabel: '9+ items', category: 'Export Commodities' },
  { id: 'ch-dyes', type: 'commodity', label: 'Dyes', sublabel: 'Chemicals', category: 'Export Commodities', href: '/commodity/ch-dyes' },
  { id: 'ch-organic-chemicals', type: 'commodity', label: 'Organic Chemicals', sublabel: 'Chemicals', category: 'Export Commodities', href: '/commodity/ch-organic-chemicals' },
  { id: 'ch-inorganic-chemicals', type: 'commodity', label: 'Inorganic Chemicals', sublabel: 'Chemicals', category: 'Export Commodities', href: '/commodity/ch-inorganic-chemicals' },
  { id: 'ch-polymers', type: 'commodity', label: 'Polymers', sublabel: 'Chemicals', category: 'Export Commodities', href: '/commodity/ch-polymers' },
  { id: 'ch-cosmetics', type: 'commodity', label: 'Cosmetics', sublabel: 'Chemicals', category: 'Export Commodities', href: '/commodity/ch-cosmetics' },
  { id: 'ch-paints', type: 'commodity', label: 'Paints', sublabel: 'Chemicals', category: 'Export Commodities', href: '/commodity/ch-paints' },
  { id: 'ch-fertilizers', type: 'commodity', label: 'Fertilizers', sublabel: 'Chemicals', category: 'Export Commodities', href: '/commodity/ch-fertilizers' },
  { id: 'ch-adhesives', type: 'commodity', label: 'Adhesives', sublabel: 'Chemicals', category: 'Export Commodities', href: '/commodity/ch-adhesives' },
  { id: 'ch-agrochemicals', type: 'commodity', label: 'Agrochemicals', sublabel: 'Chemicals', category: 'Export Commodities', href: '/commodity/ch-agrochemicals' },

  { id: 'marine-products', type: 'category', label: 'Marine Products', sublabel: '5+ items', category: 'Export Commodities' },
  { id: 'mp-frozen-shrimp', type: 'commodity', label: 'Frozen Shrimp', sublabel: 'Marine Products', category: 'Export Commodities', href: '/commodity/mp-frozen-shrimp' },
  { id: 'mp-frozen-fish', type: 'commodity', label: 'Frozen Fish', sublabel: 'Marine Products', category: 'Export Commodities', href: '/commodity/mp-frozen-fish' },
  { id: 'mp-surimi', type: 'commodity', label: 'Surimi', sublabel: 'Marine Products', category: 'Export Commodities', href: '/commodity/mp-surimi' },
  { id: 'mp-cuttlefish-squid', type: 'commodity', label: 'Cuttlefish & Squid', sublabel: 'Marine Products', category: 'Export Commodities', href: '/commodity/mp-cuttlefish-squid' },
  { id: 'mp-dried-fish', type: 'commodity', label: 'Dried Fish', sublabel: 'Marine Products', category: 'Export Commodities', href: '/commodity/mp-dried-fish' },

  { id: 'agriculture', type: 'category', label: 'Agriculture', sublabel: '7+ items', category: 'Export Commodities' },
  { id: 'ag-basmati-rice', type: 'commodity', label: 'Basmati Rice', sublabel: 'Agriculture', category: 'Export Commodities', href: '/commodity/ag-basmati-rice' },
  { id: 'ag-non-basmati-rice', type: 'commodity', label: 'Non-Basmati Rice', sublabel: 'Agriculture', category: 'Export Commodities', href: '/commodity/ag-non-basmati-rice' },
  { id: 'ag-sugar', type: 'commodity', label: 'Sugar', sublabel: 'Agriculture', category: 'Export Commodities', href: '/commodity/ag-sugar' },
  { id: 'ag-guar', type: 'commodity', label: 'Guar', sublabel: 'Agriculture', category: 'Export Commodities', href: '/commodity/ag-guar' },
  { id: 'ag-castor-oil', type: 'commodity', label: 'Castor Oil', sublabel: 'Agriculture', category: 'Export Commodities', href: '/commodity/ag-castor-oil' },
  { id: 'ag-fresh-vegetables', type: 'commodity', label: 'Fresh Vegetables', sublabel: 'Agriculture', category: 'Export Commodities', href: '/commodity/ag-fresh-vegetables' },
  { id: 'ag-processed-fruits', type: 'commodity', label: 'Processed Fruits', sublabel: 'Agriculture', category: 'Export Commodities', href: '/commodity/ag-processed-fruits' },

  { id: 'iron-steel', type: 'category', label: 'Iron & Steel', sublabel: '3+ items', category: 'Export Commodities' },
  { id: 'is-iron-ore-pellets', type: 'commodity', label: 'Iron Ore Pellets', sublabel: 'Iron & Steel', category: 'Export Commodities', href: '/commodity/is-iron-ore-pellets' },
  { id: 'is-steel-flat', type: 'commodity', label: 'Steel Flat', sublabel: 'Iron & Steel', category: 'Export Commodities', href: '/commodity/is-steel-flat' },
  { id: 'is-steel-long', type: 'commodity', label: 'Steel Long', sublabel: 'Iron & Steel', category: 'Export Commodities', href: '/commodity/is-steel-long' },

  { id: 'meat-products', type: 'category', label: 'Meat Products', sublabel: '2+ items', category: 'Export Commodities' },
  { id: 'mp-buffalo-meat', type: 'commodity', label: 'Buffalo Meat', sublabel: 'Meat Products', category: 'Export Commodities', href: '/commodity/mp-buffalo-meat' },
  { id: 'mp-poultry-meat', type: 'commodity', label: 'Poultry Meat', sublabel: 'Meat Products', category: 'Export Commodities', href: '/commodity/mp-poultry-meat' },

  { id: 'coffee-tea', type: 'category', label: 'Coffee & Tea', sublabel: '2+ items', category: 'Export Commodities' },
  { id: 'ct-tea', type: 'commodity', label: 'Tea', sublabel: 'Coffee & Tea', category: 'Export Commodities', href: '/commodity/ct-tea' },
  { id: 'ct-coffee', type: 'commodity', label: 'Coffee', sublabel: 'Coffee & Tea', category: 'Export Commodities', href: '/commodity/ct-coffee' },

  { id: 'tobacco', type: 'category', label: 'Tobacco', sublabel: '3+ items', category: 'Export Commodities' },
  { id: 'to-fcv-tobacco', type: 'commodity', label: 'FCV Tobacco', sublabel: 'Tobacco', category: 'Export Commodities', href: '/commodity/to-fcv-tobacco' },
  { id: 'to-bidis', type: 'commodity', label: 'Bidis', sublabel: 'Tobacco', category: 'Export Commodities', href: '/commodity/to-bidis' },
  { id: 'to-cigarettes', type: 'commodity', label: 'Cigarettes', sublabel: 'Tobacco', category: 'Export Commodities', href: '/commodity/to-cigarettes' },

  { id: 'spices', type: 'category', label: 'Spices', sublabel: '7+ items', category: 'Export Commodities' },
  { id: 'sp-chilli', type: 'commodity', label: 'Chilli', sublabel: 'Spices', category: 'Export Commodities', href: '/commodity/sp-chilli' },
  { id: 'sp-turmeric', type: 'commodity', label: 'Turmeric', sublabel: 'Spices', category: 'Export Commodities', href: '/commodity/sp-turmeric' },
  { id: 'sp-cumin', type: 'commodity', label: 'Cumin', sublabel: 'Spices', category: 'Export Commodities', href: '/commodity/sp-cumin' },
  { id: 'sp-coriander', type: 'commodity', label: 'Coriander', sublabel: 'Spices', category: 'Export Commodities', href: '/commodity/sp-coriander' },
  { id: 'sp-cardamom', type: 'commodity', label: 'Cardamom', sublabel: 'Spices', category: 'Export Commodities', href: '/commodity/sp-cardamom' },
  { id: 'sp-ginger', type: 'commodity', label: 'Ginger', sublabel: 'Spices', category: 'Export Commodities', href: '/commodity/sp-ginger' },
  { id: 'sp-sesame', type: 'commodity', label: 'Sesame', sublabel: 'Spices', category: 'Export Commodities', href: '/commodity/sp-sesame' },

  { id: 'leather-goods', type: 'category', label: 'Leather & Leather Goods', sublabel: '4+ items', category: 'Export Commodities' },
  { id: 'll-footwear', type: 'commodity', label: 'Footwear', sublabel: 'Leather & Leather Goods', category: 'Export Commodities', href: '/commodity/ll-footwear' },
  { id: 'll-garments', type: 'commodity', label: 'Garments', sublabel: 'Leather & Leather Goods', category: 'Export Commodities', href: '/commodity/ll-garments' },
  { id: 'll-goods', type: 'commodity', label: 'Goods', sublabel: 'Leather & Leather Goods', category: 'Export Commodities', href: '/commodity/ll-goods' },
  { id: 'll-upper-leather', type: 'commodity', label: 'Upper Leather', sublabel: 'Leather & Leather Goods', category: 'Export Commodities', href: '/commodity/ll-upper-leather' },

  { id: 'handicrafts', type: 'category', label: 'Handicrafts', sublabel: '2+ items', category: 'Export Commodities' },
  { id: 'hc-carpets', type: 'commodity', label: 'Carpets', sublabel: 'Handicrafts', category: 'Export Commodities', href: '/commodity/hc-carpets' },
  { id: 'hc-artware', type: 'commodity', label: 'Artware', sublabel: 'Handicrafts', category: 'Export Commodities', href: '/commodity/hc-artware' },

  { id: 'furniture', type: 'category', label: 'Furniture', sublabel: '2+ items', category: 'Export Commodities' },
  { id: 'fn-office-furniture', type: 'commodity', label: 'Office Furniture', sublabel: 'Furniture', category: 'Export Commodities', href: '/commodity/fn-office-furniture' },
  { id: 'fn-hotel-furniture', type: 'commodity', label: 'Hotel Furniture', sublabel: 'Furniture', category: 'Export Commodities', href: '/commodity/fn-hotel-furniture' },
];

const importCommodities: SearchItem[] = [
  { id: 'crude-oil', type: 'category', label: 'Crude Oil', sublabel: '2+ items', category: 'Import Commodities' },
  { id: 'co-light-crude', type: 'commodity', label: 'Light Crude', sublabel: 'Crude Oil', category: 'Import Commodities', href: '/commodity/co-light-crude' },
  { id: 'co-heavy-crude', type: 'commodity', label: 'Heavy Crude', sublabel: 'Crude Oil', category: 'Import Commodities', href: '/commodity/co-heavy-crude' },

  { id: 'gold-precious-metals', type: 'category', label: 'Gold & Precious Metals', sublabel: '4+ items', category: 'Import Commodities' },
  { id: 'gpm-gold-bullion', type: 'commodity', label: 'Gold Bullion', sublabel: 'Gold & Precious Metals', category: 'Import Commodities', href: '/commodity/gpm-gold-bullion' },
  { id: 'gpm-gold-dore', type: 'commodity', label: 'Gold Dore', sublabel: 'Gold & Precious Metals', category: 'Import Commodities', href: '/commodity/gpm-gold-dore' },
  { id: 'gpm-silver-bullion', type: 'commodity', label: 'Silver Bullion', sublabel: 'Gold & Precious Metals', category: 'Import Commodities', href: '/commodity/gpm-silver-bullion' },
  { id: 'gpm-platinum', type: 'commodity', label: 'Platinum', sublabel: 'Gold & Precious Metals', category: 'Import Commodities', href: '/commodity/gpm-platinum' },

  { id: 'electronic-components', type: 'category', label: 'Electronic Components', sublabel: '7+ items', category: 'Import Commodities' },
  { id: 'ec-memory-chips', type: 'commodity', label: 'Memory Chips', sublabel: 'Electronic Components', category: 'Import Commodities', href: '/commodity/ec-memory-chips' },
  { id: 'ec-cpus', type: 'commodity', label: 'CPUs', sublabel: 'Electronic Components', category: 'Import Commodities', href: '/commodity/ec-cpus' },
  { id: 'ec-display-panels', type: 'commodity', label: 'Display Panels', sublabel: 'Electronic Components', category: 'Import Commodities', href: '/commodity/ec-display-panels' },
  { id: 'ec-pcbs', type: 'commodity', label: 'PCBs', sublabel: 'Electronic Components', category: 'Import Commodities', href: '/commodity/ec-pcbs' },
  { id: 'ec-connectors', type: 'commodity', label: 'Connectors', sublabel: 'Electronic Components', category: 'Import Commodities', href: '/commodity/ec-connectors' },
  { id: 'ec-sensors', type: 'commodity', label: 'Sensors', sublabel: 'Electronic Components', category: 'Import Commodities', href: '/commodity/ec-sensors' },
  { id: 'ec-li-ion-batteries', type: 'commodity', label: 'Li-ion Batteries', sublabel: 'Electronic Components', category: 'Import Commodities', href: '/commodity/ec-li-ion-batteries' },

  { id: 'machinery-equipment', type: 'category', label: 'Machinery & Equipment', sublabel: '6+ items', category: 'Import Commodities' },
  { id: 'me-cnc-machines', type: 'commodity', label: 'CNC Machines', sublabel: 'Machinery & Equipment', category: 'Import Commodities', href: '/commodity/me-cnc-machines' },
  { id: 'me-power-generation', type: 'commodity', label: 'Power Generation', sublabel: 'Machinery & Equipment', category: 'Import Commodities', href: '/commodity/me-power-generation' },
  { id: 'me-solar-pv', type: 'commodity', label: 'Solar PV', sublabel: 'Machinery & Equipment', category: 'Import Commodities', href: '/commodity/me-solar-pv' },
  { id: 'me-mining-machinery', type: 'commodity', label: 'Mining Machinery', sublabel: 'Machinery & Equipment', category: 'Import Commodities', href: '/commodity/me-mining-machinery' },
  { id: 'me-medical-equipment', type: 'commodity', label: 'Medical Equipment', sublabel: 'Machinery & Equipment', category: 'Import Commodities', href: '/commodity/me-medical-equipment' },
  { id: 'me-defence-equipment', type: 'commodity', label: 'Defence Equipment', sublabel: 'Machinery & Equipment', category: 'Import Commodities', href: '/commodity/me-defence-equipment' },

  { id: 'coal', type: 'category', label: 'Coal', sublabel: '3+ items', category: 'Import Commodities' },
  { id: 'cl-thermal-coal', type: 'commodity', label: 'Thermal Coal', sublabel: 'Coal', category: 'Import Commodities', href: '/commodity/cl-thermal-coal' },
  { id: 'cl-coking-coal', type: 'commodity', label: 'Coking Coal', sublabel: 'Coal', category: 'Import Commodities', href: '/commodity/cl-coking-coal' },
  { id: 'cl-anthracite', type: 'commodity', label: 'Anthracite', sublabel: 'Coal', category: 'Import Commodities', href: '/commodity/cl-anthracite' },

  { id: 'fertilizers', type: 'category', label: 'Fertilizers', sublabel: '4+ items', category: 'Import Commodities' },
  { id: 'fe-urea', type: 'commodity', label: 'Urea', sublabel: 'Fertilizers', category: 'Import Commodities', href: '/commodity/fe-urea' },
  { id: 'fe-dap', type: 'commodity', label: 'DAP', sublabel: 'Fertilizers', category: 'Import Commodities', href: '/commodity/fe-dap' },
  { id: 'fe-npk', type: 'commodity', label: 'NPK', sublabel: 'Fertilizers', category: 'Import Commodities', href: '/commodity/fe-npk' },
  { id: 'fe-mop', type: 'commodity', label: 'MOP', sublabel: 'Fertilizers', category: 'Import Commodities', href: '/commodity/fe-mop' },

  { id: 'plastic-raw-materials', type: 'category', label: 'Plastic Raw Materials', sublabel: '6+ items', category: 'Import Commodities' },
  { id: 'prm-lldpe', type: 'commodity', label: 'LLDPE', sublabel: 'Plastic Raw Materials', category: 'Import Commodities', href: '/commodity/prm-lldpe' },
  { id: 'prm-hdpe', type: 'commodity', label: 'HDPE', sublabel: 'Plastic Raw Materials', category: 'Import Commodities', href: '/commodity/prm-hdpe' },
  { id: 'prm-pp', type: 'commodity', label: 'PP', sublabel: 'Plastic Raw Materials', category: 'Import Commodities', href: '/commodity/prm-pp' },
  { id: 'prm-pvc', type: 'commodity', label: 'PVC', sublabel: 'Plastic Raw Materials', category: 'Import Commodities', href: '/commodity/prm-pvc' },
  { id: 'prm-ps-abs', type: 'commodity', label: 'PS/ABS', sublabel: 'Plastic Raw Materials', category: 'Import Commodities', href: '/commodity/prm-ps-abs' },
  { id: 'prm-pet', type: 'commodity', label: 'PET', sublabel: 'Plastic Raw Materials', category: 'Import Commodities', href: '/commodity/prm-pet' },

  { id: 'vegetable-oils', type: 'category', label: 'Vegetable Oils', sublabel: '4+ items', category: 'Import Commodities' },
  { id: 'vo-cpo', type: 'commodity', label: 'CPO', sublabel: 'Vegetable Oils', category: 'Import Commodities', href: '/commodity/vo-cpo' },
  { id: 'vo-soybean-oil', type: 'commodity', label: 'Soybean Oil', sublabel: 'Vegetable Oils', category: 'Import Commodities', href: '/commodity/vo-soybean-oil' },
  { id: 'vo-sunflower-oil', type: 'commodity', label: 'Sunflower Oil', sublabel: 'Vegetable Oils', category: 'Import Commodities', href: '/commodity/vo-sunflower-oil' },
  { id: 'vo-canola-oil', type: 'commodity', label: 'Canola Oil', sublabel: 'Vegetable Oils', category: 'Import Commodities', href: '/commodity/vo-canola-oil' },
];

const tradePartners: SearchItem[] = [
  { id: 'country-china', type: 'country', label: 'China', sublabel: 'Top Import Partner', category: 'Trade Partners', href: '/country/china' },
  { id: 'country-usa', type: 'country', label: 'USA', sublabel: 'Top Export Partner', category: 'Trade Partners', href: '/country/usa' },
  { id: 'country-uae', type: 'country', label: 'UAE', sublabel: 'GCC Hub', category: 'Trade Partners', href: '/country/uae' },
  { id: 'country-saudi-arabia', type: 'country', label: 'Saudi Arabia', sublabel: 'Oil Imports', category: 'Trade Partners', href: '/country/saudi-arabia' },
  { id: 'country-singapore', type: 'country', label: 'Singapore', sublabel: 'Regional Hub', category: 'Trade Partners', href: '/country/singapore' },
  { id: 'country-netherlands', type: 'country', label: 'Netherlands', sublabel: 'Europe Gateway', category: 'Trade Partners', href: '/country/netherlands' },
  { id: 'country-germany', type: 'country', label: 'Germany', sublabel: 'EU Manufacturing', category: 'Trade Partners', href: '/country/germany' },
  { id: 'country-uk', type: 'country', label: 'UK', sublabel: 'Services & Goods', category: 'Trade Partners', href: '/country/uk' },
  { id: 'country-belgium', type: 'country', label: 'Belgium', sublabel: 'Chemicals Hub', category: 'Trade Partners', href: '/country/belgium' },
  { id: 'country-japan', type: 'country', label: 'Japan', sublabel: 'Technology Imports', category: 'Trade Partners', href: '/country/japan' },
  { id: 'country-south-korea', type: 'country', label: 'South Korea', sublabel: 'Electronics', category: 'Trade Partners', href: '/country/south-korea' },
  { id: 'country-australia', type: 'country', label: 'Australia', sublabel: 'Coal & Minerals', category: 'Trade Partners', href: '/country/australia' },
  { id: 'country-vietnam', type: 'country', label: 'Vietnam', sublabel: 'Textiles & Electronics', category: 'Trade Partners', href: '/country/vietnam' },
  { id: 'country-indonesia', type: 'country', label: 'Indonesia', sublabel: 'Palm Oil & Coal', category: 'Trade Partners', href: '/country/indonesia' },
  { id: 'country-brazil', type: 'country', label: 'Brazil', sublabel: 'Agriculture & Minerals', category: 'Trade Partners', href: '/country/brazil' },
  { id: 'country-south-africa', type: 'country', label: 'South Africa', sublabel: 'Africa Gateway', category: 'Trade Partners', href: '/country/south-africa' },
  { id: 'country-russia', type: 'country', label: 'Russia', sublabel: 'Oil & Defence', category: 'Trade Partners', href: '/country/russia' },
];

const indianPorts: SearchItem[] = [
  { id: 'port-jnpt', type: 'port', label: 'JNPT', sublabel: 'Mumbai - Major Container Hub', category: 'Indian Ports', href: '/port/jnpt' },
  { id: 'port-mumbai', type: 'port', label: 'Mumbai Port', sublabel: 'Legacy Port - West Coast', category: 'Indian Ports', href: '/port/mumbai' },
  { id: 'port-mundra', type: 'port', label: 'Mundra', sublabel: 'Gujarat - Largest Private Port', category: 'Indian Ports', href: '/port/mundra' },
  { id: 'port-kandla', type: 'port', label: 'Kandla', sublabel: 'Gujarat - Free Trade Zone', category: 'Indian Ports', href: '/port/kandla' },
  { id: 'port-chennai', type: 'port', label: 'Chennai', sublabel: 'Tamil Nadu - South Hub', category: 'Indian Ports', href: '/port/chennai' },
  { id: 'port-visakhapatnam', type: 'port', label: 'Visakhapatnam', sublabel: 'Andhra Pradesh - East Coast', category: 'Indian Ports', href: '/port/visakhapatnam' },
  { id: 'port-kolkata', type: 'port', label: 'Kolkata', sublabel: 'West Bengal - River Port', category: 'Indian Ports', href: '/port/kolkata' },
  { id: 'port-paradip', type: 'port', label: 'Paradip', sublabel: 'Odisha - Major Bulk Port', category: 'Indian Ports', href: '/port/paradip' },
  { id: 'port-cochin', type: 'port', label: 'Cochin', sublabel: 'Kerala - South Gateway', category: 'Indian Ports', href: '/port/cochin' },
  { id: 'port-tuticorin', type: 'port', label: 'Tuticorin', sublabel: 'Tamil Nadu - Southern Tip', category: 'Indian Ports', href: '/port/tuticorin' },
  { id: 'port-new-mangalore', type: 'port', label: 'New Mangalore', sublabel: 'Karnataka - Iron Ore Exports', category: 'Indian Ports', href: '/port/new-mangalore' },
  { id: 'port-icd-kanpur', type: 'port', label: 'ICD Kanpur', sublabel: 'Uttar Pradesh - Inland Container', category: 'Indian Ports', href: '/port/icd-kanpur' },
  { id: 'port-icd-tughlakabad', type: 'port', label: 'ICD Tughlakabad', sublabel: 'Delhi - Inland Depot', category: 'Indian Ports', href: '/port/icd-tughlakabad' },
];

const indianStates: SearchItem[] = [
  { id: 'state-maharashtra', type: 'state', label: 'Maharashtra', sublabel: 'Financial Hub - Top Export State', category: 'Indian States', href: '/state/maharashtra' },
  { id: 'state-gujarat', type: 'state', label: 'Gujarat', sublabel: 'Manufacturing & Chemicals', category: 'Indian States', href: '/state/gujarat' },
  { id: 'state-tamil-nadu', type: 'state', label: 'Tamil Nadu', sublabel: 'Auto & Electronics Hub', category: 'Indian States', href: '/state/tamil-nadu' },
  { id: 'state-karnataka', type: 'state', label: 'Karnataka', sublabel: 'IT & Engineering Exports', category: 'Indian States', href: '/state/karnataka' },
  { id: 'state-andhra-pradesh', type: 'state', label: 'Andhra Pradesh', sublabel: 'Ports & Agriculture', category: 'Indian States', href: '/state/andhra-pradesh' },
  { id: 'state-west-bengal', type: 'state', label: 'West Bengal', sublabel: 'Jute & Iron Exports', category: 'Indian States', href: '/state/west-bengal' },
  { id: 'state-uttar-pradesh', type: 'state', label: 'Uttar Pradesh', sublabel: 'Industrial Corridor', category: 'Indian States', href: '/state/uttar-pradesh' },
  { id: 'state-rajasthan', type: 'state', label: 'Rajasthan', sublabel: 'Textiles & Minerals', category: 'Indian States', href: '/state-rajasthan' },
  { id: 'state-punjab', type: 'state', label: 'Punjab', sublabel: 'Agriculture Exports', category: 'Indian States', href: '/state/punjab' },
  { id: 'state-haryana', type: 'state', label: 'Haryana', sublabel: 'Manufacturing & Agri', category: 'Indian States', href: '/state/haryana' },
  { id: 'state-kerala', type: 'state', label: 'Kerala', sublabel: 'Spices & Seafood', category: 'Indian States', href: '/state/kerala' },
  { id: 'state-odisha', type: 'state', label: 'Odisha', sublabel: 'Minerals & Iron Ore', category: 'Indian States', href: '/state/odisha' },
  { id: 'state-telangana', type: 'state', label: 'Telangana', sublabel: 'Pharma & IT Hub', category: 'Indian States', href: '/state/telangana' },
  { id: 'state-madhya-pradesh', type: 'state', label: 'Madhya Pradesh', sublabel: 'Agro & Textiles', category: 'Indian States', href: '/state/madhya-pradesh' },
  { id: 'state-delhi', type: 'state', label: 'Delhi', sublabel: 'Services & Re-exports', category: 'Indian States', href: '/state/delhi' },
  { id: 'state-bihar', type: 'state', label: 'Bihar', sublabel: 'Agri Products', category: 'Indian States', href: '/state/bihar' },
];

export const searchItems: SearchItem[] = [
  ...exportCommodities,
  ...importCommodities,
  ...tradePartners,
  ...indianPorts,
  ...indianStates,
];

function fuzzyMatch(text: string, query: string): boolean {
  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  
  if (lowerText.includes(lowerQuery)) return true;
  
  let queryIndex = 0;
  for (let i = 0; i < lowerText.length && queryIndex < lowerQuery.length; i++) {
    if (lowerText[i] === lowerQuery[queryIndex]) {
      queryIndex++;
    }
  }
  return queryIndex === lowerQuery.length;
}

export function searchItemsFunc(query: string): SearchItem[] {
  if (!query || query.trim() === '') {
    return searchItems.slice(0, 30);
  }

  const results = searchItems.filter(item => {
    const matchesLabel = fuzzyMatch(item.label, query);
    const matchesSublabel = item.sublabel && fuzzyMatch(item.sublabel, query);
    const matchesId = fuzzyMatch(item.id, query);
    const matchesCategory = fuzzyMatch(item.category, query);
    
    return matchesLabel || matchesSublabel || matchesId || matchesCategory;
  });

  return results.slice(0, 30);
}

export function groupResultsByCategory(items: SearchItem[]): Record<string, SearchItem[]> {
  const grouped: Record<string, SearchItem[]> = {};
  
  for (const item of items) {
    if (!grouped[item.category]) {
      grouped[item.category] = [];
    }
    grouped[item.category].push(item);
  }
  
  const order = ['Export Commodities', 'Import Commodities', 'Trade Partners', 'Indian Ports', 'Indian States'];
  const sorted: Record<string, SearchItem[]> = {};
  
  for (const category of order) {
    if (grouped[category]) {
      sorted[category] = grouped[category];
    }
  }
  
  return sorted;
}