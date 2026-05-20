import { useState } from 'react';
import { Globe, X, TrendingUp, TrendingDown, Package, Shield, Building, MapPin } from './Icons';

const countries = [
  { code: 'US', name: 'United States', flag: '🇺🇸', alliance: 'Quad', tradeBalance: '+45.2B', topExports: '$78.4B', topImports: '$33.2B' },
  { code: 'CN', name: 'China', flag: '🇨🇳', alliance: 'Rival', tradeBalance: '-85.3B', topExports: '$16.2B', topImports: '$101.5B' },
  { code: 'AE', name: 'UAE', flag: '🇦🇪', alliance: 'Partner', tradeBalance: '+22.1B', topExports: '$38.8B', topImports: '$16.7B' },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦', alliance: 'Partner', tradeBalance: '+18.7B', topExports: '$27.4B', topImports: '$8.7B' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬', alliance: 'Partner', tradeBalance: '+8.4B', topExports: '$18.9B', topImports: '$10.5B' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵', alliance: 'Quad', tradeBalance: '-12.5B', topExports: '$8.2B', topImports: '$20.7B' },
  { code: 'KR', name: 'South Korea', flag: '🇰🇷', alliance: 'Quad', tradeBalance: '-9.8B', topExports: '$7.4B', topImports: '$17.2B' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪', alliance: 'Partner', tradeBalance: '-6.2B', topExports: '$11.4B', topImports: '$17.6B' },
  { code: 'NL', name: 'Netherlands', flag: '🇳🇱', alliance: 'Partner', tradeBalance: '+4.1B', topExports: '$8.9B', topImports: '$4.8B' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', alliance: 'Quad', tradeBalance: '+5.3B', topExports: '$12.8B', topImports: '$7.5B' },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷', alliance: 'Partner', tradeBalance: '+3.8B', topExports: '$9.8B', topImports: '$6.0B' },
  { code: 'ID', name: 'Indonesia', flag: '🇮🇩', alliance: 'Partner', tradeBalance: '-4.2B', topExports: '$3.6B', topImports: '$7.8B' },
  { code: 'TH', name: 'Thailand', flag: '🇹🇭', alliance: 'Partner', tradeBalance: '-2.9B', topExports: '$4.2B', topImports: '$7.1B' },
  { code: 'VN', name: 'Vietnam', flag: '🇻🇳', alliance: 'Partner', tradeBalance: '-7.6B', topExports: '$2.8B', topImports: '$10.4B' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺', alliance: 'Quad', tradeBalance: '+9.1B', topExports: '$14.2B', topImports: '$5.1B' },
];

const productData: Record<string, Array<{ product: string; hsCode: string; value: string; growth: string }>> = {
  US: [
    { product: 'Petroleum Products', hsCode: '2710', value: '$18.2B', growth: '+12%' },
    { product: 'Pharmaceuticals', hsCode: '3004', value: '$8.7B', growth: '+8%' },
    { product: 'Motor Vehicles', hsCode: '8703', value: '$6.1B', growth: '+3%' },
    { product: 'Gems & Jewellery', hsCode: '7102', value: '$5.4B', growth: '+15%' },
    { product: 'Organic Chemicals', hsCode: '2933', value: '$4.2B', growth: '+6%' },
  ],
  CN: [
    { product: 'Petroleum Products', hsCode: '2710', value: '$14.8B', growth: '-4%' },
    { product: 'Iron Ore', hsCode: '2601', value: '$12.3B', growth: '-8%' },
    { product: 'Organic Chemicals', hsCode: '2905', value: '$8.4B', growth: '+2%' },
    { product: 'Cotton Raw', hsCode: '5201', value: '$6.2B', growth: '-12%' },
    { product: 'Plastic Raw Materials', hsCode: '3901', value: '$5.8B', growth: '+5%' },
  ],
  AE: [
    { product: 'Petroleum Products', hsCode: '2710', value: '$14.3B', growth: '+18%' },
    { product: 'Gems & Jewellery', hsCode: '7113', value: '$5.8B', growth: '+9%' },
    { product: 'Aluminium', hsCode: '7601', value: '$2.4B', growth: '+5%' },
    { product: 'Copper', hsCode: '7403', value: '$1.9B', growth: '+7%' },
    { product: 'Textiles & Apparel', hsCode: '6204', value: '$1.2B', growth: '+4%' },
  ],
  SA: [
    { product: 'Petroleum Crude', hsCode: '2709', value: '$18.4B', growth: '+15%' },
    { product: 'Petroleum Products', hsCode: '2710', value: '$6.2B', growth: '+22%' },
    { product: 'Polymers', hsCode: '3901', value: '$2.1B', growth: '+8%' },
    { product: 'Organic Chemicals', hsCode: '2905', value: '$1.4B', growth: '+5%' },
    { product: 'Fertilizers', hsCode: '3102', value: '$0.9B', growth: '+12%' },
  ],
  SG: [
    { product: 'Petroleum Products', hsCode: '2710', value: '$8.4B', growth: '+14%' },
    { product: 'Electronic Components', hsCode: '8542', value: '$4.2B', growth: '+8%' },
    { product: 'Organic Chemicals', hsCode: '2933', value: '$3.1B', growth: '+6%' },
    { product: 'Machinery', hsCode: '8479', value: '$2.6B', growth: '+11%' },
    { product: 'Pharmaceuticals', hsCode: '3004', value: '$1.8B', growth: '+9%' },
  ],
  JP: [
    { product: 'Motor Vehicles', hsCode: '8703', value: '$4.8B', growth: '+6%' },
    { product: 'Auto Components', hsCode: '8708', value: '$3.2B', growth: '+4%' },
    { product: 'Machinery', hsCode: '8479', value: '$2.4B', growth: '+8%' },
    { product: 'Electronic Components', hsCode: '8542', value: '$1.8B', growth: '+12%' },
    { product: 'Iron & Steel', hsCode: '7204', value: '$1.4B', growth: '-3%' },
  ],
  KR: [
    { product: 'Motor Vehicles', hsCode: '8703', value: '$5.2B', growth: '+18%' },
    { product: 'Electronic Components', hsCode: '8542', value: '$4.6B', growth: '+22%' },
    { product: 'Petroleum Products', hsCode: '2710', value: '$2.8B', growth: '+8%' },
    { product: 'Iron & Steel', hsCode: '7204', value: '$2.1B', growth: '+5%' },
    { product: 'Textiles & Apparel', hsCode: '6204', value: '$1.6B', growth: '+3%' },
  ],
  DE: [
    { product: 'Machinery', hsCode: '8479', value: '$6.2B', growth: '+7%' },
    { product: 'Motor Vehicles', hsCode: '8703', value: '$4.8B', growth: '+4%' },
    { product: 'Iron & Steel', hsCode: '7204', value: '$2.4B', growth: '+2%' },
    { product: 'Pharmaceuticals', hsCode: '3004', value: '$1.9B', growth: '+11%' },
    { product: 'Electronic Components', hsCode: '8542', value: '$1.6B', growth: '+14%' },
  ],
  NL: [
    { product: 'Gems & Jewellery', hsCode: '7113', value: '$4.2B', growth: '+18%' },
    { product: 'Machinery', hsCode: '8479', value: '$2.8B', growth: '+9%' },
    { product: 'Electronic Components', hsCode: '8542', value: '$2.4B', growth: '+12%' },
    { product: 'Pharmaceuticals', hsCode: '3004', value: '$2.1B', growth: '+14%' },
    { product: 'Petroleum Products', hsCode: '2710', value: '$1.6B', growth: '+6%' },
  ],
  GB: [
    { product: 'Pharmaceuticals', hsCode: '3004', value: '$5.8B', growth: '+16%' },
    { product: 'Gems & Jewellery', hsCode: '7102', value: '$4.2B', growth: '+22%' },
    { product: 'Machinery', hsCode: '8479', value: '$2.8B', growth: '+8%' },
    { product: 'Iron & Steel', hsCode: '7204', value: '$1.6B', growth: '+4%' },
    { product: 'Textiles & Apparel', hsCode: '6204', value: '$1.2B', growth: '+6%' },
  ],
  BR: [
    { product: 'Iron Ore', hsCode: '2601', value: '$6.4B', growth: '+8%' },
    { product: 'Sugar', hsCode: '1701', value: '$3.2B', growth: '+14%' },
    { product: 'Soya Beans', hsCode: '1201', value: '$2.8B', growth: '+18%' },
    { product: 'Organic Chemicals', hsCode: '2905', value: '$1.4B', growth: '+5%' },
    { product: 'Coffee', hsCode: '0901', value: '$1.1B', growth: '+12%' },
  ],
  ID: [
    { product: 'Coal', hsCode: '2701', value: '$6.2B', growth: '+24%' },
    { product: 'Palm Oil', hsCode: '1511', value: '$4.8B', growth: '+18%' },
    { product: 'Copper', hsCode: '7403', value: '$2.4B', growth: '+12%' },
    { product: 'Natural Rubber', hsCode: '4001', value: '$1.6B', growth: '+8%' },
    { product: 'Spices', hsCode: '0904', value: '$0.9B', growth: '+15%' },
  ],
  TH: [
    { product: 'Motor Vehicles', hsCode: '8703', value: '$4.8B', growth: '+18%' },
    { product: 'Electronic Components', hsCode: '8542', value: '$3.4B', growth: '+22%' },
    { product: 'Iron & Steel', hsCode: '7204', value: '$2.2B', growth: '+8%' },
    { product: 'Rubber Products', hsCode: '4011', value: '$1.8B', growth: '+12%' },
    { product: 'Agricultural Products', hsCode: '1006', value: '$1.2B', growth: '+6%' },
  ],
  VN: [
    { product: 'Electronic Components', hsCode: '8542', value: '$5.8B', growth: '+42%' },
    { product: 'Iron & Steel', hsCode: '7204', value: '$2.4B', growth: '+18%' },
    { product: 'Rubber Products', hsCode: '4011', value: '$1.8B', growth: '+14%' },
    { product: 'Coffee', hsCode: '0901', value: '$1.4B', growth: '+20%' },
    { product: 'Textiles & Apparel', hsCode: '6204', value: '$1.2B', growth: '+16%' },
  ],
  AU: [
    { product: 'Iron Ore', hsCode: '2601', value: '$22.4B', growth: '+12%' },
    { product: 'Coal', hsCode: '2701', value: '$8.6B', growth: '+18%' },
    { product: 'LNG', hsCode: '2711', value: '$6.2B', growth: '+24%' },
    { product: 'Copper', hsCode: '7403', value: '$3.8B', growth: '+14%' },
    { product: 'Wool', hsCode: '5101', value: '$1.8B', growth: '+6%' },
  ],
};

const tariffData: Record<string, Array<{ hsChapter: string; description: string; mfn: string; indiaRate: string }>> = {
  US: [
    { hsChapter: '84-85', description: 'Machinery & Electronics', mfn: '3.7%', indiaRate: '0%' },
    { hsChapter: '87', description: 'Vehicles & Auto Parts', mfn: '2.5%', indiaRate: '0%' },
    { hsChapter: '30', description: 'Pharmaceuticals', mfn: '0%', indiaRate: '0%' },
    { hsChapter: '71', description: 'Gems & Jewellery', mfn: '0%', indiaRate: '0%' },
    { hsChapter: '52', description: 'Cotton Textiles', mfn: '7.5%', indiaRate: '0%' },
  ],
  CN: [
    { hsChapter: '84-85', description: 'Machinery & Electronics', mfn: '10%', indiaRate: '7.5%' },
    { hsChapter: '87', description: 'Vehicles & Auto Parts', mfn: '15%', indiaRate: '10%' },
    { hsChapter: '52', description: 'Cotton Textiles', mfn: '12%', indiaRate: '5%' },
    { hsChapter: '30', description: 'Pharmaceuticals', mfn: '8%', indiaRate: '5%' },
    { hsChapter: '71', description: 'Gems & Jewellery', mfn: '4%', indiaRate: '0%' },
    { hsChapter: '27', description: 'Petroleum Products', mfn: '6%', indiaRate: '0%' },
  ],
  AE: [
    { hsChapter: '27', description: 'Petroleum Products', mfn: '5%', indiaRate: '0%' },
    { hsChapter: '71', description: 'Gems & Jewellery', mfn: '5%', indiaRate: '0%' },
    { hsChapter: '72-73', description: 'Steel & Iron', mfn: '8%', indiaRate: '7.5%' },
    { hsChapter: '76', description: 'Aluminium', mfn: '5%', indiaRate: '7.5%' },
    { hsChapter: '52', description: 'Cotton Textiles', mfn: '5%', indiaRate: '0%' },
  ],
  SA: [
    { hsChapter: '27', description: 'Petroleum Products', mfn: '5%', indiaRate: '0%' },
    { hsChapter: '72-73', description: 'Steel & Iron', mfn: '10%', indiaRate: '7.5%' },
    { hsChapter: '76', description: 'Aluminium', mfn: '5%', indiaRate: '7.5%' },
    { hsChapter: '28', description: 'Chemicals', mfn: '5%', indiaRate: '5%' },
    { hsChapter: '31', description: 'Fertilizers', mfn: '5%', indiaRate: '0%' },
  ],
  SG: [
    { hsChapter: '84-85', description: 'Machinery & Electronics', mfn: '0%', indiaRate: '0%' },
    { hsChapter: '30', description: 'Pharmaceuticals', mfn: '0%', indiaRate: '0%' },
    { hsChapter: '71', description: 'Gems & Jewellery', mfn: '0%', indiaRate: '0%' },
    { hsChapter: '27', description: 'Petroleum Products', mfn: '5%', indiaRate: '0%' },
    { hsChapter: '52', description: 'Cotton Textiles', mfn: '0%', indiaRate: '0%' },
  ],
  JP: [
    { hsChapter: '84-85', description: 'Machinery & Electronics', mfn: '0%', indiaRate: '0%' },
    { hsChapter: '87', description: 'Vehicles & Auto Parts', mfn: '0%', indiaRate: '0%' },
    { hsChapter: '72-73', description: 'Steel & Iron', mfn: '2%', indiaRate: '7.5%' },
    { hsChapter: '28', description: 'Chemicals', mfn: '3%', indiaRate: '5%' },
    { hsChapter: '29', description: 'Organic Chemicals', mfn: '3%', indiaRate: '5%' },
  ],
  KR: [
    { hsChapter: '84-85', description: 'Machinery & Electronics', mfn: '0%', indiaRate: '0%' },
    { hsChapter: '87', description: 'Vehicles & Auto Parts', mfn: '8%', indiaRate: '0%' },
    { hsChapter: '72-73', description: 'Steel & Iron', mfn: '8%', indiaRate: '7.5%' },
    { hsChapter: '39', description: 'Plastics', mfn: '6.5%', indiaRate: '7.5%' },
    { hsChapter: '85', description: 'Electronics', mfn: '8%', indiaRate: '0%' },
  ],
  DE: [
    { hsChapter: '84-85', description: 'Machinery & Electronics', mfn: '1.7%', indiaRate: '0%' },
    { hsChapter: '87', description: 'Vehicles & Auto Parts', mfn: '4.5%', indiaRate: '0%' },
    { hsChapter: '30', description: 'Pharmaceuticals', mfn: '0%', indiaRate: '0%' },
    { hsChapter: '72-73', description: 'Steel & Iron', mfn: '2.5%', indiaRate: '7.5%' },
    { hsChapter: '29', description: 'Organic Chemicals', mfn: '5%', indiaRate: '5%' },
  ],
  NL: [
    { hsChapter: '84-85', description: 'Machinery & Electronics', mfn: '0%', indiaRate: '0%' },
    { hsChapter: '71', description: 'Gems & Jewellery', mfn: '0%', indiaRate: '0%' },
    { hsChapter: '30', description: 'Pharmaceuticals', mfn: '0%', indiaRate: '0%' },
    { hsChapter: '39', description: 'Plastics', mfn: '6.5%', indiaRate: '7.5%' },
    { hsChapter: '52', description: 'Cotton Textiles', mfn: '8%', indiaRate: '0%' },
  ],
  GB: [
    { hsChapter: '84-85', description: 'Machinery & Electronics', mfn: '0%', indiaRate: '0%' },
    { hsChapter: '30', description: 'Pharmaceuticals', mfn: '0%', indiaRate: '0%' },
    { hsChapter: '71', description: 'Gems & Jewellery', mfn: '0%', indiaRate: '0%' },
    { hsChapter: '52', description: 'Cotton Textiles', mfn: '8%', indiaRate: '0%' },
    { hsChapter: '87', description: 'Vehicles & Auto Parts', mfn: '4.5%', indiaRate: '0%' },
  ],
  BR: [
    { hsChapter: '72-73', description: 'Steel & Iron', mfn: '12%', indiaRate: '7.5%' },
    { hsChapter: '26', description: 'Ores', mfn: '8%', indiaRate: '2.5%' },
    { hsChapter: '17', description: 'Sugar', mfn: '15%', indiaRate: '50%' },
    { hsChapter: '09', description: 'Coffee, Tea', mfn: '12%', indiaRate: '30%' },
    { hsChapter: '29', description: 'Organic Chemicals', mfn: '10%', indiaRate: '5%' },
  ],
  ID: [
    { hsChapter: '27', description: 'Coal', mfn: '5%', indiaRate: '2.5%' },
    { hsChapter: '15', description: 'Palm Oil', mfn: '10%', indiaRate: '15%' },
    { hsChapter: '74', description: 'Copper', mfn: '8%', indiaRate: '5%' },
    { hsChapter: '40', description: 'Rubber', mfn: '10%', indiaRate: '10%' },
    { hsChapter: '09', description: 'Spices', mfn: '10%', indiaRate: '30%' },
  ],
  TH: [
    { hsChapter: '84-85', description: 'Machinery & Electronics', mfn: '10%', indiaRate: '0%' },
    { hsChapter: '87', description: 'Vehicles & Auto Parts', mfn: '30%', indiaRate: '0%' },
    { hsChapter: '72-73', description: 'Steel & Iron', mfn: '10%', indiaRate: '7.5%' },
    { hsChapter: '40', description: 'Rubber Products', mfn: '20%', indiaRate: '10%' },
    { hsChapter: '52', description: 'Cotton Textiles', mfn: '12%', indiaRate: '0%' },
  ],
  VN: [
    { hsChapter: '84-85', description: 'Machinery & Electronics', mfn: '10%', indiaRate: '0%' },
    { hsChapter: '72-73', description: 'Steel & Iron', mfn: '15%', indiaRate: '7.5%' },
    { hsChapter: '40', description: 'Rubber Products', mfn: '12%', indiaRate: '10%' },
    { hsChapter: '09', description: 'Coffee, Spices', mfn: '20%', indiaRate: '30%' },
    { hsChapter: '62', description: 'Textile Apparel', mfn: '12%', indiaRate: '0%' },
  ],
  AU: [
    { hsChapter: '26', description: 'Ores (Iron, Coal)', mfn: '0%', indiaRate: '2.5%' },
    { hsChapter: '27', description: 'Coal, LNG', mfn: '0%', indiaRate: '0%' },
    { hsChapter: '74', description: 'Copper', mfn: '5%', indiaRate: '5%' },
    { hsChapter: '51', description: 'Wool', mfn: '0%', indiaRate: '5%' },
    { hsChapter: '71', description: 'Gems & Jewellery', mfn: '5%', indiaRate: '0%' },
  ],
};

interface CountryModalProps {
  onClose: () => void;
  initialCountry?: string;
}

export default function CountryModal({ onClose, initialCountry }: CountryModalProps) {
  const [selectedCountry, setSelectedCountry] = useState(initialCountry || 'US');
  const [activeTab, setActiveTab] = useState<'products' | 'tariffs' | 'companies'>('products');
  const country = countries.find(c => c.code === selectedCountry) || countries[0];
  const products = productData[selectedCountry] || productData['US'];
  const tariffs = tariffData[selectedCountry] || tariffData['US'];

  const exportCompaniesByCountry: Record<string, Array<{ name: string; description: string }>> = {
    US: [
      { name: 'Tata Motors Ltd', description: 'Commercial vehicles, auto components' },
      { name: 'Sun Pharma', description: 'Generic pharmaceuticals, APIs' },
      { name: 'Reliance Industries', description: 'Petrochemicals, polymers, textiles' },
      { name: 'Aditya Birla', description: 'Aluminium, copper, cement' },
      { name: 'TCS', description: 'IT services, software' },
    ],
    CN: [
      { name: 'Tata Steel', description: 'Steel products, iron ore processing' },
      { name: 'Larsen & Toubro', description: 'Engineering, infrastructure' },
      { name: 'Vedanta Ltd', description: 'Aluminium, copper, iron ore' },
      { name: 'Jindal Steel', description: 'Steel plates, structural steel' },
      { name: 'Sun Pharma', description: 'Pharmaceutical formulations' },
    ],
    AE: [
      { name: 'Reliance Industries', description: 'Petrochemicals, polymers, textiles' },
      { name: 'Aditya Birla', description: 'Aluminium, cement, textiles' },
      { name: 'Tata Chemicals', description: 'Soda ash, chemicals' },
      { name: 'Essar Steel', description: 'Steel plates, coils' },
      { name: 'JSW Steel', description: 'Hot rolled coils, TMT bars' },
    ],
    SA: [
      { name: 'Reliance Industries', description: 'Petrochemicals, fuels' },
      { name: 'Essar Steel', description: 'Steel products' },
      { name: 'Tata Steel', description: 'Steel plates' },
      { name: 'Aditya Birla', description: 'Aluminium, chemicals' },
    ],
    SG: [
      { name: 'Tata Motors', description: 'Commercial vehicles' },
      { name: 'Sun Pharma', description: 'Pharmaceuticals' },
      { name: 'Reliance Industries', description: 'Petrochemicals' },
      { name: 'Bharti Enterprises', description: 'Telecom, retail' },
    ],
    JP: [
      { name: 'Tata Motors', description: 'Commercial vehicles, Jaguar Land Rover parts' },
      { name: 'Larsen & Toubro', description: 'Infrastructure equipment' },
      { name: 'Mindtree', description: 'IT services' },
    ],
    KR: [
      { name: 'Tata Motors', description: 'Commercial vehicles' },
      { name: 'Larsen & Toubro', description: 'Engineering equipment' },
    ],
    DE: [
      { name: 'Tata Motors', description: 'Commercial vehicles' },
      { name: 'Larsen & Toubro', description: 'Infrastructure, machinery' },
      { name: 'Infosys', description: 'IT services, consulting' },
      { name: 'Sun Pharma', description: 'Generic medicines' },
    ],
    NL: [
      { name: 'Tata Steel', description: 'Steel products' },
      { name: 'Reliance Industries', description: 'Petrochemicals' },
      { name: 'Airtel', description: 'Telecom services' },
    ],
    GB: [
      { name: 'Tata Motors', description: 'Jaguar Land Rover, commercial vehicles' },
      { name: 'Infosys', description: 'IT services' },
      { name: 'Sun Pharma', description: 'Pharmaceuticals' },
      { name: 'Airtel', description: 'Telecom services' },
    ],
    BR: [
      { name: 'Tata Motors', description: 'Commercial vehicles' },
      { name: 'Mahindra', description: 'Tractors, SUVs' },
      { name: 'JSW Steel', description: 'Steel products' },
    ],
    ID: [
      { name: 'Tata Motors', description: 'Commercial vehicles' },
      { name: 'Mahindra', description: 'Tractors, vehicles' },
    ],
    TH: [
      { name: 'Tata Motors', description: 'Commercial vehicles' },
      { name: 'Larsen & Toubro', description: 'Infrastructure equipment' },
    ],
    VN: [
      { name: 'Tata Motors', description: 'Commercial vehicles' },
      { name: 'Mahindra', description: 'Tractors' },
    ],
    AU: [
      { name: 'Tata Steel', description: 'Steel products' },
      { name: 'Vedanta', description: 'Aluminium, copper' },
      { name: 'Aditya Birla', description: 'Aluminium' },
      { name: 'JSW Steel', description: 'Steel products' },
    ],
  };

  const importCompaniesByCountry: Record<string, Array<{ name: string; description: string }>> = {
    US: [
      { name: 'Apple Inc.', description: 'iPhones, electronics' },
      { name: 'ExxonMobil', description: 'Petroleum, LNG' },
      { name: 'Chevron', description: 'Petroleum products' },
    ],
    CN: [
      { name: 'Huawei', description: 'Telecom equipment' },
      { name: 'ByteDance', description: 'Technology services' },
      { name: 'BYD', description: 'Electric vehicles' },
    ],
    AE: [
      { name: 'Emirates Airlines', description: 'Airline services' },
      { name: 'Mubadala', description: 'Investment, petroleum' },
    ],
    SA: [
      { name: 'Aramco', description: 'Petroleum crude, products' },
      { name: 'SABIC', description: 'Petrochemicals, polymers' },
    ],
    SG: [
      { name: 'Flex', description: 'Electronics manufacturing' },
      { name: 'Seagate', description: 'Hard drives, storage' },
    ],
    JP: [
      { name: 'Toyota', description: 'Motor vehicles, auto parts' },
      { name: 'Sony', description: 'Consumer electronics' },
    ],
    KR: [
      { name: 'Samsung Electronics', description: 'Electronics, semiconductors' },
      { name: 'Hyundai Motor', description: 'Motor vehicles' },
    ],
    DE: [
      { name: 'Bosch', description: 'Auto components, electronics' },
      { name: 'Volkswagen', description: 'Motor vehicles' },
    ],
    NL: [
      { name: 'Philips', description: 'Medical equipment, electronics' },
      { name: 'Shell', description: 'Petroleum, LNG' },
    ],
    GB: [
      { name: 'BP', description: 'Petroleum, gas' },
      { name: 'Unilever', description: 'Consumer goods' },
    ],
    BR: [
      { name: 'Vale', description: 'Iron ore, minerals' },
      { name: 'Embraer', description: 'Aircraft parts' },
    ],
    ID: [
      { name: 'Pertamina', description: 'Petroleum products' },
      { name: 'Salim Group', description: 'Various commodities' },
    ],
    TH: [
      { name: 'PTT', description: 'Petroleum, gas' },
      { name: 'Charoen Pokphand', description: 'Agribusiness' },
    ],
    VN: [
      { name: 'Vingroup', description: 'Electronics, automobiles' },
      { name: 'Samsung Vietnam', description: 'Electronics manufacturing' },
    ],
    AU: [
      { name: 'BHP', description: 'Iron ore, coal, copper' },
      { name: 'Rio Tinto', description: 'Iron ore, minerals' },
      { name: 'Fortescue', description: 'Iron ore' },
    ],
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content country-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <Globe />
            <h2>Country Intelligence</h2>
          </div>
          <button className="icon-btn" onClick={onClose}><X /></button>
        </div>

        <div className="country-grid">
          <div className="country-list">
            <div className="section-label">Select Country</div>
            {countries.map(c => (
              <button
                key={c.code}
                className={`country-item ${selectedCountry === c.code ? 'active' : ''}`}
                onClick={() => setSelectedCountry(c.code)}
              >
                <span className="flag">{c.flag}</span>
                <span className="name">{c.name}</span>
                <span className={`balance ${c.tradeBalance.startsWith('+') ? 'positive' : 'negative'}`}>
                  {c.tradeBalance}
                </span>
              </button>
            ))}
          </div>

          <div className="country-detail">
            <div className="country-profile-header">
              <span className="flag-large">{country.flag}</span>
              <div>
                <h3 className="country-name-display">{country.name}</h3>
                <span className={`alliance-badge ${country.alliance.toLowerCase()}`}>{country.alliance}</span>
              </div>
              <div className="trade-balance-card">
                <div className="balance-label">Trade Balance</div>
                <div className={`balance-value ${country.tradeBalance.startsWith('+') ? 'positive' : 'negative'}`}>
                  {country.tradeBalance.startsWith('+') ? <TrendingUp /> : <TrendingDown />}
                  {country.tradeBalance}
                </div>
              </div>
            </div>

            <div className="tab-bar">
              <button className={`tab ${activeTab === 'products' ? 'active' : ''}`} onClick={() => setActiveTab('products')}>
                <Package /> Top Products
              </button>
              <button className={`tab ${activeTab === 'tariffs' ? 'active' : ''}`} onClick={() => setActiveTab('tariffs')}>
                <Shield /> Tariffs
              </button>
              <button className={`tab ${activeTab === 'companies' ? 'active' : ''}`} onClick={() => setActiveTab('companies')}>
                <Building /> Key Companies
              </button>
            </div>

            {activeTab === 'products' && (
              <div className="products-table">
                <table>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>HS Code</th>
                      <th>Value</th>
                      <th>YoY Growth</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p.hsCode}>
                        <td><a href={`/hs/${p.hsCode}`}>{p.product}</a></td>
                        <td><code>{p.hsCode}</code></td>
                        <td className="value">{p.value}</td>
                        <td className={`growth ${p.growth.startsWith('+') ? 'positive' : 'negative'}`}>{p.growth}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'tariffs' && (
              <div className="tariffs-table">
                <table>
                  <thead>
                    <tr>
                      <th>HS Chapter</th>
                      <th>Description</th>
                      <th>MFN Rate</th>
                      <th>India Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tariffs.map(t => (
                      <tr key={t.hsChapter}>
                        <td><code>{t.hsChapter}</code></td>
                        <td>{t.description}</td>
                        <td>{t.mfn}</td>
                        <td className={t.indiaRate === '0%' ? 'zero-rate' : ''}>{t.indiaRate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'companies' && (
              <div className="companies-list">
                <div className="company-section">
                  <h4>Indian Exporters to {country.name}</h4>
                  <div className="company-grid">
                    {(exportCompaniesByCountry[selectedCountry] || exportCompaniesByCountry['US']).map((c, i) => (
                      <div key={i} className="company-card">
                        <Building /> <strong>{c.name}</strong>
                        <span>{c.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="company-section">
                  <h4>Key Importers from {country.name}</h4>
                  <div className="company-grid">
                    {(importCompaniesByCountry[selectedCountry] || importCompaniesByCountry['US']).map((c, i) => (
                      <div key={i} className="company-card">
                        <MapPin /> <strong>{c.name}</strong>
                        <span>{c.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}