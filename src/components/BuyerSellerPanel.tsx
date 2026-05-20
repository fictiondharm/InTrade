import { useState } from 'react';
import { Users, X, Building, Shield, TrendingUp, MapPin, Phone, Envelope } from './Icons';

interface BuyerSellerPanelProps {
  onClose: () => void;
  commodityId?: string;
}

interface Manufacturer {
  id: string;
  name: string;
  location: string;
  type: string;
  certification: string[];
  capacity: string;
  contact: string;
  email: string;
}

interface Buyer {
  id: string;
  name: string;
  country: string;
  products: string;
  annualVolume: string;
  paymentTerms: string;
  rating: number;
}

interface Regulation {
  authority: string;
  country: string;
  requirements: string[];
  processingTime: string;
  cost: string;
}

interface CategoryData {
  manufacturers: Manufacturer[];
  buyers: Buyer[];
  regulations: Regulation[];
}

export default function BuyerSellerPanel({ onClose, commodityId }: BuyerSellerPanelProps) {
  const [activeTab, setActiveTab] = useState<'manufacturers' | 'buyers' | 'regulations'>('manufacturers');
  const [selectedCommodity, setSelectedCommodity] = useState(commodityId || 'pharmaceuticals');

  const commodities = [
    { id: 'cotton-textiles', name: 'Cotton & Textiles', chapter: '52-63' },
    { id: 'pharmaceuticals', name: 'Pharmaceuticals', chapter: '29-30' },
    { id: 'chemicals-plastics', name: 'Chemicals & Plastics', chapter: '39' },
    { id: 'auto-components', name: 'Auto Components', chapter: '87' },
    { id: 'electronics-semiconductors', name: 'Electronics & Semiconductors', chapter: '84-85' },
    { id: 'agriculture-spices', name: 'Agriculture & Spices', chapter: '09' },
    { id: 'leather-footwear', name: 'Leather & Footwear', chapter: '64' },
    { id: 'gems-jewelry', name: 'Gems & Jewellery', chapter: '71' },
  ];

  const dataByCategory: Record<string, CategoryData> = {
    'pharmaceuticals': {
      manufacturers: [
        { id: '1', name: 'Sun Pharmaceutical Industries Ltd', location: 'Gujarat', type: 'API Manufacturer', certification: ['USFDA', 'EMA', 'WHO-GMP'], capacity: '20,000 MT/year', contact: '+91-79-2742 0936', email: 'export@sunpharma.com' },
        { id: '2', name: 'Cipla Ltd', location: 'Maharashtra', type: 'Finished Dosage & API', certification: ['USFDA', 'TGA', 'MHRA'], capacity: '15,000 MT/year', contact: '+91-22-2482 6000', email: 'info@cipla.com' },
        { id: '3', name: 'Lupin Ltd', location: 'Maharashtra', type: 'Generic Manufacturer', certification: ['USFDA', 'EMA', 'COFEPRIS'], capacity: '12,000 MT/year', contact: '+91-22-6640 2300', email: 'exports@lupin.com' },
        { id: '4', name: 'Aurobindo Pharma Ltd', location: 'Telangana', type: 'API & Formulation', certification: ['USFDA', 'EDQM', 'PMDA'], capacity: '18,000 MT/year', contact: '+91-40-6672 5000', email: 'exim@aurobindo.com' },
        { id: '5', name: "Dr. Reddy's Laboratories Ltd", location: 'Telangana', type: 'API & Finished Dosage', certification: ['USFDA', 'EMA', 'HC', 'TGA'], capacity: '10,000 MT/year', contact: '+91-40-4900 2929', email: 'info@drreddys.com' },
        { id: '6', name: 'Zydus Lifesciences Ltd', location: 'Gujarat', type: 'API & Formulation', certification: ['USFDA', 'ANVISA', 'COFEPRIS'], capacity: '14,000 MT/year', contact: '+91-79-2686 8100', email: 'exports@zydus.com' },
      ],
      buyers: [
        { id: '1', name: 'Pfizer Inc.', country: 'United States', products: 'APIs, Finished Dosage Forms', annualVolume: '$500M+', paymentTerms: 'Net-60', rating: 4.8 },
        { id: '2', name: 'Novartis AG', country: 'Switzerland', products: 'APIs, Specialty Chemicals', annualVolume: '$350M+', paymentTerms: 'Net-90', rating: 4.9 },
        { id: '3', name: 'Johnson & Johnson', country: 'United States', products: 'CRAMS, Formulation Services', annualVolume: '$400M+', paymentTerms: 'Net-45', rating: 4.7 },
        { id: '4', name: 'GSK plc', country: 'United Kingdom', products: 'APIs, Vaccines', annualVolume: '$300M+', paymentTerms: 'Net-60', rating: 4.8 },
        { id: '5', name: 'AbbVie Inc.', country: 'United States', products: 'API, Biologics', annualVolume: '$280M+', paymentTerms: 'Net-75', rating: 4.6 },
        { id: '6', name: 'Merck KGaA', country: 'Germany', products: 'High-purity Chemicals, APIs', annualVolume: '$250M+', paymentTerms: 'Net-90', rating: 4.9 },
        { id: '7', name: 'Takeda Pharmaceutical', country: 'Japan', products: 'APIs, Finished Dosage', annualVolume: '$200M+', paymentTerms: 'Net-60', rating: 4.7 },
      ],
      regulations: [
        { authority: 'USFDA', country: 'United States', requirements: ['Facility Registration', 'Drug Listing', '21 CFR Part 211 Compliance', 'DMF Filing', 'US Pharmacopeia Standards'], processingTime: '3-6 months', cost: '$5,000-$15,000' },
        { authority: 'EMA', country: 'European Union', requirements: ['CEP (Certificate of Suitability)', 'EDQM Audit', 'eCTD Format', 'GMP Certification', 'STED Dossier'], processingTime: '6-12 months', cost: '€50,000-€200,000' },
        { authority: 'PMDA', country: 'Japan', requirements: ['Japan Pharmacopeia Compliance', 'DMF Registration', 'Local Partner Requirement', 'Quality Agreement', 'Japan Industrial Standards'], processingTime: '12-18 months', cost: '¥5M-¥20M' },
        { authority: 'ANVISA', country: 'Brazil', requirements: ['ANVISA GMP Certification', 'Certificate of Pharmaceutical Product (CPP)', 'Local Registration', 'Good Distribution Practices'], processingTime: '6-12 months', cost: 'R$100,000-R$500,000' },
        { authority: 'HC', country: 'Canada', requirements: ['Health Canada DIN', 'Site License', 'Drug Establishment License', 'Canadian Reference Product'], processingTime: '4-8 months', cost: 'CAD $10,000-$50,000' },
        { authority: 'TGA', country: 'Australia', requirements: ['TGA GMP Clearance', 'Australian Register of Therapeutic Goods', 'Conformity Assessment', 'ARTG Listing'], processingTime: '3-6 months', cost: 'AUD $5,000-$25,000' },
      ],
    },
    'cotton-textiles': {
      manufacturers: [
        { id: '1', name: 'Arvind Ltd', location: 'Gujarat', type: 'Denim Fabric Manufacturer', certification: ['OEKO-TEX', 'GOTS', 'ISO 9001'], capacity: '60M m/year', contact: '+91-79-6827 6100', email: 'export@arvind.co' },
        { id: '2', name: 'Raymond Ltd', location: 'Maharashtra', type: 'Fabric & Apparel', certification: ['ISO 9001', 'GOTS', 'OEKO-TEX'], capacity: '40M m/year', contact: '+91-22-6600 2200', email: 'info@raymond.in' },
        { id: '3', name: 'Welspun Living Ltd', location: 'Gujarat', type: 'Home Textiles & Towels', certification: ['OEKO-TEX', 'BSCI', 'ISO 9001'], capacity: '120M pieces/year', contact: '+91-22-6670 5000', email: 'exports@welspun.com' },
        { id: '4', name: 'Indo Count Industries', location: 'Maharashtra', type: 'Bed Linen Manufacturer', certification: ['OEKO-TEX', 'GOTS', 'Fair Trade'], capacity: '50M pieces/year', contact: '+91-22-2422 2200', email: 'export@indocount.com' },
        { id: '5', name: 'Nahar Spinning Mills', location: 'Punjab', type: 'Yarn & Fabric', certification: ['GOTS', 'BCI', 'ISO 9001'], capacity: '100M kg/year', contact: '+91-181-2681 601', email: 'exports@nahargroup.com' },
        { id: '6', name: 'Ginni Filaments', location: 'Gujarat', type: 'Yarn & Greige Fabric', certification: ['ISO 9001', 'OEKO-TEX'], capacity: '80M kg/year', contact: '+91-79-3006 1700', email: 'info@ginnifilaments.com' },
      ],
      buyers: [
        { id: '1', name: 'Walmart Inc.', country: 'United States', products: 'Bed Linen, Home Textiles', annualVolume: '$300M+', paymentTerms: 'Net-45', rating: 4.6 },
        { id: '2', name: 'H&M Group', country: 'Sweden', products: 'Readymade Garments, Fabrics', annualVolume: '$250M+', paymentTerms: 'Net-60', rating: 4.7 },
        { id: '3', name: 'Target Corporation', country: 'United States', products: 'Apparel, Home Textiles', annualVolume: '$200M+', paymentTerms: 'Net-45', rating: 4.5 },
        { id: '4', name: 'GAP Inc.', country: 'United States', products: 'Casual Wear, Denim', annualVolume: '$180M+', paymentTerms: 'Net-60', rating: 4.4 },
        { id: '5', name: 'Adidas AG', country: 'Germany', products: 'Sportswear, Technical Textiles', annualVolume: '$150M+', paymentTerms: 'Net-75', rating: 4.8 },
        { id: '6', name: 'Primark', country: 'Ireland', products: 'Fast Fashion, Basics', annualVolume: '$120M+', paymentTerms: 'Net-45', rating: 4.3 },
      ],
      regulations: [
        { authority: 'US CBP', country: 'United States', requirements: ['C-TPAT Certification', 'Customs Bond', 'Harassment-Free Workplace Policy', 'Cotton Traceability'], processingTime: '2-4 months', cost: '$3,000-$8,000' },
        { authority: 'EU Customs', country: 'European Union', requirements: ['REACH Compliance', 'EUR.1 Certificate', 'GOTS Certification for Organic', 'CSRD Reporting'], processingTime: '3-6 months', cost: '€5,000-€15,000' },
        { authority: 'OEKO-TEX', country: 'International', requirements: ['Standard 100 by OEKO-TEX', 'STeP Certification for Factories', 'Chemical Safety Testing', 'Annual Audit'], processingTime: '2-3 months', cost: '$2,000-$10,000' },
        { authority: 'BIS', country: 'India', requirements: ['BIS Certification for fabrics', 'FSSAI for food-grade textiles', 'Textile Lab Testing', 'Quality Standards'], processingTime: '1-2 months', cost: '₹50,000-₹200,000' },
      ],
    },
    'chemicals-plastics': {
      manufacturers: [
        { id: '1', name: 'Tata Chemicals Ltd', location: 'Gujarat', type: 'Soda Ash, Basic Chemicals', certification: ['ISO 9001', 'ISO 14001', 'CE'], capacity: '2.5M MT/year', contact: '+91-22-6665 8282', email: 'info@tatachemicals.com' },
        { id: '2', name: 'Aarti Industries Ltd', location: 'Gujarat', type: 'Specialty Chemicals, Dyes', certification: ['ISO 9001', 'ISO 14001', 'REACH'], capacity: '500K MT/year', contact: '+91-79-2660 1500', email: 'exports@aartiindustries.com' },
        { id: '3', name: 'Camlin Fine Sciences', location: 'Maharashtra', type: 'Fine Chemicals, Antioxidants', certification: ['ISO 9001', 'FSSC 22000', 'KOSHER'], capacity: '100K MT/year', contact: '+91-22-6792 4000', email: 'exports@camlin.net' },
        { id: '4', name: 'Gujarat Fluorochemicals Ltd', location: 'Gujarat', type: 'Fluoropolymers, Refrigerants', certification: ['ISO 9001', 'TSCA', 'REACH'], capacity: '80K MT/year', contact: '+91-2692-238 011', email: 'info@gfl.co.in' },
        { id: '5', name: 'SRF Ltd', location: 'Rajasthan', type: 'Specialty Chemicals, BFR', certification: ['ISO 9001', 'ISO 14001', 'REACH'], capacity: '200K MT/year', contact: '+91-124-2724 100', email: 'exports@srf.com' },
        { id: '6', name: 'Tide Water Oil Co.', location: 'West Bengal', type: 'Lubricants, Greases', certification: ['ISO 9001', 'API', 'SAE'], capacity: '50K MT/year', contact: '+91-33-2281 4000', email: 'export@tidewaterindia.com' },
      ],
      buyers: [
        { id: '1', name: 'BASF SE', country: 'Germany', products: 'Specialty Chemicals, Polymers', annualVolume: '$400M+', paymentTerms: 'Net-90', rating: 4.8 },
        { id: '2', name: 'Dow Chemical', country: 'United States', products: 'Polymers, Plastics', annualVolume: '$350M+', paymentTerms: 'Net-60', rating: 4.7 },
        { id: '3', name: 'LyondellBasell', country: 'Netherlands', products: 'Polyolefins, Plastics', annualVolume: '$280M+', paymentTerms: 'Net-75', rating: 4.6 },
        { id: '4', name: 'Eastman Chemical', country: 'United States', products: 'Fine Chemicals, Additives', annualVolume: '$200M+', paymentTerms: 'Net-60', rating: 4.5 },
        { id: '5', name: 'Solvay SA', country: 'Belgium', products: 'Specialty Chemicals, Polymers', annualVolume: '$180M+', paymentTerms: 'Net-90', rating: 4.7 },
      ],
      regulations: [
        { authority: 'REACH', country: 'European Union', requirements: ['REACH Registration', 'Safety Data Sheet (SDS)', 'SVHC Screening', 'Exposure Scenario'], processingTime: '12-36 months', cost: '€50,000-€500,000' },
        { authority: 'EPA', country: 'United States', requirements: ['TSCA Inventory Reporting', 'PMN Submission', 'SNUR Compliance', 'Chemical Safety Assessment'], processingTime: '3-6 months', cost: '$10,000-$50,000' },
        { authority: 'BIS', country: 'India', requirements: ['BIS Certification for chemicals', 'Safety data sheet compliance', 'MSDS documentation', 'Storage regulations'], processingTime: '2-4 months', cost: '₹50,000-₹200,000' },
      ],
    },
    'auto-components': {
      manufacturers: [
        { id: '1', name: 'Bosch Ltd India', location: 'Karnataka', type: 'Automotive Components, Electronics', certification: ['IATF 16949', 'ISO 9001', 'ISO 14001'], capacity: '50M units/year', contact: '+91-80-6657 2000', email: 'info@in.bosch.com' },
        { id: '2', name: 'Motherson Sumi Systems', location: 'Uttar Pradesh', type: 'Wiring Harnesses, Components', certification: ['IATF 16949', 'ISO 9001', 'VDA'], capacity: '40M units/year', contact: '+91-120-4844 200', email: 'exports@motherson.com' },
        { id: '3', name: 'Bharat Forge Ltd', location: 'Maharashtra', type: 'Forgings, Machined Components', certification: ['IATF 16949', 'ISO 9001', 'NADCAP'], capacity: '500K MT/year', contact: '+91-20-6612 7100', email: 'info@bharatforge.com' },
        { id: '4', name: 'Endurance Technologies', location: 'Maharashtra', type: 'Aluminum Castings, Suspension', certification: ['IATF 16949', 'ISO 9001', 'ISO 14001'], capacity: '20M pieces/year', contact: '+91-20-6612 7200', email: 'exports@endurance.co.in' },
        { id: '5', name: 'Subros Ltd', location: 'Delhi', type: 'Automotive HVAC, Cabin Systems', certification: ['IATF 16949', 'ISO 9001', 'TS 16949'], capacity: '2M units/year', contact: '+91-11-4550 4400', email: 'export@subros.co.in' },
        { id: '6', name: 'Minda Industries', location: 'Haryana', type: 'Switchgear, Connectors', certification: ['IATF 16949', 'ISO 9001', 'RoHS'], capacity: '100M units/year', contact: '+91-124-4884 400', email: 'info@mindaindustries.com' },
      ],
      buyers: [
        { id: '1', name: 'Maruti Suzuki India', country: 'India', products: 'Engine Parts, Transmission', annualVolume: '$800M+', paymentTerms: 'Net-60', rating: 4.9 },
        { id: '2', name: 'Hyundai Motor India', country: 'India', products: 'Chassis, Electrical', annualVolume: '$600M+', paymentTerms: 'Net-75', rating: 4.8 },
        { id: '3', name: 'Tata Motors Ltd', country: 'India', products: 'Commercial Vehicles, Aggregates', annualVolume: '$500M+', paymentTerms: 'Net-60', rating: 4.7 },
        { id: '4', name: 'Honda Cars India', country: 'India', products: 'Engine Components, Body Parts', annualVolume: '$400M+', paymentTerms: 'Net-45', rating: 4.8 },
        { id: '5', name: 'Volkswagen India', country: 'India', products: 'Precision Components, Modules', annualVolume: '$300M+', paymentTerms: 'Net-60', rating: 4.6 },
        { id: '6', name: 'Toyota Kirloskar', country: 'India', products: 'Suspension, Transmission', annualVolume: '$350M+', paymentTerms: 'Net-60', rating: 4.8 },
      ],
      regulations: [
        { authority: 'ARAI', country: 'India', requirements: ['CMVR Compliance', 'Vehicle Type Approval', 'Emission Standards', 'Safety Testing'], processingTime: '3-6 months', cost: '₹1L-₹5L' },
        { authority: 'BIS', country: 'India', requirements: ['IS Standards for components', 'Quality certification', 'Material testing', 'Durability testing'], processingTime: '2-4 months', cost: '₹50,000-₹200,000' },
      ],
    },
    'electronics-semiconductors': {
      manufacturers: [
        { id: '1', name: 'Tata Electronics', location: 'Karnataka', type: 'Electronics Manufacturing, PCB Assembly', certification: ['ISO 9001', 'ISO 14001', 'IATF 16949'], capacity: '50M units/year', contact: '+91-80-4420 5000', email: 'info@tataelectronics.com' },
        { id: '2', name: 'Foxconn Hon Hai India', location: 'Tamil Nadu', type: 'EMS, Mobile Phones, Components', certification: ['ISO 9001', 'IATF 16949', 'ISO 14001'], capacity: '20M units/year', contact: '+91-44-6710 2000', email: 'india@foxconn.com' },
        { id: '3', name: 'Dixon Technologies', location: 'Uttar Pradesh', type: 'Consumer Electronics, LED TVs', certification: ['ISO 9001', 'BIS'], capacity: '10M units/year', contact: '+91-11-4733 9300', email: 'info@dixontech.com' },
        { id: '4', name: 'PG Electroplast', location: 'Uttar Pradesh', type: 'PCB Assembly, Injection Moulding', certification: ['ISO 9001', 'IATF 16949'], capacity: '15M units/year', contact: '+91-120-4668 800', email: 'exports@pgel.in' },
        { id: '5', name: 'Amplus Solars', location: 'Haryana', type: 'Solar Inverters, Power Electronics', certification: ['ISO 9001', 'IEC standards'], capacity: '2M units/year', contact: '+91-124-4380 100', email: 'info@amplussolar.com' },
        { id: '6', name: 'Centum Electronics', location: 'Karnataka', type: 'Defence Electronics, RF Components', certification: ['AS 9100', 'ISO 9001', 'ISO 14001'], capacity: '1M units/year', contact: '+91-80-2226 0300', email: 'exports@centumelectronics.com' },
      ],
      buyers: [
        { id: '1', name: 'Samsung Electronics India', country: 'India', products: 'Mobile Phones, Consumer Electronics', annualVolume: '$2B+', paymentTerms: 'Net-60', rating: 4.8 },
        { id: '2', name: 'Xiaomi India', country: 'India', products: 'Smartphones, IoT Devices', annualVolume: '$1.5B+', paymentTerms: 'Net-45', rating: 4.6 },
        { id: '3', name: 'Apple India', country: 'India', products: 'iPhones, Components', annualVolume: '$1B+', paymentTerms: 'Net-60', rating: 4.9 },
        { id: '4', name: 'LG Electronics India', country: 'India', products: 'TVs, Home Appliances', annualVolume: '$500M+', paymentTerms: 'Net-60', rating: 4.7 },
        { id: '5', name: 'Sony India', country: 'India', products: 'TVs, Audio Equipment', annualVolume: '$400M+', paymentTerms: 'Net-60', rating: 4.5 },
      ],
      regulations: [
        { authority: 'BIS', country: 'India', requirements: ['CRS (Compulsory Registration)', 'Product Testing', 'Factory Audit', 'Annual Renewal'], processingTime: '45-90 days', cost: '₹2L-₹10L' },
        { authority: 'MeitY', country: 'India', requirements: ['DPP (Domestic Preference Policy)', 'PL Scheme Compliance', 'Quality Standards', 'Local Content'], processingTime: '30-60 days', cost: '₹50K-₹2L' },
      ],
    },
    'agriculture-spices': {
      manufacturers: [
        { id: '1', name: 'Kaveri Seeds', location: 'Telangana', type: 'Seed Processing, Export', certification: ['ISO 9001', 'IATA', 'FSSAI'], capacity: '50,000 MT/year', contact: '+91-40-2701 7700', email: 'info@kaveriseeds.com' },
        { id: '2', name: 'Apex Frozen Foods', location: 'Andhra Pradesh', type: 'Shrimp Processing, Frozen Foods', certification: ['BAP', 'USFDA', 'EU Approved'], capacity: '15,000 MT/year', contact: '+91-884-232 4800', email: 'exports@apexfrozenfoods.com' },
        { id: '3', name: 'Moringa Agro Foods', location: 'Tamil Nadu', type: 'Organic Spices, Dry Fruits', certification: ['USDA Organic', 'FSSAI', 'ISO 22000'], capacity: '10,000 MT/year', contact: '+91-44-2852 1700', email: 'info@moringaagro.com' },
        { id: '4', name: 'Aayat Spices', location: 'Gujarat', type: 'Ground Spices, Blended Masalas', certification: ['FSSAI', 'ISO 22000', 'HACCP'], capacity: '5,000 MT/year', contact: '+91-281-2463 200', email: 'export@aayats spices.com' },
        { id: '5', name: 'Sakthi Masala', location: 'Tamil Nadu', type: 'Chilli Powder, Curry Powders', certification: ['FSSAI', 'ISO 22000', 'BIS'], capacity: '8,000 MT/year', contact: '+91-4294-225 600', email: 'info@sakthimasala.com' },
        { id: '6', name: 'MTR Foods', location: 'Karnataka', type: 'Spice Blends, Ready-to-Eat', certification: ['ISO 22000', 'FSSAI', 'HACCP'], capacity: '6,000 MT/year', contact: '+91-80-2657 2020', email: 'export@mtrfoods.com' },
      ],
      buyers: [
        { id: '1', name: 'McCormick & Company', country: 'United States', products: 'Spices, Seasonings', annualVolume: '$150M+', paymentTerms: 'Net-60', rating: 4.7 },
        { id: '2', name: 'Nestle SA', country: 'Switzerland', products: 'Coffee, Dairy, Ingredients', annualVolume: '$200M+', paymentTerms: 'Net-90', rating: 4.8 },
        { id: '3', name: 'Unilever PLC', country: 'UK/Netherlands', products: 'Food Products, Tea', annualVolume: '$180M+', paymentTerms: 'Net-60', rating: 4.6 },
        { id: '4', name: 'Kraft Heinz', country: 'United States', products: 'Processed Foods, Sauces', annualVolume: '$100M+', paymentTerms: 'Net-45', rating: 4.5 },
        { id: '5', name: 'Ajinomoto Japan', country: 'Japan', products: 'Seasonings, Umami', annualVolume: '$80M+', paymentTerms: 'Net-60', rating: 4.7 },
      ],
      regulations: [
        { authority: 'FSSAI', country: 'India', requirements: ['FSSAI License', 'Food Safety Standards', 'Lab Testing', 'Labeling Compliance'], processingTime: '2-3 months', cost: '₹20K-₹5L' },
        { authority: 'USFDA', country: 'United States', requirements: ['FSMA Compliance', 'PCQI Certification', 'Supplier Approval', 'Traceability'], processingTime: '6-12 months', cost: '$10K-$50K' },
        { authority: 'EU Regulations', country: 'European Union', requirements: ['Hygiene Regulations', 'Pesticide Limits', 'Heavy Metal Testing', 'Documentation'], processingTime: '3-6 months', cost: '€5K-€20K' },
      ],
    },
    'leather-footwear': {
      manufacturers: [
        { id: '1', name: 'Bata India Ltd', location: 'West Bengal', type: 'Leather Shoes, Sandals', certification: ['ISO 9001', 'ISO 14001', 'SA 8000'], capacity: '100M pairs/year', contact: '+91-33-2287 7000', email: 'export@bata.in' },
        { id: '2', name: 'Liberty Shoes', location: 'Punjab', type: 'Leather Formal Shoes', certification: ['ISO 9001', 'BIS', 'LEATHER STANDARDS'], capacity: '20M pairs/year', contact: '+91-181-2682 900', email: 'info@libertyshoes.com' },
        { id: '3', name: 'Khadim Leather', location: 'West Bengal', type: 'Leather Goods, Bags', certification: ['ISO 9001', 'LEATHER STANDARDS'], capacity: '10M pieces/year', contact: '+91-33-2243 8000', email: 'export@khadim.com' },
        { id: '4', name: 'Red Chief Footwear', location: 'Uttar Pradesh', type: 'Premium Leather Shoes', certification: ['ISO 9001', 'ISO 14001', 'BIS'], capacity: '15M pairs/year', contact: '+91-571-2420 200', email: 'info@redchief.com' },
        { id: '5', name: 'Super House Leather', location: 'Tamil Nadu', type: 'Upper Leather, Finished Leather', certification: ['ISO 9001', 'REACH'], capacity: '50M sq ft/year', contact: '+91-44-2815 3100', email: 'export@superhouse.com' },
        { id: '6', name: 'S Kumar Leather', location: 'Maharashtra', type: 'Leather Accessories, Wallets', certification: ['ISO 9001', 'BIS'], capacity: '20M pieces/year', contact: '+91-22-2410 6000', email: 'info@skumarleather.com' },
      ],
      buyers: [
        { id: '1', name: 'Clarks', country: 'United Kingdom', products: 'Formal Shoes, Casual', annualVolume: '$100M+', paymentTerms: 'Net-60', rating: 4.6 },
        { id: '2', name: 'Cole Haan', country: 'United States', products: 'Premium Leather Shoes', annualVolume: '$80M+', paymentTerms: 'Net-45', rating: 4.7 },
        { id: '3', name: 'Fossil Group', country: 'United States', products: 'Leather Accessories, Watches', annualVolume: '$60M+', paymentTerms: 'Net-60', rating: 4.5 },
        { id: '4', name: 'ECCO', country: 'Denmark', products: 'Premium Footwear', annualVolume: '$90M+', paymentTerms: 'Net-75', rating: 4.8 },
        { id: '5', name: 'Samsonite', country: 'United States', products: 'Leather Bags, Luggage', annualVolume: '$70M+', paymentTerms: 'Net-60', rating: 4.6 },
      ],
      regulations: [
        { authority: 'Leather Working Group', country: 'International', requirements: ['LWG Audit', 'Chemical Compliance', 'Water Treatment Standards', 'Energy Efficiency'], processingTime: '3-6 months', cost: '$5K-$20K' },
        { authority: 'REACH', country: 'European Union', requirements: ['Chemical Compliance', 'Restricted Substances', 'Skin Contact Testing', 'Documentation'], processingTime: '3-6 months', cost: '€5K-€20K' },
      ],
    },
    'gems-jewelry': {
      manufacturers: [
        { id: '1', name: 'Kalyan Jewellers', location: 'Maharashtra', type: 'Gold Jewellery, Diamond', certification: ['BIS Hallmark', 'ISO 9001'], capacity: '500K grams/month', contact: '+91-22-6150 6000', email: 'info@kalyanjewellers.net' },
        { id: '2', name: 'Tanishq', location: 'Karnataka', type: 'Gold Jewellery, Wedding', certification: ['BIS Hallmark', 'IGI Certified'], capacity: '400K grams/month', contact: '+91-80-2657 8000', email: 'exports@tanishq.in' },
        { id: '3', name: 'Rosy Blue Diamonds', location: 'Gujarat', type: 'Polished Diamonds, Trading', certification: ['GIA', 'ISO 9001', 'RJC'], capacity: '100K carats/month', contact: '+91-79-6609 0000', email: 'info@rosyblue.com' },
        { id: '4', name: 'Gitanjali Gems', location: 'Maharashtra', type: 'Diamond Jewellery, Gold', certification: ['BIS Hallmark', 'GIA'], capacity: '200K grams/month', contact: '+91-22-2385 0200', email: 'exports@gitanjali.in' },
        { id: '5', name: 'PC Jeweller', location: 'Delhi', type: 'Gold Jewellery, Diamonds', certification: ['BIS Hallmark', 'NABH'], capacity: '300K grams/month', contact: '+91-11-4760 2100', email: 'info@pcjeweller.com' },
        { id: '6', name: 'Bhakti Diamonds', location: 'Gujarat', type: 'Polished Diamonds, CZ', certification: ['GIA', 'IGI', 'ISO 9001'], capacity: '50K carats/month', contact: '+91-79-2685 6000', email: 'export@bhaktidiamonds.com' },
      ],
      buyers: [
        { id: '1', name: 'Tiffany & Co.', country: 'United States', products: 'Diamond Jewellery, Gold', annualVolume: '$200M+', paymentTerms: 'Net-45', rating: 4.9 },
        { id: '2', name: 'Cartier (Richemont)', country: 'France', products: 'Luxury Jewellery, Watches', annualVolume: '$180M+', paymentTerms: 'Net-60', rating: 4.8 },
        { id: '3', name: 'Chow Tai Fook', country: 'Hong Kong', products: 'Gold Jewellery, Diamonds', annualVolume: '$250M+', paymentTerms: 'Net-60', rating: 4.7 },
        { id: '4', name: 'Signet Jewelers', country: 'United States', products: 'Diamonds, Fine Jewellery', annualVolume: '$150M+', paymentTerms: 'Net-45', rating: 4.6 },
        { id: '5', name: 'Pandora A/S', country: 'Denmark', products: 'Silver Jewellery, Charm', annualVolume: '$100M+', paymentTerms: 'Net-60', rating: 4.5 },
      ],
      regulations: [
        { authority: 'BIS', country: 'India', requirements: ['Hallmarking (HUID)', 'Purity Verification', 'Laser Inscription', 'Assaying'], processingTime: '1-2 months', cost: '₹50K-₹2L' },
        { authority: 'RJC', country: 'International', requirements: ['Code of Practices', 'Ethical Sourcing', 'Conflict-Free Diamonds', 'Audit'], processingTime: '3-6 months', cost: '$5K-$20K' },
      ],
    },
  };

  const currentData: CategoryData = dataByCategory[selectedCommodity] || dataByCategory['pharmaceuticals'];
  const manufacturers: Manufacturer[] = currentData.manufacturers;
  const buyers: Buyer[] = currentData.buyers;
  const regulations: Regulation[] = currentData.regulations;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content buyer-seller-panel" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <Users />
            <h2>Buyer & Seller Database</h2>
          </div>
          <button className="icon-btn" onClick={onClose}><X /></button>
        </div>

        <div className="panel-layout">
          <div className="commodity-sidebar">
            <div className="section-label">Commodity Categories</div>
            {commodities.map(c => (
              <button
                key={c.id}
                className={`commodity-item ${selectedCommodity === c.id ? 'active' : ''}`}
                onClick={() => setSelectedCommodity(c.id)}
              >
                <span className="commodity-name">{c.name}</span>
                <span className="hs-chapter">Ch. {c.chapter}</span>
              </button>
            ))}
          </div>

          <div className="panel-main">
            <div className="tab-bar">
              <button className={`tab ${activeTab === 'manufacturers' ? 'active' : ''}`} onClick={() => setActiveTab('manufacturers')}>
                <Building /> Indian Manufacturers
              </button>
              <button className={`tab ${activeTab === 'buyers' ? 'active' : ''}`} onClick={() => setActiveTab('buyers')}>
                <Users /> Global Buyers
              </button>
              <button className={`tab ${activeTab === 'regulations' ? 'active' : ''}`} onClick={() => setActiveTab('regulations')}>
                <Shield /> Regulations
              </button>
            </div>

            {activeTab === 'manufacturers' && (
              <div className="manufacturers-grid">
                {manufacturers.map(m => (
                  <div key={m.id} className="manufacturer-card">
                    <div className="manufacturer-header">
                      <Building />
                      <div>
                        <h4>{m.name}</h4>
                        <span className="location"><MapPin /> {m.location}</span>
                      </div>
                    </div>
                    <div className="manufacturer-type">{m.type}</div>
                    <div className="certifications">
                      {m.certification.map(cert => (
                        <span key={cert} className="cert-badge">{cert}</span>
                      ))}
                    </div>
                    <div className="capacity">
                      <TrendingUp /> Capacity: {m.capacity}
                    </div>
                    <div className="contact-info">
                      <span><Phone /> {m.contact}</span>
                      <span><Envelope /> {m.email}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'buyers' && (
              <div className="buyers-list">
                <table>
                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Country</th>
                      <th>Products</th>
                      <th>Volume</th>
                      <th>Payment</th>
                      <th>Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    {buyers.map(b => (
                      <tr key={b.id}>
                        <td><strong>{b.name}</strong></td>
                        <td><MapPin /> {b.country}</td>
                        <td>{b.products}</td>
                        <td className="value">{b.annualVolume}</td>
                        <td>{b.paymentTerms}</td>
                        <td className="rating">
                          <span className="stars">{'★'.repeat(Math.round(b.rating))}{'☆'.repeat(5 - Math.round(b.rating))}</span>
                          {b.rating}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'regulations' && (
              <div className="regulations-list">
                {regulations.map(r => (
                  <div key={r.authority} className="regulation-card">
                    <div className="regulation-header">
                      <Shield />
                      <div>
                        <h4>{r.authority}</h4>
                        <span className="country-badge">{r.country}</span>
                      </div>
                      <div className="processing">
                        <span className="label">Processing</span>
                        <span className="value">{r.processingTime}</span>
                      </div>
                      <div className="cost">
                        <span className="label">Cost</span>
                        <span className="value">{r.cost}</span>
                      </div>
                    </div>
                    <div className="requirements">
                      <div className="section-label">Key Requirements</div>
                      <ul>
                        {r.requirements.map(req => (
                          <li key={req}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}