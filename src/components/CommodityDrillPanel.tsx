import { useState, useEffect } from 'react';
import { SearchItem } from '../data/searchIndex';
import { X, Building, MapPin, Phone, Mail, Globe, Shield, Ship, Package, TrendingUp, ArrowRight, Warning, Clock } from './Icons';

interface CommodityDrillPanelProps {
  item: SearchItem;
  onClose: () => void;
}

interface TradeFlow {
  country: string;
  flag: string;
  value: string;
  growth: string;
  share: string;
  status: 'surplus' | 'deficit';
}

interface Company {
  name: string;
  contact: string;
  phone: string;
  email: string;
  website?: string;
  address: string;
  certification: string[];
  type: 'manufacturer' | 'buyer' | 'dealer' | 'association' | 'govt';
}

interface PortRoute {
  port: string;
  location: string;
  type: 'sea' | 'air' | 'land' | 'icd';
  transitTime: string;
  freightRate: string;
  handlingCapacity: string;
  forwarder: string;
  forwarderContact: string;
}

interface Regulation {
  authority: string;
  requirement: string;
  document: string;
  processingTime: string;
  notes: string;
}

interface HSCodeEntry {
  code: string;
  description: string;
  dutyRate: string;
  igst: string;
  policy: string;
}

// ─── ELECTRONICS IMPORT DRILL-DOWN DATA ─────────────────────────────────────
const electronicsImportData = {
  name: 'Electronics & Components',
  type: 'import' as const,
  totalValue: '$78.3B',
  totalGrowth: '+18.2%',
  keyMarkets: ['China', 'Singapore', 'South Korea', 'Vietnam', 'Taiwan', 'Hong Kong', 'USA', 'Japan'],
  items: [
    {
      id: 'memory-chips',
      name: 'Memory Chips (DRAM/NAND)',
      hsCode: '8542.32',
      value: '$12.4B',
      growth: '+22.1%',
      countries: [
        {
          name: 'Taiwan',
          flag: '🇹🇼',
          value: '$6.8B',
          share: '54.8%',
          growth: '+25.3%',
          status: 'deficit' as const,
          companies: [
            { name: 'Samsung Electronics Vietnam', contact: 'Mr. Park Jin-young (GM)', phone: '+84-24-3946-0000', email: 'vietnam@samsung.com', website: 'https://samsung.com/vn', address: 'Yen Trung Commune, Bac Ninh, Vietnam', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
            { name: 'SK Hynix', contact: 'Mr. Kim Sang-hoon (Export Head)', phone: '+82-31-230-3114', email: 'export@skhynix.com', website: 'https://skhynix.com', address: 'Icheon City, Gyeonggi-do, South Korea', certification: ['IATF 16949', 'ISO 9001'], type: 'manufacturer' },
            { name: 'Micron Technology Singapore', contact: 'Mr. Ahmad Farouk (APAC Sales)', phone: '+65-6490-2000', email: 'apac.sales@micron.com', website: 'https://micron.com/singapore', address: '1 Woodlands Square, Singapore', certification: ['ISO 9001', 'AS9100'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Tanjung Pelepas Port', location: 'Johor, Malaysia', type: 'sea' as const, transitTime: '3-4 days', freightRate: '$800-1,200/TEU', handlingCapacity: '12.5M TEU/yr', forwarder: 'Maersk Line', forwarderContact: '+65-6379-0808' },
            { port: 'Singapore Port', location: 'Singapore', type: 'sea' as const, transitTime: '5-7 days', freightRate: '$650-950/TEU', handlingCapacity: '37.2M TEU/yr', forwarder: 'PSA Corporation', forwarderContact: '+65-6279-0500' },
          ],
          regulations: [
            { authority: 'BIS (Bureau of Indian Standards)', requirement: 'Compulsory Registration Scheme (CRS) for IT hardware', document: 'BIS CRS Certificate + Test Report from BIS Lab', processingTime: '45-60 days', notes: 'Mandatory for sale in India' },
            { authority: 'DGFT', requirement: 'Import License under Open General License (OGL)', document: 'IEC (Importer Exporter Code) mandatory', processingTime: '7-14 days', notes: 'Electronics under OGL category' },
          ],
        },
        {
          name: 'South Korea',
          flag: '🇰🇷',
          value: '$3.2B',
          share: '25.8%',
          growth: '+18.7%',
          status: 'deficit' as const,
          companies: [
            { name: 'Samsung Semiconductor Inc.', contact: 'Mr. Lee Jae-yong (VP)', phone: '+82-2-2255-0114', email: 'semicon.kr@samsung.com', website: 'https://semiconductor.samsung.com', address: 'Samsung Main Building, Seocho-gu, Seoul', certification: ['IATF 16949', 'ISO 9001', 'ISO 14001'], type: 'manufacturer' },
            { name: 'SK Hynix International', contact: 'Ms. Choi Ji-yeon (Intl Trade)', phone: '+82-31-230-3000', email: 'intl.sales@skhynix.com', website: 'https://skhynix.com', address: 'Icheon Tech Park, Gyeonggi-do', certification: ['AEC-Q100', 'ISO 9001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Busan Port', location: 'Busan, South Korea', type: 'sea' as const, transitTime: '12-16 days', freightRate: '$1,200-1,800/TEU', handlingCapacity: '21.8M TEU/yr', forwarder: 'Hyundai Glovis', forwarderContact: '+82-2-3700-6600' },
          ],
          regulations: [
            { authority: 'BIS', requirement: 'CRS scheme for semiconductor chips', document: 'Test report from empaneled lab + BIS application', processingTime: '30-45 days', notes: 'New regulations 2024' },
          ],
        },
        {
          name: 'Singapore',
          flag: '🇸🇬',
          value: '$1.4B',
          share: '11.3%',
          growth: '+12.4%',
          status: 'deficit' as const,
          companies: [
            { name: 'Avago Technologies Singapore', contact: 'Mr. Tan Wei Ming', phone: '+65-6871-8000', email: 'sales.sg@broadcom.com', website: 'https://broadcom.com', address: '1 Yishun Avenue 7, Singapore', certification: ['ISO 9001', 'AS9100'], type: 'manufacturer' },
            { name: 'GlobalFoundries Singapore', contact: 'Ms. Lim Siew Lian', phone: '+65-6678-6000', email: 'sales@globalfoundries.com', website: 'https://globalfoundries.com', address: '60 Woodlands Industrial Park D, Singapore', certification: ['IATF 16949', 'ISO 9001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'PSA Singapore Terminals', location: 'Singapore', type: 'sea' as const, transitTime: '5-7 days', freightRate: '$600-900/TEU', handlingCapacity: '37.2M TEU/yr', forwarder: 'NOL ( Neptune Orient Lines)', forwarderContact: '+65-6371-4000' },
          ],
          regulations: [],
        },
        {
          name: 'China',
          flag: '🇨🇳',
          value: '$0.8B',
          share: '6.5%',
          growth: '-5.2%',
          status: 'deficit' as const,
          companies: [
            { name: 'Yangtze Memory Technologies Co. (YMTC)', contact: 'Mr. Zhu Yifang', phone: '+86-27-8121-8000', email: 'export@ymtc.com', website: 'https://ymtc.com', address: 'East Lake High-tech Zone, Wuhan', certification: ['ISO 9001'], type: 'manufacturer' },
            { name: 'Shenzhen Longsys Electronics', contact: 'Mr. Zhou Dagang', phone: '+86-755-2698-6000', email: 'intl@longsys.com', website: 'https://longsys.com', address: 'Baoan District, Shenzhen', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Shenzhen Yantian Port', location: 'Shenzhen, Guangdong', type: 'sea' as const, transitTime: '8-12 days', freightRate: '$500-750/TEU', handlingCapacity: '13M TEU/yr', forwarder: 'COSCO Shipping', forwarderContact: '+86-755-2667-9111' },
          ],
          regulations: [
            { authority: 'BIS', requirement: 'CRS mandatory for NAND flash modules', document: 'Product test + BIS registration', processingTime: '45-60 days', notes: 'Chinese electronics require additional testing' },
            { authority: 'MeITY', requirement: 'Mandatory Security Testing (MST) for IT hardware', document: 'STQC testing report', processingTime: '30-60 days', notes: 'Cybersecurity compliance' },
          ],
        },
      ],
    },
    {
      id: 'display-panels',
      name: 'Display Panels (LCD/OLED/LED Modules)',
      hsCode: '9013.80',
      value: '$8.7B',
      growth: '+14.8%',
      countries: [
        {
          name: 'China',
          flag: '🇨🇳',
          value: '$5.1B',
          share: '58.6%',
          growth: '+12.3%',
          status: 'deficit' as const,
          companies: [
            { name: 'BOE Technology Group Co.', contact: 'Mr. Liu Xiaodong (Export Director)', phone: '+86-10-6435-1788', email: 'export@boe.com.cn', website: 'https://boe.com', address: 'BOE Technology Park, Beijing', certification: ['ISO 9001', 'ISO 14001', 'OHSAS 18001'], type: 'manufacturer' },
            { name: 'CSOT (TCL) Display Technology', contact: 'Mr. Chen Xiaoming', phone: '+86-755-3331-8888', email: 'global.sales@cshot.cn', website: 'https://cshot.cn', address: 'Shenzhen, Guangdong', certification: ['ISO 9001', 'IATF 16949'], type: 'manufacturer' },
            { name: 'HKC Electronics', contact: 'Mr. Liu Cheng', phone: '+86-755-2699-2000', email: 'export@hkcsz.com', website: undefined, address: 'Baoan District, Shenzhen', certification: ['ISO 9001'], type: 'manufacturer' },
            { name: 'InfoVision Optoelectronics (Kunshan)', contact: 'Mr. Tang Hongwei', phone: '+86-512-5730-8888', email: 'sales@info-vision.com', website: 'https://info-vision.com', address: 'Kunshan, Jiangsu', certification: ['ISO 9001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Shenzhen Yantian Port', location: 'Shenzhen', type: 'sea' as const, transitTime: '8-12 days', freightRate: '$500-750/TEU', handlingCapacity: '13M TEU/yr', forwarder: 'COSCO Shipping', forwarderContact: '+86-755-2667-9111' },
            { port: 'Shanghai Port', location: 'Shanghai', type: 'sea' as const, transitTime: '10-14 days', freightRate: '$550-800/TEU', handlingCapacity: '47M TEU/yr', forwarder: 'Shanghai International Port Group', forwarderContact: '+86-21-3065-6000' },
          ],
          regulations: [
            { authority: 'BIS', requirement: 'CRS for display panels used in IT products', document: 'BIS test report + registration', processingTime: '45-60 days', notes: 'Mandatory energy efficiency labeling' },
          ],
        },
        {
          name: 'South Korea',
          flag: '🇰🇷',
          value: '$2.8B',
          share: '32.2%',
          growth: '+18.2%',
          status: 'deficit' as const,
          companies: [
            { name: 'Samsung Display Co.', contact: 'Mr. Kim Hyun-suk (CEO)', phone: '+82-2-2255-0114', email: 'display.sales@samsung.com', website: 'https://display.samsung.com', address: 'Tangjeong Industrial Park, Asan, Chungnam', certification: ['ISO 9001', 'ISO 14001', 'IATF 16949'], type: 'manufacturer' },
            { name: 'LG Display Co.', contact: 'Mr. Park Yong (Head of Global Sales)', phone: '+82-2-3777-7000', email: 'globalsales@lgdisplay.com', website: 'https://lgdisplay.com', address: 'LG Twin Tower, Yeouido-dong, Seoul', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Busan Port', location: 'Busan, South Korea', type: 'sea' as const, transitTime: '12-16 days', freightRate: '$1,200-1,800/TEU', handlingCapacity: '21.8M TEU/yr', forwarder: 'Hyundai Glovis', forwarderContact: '+82-2-3700-6600' },
          ],
          regulations: [],
        },
        {
          name: 'Taiwan',
          flag: '🇹🇼',
          value: '$0.6B',
          share: '6.9%',
          growth: '+8.4%',
          status: 'deficit' as const,
          companies: [
            { name: 'AU Optronics Corp.', contact: 'Mr. Frank Ko (President)', phone: '+886-3-563-2899', email: 'display.sales@auo.com', website: 'https://auo.com', address: 'No. 1 Li-Hsin Rd 2, Science-Based Industrial Park, Hsinchu', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
            { name: 'Innolux Corporation', contact: 'Mr. Wang Wen-shan', phone: '+886-2-2979-9888', email: 'global.sales@innolux.com', website: 'https://innolux.com', address: 'No. 1, Zhonghe Rd, Sanyi Township, Miaoli County', certification: ['ISO 9001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Kaohsiung', location: 'Kaohsiung, Taiwan', type: 'sea' as const, transitTime: '6-8 days', freightRate: '$700-1,000/TEU', handlingCapacity: '9.8M TEU/yr', forwarder: 'Evergreen Line', forwarderContact: '+886-7-331-7811' },
          ],
          regulations: [],
        },
      ],
    },
    {
      id: 'pcbs',
      name: 'Printed Circuit Boards (PCBs)',
      hsCode: '8534.00',
      value: '$6.2B',
      growth: '+16.5%',
      countries: [
        {
          name: 'China',
          flag: '🇨🇳',
          value: '$3.8B',
          share: '61.3%',
          growth: '+14.2%',
          status: 'deficit' as const,
          companies: [
            { name: 'Shenzhen Sunlord Electronics', contact: 'Mr. Wu Zhiqiang', phone: '+86-755-2980-5000', email: 'export@sunlord.com.cn', website: 'https://sunlord.com.cn', address: 'Longhua District, Shenzhen', certification: ['ISO 9001', 'ISO 14001', 'IATF 16949'], type: 'manufacturer' },
            { name: 'Wus Printed Circuit Co. (Kunshan)', contact: 'Mr. Zhang Yuxin', phone: '+86-512-5775-1888', email: 'wus@wuspcb.com', website: 'https://wuspcb.com', address: 'Kunshan, Jiangsu Province', certification: ['ISO 9001', 'UL'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Shenzhen Yantian Port', location: 'Shenzhen', type: 'sea' as const, transitTime: '8-12 days', freightRate: '$500-750/TEU', handlingCapacity: '13M TEU/yr', forwarder: 'COSCO Shipping', forwarderContact: '+86-755-2667-9111' },
          ],
          regulations: [],
        },
        {
          name: 'Taiwan',
          flag: '🇹🇼',
          value: '$1.4B',
          share: '22.6%',
          growth: '+19.8%',
          status: 'deficit' as const,
          companies: [
            { name: 'Tripod Technology Corp.', contact: 'Mr. Tung Kuo-chuan', phone: '+886-3-435-5500', email: 'export@tripod.com.tw', website: 'https://tripod.com.tw', address: 'No. 100, Dongguang Rd, Zhongli District, Taoyuan', certification: ['ISO 9001', 'IATF 16949', 'AS9100'], type: 'manufacturer' },
            { name: 'Compeq Manufacturing Co.', contact: 'Mr. Wu Chun-sheng', phone: '+886-3-456-0000', email: 'sales@compeq.com.tw', website: 'https://compeq.com.tw', address: 'Taoyuan City, Taiwan', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Kaohsiung', location: 'Kaohsiung, Taiwan', type: 'sea' as const, transitTime: '6-8 days', freightRate: '$700-1,000/TEU', handlingCapacity: '9.8M TEU/yr', forwarder: 'Yang Ming Marine', forwarderContact: '+886-7-335-5111' },
          ],
          regulations: [],
        },
      ],
    },
    {
      id: 'connectors',
      name: 'Electronic Connectors & Components',
      hsCode: '8536.69',
      value: '$4.8B',
      growth: '+11.3%',
      countries: [
        {
          name: 'China',
          flag: '🇨🇳',
          value: '$2.4B',
          share: '50.0%',
          growth: '+9.8%',
          status: 'deficit' as const,
          companies: [
            { name: 'Dongguan Amphenol Electronics', contact: 'Mr. Li Dapeng', phone: '+86-769-8866-8888', email: 'sales_cn@amphenol.com', website: 'https://amphenol.com', address: 'Changan Town, Dongguan, Guangdong', certification: ['ISO 9001', 'IATF 16949'], type: 'manufacturer' },
            { name: 'Luxshare Precision Industry', contact: 'Mr. Wang Laichun (CEO)', phone: '+86-769-8503-8888', email: 'export@luxshare-precision.com', website: 'https://luxshare-precision.com', address: 'Songshan Lake, Dongguan, Guangdong', certification: ['ISO 9001', 'ISO 14001', 'IATF 16949'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Yantian Port', location: 'Shenzhen', type: 'sea' as const, transitTime: '8-12 days', freightRate: '$500-750/TEU', handlingCapacity: '13M TEU/yr', forwarder: 'Hapag-Lloyd India', forwarderContact: '+91-22-6659-2200' },
          ],
          regulations: [],
        },
        {
          name: 'Japan',
          flag: '🇯🇵',
          value: '$1.2B',
          share: '25.0%',
          growth: '+13.4%',
          status: 'deficit' as const,
          companies: [
            { name: 'Hirose Electric Co.', contact: 'Mr. Masayuki Murata', phone: '+81-3-5684-7830', email: 'intl-sales@hirise.co.jp', website: 'https://hirose.com', address: '2-14-5 Shinagawa Intercity Tower A, Minato-ku, Tokyo', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
            { name: 'JAE Japan Aviation Electronics', contact: 'Mr. Toshihiro Takeshita', phone: '+81-3-6730-8700', email: 'sales@jae.com', website: 'https://jae.com', address: 'Sakura City, Chiba Prefecture', certification: ['ISO 9001', 'AS9100'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Tokyo', location: 'Tokyo, Japan', type: 'sea' as const, transitTime: '10-14 days', freightRate: '$900-1,300/TEU', handlingCapacity: '4.8M TEU/yr', forwarder: 'NYK Line India', forwarderContact: '+91-22-6630-8700' },
          ],
          regulations: [],
        },
        {
          name: 'USA',
          flag: '🇺🇸',
          value: '$0.6B',
          share: '12.5%',
          growth: '+8.7%',
          status: 'deficit' as const,
          companies: [
            { name: 'TE Connectivity India', contact: 'Mr. Vikram Deshpande (Country Mgr)', phone: '+91-80-4095-6000', email: 'in.sales@te.com', website: 'https://te.com', address: 'RMZ Centennial, Whitefield Road, Bangalore', certification: ['ISO 9001', 'IATF 16949'], type: 'manufacturer' },
            { name: 'Amphenol Corporation', contact: 'Mr. Dean H. Ardell (VP Sales)', phone: '+1-203-265-8900', email: 'intl.sales@amphenol.com', website: 'https://amphenol.com', address: '358 Hall Avenue, Wallingford, CT 06492, USA', certification: ['ISO 9001', 'AS9100'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Los Angeles', location: 'Los Angeles, USA', type: 'sea' as const, transitTime: '20-28 days', freightRate: '$1,500-2,500/TEU', handlingCapacity: '9.2M TEU/yr', forwarder: 'COSCO Shipping Lines', forwarderContact: '+1-310-574-3800' },
          ],
          regulations: [],
        },
      ],
    },
    {
      id: 'sensors',
      name: 'Sensors & Transducers',
      hsCode: '8543.70',
      value: '$3.4B',
      growth: '+19.7%',
      countries: [
        {
          name: 'China',
          flag: '🇨🇳',
          value: '$1.8B',
          share: '52.9%',
          growth: '+21.3%',
          status: 'deficit' as const,
          companies: [
            { name: 'Bosch (China) Investment', contact: 'Mr. Zhang Mingli', phone: '+86-10-6437-8888', email: 'china.motor@bosh.com', website: 'https://bosch.com.cn', address: 'Robert Bosch (China) Investment, Chaoyang District, Beijing', certification: ['IATF 16949', 'ISO 9001', 'ISO 14001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Shanghai Port', location: 'Shanghai', type: 'sea' as const, transitTime: '10-14 days', freightRate: '$550-800/TEU', handlingCapacity: '47M TEU/yr', forwarder: 'Hapag-Lloyd China', forwarderContact: '+86-21-3350-8000' },
          ],
          regulations: [],
        },
        {
          name: 'Germany',
          flag: '🇩🇪',
          value: '$0.9B',
          share: '26.5%',
          growth: '+15.8%',
          status: 'deficit' as const,
          companies: [
            { name: 'Robert Bosch GmbH', contact: 'Mr. Stefan Hartung (CEO)', phone: '+49-711-811-0', email: 'info@bosch.com', website: 'https://bosch.com', address: 'Robert-Bosch-Platz 1, 70839 Gerlingen, Germany', certification: ['IATF 16949', 'ISO 9001', 'ISO 14001', 'OHSAS 18001'], type: 'manufacturer' },
            { name: 'Siemens AG India', contact: 'Mr. Sunil Mathur (MD)', phone: '+91-22-3967-7000', email: 'in.info@siemens.com', website: 'https://siemens.com/in', address: 'One Forbes, G.M. Bhosale Marg, Worli, Mumbai', certification: ['ISO 9001', 'IATF 16949'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Hamburg', location: 'Hamburg, Germany', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$2,000-3,000/TEU', handlingCapacity: '7.7M TEU/yr', forwarder: 'Hapag-Lloyd AG', forwarderContact: '+49-40-3001-1000' },
          ],
          regulations: [],
        },
      ],
    },
    {
      id: 'it-hardware',
      name: 'IT Hardware (Laptops, Servers, Networking)',
      hsCode: '8471.30',
      value: '$11.8B',
      growth: '+24.6%',
      countries: [
        {
          name: 'China',
          flag: '🇨🇳',
          value: '$7.1B',
          share: '60.2%',
          growth: '+22.8%',
          status: 'deficit' as const,
          companies: [
            { name: 'Lenovo Group (Beijing)', contact: 'Mr. Yang Yuanqing (CEO)', phone: '+86-10-5886-8888', email: 'global.sales@lenovo.com', website: 'https://lenovo.com', address: 'Lenovo Building, Shangdi Information Industry Base, Beijing', certification: ['ISO 9001', 'ISO 14001', 'IATF 16949'], type: 'manufacturer' },
            { name: 'Huawei Technologies', contact: 'Mr. Eric Hu (Export Head)', phone: '+86-755-2878-0808', email: 'enterprise@huawei.com', website: 'https://huawei.com', address: 'Huawei Base, Bantian, Longgang District, Shenzhen', certification: ['ISO 9001', 'TL 9000'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Shenzhen Yantian Port', location: 'Shenzhen', type: 'sea' as const, transitTime: '8-12 days', freightRate: '$500-750/TEU', handlingCapacity: '13M TEU/yr', forwarder: 'COSCO Shipping', forwarderContact: '+86-755-2667-9111' },
          ],
          regulations: [
            { authority: 'BIS', requirement: 'Compulsory Registration Scheme (CRS) for IT hardware', document: 'BIS CRS Certificate', processingTime: '45-60 days', notes: 'Mandatory for laptops and tablets' },
            { authority: 'MeITY', requirement: 'Indian Language Support Compliance', document: 'Bureau of Indian Languages certification', processingTime: '15-30 days', notes: 'Pre-installed Indian language support' },
          ],
        },
        {
          name: 'Taiwan',
          flag: '🇹🇼',
          value: '$2.6B',
          share: '22.0%',
          growth: '+28.4%',
          status: 'deficit' as const,
          companies: [
            { name: 'Foxconn (Hon Hai Precision Industry)', contact: 'Mr. Young Liu (CEO)', phone: '+886-3-567-8000', email: 'ir@foxconn.com', website: 'https://foxconn.com', address: 'No. 2, Zihzhuang Rd, Tucheng District, New Taipei City', certification: ['ISO 9001', 'IATF 16949', 'ISO 14001'], type: 'manufacturer' },
            { name: 'Quanta Computer Inc.', contact: 'Mr. Barry Lam (Chairman)', phone: '+886-3-554-3000', email: 'sales@quanta-c.com', website: 'https://quanta.com.tw', address: 'No. 188, Wenhua Rd, Dayuan Township, Taoyuan', certification: ['ISO 9001', 'IATF 16949'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Kaohsiung', location: 'Kaohsiung, Taiwan', type: 'sea' as const, transitTime: '6-8 days', freightRate: '$700-1,000/TEU', handlingCapacity: '9.8M TEU/yr', forwarder: 'Evergreen Marine', forwarderContact: '+886-7-331-7811' },
          ],
          regulations: [],
        },
        {
          name: 'Vietnam',
          flag: '🇻🇳',
          value: '$1.4B',
          share: '11.9%',
          growth: '+42.1%',
          status: 'deficit' as const,
          companies: [
            { name: 'Samsung Electronics Vietnam (SEV)', contact: 'Mr. Park Han-yong (Plant Director)', phone: '+84-24-3946-0000', email: 'vietnam@samsung.com', website: 'https://samsung.com/vn', address: 'Yen Trung Commune, Bac Ninh Province', certification: ['ISO 9001', 'ISO 14001', 'IATF 16949'], type: 'manufacturer' },
            { name: 'LG Electronics Vietnam', contact: 'Mr. Kim Yong-hwan', phone: '+84-24-6277-7000', email: 'vietnam@lge.com', website: 'https://lge.com', address: 'Hoa Binh Commune, Hoai Duc, Hanoi', certification: ['ISO 9001', 'IATF 16949'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Hanoi ICD (Tien Xuan)', location: 'Hanoi, Vietnam', type: 'land' as const, transitTime: '1-2 days', freightRate: '$300-500/TEU', handlingCapacity: '300K TEU/yr', forwarder: 'Kuehne+Nagel Vietnam', forwarderContact: '+84-24-3946-2000' },
          ],
          regulations: [],
        },
      ],
    },
    {
      id: 'mobile-phones',
      name: 'Mobile Phones & Components',
      hsCode: '8517.12',
      value: '$15.6B',
      growth: '+28.3%',
      countries: [
        {
          name: 'China',
          flag: '🇨🇳',
          value: '$9.8B',
          share: '62.8%',
          growth: '+26.4%',
          status: 'deficit' as const,
          companies: [
            { name: 'Xiaomi Technology India', contact: 'Mr. Muralikrishnan B. (MD)', phone: '+91-80-4173-6000', email: 'india@xiaomi.com', website: 'https://xiaomi.com', address: 'Lotus Technology Park, Gurugram', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
            { name: 'BBK Electronics (Oppo/Vivo/OnePlus)', contact: 'Mr. Charlie Wu', phone: '+86-755-2660-8888', email: 'global@bbk-electronics.com', website: 'https://bbk-electronics.com', address: 'Dongguan, Guangdong', certification: ['ISO 9001', 'IATF 16949'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Shenzhen Yantian Port', location: 'Shenzhen', type: 'sea' as const, transitTime: '8-12 days', freightRate: '$500-750/TEU', handlingCapacity: '13M TEU/yr', forwarder: 'COSCO Shipping', forwarderContact: '+86-755-2667-9111' },
          ],
          regulations: [
            { authority: 'BIS', requirement: 'BIS CRS for mobile handsets', document: 'BIS Registration Certificate + Test Report', processingTime: '30-45 days', notes: 'Mandatory since 2020' },
          ],
        },
        {
          name: 'Vietnam',
          flag: '🇻🇳',
          value: '$4.2B',
          share: '26.9%',
          growth: '+35.6%',
          status: 'deficit' as const,
          companies: [
            { name: 'Samsung Electronics Vietnam (SEV)', contact: 'Mr. Choi Joon-ho (President)', phone: '+84-24-3946-0000', email: 'vietnam@samsung.com', website: 'https://samsung.com/vn', address: 'Yen Trung, Bac Ninh Province', certification: ['ISO 9001', 'ISO 14001', 'IATF 16949'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Tanjung Pelepas Port', location: 'Johor, Malaysia', type: 'sea' as const, transitTime: '3-4 days', freightRate: '$800-1,200/TEU', handlingCapacity: '12.5M TEU/yr', forwarder: 'Maersk Line', forwarderContact: '+65-6379-0808' },
          ],
          regulations: [],
        },
        {
          name: 'India (domestic production)',
          flag: '🇮🇳',
          value: '$1.6B',
          share: '10.3%',
          growth: '+45.2%',
          status: 'surplus' as const,
          companies: [
            { name: 'Foxconn India (Sri City)', contact: 'Mr. Vipin Bhasin (Director)', phone: '+91-8572-246-800', email: 'india@foxconn.com', website: 'https://foxconn.com/in', address: 'Sri City, Satyavedu Mandal, Tirupati District, Andhra Pradesh', certification: ['ISO 9001', 'IATF 16949'], type: 'manufacturer' },
            { name: 'Dixon Technologies India', contact: 'Mr. Atul B. Lall (Vice Chairman)', phone: '+91-11-4733-9300', email: 'info@dixontech.com', website: 'https://dixontech.com', address: 'B-1/B-2, Mohan Co-operative Industrial Estate, New Delhi', certification: ['ISO 9001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Chennai Port Trust', location: 'Chennai', type: 'sea' as const, transitTime: 'Domestic', freightRate: 'Local transport', handlingCapacity: '1.5M TEU/yr', forwarder: 'Domestic logistics', forwarderContact: '+91-44-2524-1601' },
          ],
          regulations: [],
        },
      ],
    },
  ],
  associations: [
    { name: 'India Electronics & Semiconductor Association (IESA)', contact: 'Mr. Anil Kumar (CEO)', phone: '+91-80-4112-7444', email: 'info@iesaonline.org', website: 'https://iesaonline.org', address: 'No. 51, 2nd Floor, Leema Business Centre, Infantry Road, Bangalore' },
    { name: 'Consumer Electronics & Appliances Manufacturers Association (CEAMA)', contact: 'Mr. Saurabh Diddi (Secretary General)', phone: '+91-11-4564-5455', email: 'secretary@ceama.in', website: 'https://ceama.in', address: 'Federation House, Tansen Marg, New Delhi' },
  ],
  govtContacts: [
    { name: 'Directorate General of Foreign Trade (DGFT)', contact: 'DGFT Helpline', phone: '+91-11-2334-4771', email: 'dgft@nic.in', website: 'https://dgft.gov.in', address: 'Vanijya Bhawan, Near Elizabath Hospital, New Delhi' },
    { name: 'Bureau of Indian Standards (BIS)', contact: 'Standardised Testing & Quality Certification', phone: '+91-11-2323-3082', email: 'std10@bis.gov.in', website: 'https://bis.gov.in', address: 'Manak Bhavan, 9 Bahadur Shah Zafar Marg, New Delhi' },
    { name: 'Ministry of Electronics & IT (MeitY)', contact: 'Electronics System Design & Manufacturing', phone: '+91-11-2436-0111', email: 'meity@gov.in', website: 'https://meity.gov.in', address: 'Electronics Niketan, CGO Complex, Lodhi Road, New Delhi' },
    { name: 'Electronics & IT HPCL - FIEO', contact: 'Mr. Ajay Sahai (Director General)', phone: '+91-11-4600-6050', email: 'info@fieo.org', website: 'https://fieo.org', address: 'Federation House, Tansen Marg, New Delhi' },
  ],
  freightForwarders: [
    { name: 'DB Schenker India', contact: 'Mr. Gopinatha Rao (Head of forwarding)', phone: '+91-22-6659-6000', email: 'in.schenker@dbschenker.com', website: 'https://dbschenker.com/in', address: 'DB Schenker House, A-20, MIDC, Andheri East, Mumbai' },
    { name: 'Kuehne+Nagel India', contact: 'Mr. Ashish Chand (MD)', phone: '+91-22-6640-1000', email: 'india@kn.com', website: 'https://kuehne-nagel.com/in', address: 'Kuehne+Nagel House, 154/6, Andheri Kurla Road, Andheri East, Mumbai' },
    { name: 'Expeditors India', contact: 'Mr. Rajesh Menon', phone: '+91-22-6764-6400', email: 'in.ops@expeditors.com', website: 'https://expeditors.com/india', address: 'Unit 1, 3rd Floor, Zenith Building, Andheri Kurla Road, Mumbai' },
    { name: 'DHL India', contact: 'Mr. Vikram Taneja (VP Operations)', phone: '+91-124-639-0000', email: 'india@dhl.com', website: 'https://dhl.com/in', address: 'DHL Express India, Tower A, 3rd Floor, Unitech Infospace, Gurugram' },
  ],
  regulations: [
    { authority: 'BIS (Bureau of Indian Standards)', requirement: 'Compulsory Registration Order (CRO) for 38 electronic items', document: 'BIS CRS Certificate + lab test reports from empaneled labs', processingTime: '45-90 days', notes: 'Covers TVs, ACs, laptops, mobile phones, printers etc.' },
    { authority: 'DGFT', requirement: 'Import of electronics under Open General License (OGL)', document: 'IEC mandatory, no separate import license required for OGL items', processingTime: '1-7 days', notes: 'Free import with IEC. Some items restricted.' },
    { authority: 'MeitY', requirement: 'Preference to domestically manufactured electronics in government procurement', document: 'CMM/APP compliance certificate', processingTime: '30-60 days', notes: 'Mandatory for government purchases above threshold' },
    { authority: 'BIS', requirement: 'Energy Efficiency Standards (Star Ratings)', document: 'BEE (Bureau of Energy Efficiency) star label', processingTime: '30-45 days', notes: 'Mandatory for ACs, refrigerators, TVs, LED bulbs' },
    { authority: 'RoHS India', requirement: 'Hazardous substances restriction in electronics', document: 'RoHS test certificate from recognized lab', processingTime: '21-30 days', notes: 'Compliance with EU RoHS directive, similar Indian standards being developed' },
  ],
};

// ─── PHARMACEUTICALS EXPORT DRILL-DOWN DATA ─────────────────────────────────
const pharmaExportData = {
  name: 'Pharmaceuticals & APIs',
  type: 'export' as const,
  totalValue: '$27.8B',
  totalGrowth: '+10.4%',
  keyMarkets: ['USA', 'South Africa', 'UK', 'Russia', 'Niger', 'Nigeria', 'Kenya', 'Philippines', 'Brazil', 'Germany'],
  items: [
    {
      id: 'generic-medicines',
      name: 'Generic Medicines (Finished Dosage Forms)',
      hsCode: '3004.90',
      value: '$14.6B',
      growth: '+12.8%',
      countries: [
        {
          name: 'USA',
          flag: '🇺🇸',
          value: '$6.8B',
          share: '46.6%',
          growth: '+8.6%',
          status: 'surplus' as const,
          companies: [
            { name: 'Sun Pharmaceutical Industries (USA)', contact: 'Mr. Abhay Gandhi (CEO North America)', phone: '+1-908-315-0400', email: 'us.info@sunpharma.com', website: 'https://sunpharma.com/usa', address: '2 Independence Way, Princeton, NJ 08540, USA', certification: ['USFDA', 'EMA', 'WHO-GMP', 'ISO 9001'], type: 'manufacturer' },
            { name: 'Dr. Reddy\'s Laboratories (USA)', contact: 'Mr. Patrick McEnaney (President)', phone: '+1-609-620-0100', email: 'us.corporate@drreddys.com', website: 'https://drreddys.com/us', address: '107 College Road East, Princeton, NJ 08540, USA', certification: ['USFDA', 'EMA', 'TGA', 'HC'], type: 'manufacturer' },
            { name: 'Cipla Inc. (USA)', contact: 'Mr. Kedar R. Tilak (VP Sales)', phone: '+1-844-524-7527', email: 'us@cipla.com', website: 'https://cipla.com/us', address: '1000 Route 9 North, Suite 304, Woodcliff Lake, NJ 07677, USA', certification: ['USFDA', 'WHO-GMP'], type: 'manufacturer' },
            { name: 'Lupin Pharma (USA)', contact: 'Ms. Melody B. Santos (GM)', phone: '+1-855-587-4646', email: 'us.sales@lupin.com', website: 'https://lupin.com/us', address: '111 South Independence Mall East, Philadelphia, PA 19106, USA', certification: ['USFDA', 'EMA', 'COFEPRIS'], type: 'manufacturer' },
            { name: 'Alembic Pharmaceuticals (USA)', contact: 'Mr. Pranav Chudgar (Director)', phone: '+1-848-230-8000', email: 'us@alembic.com', website: 'https://alembic.com/us', address: '750 Route 208, Suite 340, Fair Lawn, NJ 07410, USA', certification: ['USFDA', 'WHO-GMP'], type: 'manufacturer' },
            { name: 'Zydus Pharmaceuticals USA', contact: 'Mr. Nishant S. Joshi', phone: '+1-877-993-8779', email: 'us@zydus.com', website: 'https://zydus.com/us', address: '1 Wallace Blvd, Suite 200, Willowbrook, IL 60527, USA', certification: ['USFDA', 'ANVISA', 'COFEPRIS'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of New York/New Jersey', location: 'Newark, NJ, USA', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$2,200-3,200/TEU', handlingCapacity: '7.5M TEU/yr', forwarder: 'MedLog India', forwarderContact: '+91-22-6641-9900' },
            { port: 'John F. Kennedy International Airport', location: 'New York, USA', type: 'air' as const, transitTime: '1-2 days', freightRate: '$3.5-5.5/kg', handlingCapacity: 'Air freight', forwarder: 'CEVA Freight India', forwarderContact: '+91-22-6673-1000' },
          ],
          regulations: [
            { authority: 'USFDA', requirement: 'Abbreviated New Drug Application (ANDA) approval', document: 'DMF (Drug Master File) + ANDA + 21 CFR Part 210/211 compliance', processingTime: '18-36 months', notes: 'Strict USFDA standards. cGMP mandatory. 1-2 year backlog for approvals.' },
            { authority: 'USFDA', requirement: 'Facility Registration via FDA ESG', document: 'Form FDA 2656 (Drug Establishment Registration) + Form FDA 2657 (Drug Listing)', processingTime: '21 days', notes: 'Annual renewal required' },
          ],
        },
        {
          name: 'UK',
          flag: '🇬🇧',
          value: '$1.8B',
          share: '12.3%',
          growth: '+14.2%',
          status: 'surplus' as const,
          companies: [
            { name: 'Sun Pharma UK', contact: 'Mr. Rajendra J. Karkhanis', phone: '+44-203-318-5100', email: 'uk@sunpharma.com', website: 'https://sunpharma.com/uk', address: 'Suite 1, 2nd Floor, 1 Canada Square, London E14 5AA', certification: ['MHRA', 'EMA', 'WHO-GMP'], type: 'manufacturer' },
            { name: 'Cipla UK', contact: 'Mr. S. S. B. Nair', phone: '+44-1483-402080', email: 'uk@cipla.com', website: 'https://cipla.com/uk', address: 'Dunsfold Park, Stovolds Hill, Cranleigh, Surrey GU6 8JQ', certification: ['MHRA', 'WHO-GMP'], type: 'manufacturer' },
            { name: 'AstraZeneca India (UK exports via EU)', contact: 'Mr. Sanjiv Chaturvedi (Head Regulatory)', phone: '+91-40-6699-5000', email: 'global.medical@astrazeneca.com', website: 'https://astrazeneca.com/in', address: 'IL&FS Business Centre, 4th Floor, Hitech City, Hyderabad', certification: ['MHRA', 'EMA', 'USFDA'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Felixstowe', location: 'Suffolk, UK', type: 'sea' as const, transitTime: '18-24 days', freightRate: '$1,800-2,600/TEU', handlingCapacity: '4.5M TEU/yr', forwarder: 'P&O Ferrymasters India', forwarderContact: '+91-22-6647-8800' },
          ],
          regulations: [
            { authority: 'MHRA', requirement: 'Marketing Authorisation (MA) for pharmaceutical products', document: 'CTD (Common Technical Document) dossier + GMP certificate', processingTime: '12-18 months', notes: 'UK requires separate MHRA approval post-Brexit (no longer EMA)' },
          ],
        },
        {
          name: 'Niger',
          flag: '🇳🇪',
          value: '$0.8B',
          share: '5.5%',
          growth: '+18.4%',
          status: 'surplus' as const,
          companies: [
            { name: 'Cipla Niger (Representation Office)', contact: 'Mr. Harouna Moustapha', phone: '+227-20-73-42-50', email: 'niger@cipla.com', website: 'https://cipla.com', address: 'B.P. 11403, Niamey, Niger', certification: ['WHO-GMP', 'NMRA Niger'], type: 'buyer' },
            { name: 'Mylan Niger (Viatris)', contact: 'Mr. Ousmane Chaibou', phone: '+227-20-73-55-00', email: 'contact@viatris.com', website: 'https://viatris.com', address: 'Plateau, Niamey, Niger', certification: ['USFDA', 'WHO-GMP'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Cotonou', location: 'Cotonou, Benin', type: 'sea' as const, transitTime: '18-25 days', freightRate: '$1,600-2,400/TEU', handlingCapacity: '1.2M TEU/yr', forwarder: ' Bollore Transport & Logistics Niger', forwarderContact: '+227-20-73-55-00' },
          ],
          regulations: [
            { authority: 'NMRA Niger', requirement: 'Marketing Authorisation from Ministry of Health', document: 'Product registration dossier + COA + Free Sale Certificate', processingTime: '6-12 months', notes: 'Simplified procedure for WHO prequalified products' },
          ],
        },
        {
          name: 'Nigeria',
          flag: '🇳🇬',
          value: '$1.4B',
          share: '9.6%',
          growth: '+22.6%',
          status: 'surplus' as const,
          companies: [
            { name: 'Cipla Nigeria', contact: 'Mr. Oluwaseun A. Ogunbanjo (GM)', phone: '+234-1-271-5080', email: 'nigeria@cipla.com', website: 'https://cipla.com/ng', address: '25B Adeola Odeku Street, Victoria Island, Lagos', certification: ['WHO-GMP', 'NAFDAC'], type: 'buyer' },
            { name: 'May & Baker Nigeria', contact: 'Mr. Olakunle O. Yomi (MD)', phone: '+234-1-791-8000', email: 'info@may-baker.com', website: 'https://may-baker.com.ng', address: '3-7 Industry Road, P.O. Box 164, Lagos', certification: ['NAFDAC', 'WHO-GMP'], type: 'manufacturer' },
            { name: 'Swipha (Swiss Pharma Nigeria)', contact: 'Mr. Femi Akinade (Managing Director)', phone: '+234-1-461-5000', email: 'swipha@swipha.com.ng', website: 'https://swipha.com.ng', address: '2 Swipha Road, Ajao Estate, Lagos', certification: ['NAFDAC', 'WHO-GMP'], type: 'manufacturer' },
            { name: 'Fidson Healthcare Plc', contact: 'Dr. Oluwafemi T. Babatunde (MD)', phone: '+234-1-629-1300', email: 'info@fidsonhealthcare.com', website: 'https://fidsonhealthcare.com', address: 'Plot 5, Oba Akran Road, Ikeja, Lagos', certification: ['NAFDAC', 'GMP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Apapa Port (Lagos Port Complex)', location: 'Apapa, Lagos, Nigeria', type: 'sea' as const, transitTime: '18-25 days', freightRate: '$1,400-2,100/TEU', handlingCapacity: '2.8M TEU/yr', forwarder: 'Bollore Transport & Logistics Nigeria', forwarderContact: '+234-1-460-5100' },
          ],
          regulations: [
            { authority: 'NAFDAC', requirement: 'Product Registration Certificate', document: 'COA + Free Sale Certificate + GMP certificate + clinical data', processingTime: '180-270 days', notes: 'NAFDAC registration mandatory. Import permits required.' },
            { authority: 'SON (Standards Organisation of Nigeria)', requirement: 'Standards mark for pharmaceuticals', document: 'SON Conformity Assessment', processingTime: '30-60 days', notes: 'Quality standards compliance' },
          ],
        },
        {
          name: 'Kenya',
          flag: '🇰🇪',
          value: '$0.9B',
          share: '6.2%',
          growth: '+15.8%',
          status: 'surplus' as const,
          companies: [
            { name: 'Dawa Limited (Kenya)', contact: 'Mr. Mwasame M. Mudami (GM)', phone: '+254-20-386-3000', email: 'info@dawapharma.co.ke', website: 'https://dawapharma.co.ke', address: 'Dawa House, 3rd Floor, Westlands, Nairobi', certification: ['WHO-GMP', 'PPB Kenya'], type: 'buyer' },
            { name: 'Laboratory & Allied Ltd (Kenya)', contact: 'Mr. Lawrence J. Gitonga', phone: '+254-20-856-4000', email: 'info@laballied.com', website: 'https://laballied.com', address: 'Waiyaki Way, Westlands, Nairobi', certification: ['PPB Kenya', 'WHO-GMP'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Mombasa', location: 'Mombasa, Kenya', type: 'sea' as const, transitTime: '14-20 days', freightRate: '$1,300-1,900/TEU', handlingCapacity: '1.3M TEU/yr', forwarder: 'Kuehne+Nagel East Africa', forwarderContact: '+254-41-230-1400' },
          ],
          regulations: [
            { authority: 'PPB (Pharmacy & Poisons Board)', requirement: 'Registration of pharmaceutical products', document: 'Product dossier + Free Sale Certificate + GMP certificate + Label samples', processingTime: '12-18 months', notes: 'Kenya is key East Africa pharma hub. PPB is the regulatory authority.' },
          ],
        },
      ],
    },
    {
      id: 'api',
      name: 'Active Pharmaceutical Ingredients (APIs)',
      hsCode: '2933.59',
      value: '$6.8B',
      growth: '+7.2%',
      countries: [
        {
          name: 'USA',
          flag: '🇺🇸',
          value: '$2.4B',
          share: '35.3%',
          growth: '+6.8%',
          status: 'surplus' as const,
          companies: [
            { name: 'Divi\'s Laboratories Ltd (API major)', contact: 'Mr. K. Divakar Shetty (MD)', phone: '+91-40-2373-5522', email: 'exports@divislab.com', website: 'https://divislab.com', address: 'Divi\'s Laboratories Ltd, 576, Minister Road, Secunderabad 500003', certification: ['USFDA', 'EMA', 'PMDA', 'WHO-GMP', 'TGA', 'KFDA'], type: 'manufacturer' },
            { name: 'Aurobindo Pharma Ltd (API)', contact: 'Mr. M. S. K. Murthy (GM Exports)', phone: '+91-40-6672-5000', email: 'export@aurobindo.com', website: 'https://aurobindo.com', address: 'Aurobindo Pharma Campus, Turkapally Village, Hyderabad 500051', certification: ['USFDA', 'EDQM', 'PMDA', 'WHO-GMP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of New York/New Jersey', location: 'Newark, NJ', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$2,200-3,200/TEU', handlingCapacity: '7.5M TEU/yr', forwarder: 'MedLog India', forwarderContact: '+91-22-6641-9900' },
          ],
          regulations: [
            { authority: 'USFDA', requirement: 'Drug Master File (DMF) filing', document: 'DMF Type II with detailed manufacturing process + quality control data', processingTime: '12-24 months', notes: 'API must be USFDA-approved. DMF filed before ANDA submission.' },
          ],
        },
        {
          name: 'Germany',
          flag: '🇩🇪',
          value: '$1.2B',
          share: '17.6%',
          growth: '+8.4%',
          status: 'surplus' as const,
          companies: [
            { name: 'BASF India (API exports from India)', contact: 'Mr. Anupam S. Choudhary', phone: '+91-22-6645-4000', email: 'india@basf.com', website: 'https://basf.com/in', address: 'The Capital, B Wing, G-Block, Bandra Kurla Complex, Mumbai', certification: ['USFDA', 'CEP/EDQM', 'ISO 9001'], type: 'manufacturer' },
            { name: 'Strides Pharma Science', contact: 'Mr. R. Anantha Narayana (Director)', phone: '+91-80-6784-0400', email: 'info@strides.com', website: 'https://strides.com', address: 'Strides House, Bilekahalli, Bannerghatta Road, Bangalore 560076', certification: ['USFDA', 'EMA', 'WHO-GMP', 'ANVISA', 'TGA'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Hamburg', location: 'Hamburg, Germany', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$2,000-3,000/TEU', handlingCapacity: '7.7M TEU/yr', forwarder: 'Hapag-Lloyd AG', forwarderContact: '+49-40-3001-1000' },
          ],
          regulations: [
            { authority: 'EDQM (European Directorate for the Quality of Medicines)', requirement: 'CEP (Certificate of Suitability) for APIs', document: 'COS application with full quality documentation + on-site audit', processingTime: '6-18 months', notes: 'CEP confirms API complies with European Pharmacopoeia. Required for EU marketing authorization.' },
          ],
        },
        {
          name: 'Brazil',
          flag: '🇧🇷',
          value: '$0.9B',
          share: '13.2%',
          growth: '+11.6%',
          status: 'surplus' as const,
          companies: [
            { name: 'Aurobindo Pharma Brazil', contact: 'Mr. Eduardo G. Mendes', phone: '+55-11-3030-8600', email: 'brazil@aurobindo.com', website: 'https://aurobindo.com.br', address: 'Av. Brigadeiro Faria Lima, 4440, 3rd Floor, Sao Paulo, SP', certification: ['ANVISA', 'WHO-GMP'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Santos', location: 'Santos, Sao Paulo, Brazil', type: 'sea' as const, transitTime: '24-32 days', freightRate: '$2,500-3,500/TEU', handlingCapacity: '4.3M TEU/yr', forwarder: 'MSC India', forwarderContact: '+91-22-6647-0000' },
          ],
          regulations: [
            { authority: 'ANVISA', requirement: 'Certificado de Registro de Producto (CPP) + GMP certification', document: 'Product registration dossier in CTD format + GMP inspection report', processingTime: '12-24 months', notes: 'Brazil is large generic market. ANVISA requires local registration even for APIs.' },
          ],
        },
        {
          name: 'Japan',
          flag: '🇯🇵',
          value: '$0.7B',
          share: '10.3%',
          growth: '+5.2%',
          status: 'surplus' as const,
          companies: [
            { name: 'Hikal Limited (API)', contact: 'Mr. Sameer S. K. Singh', phone: '+91-124-456-1300', email: 'info@hikal.com', website: 'https://hikal.com', address: '707-708, G Block, ISHP Centre, Sohna Road, Gurugram 122002', certification: ['USFDA', 'PMDA', 'WHO-GMP', 'ISO 9001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Yokohama', location: 'Yokohama, Japan', type: 'sea' as const, transitTime: '16-22 days', freightRate: '$1,400-2,000/TEU', handlingCapacity: '3.0M TEU/yr', forwarder: 'NYK Line India', forwarderContact: '+91-22-6630-8700' },
          ],
          regulations: [
            { authority: 'PMDA (Pharmaceuticals and Medical Devices Agency)', requirement: 'Drug Master File (DMF) registration', document: 'DMF in Japanese format + quality documentation + stability data', processingTime: '18-30 months', notes: 'Japan has stringent requirements. Local partner often needed.' },
          ],
        },
      ],
    },
    {
      id: 'ayush-products',
      name: 'Ayush Products (Ayurveda, Yoga, Unani, Siddha, Homeopathy)',
      hsCode: '3003.90',
      value: '$1.2B',
      growth: '+26.8%',
      countries: [
        {
          name: 'USA',
          flag: '🇺🇸',
          value: '$420M',
          share: '35.0%',
          growth: '+32.4%',
          status: 'surplus' as const,
          companies: [
            { name: 'Baidyanath (USA Market)', contact: 'Mr. Sanjay B. Shah', phone: '+1-718-224-9600', email: 'us@baidyanath.com', website: 'https://baidyanath.com', address: '72-11 Austin Street, Forest Hills, NY 11375, USA', certification: ['USFDA', 'GMP'], type: 'manufacturer' },
            { name: 'Himalaya Wellness (USA)', contact: 'Mr. K. K. Tulasidharan', phone: '+91-80-4251-3000', email: 'info@himalayausa.com', website: 'https://himalayausa.com', address: '10440 N Central Expressway, Suite 300, Dallas, TX 75231, USA', certification: ['USFDA', 'GMP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Los Angeles', location: 'Los Angeles, CA', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$2,000-3,000/TEU', handlingCapacity: '9.2M TEU/yr', forwarder: 'BLG Logistics India', forwarderContact: '+91-22-6640-8500' },
          ],
          regulations: [
            { authority: 'USFDA', requirement: 'DSHEA (Dietary Supplement Health and Education Act) compliance', document: 'DSHEA notification + COA + labeling compliant with 21 CFR Part 111', processingTime: '6-12 months', notes: 'Ayurvedic products classified as dietary supplements, not drugs. No pre-market approval but registration required.' },
          ],
        },
        {
          name: 'Russia',
          flag: '🇷🇺',
          value: '$280M',
          share: '23.3%',
          growth: '+18.6%',
          status: 'surplus' as const,
          companies: [
            { name: 'Baidyanath (Russia)', contact: 'Mr. Anton K. Voronov', phone: '+7-495-981-0101', email: 'russia@baidyanath.com', website: 'https://baidyanath.com', address: 'Moscow, Russia', certification: ['WHO-GMP', 'Russia MOH'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of St. Petersburg', location: 'St. Petersburg, Russia', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$2,200-3,200/TEU', handlingCapacity: '1.5M TEU/yr', forwarder: 'RIMT Group India', forwarderContact: '+91-22-6651-9900' },
          ],
          regulations: [
            { authority: 'Russian Ministry of Health', requirement: 'State Registration of products', document: 'Product registration dossier + GMP certificate + Certificate of Free Sale', processingTime: '12-24 months', notes: 'Registration with RosZdravnadzor mandatory' },
          ],
        },
      ],
    },
    {
      id: 'surgical-products',
      name: 'Surgical Dressings & Medical Devices',
      hsCode: '3005.90',
      value: '$2.8B',
      growth: '+15.6%',
      countries: [
        {
          name: 'USA',
          flag: '🇺🇸',
          value: '$780M',
          share: '27.9%',
          growth: '+14.2%',
          status: 'surplus' as const,
          companies: [
            { name: 'Johnson & Johnson India (export via India)', contact: 'Mr. Vikrant Bendre (Export Mgr)', phone: '+91-22-6665-8000', email: 'jjiindia@its.jnj.com', website: 'https://jnj.com/in', address: 'J.J. India, L.B. Shastri Road, Mulund West, Mumbai', certification: ['USFDA', 'ISO 13485', 'CE'], type: 'manufacturer' },
            { name: 'Smith & Nephew India', contact: 'Mr. Sanjay K. Ghosh', phone: '+91-124-468-4400', email: 'india@smith-nephew.com', website: 'https://smith-nephew.com/in', address: '10th Floor, Tower C, Vipul Tech Park, Sohna Road, Gurugram', certification: ['USFDA', 'ISO 13485', 'CE'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Los Angeles', location: 'Los Angeles, CA', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$2,000-3,000/TEU', handlingCapacity: '9.2M TEU/yr', forwarder: 'BLG Logistics India', forwarderContact: '+91-22-6640-8500' },
          ],
          regulations: [
            { authority: 'USFDA', requirement: '510(k) Premarket Notification for Class II devices', document: '510(k) submission + performance data + comparison to predicate device', processingTime: '3-6 months', notes: 'Surgical dressings classified as Class I or II. 510(k) required for most.' },
          ],
        },
        {
          name: 'Germany',
          flag: '🇩🇪',
          value: '$420M',
          share: '15.0%',
          growth: '+12.8%',
          status: 'surplus' as const,
          companies: [
            { name: 'B. Braun Medical India (Exports)', contact: 'Mr. Ajay Singh Rajoria', phone: '+91-20-7110-5100', email: 'india.info@bbraun.com', website: 'https://bbraun.com/in', address: 'B. Braun Medical Pvt. Ltd, T-152 MIDC, Bhosari, Pune 411026', certification: ['CE', 'ISO 13485', 'USFDA'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Hamburg', location: 'Hamburg, Germany', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$2,000-3,000/TEU', handlingCapacity: '7.7M TEU/yr', forwarder: 'Hapag-Lloyd AG', forwarderContact: '+49-40-3001-1000' },
          ],
          regulations: [
            { authority: 'MDR (EU Medical Device Regulation)', requirement: 'CE Mark under MDR 2017/745', document: 'Technical file + clinical evaluation + QMS certification + Notified Body audit', processingTime: '6-18 months', notes: 'MDR 2017/745 replaced MDD 93/42/EEC. More stringent requirements.' },
          ],
        },
      ],
    },
    {
      id: 'vaccines',
      name: 'Vaccines & Bio-Pharmaceuticals',
      hsCode: '3002.20',
      value: '$1.6B',
      growth: '+19.2%',
      countries: [
        {
          name: 'South Africa',
          flag: '🇿🇦',
          value: '$380M',
          share: '23.8%',
          growth: '+22.4%',
          status: 'surplus' as const,
          companies: [
            { name: 'Serum Institute of India (World\'s largest vaccine manufacturer)', contact: 'Mr. Adar C. Poonawalla (CEO & Owner)', phone: '+91-20-2660-2340', email: 'info@seruminstitute.com', website: 'https://seruminstitute.com', address: 'S. No. 2526, Off Soli Poonawalla Road, Hadapsar, Pune 411028', certification: ['WHO-Prequalified', 'USFDA', 'EMA', 'ANVISA', 'TGA', 'CEP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Durban', location: 'Durban, South Africa', type: 'sea' as const, transitTime: '14-20 days', freightRate: '$1,500-2,200/TEU', handlingCapacity: '2.5M TEU/yr', forwarder: 'Kuehne+Nagel South Africa', forwarderContact: '+27-31-361-6500' },
          ],
          regulations: [
            { authority: 'SAHPRA (South African Health Products Regulatory Authority)', requirement: 'Medicine Registration with cold chain compliance', document: 'Product registration dossier + GMP certificate + cold chain validation data', processingTime: '12-24 months', notes: 'SAHPRA is stringent. WHO prequalification helps fast-track.' },
          ],
        },
        {
          name: 'UK',
          flag: '🇬🇧',
          value: '$280M',
          share: '17.5%',
          growth: '+16.8%',
          status: 'surplus' as const,
          companies: [
            { name: 'Serum Institute UK Office', contact: 'Mr. David Rutter (Director)', phone: '+44-20-3887-0808', email: 'uk@seruminstitute.com', website: 'https://seruminstitute.com', address: 'Canary Wharf, London E14 5AB', certification: ['MHRA', 'WHO-Prequalified', 'EMA'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Felixstowe', location: 'Suffolk, UK', type: 'sea' as const, transitTime: '18-24 days', freightRate: '$1,800-2,600/TEU', handlingCapacity: '4.5M TEU/yr', forwarder: 'P&O Ferrymasters India', forwarderContact: '+44-1394-372-000' },
          ],
          regulations: [
            { authority: 'MHRA', requirement: 'Manufacturer Authorization (MIA) for vaccines', document: 'MIA import license + GDP certificate + cold chain documentation', processingTime: '6-12 months', notes: 'Vaccines require special cold chain handling and MHRA authorization' },
          ],
        },
      ],
    },
  ],
  associations: [
    { name: 'Pharmaceuticals Export Promotion Council (Pharmexcil)', contact: 'Mr. R. K. Gutpa (Director General)', phone: '+91-40-6613-7000', email: 'info@pharmexcil.com', website: 'https://pharmexcil.com', address: '801, Kakatiya Towers, Saifabad, Hyderabad 500004' },
    { name: 'Indian Drug Manufacturers Association (IDMA)', contact: 'Mr. Daulat Ghosh (President)', phone: '+91-22-2497-4607', email: 'idma@idmaonline.org', website: 'https://idmaonline.org', address: 'Khetan Bhavan, 4th Floor, Room No. 6, 240, Sir J.J. Road, Mumbai 400008' },
    { name: 'Organisation of Pharmaceutical Producers of India (OPPI)', contact: 'Mr. S. S. B. Nair (Secretary General)', phone: '+91-22-6631-8200', email: 'info@oppi.in', website: 'https://oppi.in', address: '606, 6th Floor, Himalaya House, 79, Mahatma Gandhi Road, Mumbai 400001' },
  ],
  govtContacts: [
    { name: 'Central Drugs Standard Control Organization (CDSCO)', contact: 'Drugs Controller General of India (DCGI)', phone: '+91-11-2323-3694', email: 'dci@nic.in', website: 'https://cdsco.gov.in', address: 'CDSCO HQ, FDA Bhavan, Kot Lane, Near Fire Station, Mumbai 400001' },
    { name: 'Pharmacy Council of India (PCI)', contact: 'Dr. S. K. Saraf (President)', phone: '+91-11-2605-9218', email: 'pcindia1968@gmail.com', website: 'https://www.pci.nic.in', address: 'NBCC Centre, 3rd Floor, Plot No. 6, Block B, East Kidwai Nagar, New Delhi 110016' },
    { name: 'Department of Pharmaceuticals (DoP)', contact: 'Dr. S. K. Sahu (Secretary)', phone: '+91-11-2331-3785', email: 'pharma@nic.in', website: 'https://pharma.gov.in', address: 'Shastri Bhawan, C Wing, 3rd Floor, New Delhi 110001' },
    { name: 'National Pharmaceutical Pricing Authority (NPPA)', contact: 'Ms. Ananya Ray (Chairperson)', phone: '+91-11-2658-9844', email: 'nppa@nic.in', website: 'https://nppa.gov.in', address: '5th Floor, YMCA Cultural Building, 1 Jai Singh Road, New Delhi 110011' },
    { name: 'Drugs Control General of India', contact: 'DCGI Helpline', phone: '+91-11-2323-3694', email: 'dci@nic.in', website: 'https://cdsco.gov.in', address: 'FDA Bhavan, Kot Lane, Mumbai 400001' },
  ],
  freightForwarders: [
    { name: 'MedLog India (Specialized Pharma Freight)', contact: 'Mr. Rajesh Nair (Director)', phone: '+91-22-6641-9900', email: 'medlog@medlogindia.com', website: 'https://medlogindia.com', address: '401, 4th Floor, Kailash Corporate Lane, Vikhroli West, Mumbai 400079' },
    { name: 'SAT Healthcare Logistics', contact: 'Mr. Suresh K. Pillai', phone: '+91-22-6630-4500', email: 'pharma@sat-logistics.com', website: 'https://sat-logistics.com', address: 'A-14, Mahape Road, Rabale MIDC, Navi Mumbai 400701' },
    { name: 'Bollore Transport & Logistics India', contact: 'Mr. Ashish Punamiya', phone: '+91-22-6630-1000', email: 'india@ Bollore.com', website: 'https:// Bollore-logistics.com/in', address: 'Bollore House, 3rd Floor, Andheri Kurla Road, Andheri East, Mumbai' },
    { name: 'Kuehne+Nagel Healthcare India', contact: 'Mr. Rajesh Menon', phone: '+91-22-6640-1000', email: 'healthcare.in@kn.com', website: 'https://kuehne-nagel.com/in', address: 'Kuehne+Nagel House, Andheri East, Mumbai' },
  ],
  regulations: [
    { authority: 'USFDA', requirement: 'cGMP (current Good Manufacturing Practice) compliance - 21 CFR Parts 210 & 211', document: 'USFDA inspection + DMF + ANDA (for generics) + Field Alert Reports', processingTime: '6-24 months (inspection + approval)', notes: 'USFDA inspections typically announced. cGMP non-compliance leads to import alert. India is 2nd largest generic supplier to US.' },
    { authority: 'EMA (European Medicines Agency)', requirement: 'CEP (Certificate of Suitability) for APIs + MA (Marketing Authorisation) for formulations', document: 'CTD dossier + GMP certificate + on-site audit by EDQM', processingTime: '12-36 months', notes: 'EMA requires separate EU authorization per country unless centralized.' },
    { authority: 'WHO-Prequalification', requirement: 'WHO prequalification for UN procurement (UNICEF, PAHO)', document: 'Comprehensive dossier + site audit by WHO + stability data + cold chain validation', processingTime: '12-24 months', notes: 'Required for supplying to UNICEF/GAVI/global health programs. Prestigious recognition.' },
    { authority: 'CDSCO (India)', requirement: 'Manufacturing Licence under Schedule M / M11 + Drug License', document: 'Form 25/27 (Manufacturing) + Form 19 (Sale) + GMP compliance report', processingTime: '90-180 days', notes: 'CDSCO is Indian regulatory body. Mandatory for all pharma manufacturing in India.' },
    { authority: 'ANVISA (Brazil)', requirement: 'Certificado de Pharmaceutical Product (CPP) from exporting country + ANVISA registration', document: 'Product registration dossier + GMP inspection report + CPP from India CDSCO', processingTime: '12-24 months', notes: 'Brazil is largest Latin American market. Local partner typically needed.' },
  ],
};


// ─── CHEMICALS EXPORT DRILL-DOWN DATA ───────────────────────────────────────
const chemicalsData = {
  name: 'Chemicals & Specialty Products',
  type: 'export' as const,
  totalValue: '$32.6B',
  totalGrowth: '+8.4%',
  keyMarkets: ['USA', 'China', 'UAE', 'Germany', 'South Korea', 'Brazil', 'Indonesia', 'Vietnam', 'Saudi Arabia', 'Japan'],
  items: [
    {
      id: 'organic-chemicals',
      name: 'Organic Chemicals (Dyes, Intermediates, Specialty Chemicals)',
      hsCode: '2933.59',
      value: '$11.8B',
      growth: '+9.2%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$3.2B', share: '27.1%', growth: '+7.8%', status: 'surplus' as const,
          companies: [
            { name: 'Vinati Organics Ltd', contact: 'Mr. Madhav B. Wagh (CEO)', phone: '+91-22-6697-6100', email: 'info@vinatiorganics.com', website: 'https://vinatiorganics.com', address: 'A-7, MIDC, Mahad 402301, Maharashtra', certification: ['ISO 9001', 'ISO 14001', 'REACH'], type: 'manufacturer' },
            { name: 'Apara Petrochemicals', contact: 'Mr. R. K. Singh (Export Director)', phone: '+91-22-6697-6000', email: 'export@aparachem.com', website: 'https://aparachem.com', address: 'A-12, MIDC, Roha 402109, Maharashtra', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
            { name: 'Gujarat Fluorochemicals Ltd (GFL)', contact: 'Mr. Sachin N. Dave (MD)', phone: '+91-22-6606-5000', email: 'info@gfl.in', website: 'https://gfl.in', address: '14th Floor, GIFT II, GIFT City, Gandhinagar', certification: ['ISO 9001', 'ISO 14001', 'REACH', 'TSCA'], type: 'manufacturer' },
            { name: 'Jaysynth Dyestuff (India)', contact: 'Mr. Jayant M. Shah (MD)', phone: '+91-22-6649-5100', email: 'sales@jaysynth.com', website: 'https://jaysynth.com', address: '301, Hill View Industrial Estate, ST Road, Mumbai 400080', certification: ['ISO 9001', 'ISO 14001', 'REACH'], type: 'manufacturer' },
            { name: 'Kiri Industries (Dyes & Intermediates)', contact: 'Mr. Dhirajkumar R. Bodiwala (CMD)', phone: '+91-22-6109-8000', email: 'sales@kiriindustries.com', website: 'https://kiriindustries.com', address: 'Kiri Industries House, Plot 6, Dheer Charan Soc, Andheri West, Mumbai', certification: ['ISO 9001', 'ISO 14001', 'REACH'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Houston', location: 'Houston, TX, USA', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$2,200-3,200/TEU', handlingCapacity: '8.5M TEU/yr', forwarder: 'Bollore Transport & Logistics India', forwarderContact: '+91-22-6630-1000' },
            { port: 'Port of New York/New Jersey', location: 'Newark, NJ, USA', type: 'sea' as const, transitTime: '24-30 days', freightRate: '$2,400-3,500/TEU', handlingCapacity: '7.5M TEU/yr', forwarder: 'MedLog India', forwarderContact: '+91-22-6641-9900' },
          ],
          regulations: [
            { authority: 'US EPA (Environmental Protection Agency)', requirement: 'TSCA (Toxic Substances Control Act) compliance', document: 'TSCA Section 8(a) Chemical Data Reporting + PMN (Pre-manufacture Notice) if new chemical', processingTime: '90-180 days', notes: 'Chemicals must be listed on TSCA Inventory. REACH does not apply but EPA has similar requirements.' },
            { authority: 'US FDA', requirement: 'Food contact substance notification (if applicable)', document: 'FCN (Food Contact Notification) + FDA food safety evaluation', processingTime: '120-360 days', notes: 'Required for chemicals used in food packaging, utensils, or food processing' },
          ],
        },
        {
          name: 'Germany', flag: '🇩🇪', value: '$2.1B', share: '17.8%', growth: '+6.4%', status: 'surplus' as const,
          companies: [
            { name: 'BASF India (Chemical exports)', contact: 'Mr. Anupam S. Choudhary', phone: '+91-22-6645-4000', email: 'india@basf.com', website: 'https://basf.com/in', address: 'The Capital, Bandra Kurla Complex, Mumbai 400051', certification: ['ISO 9001', 'ISO 14001', 'REACH', 'ISO 50001'], type: 'manufacturer' },
            { name: 'Laxmi Organic Industries (Specialty Chemicals)', contact: 'Mr. Parth S. Gandhi (Director)', phone: '+91-22-6647-7700', email: 'info@laxmiorganic.com', website: 'https://laxmiorganic.com', address: '602, Raheja Chambers, 12 Free Press Journal Road, Mumbai 400021', certification: ['ISO 9001', 'ISO 14001', 'REACH'], type: 'manufacturer' },
            { name: 'SRF Ltd (Specialty Chemicals)', contact: 'Mr. K. K. Nautiyal (President)', phone: '+91-124-272-9100', email: 'info@srfindia.com', website: 'https://srfindia.com', address: 'Block C, Vatika Business Park, Sohna Road, Gurugram 122001', certification: ['ISO 9001', 'ISO 14001', 'REACH', 'IATF 16949'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Rotterdam', location: 'Rotterdam, Netherlands', type: 'sea' as const, transitTime: '20-26 days', freightRate: '$1,800-2,600/TEU', handlingCapacity: '14.5M TEU/yr', forwarder: 'Hapag-Lloyd AG', forwarderContact: '+49-40-3001-1000' },
          ],
          regulations: [
            { authority: 'REACH (Registration, Evaluation, Authorisation of Chemicals)', requirement: 'REACH compliance for all chemicals exported to EU', document: 'REACH registration dossier (IUCLID) + safety data sheet + extended SDS + exposure scenarios', processingTime: '6-36 months', notes: 'All chemicals >1 tonne/year exported to EU must be registered with ECHA. Cost: €50K-€500K per substance. Can use Only Representative.' },
          ],
        },
        {
          name: 'UAE', flag: '🇦🇪', value: '$1.8B', share: '15.3%', growth: '+12.6%', status: 'surplus' as const,
          companies: [
            { name: 'Gulf Petroplus (UAE)', contact: 'Mr. Abdullah Al-Mansoori', phone: '+971-4-321-5000', email: 'info@petroplus.ae', website: 'https://petroplus.ae', address: 'Dubai Chemical City, Jebel Ali, Dubai, UAE', certification: ['ISO 9001', 'ISO 14001'], type: 'buyer' },
            { name: 'Almest Trading (UAE)', contact: 'Mr. Saeed Al-Rashid', phone: '+971-2-677-8800', email: 'sales@almest.ae', website: 'https://almest.ae', address: 'Abu Dhabi Industrial City, Abu Dhabi, UAE', certification: ['ISO 9001'], type: 'dealer' },
          ],
          ports: [
            { port: 'Jebel Ali Port', location: 'Dubai, UAE', type: 'sea' as const, transitTime: '8-12 days', freightRate: '$700-1,100/TEU', handlingCapacity: '14.1M TEU/yr', forwarder: 'DP World Logistics', forwarderContact: '+971-4-808-0808' },
          ],
          regulations: [
            { authority: 'UAE Ministry of Climate Change & Environment', requirement: 'ESMA (Emirates Authority for Standardization & Metrology) compliance', document: 'Product registration + Conformity certificate + SDS in Arabic', processingTime: '30-60 days', notes: 'Chemicals must meet UAE.S 5010 standard. SDS in Arabic required.' },
          ],
        },
        {
          name: 'Brazil', flag: '🇧🇷', value: '$1.2B', share: '10.2%', growth: '+14.8%', status: 'surplus' as const,
          companies: [
            { name: 'Unipar Carbocloro (Brazil)', contact: 'Mr. Eduardo M. Pereira', phone: '+55-11-3049-8700', email: 'export@unipar.com', website: 'https://unipar.com', address: 'Av. Paulista 1234, Sao Paulo, SP, Brazil', certification: ['ISO 9001', 'REACH'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Santos', location: 'Santos, Sao Paulo, Brazil', type: 'sea' as const, transitTime: '24-32 days', freightRate: '$2,500-3,500/TEU', handlingCapacity: '4.3M TEU/yr', forwarder: 'MSC India', forwarderContact: '+91-22-6647-0000' },
          ],
          regulations: [
            { authority: 'ANVISA / IBAMA (Brazil)', requirement: 'Environmental & health registration for chemicals', document: 'Registro de Produto Quimico + Environmental license + SDS in Portuguese', processingTime: '12-24 months', notes: 'Brazil follows GHS system. Local registration needed through Brazilian legal entity.' },
          ],
        },
        {
          name: 'Indonesia', flag: '🇮🇩', value: '$0.8B', share: '6.8%', growth: '+11.2%', status: 'surplus' as const,
          companies: [
            { name: 'PT Justika Sanjaya (Indonesia)', contact: 'Mr. Budi Santoso', phone: '+62-21-898-7000', email: 'info@justika.co.id', website: 'https://justika.co.id', address: 'Jl. Industri Raya 12, Jakarta, Indonesia', certification: ['ISO 9001'], type: 'buyer' },
            { name: 'PT Satyamitra Kemas Lestari (Indonesia)', contact: 'Mr. Hendra Wiyono', phone: '+62-21-556-8000', email: 'sales@satkem.co.id', website: 'https://satkem.co.id', address: 'Jl. Rawa Gelam III, Jakarta', certification: ['ISO 9001', 'ISO 14001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Tanjung Priok', location: 'Jakarta, Indonesia', type: 'sea' as const, transitTime: '10-14 days', freightRate: '$900-1,400/TEU', handlingCapacity: '6.3M TEU/yr', forwarder: 'PIL (Pacific International Lines)', forwarderContact: '+91-22-6630-4400' },
          ],
          regulations: [
            { authority: 'Indonesian FDA (BPOM) / Ministry of Industry', requirement: 'Chemical registration with BPOM or Ministry of Industry', document: 'Chemical registration certificate + SDS + label in Bahasa Indonesia', processingTime: '3-6 months', notes: 'Indonesian FDA classification. GHS-aligned. Import license required.' },
          ],
        },
        {
          name: 'Vietnam', flag: '🇻🇳', value: '$0.7B', share: '5.9%', growth: '+18.6%', status: 'surplus' as const,
          companies: [
            { name: 'Saigon Perfume Joint Stock Company (Vietnam)', contact: 'Mr. Nguyen Van Thanh', phone: '+84-28-3839-5000', email: 'export@saigonperfume.com.vn', website: 'https://saigonperfume.com.vn', address: '92 Pasteur Street, District 1, Ho Chi Minh City', certification: ['ISO 9001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Saigon New Port (Cat Lai)', location: 'Ho Chi Minh City, Vietnam', type: 'sea' as const, transitTime: '6-9 days', freightRate: '$500-800/TEU', handlingCapacity: '4.5M TEU/yr', forwarder: 'Kuehne+Nagel Vietnam', forwarderContact: '+84-28-3824-2000' },
          ],
          regulations: [
            { authority: 'Vietnam Ministry of Industry and Trade (MoIT)', requirement: 'Chemical import license under Decree 113/2017/ND-CP', document: 'Chemical registration + Import license + SDS in Vietnamese', processingTime: '60-120 days', notes: 'Vietnam follows GHS. List of chemicals subject to strict import control.' },
          ],
        },
      ],
    },
    {
      id: 'polymers',
      name: 'Polymers & Plastics (Polyethylene, Polypropylene, PVC, ABS)',
      hsCode: '3901.10',
      value: '$8.4B',
      growth: '+6.8%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$2.6B', share: '31.0%', growth: '+5.2%', status: 'surplus' as const,
          companies: [
            { name: 'Reliance Industries (Polymers Division)', contact: 'Mr. Ishaat Hussain (CFO)', phone: '+91-22-3555-5000', email: 'reliance.polymers@ril.com', website: 'https://ril.com', address: 'Reliance Corporate Park, Thane-Belapur Road, Navi Mumbai 400701', certification: ['ISO 9001', 'ISO 14001', 'ISO 45001', 'IATF 16949'], type: 'manufacturer' },
            { name: 'ONGC Petro Additions (OPA)', contact: 'Mr. S. C. S. R. K. V. V. Satyamurty', phone: '+91-22-2758-2100', email: 'info@opal.co.in', website: 'https://opal.co.in', address: 'OPAL Township, Dahej, Bharuch, Gujarat 392130', certification: ['ISO 9001', 'ISO 14001', 'ISO 50001'], type: 'manufacturer' },
            { name: 'Gail (India) - Polypropylene', contact: 'Mr. Sandip K. Malhotra (Director (Marketing))', phone: '+91-120-244-4500', email: 'mktg@gail.co.in', website: 'https://gailonline.com', address: '16th Floor, GAIL Bhawan, Sector 16A, Noida 201301', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Houston', location: 'Houston, TX', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$2,200-3,200/TEU', handlingCapacity: '8.5M TEU/yr', forwarder: 'COSCO Shipping Lines India', forwarderContact: '+91-22-6631-0000' },
          ],
          regulations: [
            { authority: 'US FDA', requirement: 'Food-grade polymer compliance (21 CFR Part 177)', document: 'FDA food contact notification + extraction test data + composition data', processingTime: '90-180 days', notes: 'Food contact polymers require separate FDA compliance. Must pass extractable tests.' },
            { authority: 'US EPA', requirement: 'TSCA compliance for polymer resin', document: 'TSCA Inventory listing + polymer exemption documentation (if MW >10,000)', processingTime: '30-60 days', notes: 'Polymers with MW >10,000 are generally exempt from TSCA reporting. Check polymer ID.' },
          ],
        },
        {
          name: 'China', flag: '🇨🇳', value: '$2.1B', share: '25.0%', growth: '+8.6%', status: 'deficit' as const,
          companies: [
            { name: 'China National Chemical Corporation (ChemChina)', contact: 'Mr. Hao Xian (Export Manager)', phone: '+86-10-5956-5935', email: 'export@chemchina.com', website: 'https://chemchina.com', address: 'ChemChina Building, 6th Ring Road North, Beijing', certification: ['ISO 9001', 'REACH'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Shanghai Port', location: 'Shanghai, China', type: 'sea' as const, transitTime: '10-14 days', freightRate: '$550-800/TEU', handlingCapacity: '47M TEU/yr', forwarder: 'COSCO Shipping', forwarderContact: '+86-21-3350-8000' },
          ],
          regulations: [
            { authority: 'China Ministry of Ecology & Environment (MEE)', requirement: 'China REACH (MEE Order 12)', document: 'Registration with MEE + Chinese SDS + risk assessment', processingTime: '6-18 months', notes: 'China has its own REACH equivalent. Registration required for >1 tonne/year.' },
          ],
        },
        {
          name: 'Germany', flag: '🇩🇪', value: '$1.1B', share: '13.1%', growth: '+4.2%', status: 'surplus' as const,
          companies: [
            { name: 'BASF India (Polymers)', contact: 'Mr. Anupam S. Choudhary', phone: '+91-22-6645-4000', email: 'india@basf.com', website: 'https://basf.com/in', address: 'The Capital, Bandra Kurla Complex, Mumbai', certification: ['ISO 9001', 'ISO 14001', 'REACH'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Rotterdam', location: 'Rotterdam, Netherlands', type: 'sea' as const, transitTime: '20-26 days', freightRate: '$1,800-2,600/TEU', handlingCapacity: '14.5M TEU/yr', forwarder: 'Hapag-Lloyd AG', forwarderContact: '+49-40-3001-1000' },
          ],
          regulations: [
            { authority: 'REACH', requirement: 'Polymer registration if MW <10,000', document: 'REACH registration + polymer safety data sheet', processingTime: '6-24 months', notes: 'Polymers exempt if avg MW >10,000 Daltons. Low MW polymers require full REACH registration.' },
          ],
        },
        {
          name: 'UAE', flag: '🇦🇪', value: '$0.9B', share: '10.7%', growth: '+10.4%', status: 'surplus' as const,
          companies: [
            { name: 'Borouge (UAE)', contact: 'Mr. Ahmed M. Al Oboodi', phone: '+971-2-603-5000', email: 'sales@borouge.com', website: 'https://borouge.com', address: 'Abu Dhabi Polymers Company, Ruwais, Abu Dhabi, UAE', certification: ['ISO 9001', 'ISO 14001', 'REACH'], type: 'buyer' },
          ],
          ports: [
            { port: 'Jebel Ali Port', location: 'Dubai, UAE', type: 'sea' as const, transitTime: '8-12 days', freightRate: '$700-1,100/TEU', handlingCapacity: '14.1M TEU/yr', forwarder: 'DP World Logistics', forwarderContact: '+971-4-808-0808' },
          ],
          regulations: [
            { authority: 'UAE ESMA', requirement: 'Product conformity for polymers', document: 'Conformity certificate + material safety data sheet', processingTime: '30-60 days', notes: 'Standard conformity assessment. No special polymer regulations.' },
          ],
        },
        {
          name: 'Indonesia', flag: '🇮🇩', value: '$0.6B', share: '7.1%', growth: '+12.8%', status: 'surplus' as const,
          companies: [
            { name: 'PT Chandra Asri Petrochemical', contact: 'Mr. Andre J. W. (President Director)', phone: '+62-21-526-3600', email: 'export@cap.co.id', website: 'https://cap.co.id', address: 'Wisma Kuzi, Jl. P. Jend. Gatot Subroto Kav.1, Jakarta 10220', certification: ['ISO 9001', 'ISO 14001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Tanjung Priok Port', location: 'Jakarta, Indonesia', type: 'sea' as const, transitTime: '10-14 days', freightRate: '$900-1,400/TEU', handlingCapacity: '6.3M TEU/yr', forwarder: 'PIL Indonesia', forwarderContact: '+62-21-898-2000' },
          ],
          regulations: [
            { authority: 'Indonesian FDA', requirement: 'Chemical import compliance', document: 'Import notification + SDS', processingTime: '2-4 months', notes: 'GHS-aligned. Standard import process.' },
          ],
        },
      ],
    },
    {
      id: 'fertilizers',
      name: 'Fertilizers (Urea, DAP, NPK, MOP)',
      hsCode: '3102.10',
      value: '$6.8B',
      growth: '+4.2%',
      countries: [
        {
          name: 'Brazil', flag: '🇧🇷', value: '$2.4B', share: '35.3%', growth: '+3.8%', status: 'surplus' as const,
          companies: [
            { name: 'IFFCO (Indian Farmers Fertiliser Cooperative)', contact: 'Mr. US Awasthi (MD)', phone: '+91-11-4658-1000', email: 'export@iffco.nic.in', website: 'https://iffco.in', address: 'IFFCO Sadahalli, Bangalore 562129', certification: ['ISO 9001', 'ISO 14001', 'ISO 50001'], type: 'manufacturer' },
            { name: 'Coromandel International (Fertilizer Div.)', contact: 'Mr. R. Mukundan (MD)', phone: '+91-40-6815-1000', email: 'info@coromandel.co.in', website: 'https://coromandel.co.in', address: '1-2-10, Sardar Patel Road, Secunderabad 500003', certification: ['ISO 9001', 'ISO 14001', 'ISO 45001'], type: 'manufacturer' },
            { name: 'NFL (National Fertilizers Ltd)', contact: 'Mr. R. K. Sharma (Director (Marketing))', phone: '+91-120-250-3100', email: 'marketing@nfl.co.in', website: 'https://nfl.co.in', address: 'A-1, Sector 24, Noida 201301', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Paranagua', location: 'Paranagua, Parana, Brazil', type: 'sea' as const, transitTime: '26-34 days', freightRate: '$2,800-4,000/TEU', handlingCapacity: '12M tonnes/yr bulk', forwarder: 'Bollore Transport & Logistics India', forwarderContact: '+91-22-6630-1000' },
          ],
          regulations: [
            { authority: 'MAPA (Brazilian Ministry of Agriculture)', requirement: 'Fertilizer registration and quality certification', document: 'Registro Nacional de Fertilizantes e Corretivos Agricolas + COA + quality test reports', processingTime: '12-24 months', notes: 'Brazil is world\'s largest fertilizer importer. IFFCO and Coromandel have established channels.' },
          ],
        },
        {
          name: 'USA', flag: '🇺🇸', value: '$1.2B', share: '17.6%', growth: '+2.8%', status: 'surplus' as const,
          companies: [
            { name: 'Yara International (India)', contact: 'Mr. Sanjeev A. B. (GM)', phone: '+91-11-4600-8200', email: 'india@yara.com', website: 'https://yara.com/in', address: 'G-6, Kailash Colony, New Delhi 110048', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of New Orleans', location: 'New Orleans, LA, USA', type: 'sea' as const, transitTime: '24-32 days', freightRate: '$2,400-3,500/TEU', handlingCapacity: 'Bulk terminal', forwarder: 'NYK Line India', forwarderContact: '+91-22-6630-8700' },
          ],
          regulations: [
            { authority: 'US EPA', requirement: 'Fertilizer registration with state authorities', document: 'State-level fertilizer registration + guaranteed analysis label', processingTime: '2-6 months', notes: 'Fertilizers regulated at state level. Must register in each target state.' },
          ],
        },
        {
          name: 'Indonesia', flag: '🇮🇩', value: '$0.9B', share: '13.2%', growth: '+8.6%', status: 'surplus' as const,
          companies: [
            { name: 'PT Pupuk Sriwidjaja (Pusri)', contact: 'Mr. Bobby Jayakusuma (GM Export)', phone: '+62-711-315-5000', email: 'export@pusri.co.id', website: 'https://pusri.co.id', address: 'Jl. Mayor Zeni ZA, Pangkalan Brandan, South Sumatra', certification: ['ISO 9001', 'ISO 14001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Tanjung Priok', location: 'Jakarta', type: 'sea' as const, transitTime: '10-14 days', freightRate: '$900-1,400/TEU', handlingCapacity: '6.3M TEU/yr', forwarder: 'PIL Indonesia', forwarderContact: '+62-21-898-2000' },
          ],
          regulations: [
            { authority: 'Indonesian Ministry of Agriculture', requirement: 'Fertilizer type registration', document: 'Type registration + import recommendation from Ministry', processingTime: '3-6 months', notes: 'Fertilizer import requires recommendation from Indonesian Ministry of Agriculture.' },
          ],
        },
        {
          name: 'Vietnam', flag: '🇻🇳', value: '$0.7B', share: '10.3%', growth: '+15.2%', status: 'surplus' as const,
          companies: [
            { name: 'Southern Fertilizer JSC (Vietnam)', contact: 'Mr. Pham Van Hung', phone: '+84-28-3757-8000', email: 'export@phanbonphnam.com', website: 'https://phanbonphnam.com.vn', address: 'District 8, Ho Chi Minh City', certification: ['ISO 9001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Saigon New Port (Cat Lai)', location: 'Ho Chi Minh City', type: 'sea' as const, transitTime: '6-9 days', freightRate: '$500-800/TEU', handlingCapacity: '4.5M TEU/yr', forwarder: 'Kuehne+Nagel Vietnam', forwarderContact: '+84-28-3824-2000' },
          ],
          regulations: [
            { authority: 'Vietnam Ministry of Agriculture', requirement: 'Fertilizer registration', document: 'Registration certificate + quality certificate', processingTime: '3-6 months', notes: 'Ministry of Agriculture handles fertilizer registration.' },
          ],
        },
      ],
    },
    {
      id: 'cosmetics',
      name: 'Cosmetics & Personal Care Ingredients',
      hsCode: '3304.99',
      value: '$2.8B',
      growth: '+22.4%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$780M', share: '27.9%', growth: '+24.8%', status: 'surplus' as const,
          companies: [
            { name: 'Hindustan Unilever (HUL)', contact: 'Mr. Rohit Jawa (CEO)', phone: '+91-22-5049-5000', email: 'info@hul.co.in', website: 'https://hul.co.in', address: 'Hindustan Unilever House, 165-166 Backbay Reclamation, Mumbai 400020', certification: ['ISO 9001', 'ISO 22716 (GMP)', 'USFDA'], type: 'manufacturer' },
            { name: 'Colgate-Palmolive India', contact: 'Mr. Prashant Singh (VP)', phone: '+91-124-619-4000', email: 'info@colgate.com', website: 'https://colgateindia.com', address: 'Colgate-Palmolive Campus, Sector 18, Gurugram 122015', certification: ['ISO 9001', 'ISO 22716'], type: 'manufacturer' },
            { name: 'Emami Ltd (Natural Cosmetics)', contact: 'Mr. Mohan Goenka (Vice Chairman)', phone: '+91-33-2287-5150', email: 'export@emamigroup.com', website: 'https://emamiltd.in', address: 'Emami Tower, 687 Anandapur, E.M. Bypass, Kolkata 700107', certification: ['ISO 9001', 'USFDA', 'GMP'], type: 'manufacturer' },
            { name: 'Baidyanath Ayurveda (Natural Personal Care)', contact: 'Mr. Sanjay B. Shah (MD)', phone: '+91-612-222-2222', email: 'info@baidyanath.co.in', website: 'https://baidyanath.co.in', address: 'Baidyanath Bhawan, Patna 800001, Bihar', certification: ['ISO 9001', 'GMP', 'Ayush Certified'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Los Angeles', location: 'Los Angeles, CA', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$2,000-3,000/TEU', handlingCapacity: '9.2M TEU/yr', forwarder: 'Expeditors India', forwarderContact: '+91-22-6764-6400' },
            { port: 'LAX Airport (Air freight)', location: 'Los Angeles, CA', type: 'air' as const, transitTime: '1-2 days', freightRate: '$4.0-6.5/kg', handlingCapacity: 'Air freight', forwarder: 'BLG Logistics India', forwarderContact: '+91-22-6640-8500' },
          ],
          regulations: [
            { authority: 'US FDA (Cosmetics)', requirement: 'FDA Registration & labeling compliance (FD&C Act)', document: 'FDA Facility Registration (Form 2657) + cosmetic ingredient listing + labeling compliant with 21 CFR Part 740', processingTime: '1-3 months', notes: 'India cosmetic ingredients must be listed. No pre-market approval for most cosmetics. Color additives need specific approval.' },
            { authority: 'US FDA', requirement: 'MoCRA (Modernization of Cosmetics Regulation Act 2022)', document: 'Facility registration + FD&C Act compliance + Serious Adverse Event reporting', processingTime: '3-6 months', notes: 'New 2022 law requires facility registration, safety assessments, and adverse event reporting for cosmetics.' },
          ],
        },
        {
          name: 'UAE', flag: '🇦🇪', value: '$420M', share: '15.0%', growth: '+28.6%', status: 'surplus' as const,
          companies: [
            { name: 'Hindustan Unilever - Middle East', contact: 'Mr. Ahmed Al Hashimi', phone: '+971-4-804-9000', email: 'me-info@hul.co.in', website: 'https://hul.co.in', address: 'Jebel Ali Free Zone, Dubai, UAE', certification: ['ISO 9001', 'ISO 22716'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Jebel Ali Port', location: 'Dubai, UAE', type: 'sea' as const, transitTime: '8-12 days', freightRate: '$700-1,100/TEU', handlingCapacity: '14.1M TEU/yr', forwarder: 'DP World Logistics', forwarderContact: '+971-4-808-0808' },
          ],
          regulations: [
            { authority: 'UAE Ministry of Economy / ESMA', requirement: 'Cosmetics marketing authorization', document: 'GSO Form + Certificate of Free Sale + Arabic label + GCC Standard (GSO 1943)', processingTime: '30-90 days', notes: 'UAE follows GCC cosmetics regulation. GSO 1943 is the main standard. Free sale certificate required.' },
          ],
        },
        {
          name: 'South Africa', flag: '🇿🇦', value: '$280M', share: '10.0%', growth: '+32.4%', status: 'surplus' as const,
          companies: [
            { name: 'Soulful Beauty Africa (Distributor)', contact: 'Mr. Teboho M. Nkosi', phone: '+27-11-234-5678', email: 'sales@soulfulbeauty.co.za', website: 'https://soulfulbeauty.co.za', address: 'Sandton, Johannesburg, South Africa', certification: [], type: 'dealer' },
          ],
          ports: [
            { port: 'Port of Durban', location: 'Durban, South Africa', type: 'sea' as const, transitTime: '14-20 days', freightRate: '$1,500-2,200/TEU', handlingCapacity: '2.5M TEU/yr', forwarder: 'Kuehne+Nagel South Africa', forwarderContact: '+27-31-361-6500' },
          ],
          regulations: [
            { authority: 'SAHPRA (South African Health Products Regulatory Authority)', requirement: 'Cosmetics notification', document: 'Notification form + COA + labeling compliant with SAHPRA guidelines', processingTime: '2-4 months', notes: 'Cosmetics require SAHPRA notification. Similar to EU Cosmetics Regulation.' },
          ],
        },
      ],
    },
    {
      id: 'paints',
      name: 'Paints, Varnishes & Printing Inks',
      hsCode: '3208.90',
      value: '$2.4B',
      growth: '+11.6%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$620M', share: '25.8%', growth: '+9.8%', status: 'surplus' as const,
          companies: [
            { name: 'Asian Paints Ltd', contact: 'Mr. Amit S. Choudhary (CEO)', phone: '+91-22-6218-1000', email: 'info@asianpaints.com', website: 'https://asianpaints.com', address: 'Asian Paints House, 6B, Sector 18, Gurugram 122015', certification: ['ISO 9001', 'ISO 14001', 'ISO 45001'], type: 'manufacturer' },
            { name: 'Berger Paints India', contact: 'Mr. Abhijit B. Mazumdar (CFO)', phone: '+91-33-7150-1000', email: 'info@bergerpaints.com', website: 'https://bergerpaints.com', address: 'Berger House, 6B, Sector 18, Vidyavihar (East), Mumbai 400086', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Los Angeles', location: 'Los Angeles, CA', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$2,000-3,000/TEU', handlingCapacity: '9.2M TEU/yr', forwarder: 'Expeditors India', forwarderContact: '+91-22-6764-6400' },
          ],
          regulations: [
            { authority: 'US EPA', requirement: 'VOC (Volatile Organic Compound) regulations', document: 'VOC content documentation + CAA compliance report', processingTime: '1-3 months', notes: 'Architectural coatings must meet VOC limits per 40 CFR Part 59. Different limits per state (CARB vs federal).' },
            { authority: 'US FDA', requirement: 'Food-contact coating compliance (if applicable)', document: 'FDA food contact coating regulation', processingTime: '90-180 days', notes: 'Coatings for food cans and containers need separate FDA compliance.' },
          ],
        },
        {
          name: 'Germany', flag: '🇩🇪', value: '$380M', share: '15.8%', growth: '+7.4%', status: 'surplus' as const,
          companies: [
            { name: 'Kansai Nerolac Paints (India)', contact: 'Mr. Anuj G. Jain (MD)', phone: '+91-22-6218-2000', email: 'info@nerolac.com', website: 'https://nerolac.com', address: 'Nerolac House, 274 D, CST Road, Kalina, Santacruz East, Mumbai 400098', certification: ['ISO 9001', 'ISO 14001', 'ISO 45001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Hamburg', location: 'Hamburg, Germany', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$2,000-3,000/TEU', handlingCapacity: '7.7M TEU/yr', forwarder: 'Hapag-Lloyd AG', forwarderContact: '+49-40-3001-1000' },
          ],
          regulations: [
            { authority: 'EU REACH / CLP', requirement: 'Paint and coating chemical registration', document: 'REACH registration + CLP classification + Safety Data Sheet', processingTime: '6-24 months', notes: 'EU paints must comply with REACH, CLP (Classification, Labelling, Packaging), and VOC Directive 2004/42/EC.' },
          ],
        },
      ],
    },
  ],
  associations: [
    { name: 'Chemicals & Petrochemicals Export Promotion Council (CHEMEXCIL)', contact: 'Mr. R. K. S. Singh (Director)', phone: '+91-22-6636-8300', email: 'chemexcil@chemexcil.com', website: 'https://chemexcil.com', address: '6th Floor, Hotel Samrat Building, 11 K. Dubash Marg, Mumbai 400001' },
    { name: 'Indian Chemical Council (ICC)', contact: 'Mr. Kapil S. Bhat (President)', phone: '+91-22-2204-7935', email: 'icc@indianchemicalcouncil.com', website: 'https://indianchemicalcouncil.com', address: 'B-703, Aristocrat, 149, Maharshi Karve Road, Mumbai 400021' },
    { name: 'Indian Specialty Chemical Manufacturers Association (ISCMA)', contact: 'Mr. Harshvardhan K. Mehta (Secretary)', phone: '+91-22-6611-7700', email: 'info@iscma.in', website: 'https://iscma.in', address: '303, Arcadia Building, 195, Narayan Peth, Pune 411030' },
    { name: 'Plastindia Foundation', contact: 'Mr. Jigar K. Patel (President)', phone: '+91-79-2664-9600', email: 'info@plastindia.org', website: 'https://plastindia.org', address: 'B-2, Ground Floor, Venus Building, Near Vasantkunj, New Delhi 110070' },
  ],
  govtContacts: [
    { name: 'Directorate General of Foreign Trade (DGFT)', contact: 'DGFT Trade Facilitation Helpline', phone: '+91-11-2334-4771', email: 'dgft@nic.in', website: 'https://dgft.gov.in', address: 'Vanijya Bhawan, New Delhi' },
    { name: 'Central Drugs Standard Control Organization (CDSCO) - For cosmetic chemicals', contact: 'Drugs Controller General of India', phone: '+91-11-2323-3694', email: 'dci@nic.in', website: 'https://cdsco.gov.in', address: 'FDA Bhavan, Kot Lane, Mumbai 400001' },
    { name: 'Department of Chemicals & Petrochemicals (Ministry of Chemicals & Fertilizers)', contact: 'Dr. S. K. Sahu (Secretary)', phone: '+91-11-2331-3785', email: 'chem@nic.in', website: 'https://chemicals.gov.in', address: 'Shastri Bhawan, New Delhi 110001' },
    { name: 'Bureau of Indian Standards (BIS) - Chemical Department', contact: 'Head, Chemical Department BIS', phone: '+91-11-2323-3082', email: 'std11@bis.gov.in', website: 'https://bis.gov.in', address: 'Manak Bhavan, 9 Bahadur Shah Zafar Marg, New Delhi 110002' },
    { name: 'Pollution Control Boards (State-wise)', contact: 'State Pollution Control Board', phone: '+91-11-2230-7000', email: 'info@spcb.gov.in', website: 'https://cpcb.gov.in', address: 'Central Pollution Control Board, Parivesh Bhawan, Delhi' },
  ],
  freightForwarders: [
    { name: 'BLG Logistics India (Chemical Specialist)', contact: 'Mr. S. K. Ghosh (Head Chemicals)', phone: '+91-22-6640-8500', email: 'india.blg@blg-logistics.com', website: 'https://blg-logistics.com/in', address: 'BLG House, Andheri East, Mumbai' },
    { name: 'GEODIS India', contact: 'Mr. Rajesh Kumar (VP)', phone: '+91-22-6225-9900', email: 'in.osd@geodis.com', website: 'https://geodis.com/in', address: 'GEODIS India, Andheri East, Mumbai' },
    { name: 'C.H. Robinson India', contact: 'Mr. Manish Agrawal (MD)', phone: '+91-22-6671-2000', email: 'india@chrobinson.com', website: 'https://chrobinson.com/in', address: 'C.H. Robinson India, Mumbai' },
    { name: 'Agility Logistics India', contact: 'Mr. G. K. Nanda (GM)', phone: '+91-22-6640-3000', email: 'india@agility.com', website: 'https://agility.com/in', address: 'Agility House, Andheri East, Mumbai' },
  ],
  regulations: [
    { authority: 'DGFT', requirement: 'Chemical exports under Open General License (OGL)', document: 'IEC mandatory + DGFT IEC code + no separate export license for most chemicals', processingTime: '7-14 days', notes: 'Most chemicals under OGL - free export. Some restricted chemicals need separate permission from DGFT.' },
    { authority: 'BIS (Bureau of Indian Standards)', requirement: 'BIS standards for industrial chemicals and paints', document: 'BIS Standard Mark (ISI) + testing from BIS approved lab', processingTime: '3-6 months', notes: 'IS marking mandatory for certain industrial chemicals. Solvents, acids, and industrial chemicals may need BIS compliance.' },
    { authority: 'CPCB / SPCB (Pollution Control)', requirement: 'Consent to Operate (CTO) under Water & Air Acts', document: 'Consent application + environmental impact assessment + pollution control systems', processingTime: '90-180 days', notes: 'Chemical manufacturing requires Consent to Establish and Consent to Operate from State Pollution Control Board.' },
    { authority: 'REACH (for EU exports)', requirement: 'REACH registration for all chemicals exported to EU >1 tonne/year', document: 'Registration with ECHA + Safety Data Sheet + Extended SDS + Exposure scenarios', processingTime: '6-36 months', notes: 'Can use Only Representative (OR) - Indian company or EU-based entity acting on behalf of non-EU manufacturer.' },
    { authority: 'TSCA (for US exports)', requirement: 'TSCA compliance for chemical substances', document: 'TSCA Inventory listing + Section 8(a) Chemical Data Reporting + PMN if new chemical', processingTime: '90-180 days', notes: 'Verify chemical is on TSCA Inventory. New chemicals need Pre-Manufacture Notice (PMN) 90 days before manufacture.' },
    { authority: 'GHS Implementation India', requirement: 'GHS (Globally Harmonized System) compliance for classification & labeling', document: 'GHS-compliant SDS + Label with hazard pictograms + signal word + hazard statements', processingTime: 'Ongoing', notes: 'India adopted GHS 5th revised edition. All workplaces using chemicals must have GHS-compliant SDS and labels.' },
  ],
};


// ─── TEXTILES & APPAREL EXPORT DRILL-DOWN DATA ───────────────────────────────
const textilesData = {
  name: 'Textiles & Apparel',
  type: 'export' as const,
  totalValue: '$42.8B',
  totalGrowth: '+6.8%',
  keyMarkets: ['USA', 'UAE', 'UK', 'Germany', 'Bangladesh', 'France', 'Italy', 'Spain', 'Canada', 'Netherlands'],
  items: [
    {
      id: 'cotton-yarn',
      name: 'Cotton Yarn & Fabrics',
      hsCode: '5201.00',
      value: '$12.4B',
      growth: '+4.2%',
      countries: [
        {
          name: 'Bangladesh', flag: '🇧🇩', value: '$3.8B', share: '30.6%', growth: '+3.8%', status: 'surplus' as const,
          companies: [
            { name: 'Bangladesh Cotton Association', contact: 'Mr. Shahiduzzaman (President)', phone: '+880-2-712-3456', email: 'info@bcanbd.com', website: 'https://bcanbd.com', address: 'Bangabandhu Road, Narayanganj, Bangladesh', certification: ['ISO 9001'], type: 'association' },
            { name: 'DBD Textiles (Bangladesh)', contact: 'Mr. Fazle H. Sarker (MD)', phone: '+880-2-887-0500', email: 'sales@dbdtextiles.com', website: 'https://dbdtextiles.com', address: 'Konabari, Gazipur, Dhaka, Bangladesh', certification: ['ISO 9001', 'ISO 14001', 'GOTS', 'OEKO-TEX'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Chattogram', location: 'Chattogram, Bangladesh', type: 'sea' as const, transitTime: '2-3 days', freightRate: '$200-400/TEU', handlingCapacity: '2.8M TEU/yr', forwarder: 'MGI Logistics Bangladesh', forwarderContact: '+880-2-988-0100' },
          ],
          regulations: [
            { authority: 'Bangladesh Textile Ministry', requirement: 'Export permit for raw cotton and yarn', document: 'Export certificate + quality grade certificate + phytosanitary certificate', processingTime: '7-14 days', notes: 'Bangladesh is major importer of Indian cotton yarn for its RMG industry.' },
          ],
        },
        {
          name: 'UAE', flag: '🇦🇪', value: '$2.2B', share: '17.7%', growth: '+8.4%', status: 'surplus' as const,
          companies: [
            { name: 'Al Qasimi Textile (UAE)', contact: 'Mr. Sultan Al Qasimi', phone: '+971-6-742-8800', email: 'info@alqasimitextile.ae', website: 'https://alqasimitextile.ae', address: 'Sharjah Industrial Area, UAE', certification: ['ISO 9001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Jebel Ali Port', location: 'Dubai, UAE', type: 'sea' as const, transitTime: '6-9 days', freightRate: '$400-700/TEU', handlingCapacity: '14.1M TEU/yr', forwarder: 'DP World Logistics', forwarderContact: '+971-4-808-0808' },
          ],
          regulations: [],
        },
        {
          name: 'USA', flag: '🇺🇸', value: '$1.8B', share: '14.5%', growth: '+2.4%', status: 'surplus' as const,
          companies: [
            { name: 'American Cotton Council', contact: 'Mr. James E. Mitchell (Executive Director)', phone: '+1-202-331-7485', email: 'info@cotton.org', website: 'https://cotton.org', address: '1521 New Hampshire Ave NW, Washington DC 20036, USA', certification: [], type: 'association' },
          ],
          ports: [
            { port: 'Port of Los Angeles', location: 'Los Angeles, CA', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$1,800-2,800/TEU', handlingCapacity: '9.2M TEU/yr', forwarder: 'COSCO Shipping Lines India', forwarderContact: '+91-22-6631-0000' },
          ],
          regulations: [
            { authority: 'US CBP (Customs & Border Protection)', requirement: 'Cotton product import entry and classification', document: 'Entry summary + commercial invoice + PCCA (Pima Cotton Control Act) compliance if applicable', processingTime: '3-7 days', notes: 'Cotton yarn classified under HTS 5201-5207. No tariff quota for most cotton.' },
          ],
        },
        {
          name: 'Germany', flag: '🇩🇪', value: '$1.4B', share: '11.3%', growth: '+5.2%', status: 'surplus' as const,
          companies: [
            { name: 'Adidas India (Textile buyer)', contact: 'Mr. Bjorn G. (Sourcing Director)', phone: '+91-124-454-4000', email: 'india.sourcing@adidas.com', website: 'https://adidas.com/in', address: 'DLF Building No. 5, DLF Phase III, Gurugram', certification: ['ISO 9001', 'GOTS', 'WRAP'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Hamburg', location: 'Hamburg, Germany', type: 'sea' as const, transitTime: '20-26 days', freightRate: '$1,600-2,400/TEU', handlingCapacity: '7.7M TEU/yr', forwarder: 'Hapag-Lloyd AG', forwarderContact: '+49-40-3001-1000' },
          ],
          regulations: [
            { authority: 'EU REACH', requirement: 'Chemical restrictions on textiles (azo dyes, flame retardants)', document: 'REACH SVHC testing + GOTS certification if organic', processingTime: '1-3 months', notes: 'EU restricts azo dyes, phthalates, and heavy metals in textiles. GOTS certification recommended.' },
          ],
        },
      ],
    },
    {
      id: 'rmg',
      name: 'Ready-Made Garments (RMG) & Apparel',
      hsCode: '6101.00',
      value: '$16.8B',
      growth: '+8.6%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$4.2B', share: '25.0%', growth: '+6.4%', status: 'surplus' as const,
          companies: [
            { name: 'Shahi Exports (World largest garment manufacturer)', contact: 'Mr. Varun V. Machiraju (CEO)', phone: '+91-80-6780-6000', email: 'info@shahiexports.com', website: 'https://shahiexports.com', address: 'Shahi Exports Campus, Bommanahalli, Bangalore 560068', certification: ['ISO 9001', 'ISO 14001', 'WRAP', 'OEKO-TEX', 'GOTS', 'SA8000'], type: 'manufacturer' },
            { name: 'Gap India (Sourcing)', contact: 'Mr. Sundar Rajan (Head of Production)', phone: '+91-22-6648-0000', email: 'sourcing@gap.com', website: 'https://gap.com/in', address: 'Bandra Kurla Complex, Mumbai', certification: ['WRAP', 'ISO 9001', 'OEKO-TEX'], type: 'buyer' },
            { name: 'Raymond (Apparel Div.)', contact: 'Mr. Uday Singh (CEO)', phone: '+91-22-6123-6000', email: 'info@raymond.in', website: 'https://raymond.in', address: 'Narayana Hrudayalaya Road, Thane 400601', certification: ['ISO 9001', 'ISO 14001', 'WRAP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Port of Los Angeles', location: 'Los Angeles, CA', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$1,800-2,800/TEU', handlingCapacity: '9.2M TEU/yr', forwarder: 'Expeditors India', forwarderContact: '+91-22-6764-6400' },
          ],
          regulations: [
            { authority: 'US CBP', requirement: 'Textile import entry with HTS classification and country of origin', document: 'Entry summary + visa from exporting country + country of origin declaration', processingTime: '3-7 days', notes: 'Garments need proper visa/quota allocation from exporting country. India has textile visa agreements with USA.' },
            { authority: 'US FDA', requirement: 'Labeling requirements for apparel (fiber content, care instructions)', document: '16 CFR Part 303 (Textile Fiber Products Identification Act) + 16 CFR Part 423 (Care Labeling)', processingTime: '1-2 months', notes: 'Fiber content and care labels mandatory in English. Language requirements for other countries.' },
          ],
        },
        {
          name: 'UK', flag: '🇬🇧', value: '$2.6B', share: '15.5%', growth: '+9.8%', status: 'surplus' as const,
          companies: [
            { name: 'UK Fashion and Textile Association (UKFT)', contact: 'Ms. Amanda R. Stuart (CEO)', phone: '+44-20-7544-0580', email: 'info@ukft.org', website: 'https://ukft.org', address: '242-254 Cambridge Heath Road, London E2 9DA', certification: [], type: 'association' },
            { name: 'Marks & Spencer (India sourcing)', contact: 'Mr. Ashish Chakraborty (Head of Sourcing India)', phone: '+91-124-489-2000', email: 'india@marksandspencer.com', website: 'https://marksandspencer.com/in', address: 'M&S India, Gurugram', certification: ['ISO 9001', 'WRAP', 'OEKO-TEX'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Felixstowe', location: 'Suffolk, UK', type: 'sea' as const, transitTime: '18-24 days', freightRate: '$1,600-2,400/TEU', handlingCapacity: '4.5M TEU/yr', forwarder: 'P&O Ferrymasters India', forwarderContact: '+91-22-6647-8800' },
          ],
          regulations: [
            { authority: 'UK Government (Business & Trade)', requirement: 'UK Textile Import Regulations - UKCA marking', document: 'UKCA declaration of conformity + fiber composition + care labels in English', processingTime: '1-2 months', notes: 'Post-Brexit, UK uses UKCA marking instead of CE. Textile labeling with fiber content mandatory.' },
          ],
        },
        {
          name: 'Germany', flag: '🇩🇪', value: '$2.1B', share: '12.5%', growth: '+7.2%', status: 'surplus' as const,
          companies: [
            { name: 'Hugo Boss India', contact: 'Mr. Rajendra K. (Director)', phone: '+91-124-412-8000', email: 'india@hugoboss.com', website: 'https://hugoboss.com/in', address: 'Golf Course Road, Gurugram', certification: ['ISO 9001', 'OEKO-TEX', 'GOTS'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Hamburg', location: 'Hamburg, Germany', type: 'sea' as const, transitTime: '20-26 days', freightRate: '$1,600-2,400/TEU', handlingCapacity: '7.7M TEU/yr', forwarder: 'Hapag-Lloyd AG', forwarderContact: '+49-40-3001-1000' },
          ],
          regulations: [
            { authority: 'EU (CE Marking)', requirement: 'Textile CE marking and chemical restrictions', document: 'CE Declaration of Conformity + REACH SVHC test reports + OEKO-TEX certification', processingTime: '2-4 months', notes: 'EU Textile Regulation 1007/2011 requires fiber labeling. REACH restricts hazardous chemicals.' },
          ],
        },
        {
          name: 'UAE', flag: '🇦🇪', value: '$1.8B', share: '10.7%', growth: '+12.4%', status: 'surplus' as const,
          companies: [
            { name: 'Landmark Group (UAE) - Beanstalk India', contact: 'Mr. Rajesh G. (GM Sourcing)', phone: '+971-4-308-4000', email: 'sourcing@landmarkgroup.com', website: 'https://landmarkgroup.com', address: 'Dubai, UAE', certification: ['ISO 9001', 'WRAP'], type: 'buyer' },
          ],
          ports: [
            { port: 'Jebel Ali Port', location: 'Dubai, UAE', type: 'sea' as const, transitTime: '6-9 days', freightRate: '$400-700/TEU', handlingCapacity: '14.1M TEU/yr', forwarder: 'DP World Logistics', forwarderContact: '+971-4-808-0808' },
          ],
          regulations: [
            { authority: 'UAE Ministry of Economy', requirement: 'Product conformity for apparel', document: 'GSO conformity + Arabic labels + size marking', processingTime: '2-4 weeks', notes: 'GCC standard GSO 1943 for textile labeling. Arabic required on labels.' },
          ],
        },
      ],
    },
    {
      id: 'carpets',
      name: 'Carpets, Rugs & Handicraft Textiles',
      hsCode: '5701.00',
      value: '$2.8B',
      growth: '+11.2%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$840M', share: '30.0%', growth: '+14.8%', status: 'surplus' as const,
          companies: [
            { name: 'Export Promotion Council for Handicrafts (EPCH)', contact: 'Mr. Lalit K. Jha (Executive Director)', phone: '+91-11-4608-2100', email: 'info@epch.in', website: 'https://epch.in', address: 'Hole 18, Nehru Place, New Delhi 110019', certification: [], type: 'association' },
          ],
          ports: [
            { port: 'Port of Los Angeles', location: 'Los Angeles, CA', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$1,800-2,800/TEU', handlingCapacity: '9.2M TEU/yr', forwarder: 'Expeditors India', forwarderContact: '+91-22-6764-6400' },
          ],
          regulations: [],
        },
        {
          name: 'Germany', flag: '🇩🇪', value: '$420M', share: '15.0%', growth: '+9.6%', status: 'surplus' as const,
          companies: [
            { name: 'German Carpet Importers Association', contact: 'Mr. Klaus-Dieter F. (Chairman)', phone: '+49-40-3260-5800', email: 'info@zvei-teppiche.de', website: 'https://zvei.org', address: 'Stresemannallee 19, 60596 Frankfurt, Germany', certification: [], type: 'association' },
          ],
          ports: [
            { port: 'Port of Hamburg', location: 'Hamburg, Germany', type: 'sea' as const, transitTime: '20-26 days', freightRate: '$1,600-2,400/TEU', handlingCapacity: '7.7M TEU/yr', forwarder: 'Hapag-Lloyd AG', forwarderContact: '+49-40-3001-1000' },
          ],
          regulations: [],
        },
      ],
    },
  ],
  associations: [
    { name: 'Apparel Export Promotion Council (AEPC)', contact: 'Mr. C. B. R. Rao (Executive Director)', phone: '+91-11-2640-6200', email: 'info@aepcindia.com', website: 'https://aepcindia.com', address: 'AEPCH House, Plot No. 3, Okhla Industrial Estate, Phase III, New Delhi 110020' },
    { name: 'Cotton Export Promotion Council (TEXPROCIL)', contact: 'Mr. K. N. Choudhary (Secretary)', phone: '+91-22-6692-7700', email: 'info@texprocil.org', website: 'https://texprocil.org', address: '601-602, Walton House, 132, Garden Road, Mumbai 400001' },
    { name: 'Export Promotion Council for Handicrafts (EPCH)', contact: 'Mr. Lalit K. Jha (Executive Director)', phone: '+91-11-4608-2100', email: 'info@epch.in', website: 'https://epch.in', address: 'Hole 18, Nehru Place, New Delhi 110019' },
    { name: 'Synthetic & Rayon Textiles Export Promotion Council (SRTEPC)', contact: 'Mr. G. K. S. Pillai (Director)', phone: '+91-22-2660-1400', email: 'info@srtepcil.com', website: 'https://srtepcil.com', address: '302, Tancred Building, 27, Cawasji Street, Near Parsi Gymkhana, Mumbai 400001' },
  ],
  govtContacts: [
    { name: 'Directorate General of Foreign Trade (DGFT) - Textiles', contact: 'Additional DGFT Textiles Division', phone: '+91-11-2334-4771', email: 'dgft@nic.in', website: 'https://dgft.gov.in', address: 'Vanijya Bhawan, New Delhi' },
    { name: 'Office of the Textile Commissioner (Min. of Textiles)', contact: 'Textile Commissioner', phone: '+91-22-6652-7600', email: 'texcom@nic.in', website: 'https://texcom.nic.in', address: 'B-2, 2nd Floor, Rajendra Place, New Delhi 110008' },
    { name: 'Bureau of Indian Standards (Textile Dept)', contact: 'Head, Textile Dept BIS', phone: '+91-11-2323-3082', email: 'std12@bis.gov.in', website: 'https://bis.gov.in', address: 'Manak Bhavan, 9 Bahadur Shah Zafar Marg, New Delhi 110002' },
  ],
  freightForwarders: [
    { name: 'Expeditors India (Garment specialist)', contact: 'Mr. Rajesh Menon', phone: '+91-22-6764-6400', email: 'in.ops@expeditors.com', website: 'https://expeditors.com/india', address: 'Unit 1, 3rd Floor, Zenith Building, Andheri Kurla Road, Mumbai' },
    { name: 'Nirvana Logistics India (Apparel freight)', contact: 'Mr. Ashutosh G. (VP)', phone: '+91-22-6640-7000', email: 'india@ nirvanalog.com', website: 'https://nirvanalog.com', address: 'Nirvana House, Andheri East, Mumbai' },
  ],
  regulations: [
    { authority: 'DGFT / Ministry of Textiles', requirement: 'Export of textiles under OGL - Textile Export-Import Policy', document: 'IEC mandatory + EPCG authorization (if capital goods imported) + APEDA if agro-textiles', processingTime: '7-14 days', notes: 'Textiles under OGL for most items. DEPB scheme replaced by RoDTEP. Rebate of State & Centre embedded taxes.' },
    { authority: 'BIS (Textile Standards)', requirement: 'Mandatory BIS standards for textile products', document: 'IS marking for designated textile products (bed sheets, towels, fabrics)', processingTime: '2-4 months', notes: 'IS 1903, IS 1913, IS 2785 - quality standards for different textile categories.' },
    { authority: 'GOTS / OEKO-TEX Certification', requirement: 'Organic and sustainable textile certification', document: 'GOTS certification (for organic cotton) + OEKO-TEX Standard 100', processingTime: '3-6 months', notes: 'Growing demand for GOTS/OEKO-TEX certified textiles in EU and US markets. Premium pricing for certified products.' },
  ],
};


// ─── AGRICULTURE & SPICES EXPORT DRILL-DOWN DATA ─────────────────────────────
const agricultureData = {
  name: 'Agriculture, Spices & Marine Products',
  type: 'export' as const,
  totalValue: '$38.4B',
  totalGrowth: '+9.8%',
  keyMarkets: ['USA', 'Bangladesh', 'UAE', 'Saudi Arabia', 'Vietnam', 'Indonesia', 'Nepal', 'Nigeria', 'UK', 'Malaysia'],
  items: [
    {
      id: 'basmati-rice',
      name: 'Basmati Rice',
      hsCode: '1006.30',
      value: '$5.8B',
      growth: '+16.4%',
      countries: [
        {
          name: 'Saudi Arabia', flag: '🇸🇦', value: '$1.6B', share: '27.6%', growth: '+14.2%', status: 'surplus' as const,
          companies: [
            { name: 'India Gate Foods (KRBL Ltd)', contact: 'Mr. Vinod K. (Executive Director)', phone: '+91-11-4184-7700', email: 'info@indiagatefoods.com', website: 'https://indiagatefoods.com', address: 'D-164, Prithla Road, Dudhola, Palwal, Haryana 121102', certification: ['ISO 9001', 'ISO 14001', 'FSSC 22000', 'BRCGS', 'HACCP'], type: 'manufacturer' },
            { name: 'Leyerbas Rice (Satnam Overseas)', contact: 'Mr. Jagdip Singh (MD)', phone: '+91-11-2710-2300', email: 'info@leyerbas.com', website: 'https://leyerbas.com', address: '209, Ansal Building, Dr. Mukherjee Nagar, Delhi 110009', certification: ['ISO 9001', 'ISO 14001', 'BRCGS'], type: 'manufacturer' },
            { name: 'Daawat Foods (LT Foods)', contact: 'Mr. Ashwani K. R. (President)', phone: '+91-11-4949-5300', email: 'info@daawat.com', website: 'https://daawat.com', address: 'Mughalsarai Railway Station Road, Kashiram Katra, Varanasi 232101', certification: ['ISO 9001', 'ISO 22000', 'BRCGS', 'HACCP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Jeddah Islamic Port', location: 'Jeddah, Saudi Arabia', type: 'sea' as const, transitTime: '10-14 days', freightRate: '$600-1,000/TEU', handlingCapacity: '4.2M TEU/yr', forwarder: 'Maersk Line India', forwarderContact: '+91-22-6634-9000' },
          ],
          regulations: [
            { authority: 'Saudi FDA (SFDA)', requirement: 'Food import registration and conformity assessment', document: 'SFDA registration + COA + halal certificate + IFS (International Featured Standards) food', processingTime: '60-120 days', notes: 'Saudi Arabia requires halal certification from recognized body. SFDA food regulations mandatory.' },
          ],
        },
        {
          name: 'UAE', flag: '🇦🇪', value: '$1.2B', share: '20.7%', growth: '+18.4%', status: 'surplus' as const,
          companies: [
            { name: 'Al Ghurair Foods (UAE)', contact: 'Mr. Saeed Al Ghurair (CEO)', phone: '+971-4-308-6000', email: 'info@alghuraifoods.com', website: 'https://alghuraifoods.com', address: 'Al Ghurair Centre, Deira, Dubai, UAE', certification: ['ISO 22000', 'HACCP'], type: 'buyer' },
          ],
          ports: [
            { port: 'Jebel Ali Port', location: 'Dubai, UAE', type: 'sea' as const, transitTime: '6-9 days', freightRate: '$400-700/TEU', handlingCapacity: '14.1M TEU/yr', forwarder: 'DP World Logistics', forwarderContact: '+971-4-808-0808' },
          ],
          regulations: [
            { authority: 'UAE MOCCAE (Ministry of Climate Change & Environment)', requirement: 'Food import permit + halal certification', document: 'Food import permit + halal certificate + COA + lab test reports', processingTime: '30-90 days', notes: 'UAE requires MOCCAE food import permit. Halal certification mandatory for all food products.' },
          ],
        },
        {
          name: 'Iran', flag: '🇮🇷', value: '$0.9B', share: '15.5%', growth: '+22.6%', status: 'surplus' as const,
          companies: [
            { name: 'Golestan Rice (Iran)', contact: 'Mr. Hossein A. (Import Manager)', phone: '+98-21-8890-1234', email: 'info@golestan.ir', website: 'https://golestan.ir', address: 'Tehran, Iran', certification: ['ISO 9001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Bandar Abbas', location: 'Bandar Abbas, Iran', type: 'sea' as const, transitTime: '8-12 days', freightRate: '$500-800/TEU', handlingCapacity: '2.4M TEU/yr', forwarder: 'HDS Lines India', forwarderContact: '+91-22-6630-2000' },
          ],
          regulations: [
            { authority: 'Iran Ministry of Health (IMO)', requirement: 'Food import license', document: 'Import license + COA + halal certificate + Iranian standards compliance', processingTime: '3-6 months', notes: 'Iran has strict import requirements. Due to sanctions, payment through third country often needed.' },
          ],
        },
        {
          name: 'USA', flag: '🇺🇸', value: '$480M', share: '8.3%', growth: '+12.8%', status: 'surplus' as const,
          companies: [
            { name: 'Amazon Foods (Amazon India)', contact: 'Mr. Vikram S. (VP)', phone: '+91-20-6601-2000', email: 'foods-india@amazon.com', website: 'https://amazon.in', address: 'Amazon India, Bangalore', certification: ['FSSAI', 'ISO 22000'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Los Angeles', location: 'Los Angeles, CA', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$1,400-2,200/TEU', handlingCapacity: '9.2M TEU/yr', forwarder: 'COSCO Shipping Lines India', forwarderContact: '+91-22-6631-0000' },
          ],
          regulations: [
            { authority: 'US FDA', requirement: 'Food facility registration and FSVP (Foreign Supplier Verification Program)', document: 'FDA Food Facility Registration + FSVP importer + COA + IFSI audit', processingTime: '30-90 days', notes: 'Under FSMA, US importers must verify foreign suppliers meet US standards. Rice must meet FDA safety standards.' },
          ],
        },
      ],
    },
    {
      id: 'sp-chilli',
      name: 'Chilli (Red, Green, Paprika)',
      hsCode: '0904.21',
      value: '$3.4B',
      growth: '+16.8%',
      countries: [
        {
          name: 'China', flag: '🇨🇳', value: '$1.4B', share: '41.2%', growth: '+22.4%', status: 'surplus' as const,
          companies: [
            { name: 'Chilli Import Hub (Guangzhou)', contact: 'Mr. Li Wei', phone: '+86-20-8888-1234', email: 'chilli@chinatrade.cn', address: 'Guangzhou, China', certification: ['ISO 9001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Guangzhou Port', location: 'Guangzhou, China', type: 'sea' as const, transitTime: '6-8 days', freightRate: '$400-600/TEU', handlingCapacity: '18M TEU/yr', forwarder: 'COSCO Shipping', forwarderContact: '+86-20-8888-0000' },
          ],
          regulations: [
            { authority: 'GACC China', requirement: 'Food import inspection and quarantine', document: 'GACC registration + phytosanitary certificate + COA', processingTime: '30-60 days', notes: 'China requires GACC registration for food imports. Chilli must meet ASTA color and purity standards.' },
          ],
        },
        {
          name: 'Thailand', flag: '🇹🇭', value: '$480M', share: '14.1%', growth: '+18.2%', status: 'surplus' as const,
          companies: [
            { name: 'Thai Chilli Market (Bangkok)', contact: 'Mr. Somchai P.', phone: '+66-2-888-1234', email: 'trade@thaichilli.co.th', address: 'Bangkok, Thailand', certification: ['ISO 22000'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Laem Chabang', location: 'Chonburi, Thailand', type: 'sea' as const, transitTime: '5-7 days', freightRate: '$350-550/TEU', handlingCapacity: '8M TEU/yr', forwarder: 'Maersk Thailand', forwarderContact: '+66-2-888-0000' },
          ],
          regulations: [
            { authority: 'Thai FDA', requirement: 'Food import registration', document: 'Thai FDA registration + COA + lab test', processingTime: '30-90 days', notes: 'Thailand requires FDA registration for chilli imports.' },
          ],
        },
        {
          name: 'Bangladesh', flag: '🇧🇩', value: '$380M', share: '11.2%', growth: '+14.6%', status: 'surplus' as const,
          companies: [
            { name: 'Bangladesh Spice Traders Association', contact: 'Mr. Rahim Khan', phone: '+880-2-888-5678', email: 'info@bangladeshtrade.com', address: 'Dhaka, Bangladesh', certification: [], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Chattogram', location: 'Chattogram, Bangladesh', type: 'sea' as const, transitTime: '2-3 days', freightRate: '$100-200/TEU', handlingCapacity: '2.8M TEU/yr', forwarder: 'Bangladesh Shipping', forwarderContact: '+880-2-888-0000' },
          ],
          regulations: [
            { authority: 'Bangladesh Ministry of Food', requirement: 'Spice import license', document: 'Import license + COA + quality certificate', processingTime: '14-30 days', notes: 'Bangladesh is a major buyer of Indian chilli. Low tariff under SAARC.' },
          ],
        },
        {
          name: 'USA', flag: '🇺🇸', value: '$280M', share: '8.2%', growth: '+12.4%', status: 'surplus' as const,
          companies: [
            { name: 'AAPC India - US Division', contact: 'Mr. S. K. Dey (Director)', phone: '+91-44-2658-3100', email: 'usa@aapcspices.com', website: 'https://aapcspices.com', address: 'Spice Park, Chennai 600092', certification: ['ISO 22000', 'HACCP', 'FSSAI'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Cochin Port', location: 'Cochin, Kerala', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$1,400-2,200/TEU', handlingCapacity: '1.0M TEU/yr', forwarder: 'Kuehne+Nagel India', forwarderContact: '+91-484-270-2500' },
          ],
          regulations: [
            { authority: 'US FDA', requirement: 'FSMA compliance for chilli imports', document: 'FDA registration + FSVP + pathogen testing', processingTime: '30-90 days', notes: 'Must be free from Salmonella. Capsaicin levels regulated.' },
          ],
        },
      ],
    },
    {
      id: 'sp-turmeric',
      name: 'Turmeric (Alleppey, Erode)',
      hsCode: '0910.30',
      value: '$2.8B',
      growth: '+22.4%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$780M', share: '27.9%', growth: '+28.4%', status: 'surplus' as const,
          companies: [
            { name: 'AAPC India - Turmeric Division', contact: 'Mr. R. Venkatesh', phone: '+91-422-234-2100', email: 'turmeric@indianspicehouse.com', website: 'https://indianspicehouse.com', address: 'Coimbatore 641104', certification: ['ISO 22000', 'FSSC 22000', 'HACCP', 'FSSAI'], type: 'manufacturer' },
            { name: 'Sakthi Masala - Turmeric Exports', contact: 'Mr. S. Murugesan', phone: '+91-4294-225 600', email: 'turmeric@sakthimasala.com', website: 'https://sakthimasala.com', address: 'Erode, Tamil Nadu 638001', certification: ['ISO 9001', 'FSSAI', 'HACCP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Cochin Port', location: 'Cochin, Kerala', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$1,400-2,200/TEU', handlingCapacity: '1.0M TEU/yr', forwarder: 'Kuehne+Nagel India', forwarderContact: '+91-484-270-2500' },
          ],
          regulations: [
            { authority: 'US FDA', requirement: 'Curcumin content testing and FSMA compliance', document: 'FDA registration + COA + curcumin testing + heavy metal test', processingTime: '30-90 days', notes: 'Must meet 3% curcumin minimum. Lead chromate testing mandatory.' },
          ],
        },
        {
          name: 'Japan', flag: '🇯🇵', value: '$420M', share: '15.0%', growth: '+18.6%', status: 'surplus' as const,
          companies: [
            { name: 'Nihon Spice Imports (Japan)', contact: 'Mr. Tanaka Hiroshi', phone: '+81-3-5568-1234', email: 'turmeric@nihonseafood.jp', website: 'https://nihonseafood.jp', address: 'Tokyo, Japan', certification: ['JAS', 'ISO 22000'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Yokohama', location: 'Yokohama, Japan', type: 'sea' as const, transitTime: '16-22 days', freightRate: '$1,200-1,800/TEU', handlingCapacity: '3.0M TEU/yr', forwarder: 'NYK Line India', forwarderContact: '+91-22-6630-8700' },
          ],
          regulations: [
            { authority: 'MAFF Japan', requirement: 'Food import standards for turmeric', document: 'MAFF approval + COA + JAS certification', processingTime: '60-120 days', notes: 'Japan prefers Alleppey variety with high curcumin content.' },
          ],
        },
        {
          name: 'UAE', flag: '🇦🇪', value: '$320M', share: '11.4%', growth: '+24.2%', status: 'surplus' as const,
          companies: [
            { name: 'Gulf Spice Trading (Dubai)', contact: 'Mr. Ahmed Al M.', phone: '+971-4-337-8800', email: 'turmeric@gulfspice.ae', address: 'Dubai, UAE', certification: ['ISO 22000', 'HACCP'], type: 'buyer' },
          ],
          ports: [
            { port: 'Jebel Ali Port', location: 'Dubai, UAE', type: 'sea' as const, transitTime: '6-9 days', freightRate: '$400-700/TEU', handlingCapacity: '14.1M TEU/yr', forwarder: 'DP World Logistics', forwarderContact: '+971-4-808-0808' },
          ],
          regulations: [
            { authority: 'UAE MOCCAE', requirement: 'Halal certification and food import permit', document: 'Halal certificate + food import permit + COA', processingTime: '30-90 days', notes: 'UAE market prefers Erode turmeric with bright yellow color.' },
          ],
        },
        {
          name: 'Iran', flag: '🇮🇷', value: '$280M', share: '10.0%', growth: '+20.8%', status: 'surplus' as const,
          companies: [
            { name: 'Iran Food Trading Co.', contact: 'Mr. Hossein K.', phone: '+98-21-8890-4567', email: 'turmeric@iranfood.ir', address: 'Tehran, Iran', certification: ['ISO 9001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Bandar Abbas', location: 'Bandar Abbas, Iran', type: 'sea' as const, transitTime: '8-12 days', freightRate: '$500-800/TEU', handlingCapacity: '2.4M TEU/yr', forwarder: 'HDS Lines India', forwarderContact: '+91-22-6630-2000' },
          ],
          regulations: [
            { authority: 'Iran Ministry of Health', requirement: 'Food import license', document: 'Import license + COA + Iranian standards', processingTime: '3-6 months', notes: 'Iran prefers bulk turmeric fingers, not powder.' },
          ],
        },
      ],
    },
    {
      id: 'sp-cumin',
      name: 'Cumin Seeds (Jeera)',
      hsCode: '0909.21',
      value: '$2.2B',
      growth: '+18.2%',
      countries: [
        {
          name: 'China', flag: '🇨🇳', value: '$680M', share: '30.9%', growth: '+22.4%', status: 'surplus' as const,
          companies: [
            { name: 'China Cumin Import Alliance', contact: 'Mr. Wang Cheng', phone: '+86-10-8888-9999', email: 'cumin@chinatrade.cn', address: 'Beijing, China', certification: ['ISO 9001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Shanghai Port', location: 'Shanghai, China', type: 'sea' as const, transitTime: '10-14 days', freightRate: '$550-800/TEU', handlingCapacity: '47M TEU/yr', forwarder: 'COSCO Shipping', forwarderContact: '+86-21-3350-8000' },
          ],
          regulations: [
            { authority: 'GACC China', requirement: 'Food import inspection', document: 'GACC registration + COA + pesticide残留 test', processingTime: '30-60 days', notes: 'Must meet EU standards for pesticide residues. Machine-cleaned preferred.' },
          ],
        },
        {
          name: 'UAE', flag: '🇦🇪', value: '$420M', share: '19.1%', growth: '+16.8%', status: 'surplus' as const,
          companies: [
            { name: 'Al Dhabi Spices (Dubai)', contact: 'Mr. Khalid Al M.', phone: '+971-4-337-5500', email: 'cumin@abdividspices.ae', address: 'Dubai, UAE', certification: ['ISO 22000', 'HACCP'], type: 'buyer' },
          ],
          ports: [
            { port: 'Jebel Ali Port', location: 'Dubai, UAE', type: 'sea' as const, transitTime: '6-9 days', freightRate: '$400-700/TEU', handlingCapacity: '14.1M TEU/yr', forwarder: 'DP World Logistics', forwarderContact: '+971-4-808-0808' },
          ],
          regulations: [
            { authority: 'UAE MOCCAE', requirement: 'Food import permit + halal', document: 'Food import permit + halal + COA', processingTime: '30-90 days', notes: 'UAE is major re-export hub for cumin to Middle East and Africa.' },
          ],
        },
        {
          name: 'USA', flag: '🇺🇸', value: '$380M', share: '17.3%', growth: '+14.2%', status: 'surplus' as const,
          companies: [
            { name: 'Mohan Kumar & Co. - Cumin Division', contact: 'Mr. V. K. Mohan Kumar', phone: '+91-484-274-4800', email: 'cumin@mohankumar.com', website: 'https://mohankumar.com', address: 'Perumbavoor, Kerala 683542', certification: ['FSSAI', 'ISO 9001', 'HACCP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Cochin Port', location: 'Cochin, Kerala', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$1,400-2,200/TEU', handlingCapacity: '1.0M TEU/yr', forwarder: 'Maersk India', forwarderContact: '+91-484-270-0100' },
          ],
          regulations: [
            { authority: 'US FDA', requirement: 'FSMA compliance - pathogen and pesticide testing', document: 'FDA registration + FSVP + testing reports', processingTime: '30-90 days', notes: 'Machine-cleaned (EC grade) cumin commands premium. 95% purity minimum.' },
          ],
        },
        {
          name: 'Germany', flag: '🇩🇪', value: '$280M', share: '12.7%', growth: '+12.6%', status: 'surplus' as const,
          companies: [
            { name: 'Euro Spice Trading GmbH', contact: 'Mr. Klaus Mueller', phone: '+49-40-888-1234', email: 'cumin@eurospice.de', address: 'Hamburg, Germany', certification: ['ISO 22000', 'FSSC 22000'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Hamburg', location: 'Hamburg, Germany', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$2,000-3,000/TEU', handlingCapacity: '7.7M TEU/yr', forwarder: 'Hapag-Lloyd AG', forwarderContact: '+49-40-3001-1000' },
          ],
          regulations: [
            { authority: 'EU Regulations', requirement: 'REACH compliance and EU food safety standards', document: 'REACH + COA + pesticide test + heavy metal test', processingTime: '60-120 days', notes: 'EU has strict pesticide limits. Euro grade cumin must be 99% pure.' },
          ],
        },
      ],
    },
    {
      id: 'sp-coriander',
      name: 'Coriander Seeds',
      hsCode: '0909.21',
      value: '$1.4B',
      growth: '+8.4%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$320M', share: '22.9%', growth: '+10.4%', status: 'surplus' as const,
          companies: [
            { name: 'Indian Spice House - Coriander Division', contact: 'Mr. R. Venkatesh', phone: '+91-422-234-2100', email: 'coriander@indianspicehouse.com', address: 'Coimbatore 641104', certification: ['ISO 22000', 'FSSC 22000'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Cochin Port', location: 'Cochin, Kerala', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$1,400-2,200/TEU', handlingCapacity: '1.0M TEU/yr', forwarder: 'Kuehne+Nagel India', forwarderContact: '+91-484-270-2500' },
          ],
          regulations: [
            { authority: 'US FDA', requirement: 'FSMA compliance', document: 'FDA registration + FSVP + COA', processingTime: '30-90 days', notes: 'Coriander used in food processing and spice blends.' },
          ],
        },
        {
          name: 'Germany', flag: '🇩🇪', value: '$240M', share: '17.1%', growth: '+8.2%', status: 'surplus' as const,
          companies: [
            { name: 'Gewurzhaus GmbH (Germany)', contact: 'Mr. Hans Schmidt', phone: '+49-89-888-1234', email: 'coriander@gewurzhaus.de', address: 'Munich, Germany', certification: ['ISO 22000'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Hamburg', location: 'Hamburg, Germany', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$2,000-3,000/TEU', handlingCapacity: '7.7M TEU/yr', forwarder: 'Hapag-Lloyd AG', forwarderContact: '+49-40-3001-1000' },
          ],
          regulations: [
            { authority: 'EU Regulations', requirement: 'Food safety compliance', document: 'COA + pesticide test', processingTime: '60-120 days', notes: 'Premium quality required for European market.' },
          ],
        },
      ],
    },
    {
      id: 'sp-cardamom',
      name: 'Green Cardamom (Alleppy Extra)',
      hsCode: '0908.21',
      value: '$0.8B',
      growth: '+12.6%',
      countries: [
        {
          name: 'Saudi Arabia', flag: '🇸🇦', value: '$240M', share: '30.0%', growth: '+14.2%', status: 'surplus' as const,
          companies: [
            { name: 'Kerala Cardamom Growers Association', contact: 'Mr. James Zachariah', phone: '+91-487-232-1234', email: 'cardamom@kcga.in', address: 'Kottayam, Kerala 686001', certification: ['ISO 9001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Cochin Port', location: 'Cochin, Kerala', type: 'sea' as const, transitTime: '18-24 days', freightRate: '$1,200-1,800/TEU', handlingCapacity: '1.0M TEU/yr', forwarder: 'Maersk India', forwarderContact: '+91-484-270-0100' },
          ],
          regulations: [
            { authority: 'Saudi FDA', requirement: 'Food import registration', document: 'SFDA registration + COA', processingTime: '60-120 days', notes: 'Saudi Arabia is the largest market for Indian green cardamom. Premium grades preferred.' },
          ],
        },
        {
          name: 'UAE', flag: '🇦🇪', value: '$180M', share: '22.5%', growth: '+16.8%', status: 'surplus' as const,
          companies: [
            { name: 'Dubai Spice Market', contact: 'Mr. Rashid Al M.', phone: '+971-4-337-6600', email: 'cardamom@dubaispice.ae', address: 'Dubai, UAE', certification: ['ISO 22000'], type: 'buyer' },
          ],
          ports: [
            { port: 'Jebel Ali Port', location: 'Dubai, UAE', type: 'sea' as const, transitTime: '6-9 days', freightRate: '$400-700/TEU', handlingCapacity: '14.1M TEU/yr', forwarder: 'DP World Logistics', forwarderContact: '+971-4-808-0808' },
          ],
          regulations: [
            { authority: 'UAE MOCCAE', requirement: 'Food import permit', document: 'Food import permit + COA', processingTime: '30-90 days', notes: 'UAE re-exports to GCC countries.' },
          ],
        },
      ],
    },
    {
      id: 'sp-ginger',
      name: 'Ginger (Dry, Fresh, Powder)',
      hsCode: '0910.11',
      value: '$0.6B',
      growth: '+10.4%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$180M', share: '30.0%', growth: '+12.4%', status: 'surplus' as const,
          companies: [
            { name: 'Kerala Spices & Oils Export - Ginger Division', contact: 'Mr. P. Gopinathan', phone: '+91-481-258-1234', email: 'ginger@keralaspices.in', address: 'Kottayam, Kerala 686001', certification: ['FSSAI', 'ISO 22000', 'HACCP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Cochin Port', location: 'Cochin, Kerala', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$1,400-2,200/TEU', handlingCapacity: '1.0M TEU/yr', forwarder: 'Kuehne+Nagel India', forwarderContact: '+91-484-270-2500' },
          ],
          regulations: [
            { authority: 'US FDA', requirement: 'FSMA compliance - pesticide and microbial testing', document: 'FDA registration + FSVP + testing', processingTime: '30-90 days', notes: 'Ginger used in food, beverages, and supplements. Organic ginger growing.' },
          ],
        },
        {
          name: 'Germany', flag: '🇩🇪', value: '$120M', share: '20.0%', growth: '+8.6%', status: 'surplus' as const,
          companies: [
            { name: 'Naturprodukt GmbH (Germany)', contact: 'Ms. Anna Schmidt', phone: '+49-40-888-5678', email: 'ginger@naturprodukt.de', address: 'Hamburg, Germany', certification: ['ISO 22000', 'EU Organic'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Hamburg', location: 'Hamburg, Germany', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$2,000-3,000/TEU', handlingCapacity: '7.7M TEU/yr', forwarder: 'Hapag-Lloyd AG', forwarderContact: '+49-40-3001-1000' },
          ],
          regulations: [
            { authority: 'EU Regulations', requirement: 'Organic certification and food safety', document: 'EU Organic cert + COA + pesticide test', processingTime: '60-120 days', notes: 'Germany prefers organic ginger for health food market.' },
          ],
        },
      ],
    },
    {
      id: 'sp-sesame',
      name: 'Sesame Seeds (White, Black)',
      hsCode: '1207.40',
      value: '$0.8B',
      growth: '+14.8%',
      countries: [
        {
          name: 'China', flag: '🇨🇳', value: '$280M', share: '35.0%', growth: '+18.4%', status: 'surplus' as const,
          companies: [
            { name: 'Porbandar Sesame Exporters - China Division', contact: 'Mr. C. J. Patel', phone: '+91-286-222-1234', email: 'sesame@porbandarexports.in', address: 'Porbandar, Gujarat 360575', certification: ['ISO 9001', 'FSSAI'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Mundra Port', location: 'Kutch, Gujarat', type: 'sea' as const, transitTime: '14-18 days', freightRate: '$600-900/TEU', handlingCapacity: '4M TEU/yr', forwarder: 'DP World India', forwarderContact: '+91-2836-270-000' },
          ],
          regulations: [
            { authority: 'GACC China', requirement: 'Food import inspection', document: 'GACC registration + COA + purity test', processingTime: '30-60 days', notes: 'China imports both hulled and natural sesame. 99.9% purity required.' },
          ],
        },
        {
          name: 'Japan', flag: '🇯🇵', value: '$180M', share: '22.5%', growth: '+12.2%', status: 'surplus' as const,
          companies: [
            { name: 'Japan Sesame Importers Association', contact: 'Mr. Suzuki Takeshi', phone: '+81-3-5568-9999', email: 'sesame@japanimports.jp', address: 'Tokyo, Japan', certification: ['JAS', 'ISO 22000'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Yokohama', location: 'Yokohama, Japan', type: 'sea' as const, transitTime: '16-22 days', freightRate: '$1,200-1,800/TEU', handlingCapacity: '3.0M TEU/yr', forwarder: 'NYK Line India', forwarderContact: '+91-22-6630-8700' },
          ],
          regulations: [
            { authority: 'MAFF Japan', requirement: 'Food import standards', document: 'MAFF approval + COA + pesticide test', processingTime: '60-120 days', notes: 'Japan prefers white sesame for confectionery and tahini. High oleoresin content required.' },
          ],
        },
      ],
    },
    {
      id: 'marine-products',
      name: 'Marine Products (Shrimp, Fish, Frozen Seafood)',
      hsCode: '0306.00',
      value: '$8.4B',
      growth: '+18.2%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$820M', share: '19.5%', growth: '+16.4%', status: 'surplus' as const,
          companies: [
            { name: 'AAPC India (All India Spices Fed. - Member: Sakthi Sugandha)', contact: 'Mr. S. K. Dey (Director)', phone: '+91-44-2658-3100', email: 'info@aapcspices.com', website: 'https://aapcspices.com', address: 'Spice Park, Virugambakkam, Chennai 600092', certification: ['ISO 22000', 'HACCP', 'FSSAI', 'ISO 9001'], type: 'manufacturer' },
            { name: 'Indian Spice House (Venkatesh Group)', contact: 'Mr. R. Venkatesh (MD)', phone: '+91-422-234-2100', email: 'export@indianspicehouse.com', website: 'https://indianspicehouse.com', address: 'Post Box No. 1, Karamadai, Coimbatore 641104', certification: ['ISO 9001', 'ISO 22000', 'FSSC 22000', 'HACCP'], type: 'manufacturer' },
            { name: 'Mohan Kumar & Co. (Spice Exporters)', contact: 'Mr. V. K. Mohan Kumar', phone: '+91-484-274-4800', email: 'info@mohankumar.com', website: 'https://mohankumar.com', address: 'Perumbavoor, Ernakulam, Kerala 683542', certification: ['FSSAI', 'ISO 9001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Cochin Port (Spice export hub)', location: 'Cochin, Kerala', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$1,400-2,200/TEU', handlingCapacity: '1.0M TEU/yr', forwarder: 'Kuehne+Nagel India', forwarderContact: '+91-484-270-2500' },
          ],
          regulations: [
            { authority: 'US FDA', requirement: 'Spice import standards under FSMA', document: 'FDA Food Facility Registration + FSVP + pathogen testing (Salmonella, E. coli) + COA', processingTime: '30-90 days', notes: 'FSMA requires pathogen testing for spices. Salmonella zero tolerance. Irradiation may be required for certain spices.' },
            { authority: 'USDA APHIS', requirement: 'Phytosanitary certificate for spices', document: 'APHIS import permit + phytosanitary certificate from APEDA', processingTime: '14-30 days', notes: 'Some spices require APHIS import permit. Must be free from quarantine pests.' },
          ],
        },
        {
          name: 'Bangladesh', flag: '🇧🇩', value: '$640M', share: '15.2%', growth: '+18.2%', status: 'surplus' as const,
          companies: [
            { name: 'Spice Board of India - Bangladesh Liaison', contact: 'Mr. M. K. H. Khan (Spice Board Rep)', phone: '+880-2-988-7654', email: 'bangladesh@indianspices.com', website: 'https://indianspices.com', address: 'Gulshan, Dhaka, Bangladesh', certification: [], type: 'association' },
          ],
          ports: [
            { port: 'Port of Chattogram', location: 'Chattogram, Bangladesh', type: 'sea' as const, transitTime: '2-3 days', freightRate: '$150-300/TEU', handlingCapacity: '2.8M TEU/yr', forwarder: 'MGI Logistics Bangladesh', forwarderContact: '+880-2-988-0100' },
          ],
          regulations: [
            { authority: 'Bangladesh Ministry of Food', requirement: 'Spice import license and quality certification', document: 'Import license + COA + SGS inspection certificate', processingTime: '14-30 days', notes: 'Bangladesh relies heavily on Indian spices. Low tariff under SAARC agreement.' },
          ],
        },
        {
          name: 'UAE', flag: '🇦🇪', value: '$560M', share: '13.3%', growth: '+22.6%', status: 'surplus' as const,
          companies: [
            { name: 'Al Malakut Foods (UAE)', contact: 'Mr. Tariq Al Malakut', phone: '+971-4-337-5500', email: 'info@al-malakut.ae', website: 'https://al-malakut.ae', address: 'Al Malakut Tower, Deira, Dubai, UAE', certification: ['ISO 22000', 'HACCP'], type: 'buyer' },
          ],
          ports: [
            { port: 'Jebel Ali Port', location: 'Dubai, UAE', type: 'sea' as const, transitTime: '6-9 days', freightRate: '$400-700/TEU', handlingCapacity: '14.1M TEU/yr', forwarder: 'DP World Logistics', forwarderContact: '+971-4-808-0808' },
          ],
          regulations: [],
        },
        {
          name: 'Vietnam', flag: '🇻🇳', value: '$420M', share: '10.0%', growth: '+28.4%', status: 'surplus' as const,
          companies: [
            { name: 'Viet Thai Food Joint Stock Co (Vietnam)', contact: 'Mr. Nguyen Van D.', phone: '+84-28-3896-2345', email: 'export@vietafood.vn', website: 'https://vietafood.vn', address: 'Ho Chi Minh City', certification: ['ISO 9001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Saigon New Port (Cat Lai)', location: 'Ho Chi Minh City', type: 'sea' as const, transitTime: '6-9 days', freightRate: '$300-500/TEU', handlingCapacity: '4.5M TEU/yr', forwarder: 'Kuehne+Nagel Vietnam', forwarderContact: '+84-28-3824-2000' },
          ],
          regulations: [
            { authority: 'Vietnam FDA', requirement: 'Food import registration', document: 'Food import registration + COA + lab tests', processingTime: '60-120 days', notes: 'Vietnam FDA classifies spices as food products requiring registration.' },
          ],
        },
      ],
    },
    {
      id: 'marine-products',
      name: 'Marine Products (Shrimp, Fish, Frozen Seafood)',
      hsCode: '0306.00',
      value: '$8.4B',
      growth: '+18.2%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$2.6B', share: '31.0%', growth: '+22.4%', status: 'surplus' as const,
          companies: [
            { name: 'Marine Products Export Development Authority (MPEDA)', contact: 'Mr. K. S. S. Pillai (Secretary)', phone: '+91-484-231-1000', email: 'info@mpeda.nic.in', website: 'https://mpeda.nic.in', address: 'MPEDA House, Panampilly Avenue, Cochin 682036', certification: [], type: 'association' },
            { name: 'The Waterbase Limited (Shrimp hatchery & feed)', contact: 'Mr. N. S. K. Kumar (MD)', phone: '+91-8623-249-100', email: 'info@waterbase.net', website: 'https://waterbase.net', address: 'Nellore, Andhra Pradesh 524001', certification: ['ISO 9001', 'HACCP', 'BRCGS'], type: 'manufacturer' },
            { name: 'A.P. Marine Products Export Development Corp.', contact: 'Mr. P. S. R. Murthy (Director)', phone: '+91-891-279-0700', email: 'info@apmpeda.com', website: 'https://apmpeda.com', address: 'D. No. 48-9-10, LIC Building, Rajendra Nagar, Visakhapatnam 530016', certification: ['HACCP', 'ISO 9001'], type: 'association' },
          ],
          ports: [
            { port: 'Cochin Port (Primary seafood export)', location: 'Cochin, Kerala', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$1,800-2,800/TEU (reefer)', handlingCapacity: '1.0M TEU/yr', forwarder: 'Maersk Reefer India', forwarderContact: '+91-484-270-0100' },
            { port: 'Chennai Port', location: 'Chennai, Tamil Nadu', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$1,600-2,400/TEU', handlingCapacity: '1.5M TEU/yr', forwarder: 'Kuehne+Nagel India', forwarderContact: '+91-44-2524-1700' },
          ],
          regulations: [
            { authority: 'US FDA', requirement: 'Seafood HACCP and FSMA requirements', document: 'HACCP plan + FDA facility registration + lot-by-lot COA + pathogen testing + EU eligibility if applicable', processingTime: '30-90 days', notes: 'FDA mandate HACCP for seafood. Species must be identified. Drug residue testing for farmed shrimp. Eco-certification (ASC/BAP) increasingly required.' },
            { authority: 'NOAA Fisheries', requirement: 'Seafood import program compliance', document: 'NOAA Shipper ID + mandatory NOAA destination codes + country of origin marking', processingTime: '14-30 days', notes: 'All seafood imports must comply with NOAA seafood import program - especially for species identification and anti-dumping duty compliance.' },
          ],
        },
        {
          name: 'Japan', flag: '🇯🇵', value: '$1.4B', share: '16.7%', growth: '+12.8%', status: 'surplus' as const,
          companies: [
            { name: 'Nihon Seafood Imports (Japan)', contact: 'Mr. Tanaka Hiroshi (GM)', phone: '+81-3-5568-1234', email: 'imports@nihonseafood.jp', website: 'https://nihonseafood.jp', address: 'Tokyo, Japan', certification: ['JAS', 'ISO 22000'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Tokyo', location: 'Tokyo, Japan', type: 'sea' as const, transitTime: '16-22 days', freightRate: '$1,200-1,800/TEU (reefer)', handlingCapacity: '4.8M TEU/yr', forwarder: 'NYK Line India', forwarderContact: '+91-22-6630-8700' },
          ],
          regulations: [
            { authority: 'MAFF Japan (Ministry of Agriculture, Forestry & Fisheries)', requirement: 'Aquaculture product import standards', document: 'MAFF import approval + veterinary certificate + antibiotic residue testing + JAS certification for some products', processingTime: '60-120 days', notes: 'Japan has very stringent standards. Antibiotic residue (e.g. chloramphenicol, furazolidone) zero tolerance. VHP (Voluntary Inspection Certificate) recommended.' },
          ],
        },
        {
          name: 'EU', flag: '🇪🇺', value: '$1.1B', share: '13.1%', growth: '+14.2%', status: 'surplus' as const,
          companies: [
            { name: 'Thai Union Group (Europe Office)', contact: 'Mr. Jan S. (EU Director)', phone: '+44-20-7946-0900', email: 'europe@thaiunion.com', website: 'https://thaiunion.com', address: 'London, UK', certification: ['ISO 22000', 'BRCGS', 'ASC'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Rotterdam', location: 'Rotterdam, Netherlands', type: 'sea' as const, transitTime: '20-26 days', freightRate: '$1,800-2,800/TEU (reefer)', handlingCapacity: '14.5M TEU/yr', forwarder: 'Hapag-Lloyd AG', forwarderContact: '+49-40-3001-1000' },
          ],
          regulations: [
            { authority: 'EU DG SANTE (EU Seafood Regulations)', requirement: 'EU seafood import requirements - Regulation (EC) No 853/2004', document: 'Health certificate from Indian Competent Authority + HACCP certification + EU-approved establishment listing + IUU fishing declaration', processingTime: '60-180 days', notes: 'EU has very strict standards. Establishments must be EU-approved. India exports cooked/frozen shrimp and tuna loins primarily. IUU regulation compliance mandatory.' },
          ],
        },
        {
          name: 'China', flag: '🇨🇳', value: '$840M', share: '10.0%', growth: '+28.6%', status: 'surplus' as const,
          companies: [
            { name: 'Zhejiang Ocean Family (China)', contact: 'Mr. Wang J. (Import Director)', phone: '+86-571-8888-2345', email: 'ocean-family@china-imports.cn', website: 'https://zhejiangocean.cn', address: 'Zhoushan, Zhejiang, China', certification: ['ISO 22000'], type: 'buyer' },
          ],
          ports: [
            { port: 'Shanghai Port', location: 'Shanghai', type: 'sea' as const, transitTime: '8-12 days', freightRate: '$800-1,200/TEU (reefer)', handlingCapacity: '47M TEU/yr', forwarder: 'COSCO Shipping', forwarderContact: '+86-21-3350-8000' },
          ],
          regulations: [
            { authority: 'GACC (General Administration of Customs China)', requirement: 'Seafood import registration and inspection', document: 'GACC registration + Health certificate + Inspection certificate + cold chain compliance', processingTime: '60-120 days', notes: 'China GACC requires foreign establishments to be registered. COVID-related testing sometimes required for packaging.' },
          ],
        },
      ],
    },
  ],
  associations: [
    { name: 'Spices Board India (Ministry of Commerce)', contact: 'Dr. R. M. Gangadharan (Chairman)', phone: '+91-484-231-1974', email: 'charman@indianspices.com', website: 'https://indianspices.com', address: 'Sugandha Bhavan, Cochin 682014, Kerala' },
    { name: 'Marine Products Export Development Authority (MPEDA)', contact: 'Mr. K. S. S. Pillai (Secretary)', phone: '+91-484-231-1000', email: 'info@mpeda.nic.in', website: 'https://mpeda.nic.in', address: 'MPEDA House, Panampilly Avenue, Cochin 682036, Kerala' },
    { name: 'Rice Exporters Association of India (REAI)', contact: 'Mr. Mahesh K. Sharma (President)', phone: '+91-11-4158-8100', email: 'info@riceexportersindia.com', website: 'https://riceexportersindia.com', address: 'C-56/7, Group Housing Society, Ring Road, New Delhi 110029' },
    { name: 'Agricultural & Processed Food Products Export (APEDA)', contact: 'Mr. M. Angamuthu (Chairman)', phone: '+91-11-2651-3000', email: 'info@apeda.gov.in', website: 'https://apeda.gov.in', address: '3rd Floor, C Wing, Janpath Building, Janpath, New Delhi 110001' },
    { name: 'The Seafood Exporters Association of India (SEAI)', contact: 'Mr. Anil P. J. (President)', phone: '+91-484-232-7000', email: 'info@seai.in', website: 'https://seai.in', address: 'APMADA House, Panampilly Avenue, Cochin 682036' },
  ],
  govtContacts: [
    { name: 'Spices Board India', contact: 'Spice Board Helpline', phone: '+91-484-231-1974', email: 'spiceboard@indianspices.com', website: 'https://indianspices.com', address: 'Sugandha Bhavan, Cochin 682014, Kerala' },
    { name: 'MPEDA (Marine Products Export Development Authority)', contact: 'MPEDA Secretary', phone: '+91-484-231-1000', email: 'info@mpeda.nic.in', website: 'https://mpeda.nic.in', address: 'MPEDA House, Cochin 682036, Kerala' },
    { name: 'APEDA (Agricultural & Processed Food Products Export)', contact: 'APEDA Trade Helpline', phone: '+91-11-2651-3000', email: 'info@apeda.gov.in', website: 'https://apeda.gov.in', address: 'Janpath Building, New Delhi 110001' },
    { name: 'FSSAI (Food Safety & Standards Authority of India)', contact: 'FSSAI Helpdesk', phone: '+91-11-4600-2720', email: 'support@fssai.gov.in', website: 'https://fssai.gov.in', address: 'FDA Bhavan, Kot Lane, Mumbai 400001' },
    { name: 'Directorate of Plant Protection, Quarantine & Storage (PPQS)', contact: 'Plant Protection Advisor', phone: '+91-11-2574-1959', email: 'ppqs@nic.in', website: 'https://ppqs.gov.in', address: 'Faridabad, Haryana' },
  ],
  freightForwarders: [
    { name: 'Maersk Reefer India (Cold chain specialist)', contact: 'Mr. Gaurav S. (Head of Reefer)', phone: '+91-22-6634-9000', email: 'india.reefer@maersk.com', website: 'https://maersk.com/in', address: 'Maersk India, Andheri East, Mumbai' },
    { name: 'Kuehne+Nagel India (Reefer & Pharma)', contact: 'Mr. Rajesh Menon', phone: '+91-22-6640-1000', email: 'india@kn.com', website: 'https://kuehne-nagel.com/in', address: 'Kuehne+Nagel House, Andheri East, Mumbai' },
    { name: 'BLG Logistics India (Agri products)', contact: 'Mr. S. K. Ghosh', phone: '+91-22-6640-8500', email: 'agri.in@blg-logistics.com', website: 'https://blg-logistics.com/in', address: 'BLG House, Andheri East, Mumbai' },
  ],
  regulations: [
    { authority: 'APEDA (Agricultural & Processed Food Products Export Dev. Authority)', requirement: 'APEDA registration for scheduled food products', document: 'APEDA registration + quality certificate from authorized agencies + lab testing reports', processingTime: '7-14 days', notes: 'Basmati rice, spices, organic products, honey, dairy, and poultry products under APEDA. Mandatory registration for export.' },
    { authority: 'FSSAI (Export Compliance)', requirement: 'FSSAI license for food exports under Food Safety & Standards Act 2006', document: 'FSSAI license (Central/State) + FSSAI export certification + COA', processingTime: '60-120 days', notes: 'All food exports must have FSSAI license. Food safety compliance mandatory. Export certification available through FSSAI.' },
    { authority: 'Spices Board (Quality Control)', requirement: 'Quality specifications and pre-shipment testing for spices', document: 'Quality certificate from Spices Board approved labs + IS specification compliance', processingTime: '3-7 days', notes: 'Spice Board has mandatory quality parameters (ASTA color, moisture, admixture) for each spice. Pre-shipment testing at Spices Board labs.' },
    { authority: 'MPEDA / Export Inspection Council (EIC)', requirement: 'HACCP certification and EIC facility approval for seafood', document: 'HACCP plan + EIC/export inspection agency (EIA) certification + EU-approved facility listing', processingTime: '90-180 days', notes: 'Seafood exports to EU require EIC/EIA certification. Establishments must be in EU-approved list. HACCP mandatory for all seafood.' },
    { authority: 'Codex Alimentarius / IPPC (Phytosanitary)', requirement: 'Phytosanitary certificate for plant-based agri products', document: 'Phytosanitary certificate issued by Plant Quarantine Division, DPPQS + APEDA quality certificate', processingTime: '7-21 days', notes: 'Rice, spices, and other plant products require phytosanitary certificate from Directorate of Plant Protection (DPPQS) for most importing countries.' },
  ],
};

// ─── PETROLEUM PRODUCTS DATA (Export) ───────────────────────────────────────
const petroleumData = {
  name: 'Petroleum Products',
  type: 'export' as const,
  totalValue: '$98.2B',
  totalGrowth: '+8.4%',
  keyMarkets: ['Singapore', 'UAE', 'Netherlands', 'USA', 'Sri Lanka', 'Indonesia', 'Bangladesh', 'Vietnam'],
  items: [
    {
      id: 'pet-motor-spirit',
      name: 'Motor Spirit (Petrol)',
      hsCode: '2710.12',
      value: '$18.4B',
      growth: '+6.2%',
      countries: [
        {
          name: 'Singapore', flag: '🇸🇬', value: '$5.2B', share: '28.3%', growth: '+8.1%', status: 'surplus' as const,
          companies: [
            { name: 'Vitol Asia Pte Ltd', contact: 'Mr. Ian Taylor (CEO)', phone: '+65-6507-8800', email: 'singapore@vitol.com', website: 'https://vitol.com', address: 'Vitol House, 2 Harbourfront Avenue, Singapore 098470', certification: ['ISO 9001', 'ISO 14001', 'ISO 45001'], type: 'buyer' },
            { name: 'Trafigura Pte Ltd', contact: 'Mr. Pierre Lorcamp (MD)', phone: '+65-6227-8800', email: 'singapore@trafigura.com', website: 'https://trafigura.com', address: '10 Collyer Quay, #38-01, Singapore 049315', certification: ['ISO 9001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Singapore Port', location: 'Singapore', type: 'sea' as const, transitTime: '3-5 days', freightRate: '$200-400/TEU', handlingCapacity: '37.2M TEU/yr', forwarder: 'PSA Corporation', forwarderContact: '+65-6279-0500' },
          ],
          regulations: [
            { authority: 'Singapore EMA', requirement: 'Import license for petroleum products', document: 'Import license + SDS + quality certificate', processingTime: '14-30 days', notes: 'Singapore is a major petroleum trading hub. Euro V specs required.' },
          ],
        },
        {
          name: 'UAE', flag: '🇦🇪', value: '$4.1B', share: '22.3%', growth: '+5.7%', status: 'surplus' as const,
          companies: [
            { name: 'Emirates National Oil Company (ENOC)', contact: 'Mr. Saeed Al Dhaheri (CEO)', phone: '+971-4-805-0000', email: 'info@enoc.com', website: 'https://enoc.com', address: 'ENOC Tower, Deira, Dubai, UAE', certification: ['ISO 9001', 'ISO 14001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Jebel Ali Port', location: 'Dubai, UAE', type: 'sea' as const, transitTime: '4-7 days', freightRate: '$250-450/TEU', handlingCapacity: '14.1M TEU/yr', forwarder: 'DP World', forwarderContact: '+971-4-808-0808' },
          ],
          regulations: [
            { authority: 'UAE MOCCAE', requirement: 'Product quality certification', document: 'Quality cert + COA + SDS', processingTime: '14-30 days', notes: 'UAE requires ADNOC approval for petroleum imports.' },
          ],
        },
      ],
    },
    {
      id: 'pet-hsd-diesel',
      name: 'HSD Diesel',
      hsCode: '2710.19',
      value: '$22.6B',
      growth: '+9.1%',
      countries: [
        {
          name: 'Netherlands', flag: '🇳🇱', value: '$4.8B', share: '21.2%', growth: '+12.3%', status: 'surplus' as const,
          companies: [
            { name: 'Shell Trading Rotterdam', contact: 'Mr. Carl Wijdeveld (Head of Trading)', phone: '+31-10-400-4000', email: 'rotterdam@shell.com', website: 'https://shell.com', address: 'Shell Haven, Rotterdam, Netherlands', certification: ['ISO 9001', 'ISO 14001', 'ISO 45001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Port of Rotterdam', location: 'Rotterdam, Netherlands', type: 'sea' as const, transitTime: '18-24 days', freightRate: '$600-1,000/TEU', handlingCapacity: '14.5M TEU/yr', forwarder: 'Maersk Line', forwarderContact: '+31-10-400-9111' },
          ],
          regulations: [
            { authority: 'Dutch Authority for Digital Infrastructure', requirement: 'EN 590 fuel standard compliance', document: 'Quality cert + lab test + REACH compliance', processingTime: '30-60 days', notes: 'EU has strict Euro VI standards. Diesel must meet EN 590 specification.' },
          ],
        },
        {
          name: 'Bangladesh', flag: '🇧🇩', value: '$3.2B', share: '14.2%', growth: '+7.8%', status: 'surplus' as const,
          companies: [
            { name: 'Bangladesh Petroleum Corporation (BPC)', contact: 'Mr. Mizanur Rahman (MD)', phone: '+880-2-955-0141', email: 'info@bpc.gov.bd', website: 'https://bpc.gov.bd', address: 'BPC Bhaban, Motijheel, Dhaka', certification: ['ISO 9001'], type: 'govt' },
          ],
          ports: [
            { port: 'Chittagong Port', location: 'Chittagong, Bangladesh', type: 'sea' as const, transitTime: '5-8 days', freightRate: '$300-500/TEU', handlingCapacity: '3.2M TEU/yr', forwarder: 'Mearsk Line Bangladesh', forwarderContact: '+880-31-725-100' },
          ],
          regulations: [
            { authority: 'BPDB (Bangladesh Petroleum Development Board)', requirement: 'Import authorization', document: 'Import permit + quality cert', processingTime: '14-30 days', notes: 'Bangladesh imports diesel for power generation and transport.' },
          ],
        },
      ],
    },
    {
      id: 'pet-bitumen',
      name: 'Bitumen',
      hsCode: '2713.20',
      value: '$1.2B',
      growth: '+4.3%',
      countries: [
        {
          name: 'Sri Lanka', flag: '🇱🇰', value: '$320M', share: '26.7%', growth: '+5.1%', status: 'surplus' as const,
          companies: [
            { name: 'Ceylon Petroleum Corporation', contact: 'Mr. K. Gunasinghe (GM)', phone: '+94-11-545-0000', email: 'info@ceypetco.gov.lk', website: 'https://ceypetco.gov.lk', address: 'Ceypetco Tower, Colombo', certification: ['ISO 9001'], type: 'govt' },
          ],
          ports: [
            { port: 'Colombo Port', location: 'Colombo, Sri Lanka', type: 'sea' as const, transitTime: '2-4 days', freightRate: '$150-250/TEU', handlingCapacity: '7.2M TEU/yr', forwarder: 'AEL Business', forwarderContact: '+94-11-234-0000' },
          ],
          regulations: [
            { authority: 'Sri Lanka Sri Lanka Standards Institution', requirement: 'SLS certification', document: 'SLS cert + COA', processingTime: '21-30 days', notes: 'Bitumen used for road construction. Sri Lanka has expanding infrastructure.' },
          ],
        },
      ],
    },
  ],
};

// ─── GEMS & JEWELLERY DATA (Export) ──────────────────────────────────────────
const gemsJewelleryData = {
  name: 'Gems & Jewellery',
  type: 'export' as const,
  totalValue: '$32.4B',
  totalGrowth: '+10.2%',
  keyMarkets: ['USA', 'UAE', 'Hong Kong', 'Singapore', 'Belgium', 'Israel', 'UK', 'Thailand'],
  items: [
    {
      id: 'gj-cut-diamonds',
      name: 'Cut Diamonds',
      hsCode: '7102.39',
      value: '$21.8B',
      growth: '+12.4%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$8.2B', share: '37.6%', growth: '+14.2%', status: 'surplus' as const,
          companies: [
            { name: 'Rosy Blue Inc. (India Operations)', contact: 'Mr. Russi K. (Vice Chairman)', phone: '+91-22-6670-5000', email: 'info@rosyblue.com', website: 'https://rosyblue.com', address: 'P膨t B 膨nglow, Andheri West, Mumbai 400053', certification: ['RJC', 'ISO 9001'], type: 'manufacturer' },
            { name: 'Kalyan Jewellers India', contact: 'Mr. T. S. Kalyan Raman (CMD)', phone: '+91-44-6631-5000', email: 'export@kalyanjewellers.net', website: 'https://kalyanjewellers.net', address: 'Kalyan Jewellers HQ, Chennai 600010', certification: ['BIS Hallmark', 'ISO 9001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Mumbai Port', location: 'Mumbai, India', type: 'sea' as const, transitTime: '25-30 days', freightRate: '$1,500-2,500/TEU (air freight common)', handlingCapacity: '4.8M TEU/yr', forwarder: 'FedEx Diamond Logistics', forwarderContact: '+91-22-6658-0000' },
          ],
          regulations: [
            { authority: 'GJEPC (Gems & Jewellery Export Promotion Council)', requirement: 'GJEPC registration + Kimberley Process', document: 'KP certificate + GJEPC RCMC + COA', processingTime: '7-14 days', notes: 'Diamonds must be KP compliant. USA is largest market for cut diamonds.' },
            { authority: 'US CBP', requirement: 'Kimberley Process Certification Scheme', document: 'KPCS certificate + country of origin', processingTime: '1-3 days', notes: 'All diamond imports require KP certification to prevent conflict diamonds.' },
          ],
        },
        {
          name: 'UAE', flag: '🇦🇪', value: '$5.4B', share: '24.8%', growth: '+18.6%', status: 'surplus' as const,
          companies: [
            { name: 'DMCC (Dubai Multi Commodities Centre)', contact: 'Mr. Ahmed Bin Sulayem (CEO)', phone: '+971-4-555-0555', email: 'info@dmcc.ae', website: 'https://dmcc.ae', address: 'Jumeirah Lakes Towers, Dubai, UAE', certification: ['ISO 9001'], type: 'dealer' },
            { name: 'Al Ghaith Diamonds (UAE)', contact: 'Mr. Sanjay K. (Director)', phone: '+971-4-357-7000', email: 'trade@algaithdiamonds.ae', address: 'Al Quoz Industrial Area, Dubai', certification: ['RJC'], type: 'buyer' },
          ],
          ports: [
            { port: 'Jebel Ali Port', location: 'Dubai, UAE', type: 'sea' as const, transitTime: '10-15 days', freightRate: '$800-1,500/TEU', handlingCapacity: '14.1M TEU/yr', forwarder: 'Al Ghurair Logistics', forwarderContact: '+971-4-308-6000' },
          ],
          regulations: [
            { authority: 'UAE DMCC', requirement: 'DMCC trading license', document: 'Trade license + KP certificate', processingTime: '7-14 days', notes: 'UAE (especially Dubai) is global diamond trading hub. DMCC handles most trade.' },
          ],
        },
        {
          name: 'Belgium', flag: '🇧🇪', value: '$3.8B', share: '17.4%', growth: '+8.9%', status: 'surplus' as const,
          companies: [
            { name: 'Antwerp World Diamond Centre', contact: 'Mr. Ari Epstein (CEO)', phone: '+32-3-222-07-40', email: 'info@awdc.be', website: 'https://awdc.be', address: 'Hoveniersstraat 22, Antwerpen, Belgium', certification: ['RJC', 'ISO 9001'], type: 'dealer' },
          ],
          ports: [
            { port: 'Port of Antwerp', location: 'Antwerp, Belgium', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$1,200-2,000/TEU', handlingCapacity: '14.5M TEU/yr', forwarder: 'Antwerp Logistics', forwarderContact: '+32-3-229-0000' },
          ],
          regulations: [
            { authority: 'HRD Antwerp', requirement: 'Diamond grading and certification', document: 'HRD certificate + KP', processingTime: '3-7 days', notes: 'Antwerp is the diamond capital of the world. HRD grading is global standard.' },
          ],
        },
      ],
    },
    {
      id: 'gj-gold-jewellery',
      name: 'Gold Jewellery',
      hsCode: '7113.19',
      value: '$6.2B',
      growth: '+6.8%',
      countries: [
        {
          name: 'UAE', flag: '🇦🇪', value: '$2.1B', share: '33.9%', growth: '+9.2%', status: 'surplus' as const,
          companies: [
            { name: 'Tanishq (Titan Company)', contact: 'Mr. C. K. N. (CEO)', phone: '+91-80-6657-6000', email: 'export@tanishq.in', website: 'https://tanishq.in', address: 'Tanishq HQ, Bangalore 560001', certification: ['BIS Hallmark', 'ISO 9001', 'RJC'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Chennai Port', location: 'Chennai, India', type: 'sea' as const, transitTime: '8-12 days', freightRate: '$1,000-1,800/TEU', handlingCapacity: '1.8M TEU/yr', forwarder: 'GAC Shipping', forwarderContact: '+91-44-2346-5000' },
          ],
          regulations: [
            { authority: 'DGFT', requirement: 'Export license for gold jewellery', document: 'RCMC + DGFT export license + BIS hallmark', processingTime: '7-14 days', notes: 'Gold jewellery exports require DGFT license. BIS Hallmark mandatory.' },
          ],
        },
      ],
    },
    {
      id: 'gj-silver-jewellery',
      name: 'Silver Jewellery',
      hsCode: '7113.11',
      value: '$1.4B',
      growth: '+5.2%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$480M', share: '34.3%', growth: '+6.1%', status: 'surplus' as const,
          companies: [
            { name: 'Gemporia (India)', contact: 'Mr. Vikram S. (Founder)', phone: '+91-141-400-0000', email: 'info@gemporia.com', website: 'https://gemporia.com', address: 'Gemporia, Johari Bazar, Jaipur 302003', certification: ['ISO 9001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Jaipur ICD / Delhi Airport', location: 'Jaipur / Delhi', type: 'air' as const, transitTime: '1-3 days', freightRate: '$5-8/kg (air freight)', handlingCapacity: 'Dedicated cargo terminals', forwarder: 'Arvind Freight', forwarderContact: '+91-141-400-0100' },
          ],
          regulations: [
            { authority: 'DGFT', requirement: 'Silver jewellery export', document: 'Export license + COO', processingTime: '7-14 days', notes: 'Silver jewellery exported primarily via air due to value-to-weight ratio.' },
          ],
        },
      ],
    },
  ],
};

// ─── ENGINEERING GOODS DATA (Export) ─────────────────────────────────────────
const engineeringData = {
  name: 'Engineering Goods',
  type: 'export' as const,
  totalValue: '$108.5B',
  totalGrowth: '+11.8%',
  keyMarkets: ['USA', 'UAE', 'Germany', 'Netherlands', 'UK', 'Singapore', 'Mexico', 'Italy'],
  items: [
    {
      id: 'eg-auto-components',
      name: 'Auto Components',
      hsCode: '8708',
      value: '$25.4B',
      growth: '+14.2%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$6.2B', share: '24.4%', growth: '+16.8%', status: 'surplus' as const,
          companies: [
            { name: 'Bosch India (RBEI)', contact: 'Mr. V. K. Singh (MD)', phone: '+91-80-6752-6000', email: 'info@in.bosch.com', website: 'https://bosch.in', address: 'Bosch Campus, Electronics City, Bangalore 560100', certification: ['IATF 16949', 'ISO 9001', 'ISO 14001'], type: 'manufacturer' },
            { name: 'Sona Comstar', contact: 'Mr. Sunjay K. (CEO)', phone: '+91-129-400-6000', email: 'info@sonacomstar.com', website: 'https://sonacomstar.com', address: 'Sona enclosures, Gurgaon 122001', certification: ['IATF 16949', 'ISO 9001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Chennai Port / JNPT Mumbai', location: 'Chennai / Mumbai', type: 'sea' as const, transitTime: '25-35 days', freightRate: '$1,200-2,000/TEU', handlingCapacity: 'Multiple major ports', forwarder: 'DHL Supply Chain India', forwarderContact: '+91-22-6630-0000' },
          ],
          regulations: [
            { authority: 'Automotive Industry Association', requirement: 'IATF 16949 certification', document: 'IATF cert + PPAP + quality manual', processingTime: '90-180 days', notes: 'USA auto market requires IATF 16949. PPAP documentation mandatory.' },
            { authority: 'US Customs (CBP)', requirement: 'HS code classification accuracy', document: 'COO + detailed HS classification', processingTime: '1-3 days', notes: 'Auto components classified under various HS codes. Accuracy critical for duty.' },
          ],
        },
        {
          name: 'Germany', flag: '🇩🇪', value: '$4.8B', share: '18.9%', growth: '+12.4%', status: 'surplus' as const,
          companies: [
            { name: ' Motherson SMR Germany (via India)', contact: 'Mr. Vivek A. (Group CEO)', phone: '+91-120-484-0000', email: 'info@motherson.com', website: 'https://motherson.com', address: 'Motherson HQ, Noida', certification: ['IATF 16949', 'ISO 9001', 'ISO 14001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Mundra Port', location: 'Gujarat, India', type: 'sea' as const, transitTime: '28-35 days', freightRate: '$1,500-2,500/TEU', handlingCapacity: '7.4M TEU/yr', forwarder: 'Maersk India', forwarderContact: '+91-22-6634-9000' },
          ],
          regulations: [
            { authority: 'VDA (Verband der Automobilindustrie)', requirement: 'VDA quality standard compliance', document: 'VDA 6.3 + IATF 16949', processingTime: '60-120 days', notes: 'Germany auto sector follows VDA standards. Long-term supplier relationships critical.' },
          ],
        },
      ],
    },
    {
      id: 'eg-industrial-machinery',
      name: 'Industrial Machinery',
      hsCode: '8479',
      value: '$18.6B',
      growth: '+9.4%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$4.1B', share: '22.0%', growth: '+11.2%', status: 'surplus' as const,
          companies: [
            { name: 'L&T (Larsen & Toubro) - Machinery', contact: 'Mr. Subramaniam S. (CEO)', phone: '+91-22-6756-5656', email: 'info@larsentoubro.com', website: 'https://larsentoubro.com', address: 'L&T Campus, Powai, Mumbai 400072', certification: ['ISO 9001', 'ISO 14001', 'CE'], type: 'manufacturer' },
            { name: 'ACE Engineers India', contact: 'Mr. Bhupinder S. (Director)', phone: '+91-11-4567-8900', email: 'export@ace.co.in', website: 'https://ace.co.in', address: 'ACE Tower, Mayur Vihar, Delhi 110091', certification: ['ISO 9001', 'CE'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'JNPT Mumbai', location: 'Mumbai, India', type: 'sea' as const, transitTime: '28-35 days', freightRate: '$1,500-2,500/TEU', handlingCapacity: '5.6M TEU/yr', forwarder: 'MSC India', forwarderContact: '+91-22-6734-9000' },
          ],
          regulations: [
            { authority: 'US Commerce Dept', requirement: 'Export to sanctioned entities check', document: 'End-user certificate + BIS list check', processingTime: '3-7 days', notes: 'USA has strict export controls. End-user verification mandatory.' },
          ],
        },
      ],
    },
    {
      id: 'eg-two-wheelers',
      name: 'Two-Wheelers',
      hsCode: '8711',
      value: '$3.2B',
      growth: '+18.6%',
      countries: [
        {
          name: 'Nepal', flag: '🇳🇵', value: '$420M', share: '13.1%', growth: '+14.2%', status: 'surplus' as const,
          companies: [
            { name: 'Hero MotoCorp', contact: 'Mr. Pawan M. (CEO)', phone: '+91-11-4942-4000', email: 'export@heromotocorp.com', website: 'https://heromotocorp.com', address: 'Hero MotoCorp, Gurgaon 122001', certification: ['ISO 9001', 'ISO 14001', 'IATF 16949'], type: 'manufacturer' },
            { name: 'Bajaj Auto', contact: 'Mr. Rahul Bajaj (CMD)', phone: '+91-20-6610-5800', email: 'export@bajajauto.com', website: 'https://bajajauto.com', address: 'Bajaj Auto, Pune 411035', certification: ['ISO 9001', 'ISO 14001', 'IATF 16949'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Raxaul Border / Nautanwa', location: 'Indo-Nepal Border', type: 'land' as const, transitTime: '1-3 days', freightRate: '$50-150/unit', handlingCapacity: 'Land customs points', forwarder: 'Om logistics', forwarderContact: '+91-11-4000-5000' },
          ],
          regulations: [
            { authority: 'Nepal DTCO', requirement: 'Import license and standards', document: 'Import license + Nepal standard certification', processingTime: '14-30 days', notes: 'Nepal is largest two-wheeler export market. CKD/SKD exports common.' },
          ],
        },
      ],
    },
  ],
};

// ─── IRON & STEEL DATA (Export) ──────────────────────────────────────────────
const ironSteelData = {
  name: 'Iron & Steel',
  type: 'export' as const,
  totalValue: '$12.8B',
  totalGrowth: '-4.2%',
  keyMarkets: ['Vietnam', 'UAE', 'Nepal', 'Italy', 'Belgium', 'Bangladesh', 'Sri Lanka', 'Indonesia'],
  items: [
    {
      id: 'is-steel-flat',
      name: 'Steel Flat Products (HR/CR/Coated)',
      hsCode: '7208',
      value: '$6.4B',
      growth: '-2.8%',
      countries: [
        {
          name: 'Vietnam', flag: '🇻🇳', value: '$1.8B', share: '28.1%', growth: '+4.2%', status: 'surplus' as const,
          companies: [
            { name: 'Tata Steel (India)', contact: 'Mr. T. V. Narendran (CEO)', phone: '+91-33-6607-8282', email: 'info@tatasteel.com', website: 'https://tatasteel.com', address: 'Tata Steel, Jamshedpur 831001', certification: ['ISO 9001', 'ISO 14001', 'ISO 45001'], type: 'manufacturer' },
            { name: 'JSW Steel', contact: 'Mr. Seshagiri Rao (Joint MD)', phone: '+91-22-6210-7000', email: 'export@jsw.in', website: 'https://jsw.in', address: 'JSW Steel, Mumbai 400001', certification: ['ISO 9001', 'ISO 14001', 'ISO 45001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Paradip Port / JNPT Mumbai', location: 'Odisha / Mumbai', type: 'sea' as const, transitTime: '8-14 days', freightRate: '$600-1,000/MT', handlingCapacity: 'Bulk carriers', forwarder: 'Great Shipping Lines', forwarderContact: '+91-671-250-800' },
          ],
          regulations: [
            { authority: 'DGFT', requirement: 'Steel export monitoring', document: 'MEIS/RODTEP + quality cert', processingTime: '7-14 days', notes: 'Steel exports subject to monitoring. Quality certification required.' },
            { authority: 'Vietnam Ministry of Industry & Trade', requirement: 'Import quality standard', document: 'Quality cert + COA + Vietnamese standard', processingTime: '14-30 days', notes: 'Vietnam requires QCVN standards for steel imports.' },
          ],
        },
        {
          name: 'Bangladesh', flag: '🇧🇩', value: '$1.4B', share: '21.9%', growth: '+6.8%', status: 'surplus' as const,
          companies: [
            { name: 'Steel Authority of India (SAIL)', contact: 'Mr. S. K. Choudhary (Director)', phone: '+91-11-2436-7481', email: 'export@sail.in', website: 'https://sail.in', address: 'SAIL HQ, New Delhi 110001', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Chittagong Port', location: 'Chittagong, Bangladesh', type: 'sea' as const, transitTime: '6-10 days', freightRate: '$500-800/MT', handlingCapacity: 'Bulk carriers', forwarder: 'Transworld Logistics', forwarderContact: '+880-31-651-000' },
          ],
          regulations: [
            { authority: 'Bangladesh Standards & Testing Institution (BSTI)', requirement: 'BSTI certification', document: 'Quality cert + BSTI mark', processingTime: '30-60 days', notes: 'Bangladesh is major steel buyer. Construction boom driving demand.' },
          ],
        },
      ],
    },
    {
      id: 'is-steel-long',
      name: 'Steel Long Products (TMT Bars/Structurals)',
      hsCode: '7214',
      value: '$4.2B',
      growth: '-6.4%',
      countries: [
        {
          name: 'UAE', flag: '🇦🇪', value: '$1.1B', share: '26.2%', growth: '+2.1%', status: 'surplus' as const,
          companies: [
            { name: 'Vedanta Limited (Iron & Steel)', contact: 'Mr. R. N. Murthy (CEO)', phone: '+91-22-6643-1000', email: 'steel@vedanta.co.in', website: 'https://vedanta.com', address: 'Vedanta Centre, Mumbai 400001', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Mundra / JNPT', location: 'Gujarat / Mumbai', type: 'sea' as const, transitTime: '8-12 days', freightRate: '$500-900/MT', handlingCapacity: 'Bulk carriers', forwarder: 'Albatross Shipping', forwarderContact: '+91-22-6610-0000' },
          ],
          regulations: [
            { authority: 'UAE MOCCAE', requirement: 'Product quality compliance', document: 'Quality cert + COA + UAE standard', processingTime: '21-30 days', notes: 'UAE construction sector absorbs significant steel. Dubai and Abu Dhabi major buyers.' },
          ],
        },
      ],
    },
  ],
};

// ─── COFFEE & TEA DATA (Export) ──────────────────────────────────────────────
const coffeeTeaData = {
  name: 'Coffee & Tea',
  type: 'export' as const,
  totalValue: '$1.2B',
  totalGrowth: '+8.4%',
  keyMarkets: ['Russia', 'USA', 'Germany', 'UK', 'Iran', 'UAE', 'Poland', 'Japan'],
  items: [
    {
      id: 'ct-tea',
      name: 'Tea',
      hsCode: '0902',
      value: '$840M',
      growth: '+7.2%',
      countries: [
        {
          name: 'Russia', flag: '🇷🇺', value: '$280M', share: '33.3%', growth: '+12.4%', status: 'surplus' as const,
          companies: [
            { name: 'Ahmad Tea India', contact: 'Mr. Rohit Mehta (Export Director)', phone: '+91-135-276-1200', email: 'export@ahmadtea.in', website: 'https://ahmadtea.in', address: 'Ahmad Tea, Kashipur 244713, Uttarakhand', certification: ['ISO 9001', 'ISO 22000', 'HACCP', 'FSSAI'], type: 'manufacturer' },
            { name: 'Lipton India (HUL)', contact: 'Mr. R. G. K. (VP)', phone: '+91-22-5049-5000', email: 'tea.exports@hul.co.in', website: 'https://hul.co.in', address: 'Hindustan Unilever, Mumbai 400020', certification: ['ISO 9001', 'ISO 22000', 'FSSAI'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Kolkata Port / JNPT Mumbai', location: 'Kolkata / Mumbai', type: 'sea' as const, transitTime: '28-42 days', freightRate: '$800-1,400/TEU', handlingCapacity: 'Multiple ports', forwarder: 'Mohanlal Shipping', forwarderContact: '+91-33-2220-5000' },
          ],
          regulations: [
            { authority: 'FSSAI', requirement: 'Tea export quality compliance', document: 'FSSAI export cert + quality report', processingTime: '7-14 days', notes: 'Russia is largest tea buyer. Orthodox black tea in high demand.' },
            { authority: 'Russia Rosselkhoznadzor', requirement: 'Phytosanitary and quality compliance', document: 'Phytosanitary cert + COA + quality test', processingTime: '30-60 days', notes: 'Russia has strict quality standards post sanctions. Tea in bulk packs preferred.' },
          ],
        },
        {
          name: 'Iran', flag: '🇮🇷', value: '$120M', share: '14.3%', growth: '+18.6%', status: 'surplus' as const,
          companies: [
            { name: 'Goodricke Group', contact: 'Mr. A. K. Bhargava (MD)', phone: '+91-33-2288-7060', email: 'export@goodricke.com', website: 'https://goodricke.com', address: 'Goodricke House, Kolkata 700001', certification: ['ISO 9001', 'ISO 22000', 'HACCP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Bandar Abbas / Bushehr', location: 'Iran', type: 'sea' as const, transitTime: '12-18 days', freightRate: '$700-1,100/TEU', handlingCapacity: 'Bulk carriers', forwarder: 'HDS Lines', forwarderContact: '+91-22-6630-2000' },
          ],
          regulations: [
            { authority: 'Iran Ministry of Health', requirement: 'Food import standards', document: 'Import license + COA + Iranian standard', processingTime: '60-120 days', notes: 'Iran prefers CTC tea. Payment issues due to sanctions.' },
          ],
        },
      ],
    },
    {
      id: 'ct-coffee',
      name: 'Coffee',
      hsCode: '0901',
      value: '$360M',
      growth: '+10.8%',
      countries: [
        {
          name: 'Italy', flag: '🇮🇹', value: '$85M', share: '23.6%', growth: '+14.2%', status: 'surplus' as const,
          companies: [
            { name: 'Tata Coffee Ltd', contact: 'Mr. Chacko P. Thomas (MD)', phone: '+91-80-6695-1000', email: 'export@tatacoffee.com', website: 'https://tatacoffee.com', address: 'Tata Coffee, Bangalore 560001', certification: ['ISO 9001', 'ISO 14001', 'UTZ', 'Rainforest Alliance'], type: 'manufacturer' },
            { name: 'Hindustan Unilever Coffee (Bru)', contact: 'Mr. R. K. (CEO)', phone: '+91-22-6600-0000', email: 'export@hul.co.in', website: 'https://hul.co.in', address: 'HUL, Mumbai 400001', certification: ['ISO 9001', 'ISO 22000'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Mangalore Port', location: 'Mangalore, Karnataka', type: 'sea' as const, transitTime: '25-35 days', freightRate: '$700-1,200/TEU', handlingCapacity: 'Bulk coffee carriers', forwarder: 'Southern Bulk Shipping', forwarderContact: '+91-824-240-5000' },
          ],
          regulations: [
            { authority: 'Coffee Board of India', requirement: 'Coffee export registration', document: 'Registration + QP + COA', processingTime: '7-14 days', notes: 'Italy is major green coffee buyer. Arabica and Robusta in demand.' },
            { authority: 'EU Food Safety', requirement: 'MRL compliance and quality', document: 'Quality cert + pesticide test + COA', processingTime: '14-30 days', notes: 'EU has strict pesticide MRL limits. UTZ/Rainforest Alliance certification preferred.' },
          ],
        },
      ],
    },
  ],
};

// ─── MEAT PRODUCTS DATA (Export) ────────────────────────────────────────────
const meatProductsData = {
  name: 'Meat Products',
  type: 'export' as const,
  totalValue: '$5.4B',
  totalGrowth: '+6.8%',
  keyMarkets: ['Vietnam', 'Malaysia', 'Indonesia', 'Saudi Arabia', 'Egypt', 'UAE', 'Iraq', 'Hong Kong'],
  items: [
    {
      id: 'mp-buffalo-meat',
      name: 'Buffalo Meat (Halal)',
      hsCode: '0202',
      value: '$4.2B',
      growth: '+5.4%',
      countries: [
        {
          name: 'Vietnam', flag: '🇻🇳', value: '$1.1B', share: '26.2%', growth: '+8.2%', status: 'surplus' as const,
          companies: [
            { name: 'Alams Exports', contact: 'Mr. Alok K. (Director)', phone: '+91-11-4567-8900', email: 'info@alamsexports.com', website: 'https://alamsexports.com', address: 'Alams Exports, Delhi 110001', certification: ['Halal', 'ISO 9001', 'FSSAI', 'HACCP'], type: 'manufacturer' },
            { name: 'Mewah International', contact: 'Mr. Raj Kumar (CEO)', phone: '+91-22-6780-0000', email: 'meat@mewahgroup.com', website: 'https://mewahgroup.com', address: 'Mewah HQ, Mumbai', certification: ['Halal', 'ISO 9001', 'FSSAI', 'HACCP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Mundra / JNPT', location: 'Gujarat / Mumbai', type: 'sea' as const, transitTime: '12-18 days', freightRate: '$1,200-2,000/TEU (reefer)', handlingCapacity: 'Reefer containers', forwarder: 'Maersk Reefer India', forwarderContact: '+91-22-6634-9000' },
          ],
          regulations: [
            { authority: 'APEDA', requirement: 'Buffalo meat export registration', document: 'APEDA registration + HALAL cert + quality cert', processingTime: '14-30 days', notes: 'India is worlds largest buffalo meat exporter. Vietnam is top buyer.' },
            { authority: 'Vietnam Ministry of Agriculture', requirement: 'Import health certificate', document: 'Health cert + HALAL + COA', processingTime: '14-30 days', notes: 'Vietnam prefers boneless cuts. Frozen Buffalo meat for processing.' },
          ],
        },
        {
          name: 'Malaysia', flag: '🇲🇾', value: '$680M', share: '16.2%', growth: '+4.8%', status: 'surplus' as const,
          companies: [
            { name: 'Frigerio Exim India', contact: 'Mr. Sanjay M. (Director)', phone: '+91-22-2645-0000', email: 'export@frigerio.in', website: 'https://frigerio.in', address: 'Mumbai', certification: ['Halal', 'ISO 9001', 'FSSAI'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Tanjung Pelepas / Port Klang', location: 'Malaysia', type: 'sea' as const, transitTime: '10-14 days', freightRate: '$900-1,500/TEU (reefer)', handlingCapacity: 'Reefer terminals', forwarder: 'Evergreen Malaysia', forwarderContact: '+60-3-3169-0000' },
          ],
          regulations: [
            { authority: 'Malaysia DOF (Dept of Fisheries)', requirement: 'Halal meat import permit', document: 'Import permit + halal cert + health cert', processingTime: '21-30 days', notes: 'Malaysia requires JAKIM halal certification.' },
          ],
        },
      ],
    },
    {
      id: 'mp-poultry-meat',
      name: 'Poultry Meat',
      hsCode: '0207',
      value: '$620M',
      growth: '+12.4%',
      countries: [
        {
          name: 'Saudi Arabia', flag: '🇸🇦', value: '$240M', share: '38.7%', growth: '+18.6%', status: 'surplus' as const,
          companies: [
            { name: 'Sufal India Foods', contact: 'Mr. Anupam K. (MD)', phone: '+91-33-2220-0000', email: 'export@sufal.in', address: 'Kolkata', certification: ['Halal', 'ISO 9001', 'FSSAI', 'HACCP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'JNPT Mumbai / Kolkata Port', location: 'India', type: 'sea' as const, transitTime: '14-20 days', freightRate: '$1,000-1,800/TEU (reefer)', handlingCapacity: 'Reefer containers', forwarder: 'Kuehne+Nagel India', forwarderContact: '+91-22-6640-1000' },
          ],
          regulations: [
            { authority: 'Saudi SFDA', requirement: 'Halal meat import compliance', document: 'SFDA registration + HALAL + health cert', processingTime: '60-120 days', notes: 'Saudi Arabia requires strict halal compliance. Poultry in high demand.' },
          ],
        },
      ],
    },
  ],
};

// ─── TOBACCO DATA (Export) ───────────────────────────────────────────────────
const tobaccoData = {
  name: 'Tobacco Products',
  type: 'export' as const,
  totalValue: '$1.1B',
  totalGrowth: '+3.2%',
  keyMarkets: ['Belgium', 'Netherlands', 'Germany', 'UAE', 'Egypt', 'Indonesia', 'Vietnam', 'Nepal'],
  items: [
    {
      id: 'to-fcv-tobacco',
      name: 'FCV Tobacco (Flue Cured Virginia)',
      hsCode: '2401.20',
      value: '$780M',
      growth: '+2.8%',
      countries: [
        {
          name: 'Belgium', flag: '🇧🇪', value: '$210M', share: '26.9%', growth: '+4.2%', status: 'surplus' as const,
          companies: [
            { name: 'ITC Limited (Agri Business)', contact: 'Mr. S. K. Singh (CEO)', phone: '+91-33-2288-6426', email: 'tobacco@itc.in', website: 'https://itc.in', address: 'ITC Ltd, Kolkata 700001', certification: ['ISO 9001', 'ISO 14001', 'Good Agricultural Practices'], type: 'manufacturer' },
            { name: 'VST Natural Growers', contact: 'Mr. N. K. G. (MD)', phone: '+91-40-2340-1000', email: 'export@vstng.com', address: 'Hyderabad 500001', certification: ['ISO 9001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Chennai / Vizag Port', location: 'Tamil Nadu / Andhra Pradesh', type: 'sea' as const, transitTime: '28-38 days', freightRate: '$600-1,000/TEU', handlingCapacity: 'Bagged cargo', forwarder: 'Transworld Shipping', forwarderContact: '+91-891-250-800' },
          ],
          regulations: [
            { authority: 'Tobacco Board India', requirement: 'Tobacco export registration', document: 'Tobacco Board registration + quality cert', processingTime: '7-14 days', notes: 'Andhra Pradesh is largest FCV tobacco producer. Belgium is major EU buyer.' },
            { authority: 'EU TPD (Tobacco Products Directive)', requirement: 'Tobacco product regulations', document: 'TPD compliance + content disclosure', processingTime: '30-60 days', notes: 'EU has strict tobacco regulations. Ingredient disclosure mandatory.' },
          ],
        },
        {
          name: 'Indonesia', flag: '🇮🇩', value: '$145M', share: '18.6%', growth: '+6.4%', status: 'surplus' as const,
          companies: [
            { name: 'GTP Tobacco India', contact: 'Mr. R. S. K. (Director)', phone: '+91-863-250-1000', email: 'export@gtptobacco.in', address: 'Guntur, Andhra Pradesh', certification: ['ISO 9001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Kakinada Port / Chennai', location: 'AP / TN', type: 'sea' as const, transitTime: '10-15 days', freightRate: '$400-700/TEU', handlingCapacity: 'Bagged cargo', forwarder: 'Southern Shipping', forwarderContact: '+91-891-234-1000' },
          ],
          regulations: [
            { authority: 'Indonesia BPOM', requirement: 'Tobacco import regulation', document: 'Import license + COA', processingTime: '30-60 days', notes: 'Indonesia has large clove-tobacco market. Virginia tobacco used for cigarettes.' },
          ],
        },
      ],
    },
    {
      id: 'to-cigarettes',
      name: 'Cigarettes',
      hsCode: '2402.20',
      value: '$240M',
      growth: '+4.6%',
      countries: [
        {
          name: 'UAE', flag: '🇦🇪', value: '$85M', share: '35.4%', growth: '+8.2%', status: 'surplus' as const,
          companies: [
            { name: ' Godfrey Phillips India', contact: 'Mr. M. K. (CEO)', phone: '+91-11-2333-3000', email: 'export@godfreymail.com', website: 'https://godfreyphillips.com', address: 'Godfrey Phillips, New Delhi', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
            { name: 'ITC Limited (Cigarettes)', contact: 'Mr. Y. V. (CEO FMCG)', phone: '+91-33-2288-6426', email: 'cigarettes@itc.in', website: 'https://itc.in', address: 'ITC Ltd, Kolkata', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'JNPT Mumbai', location: 'Mumbai', type: 'sea' as const, transitTime: '10-14 days', freightRate: '$500-900/TEU', handlingCapacity: 'Container cargo', forwarder: 'GAC Shipping', forwarderContact: '+91-22-6650-5000' },
          ],
          regulations: [
            { authority: 'UAE authorities', requirement: 'Tobacco import compliance', document: 'Import permit + health warning compliance', processingTime: '30-60 days', notes: 'UAE re-exports cigarettes to neighbouring markets. Warning labels in Arabic mandatory.' },
          ],
        },
      ],
    },
  ],
};

// ─── FURNITURE DATA (Export) ─────────────────────────────────────────────────
const furnitureData = {
  name: 'Furniture',
  type: 'export' as const,
  totalValue: '$2.8B',
  totalGrowth: '+9.4%',
  keyMarkets: ['USA', 'Germany', 'UAE', 'UK', 'Netherlands', 'Australia', 'Saudi Arabia', 'France'],
  items: [
    {
      id: 'fn-office-furniture',
      name: 'Office Furniture',
      hsCode: '9403',
      value: '$1.4B',
      growth: '+11.2%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$420M', share: '30.0%', growth: '+14.6%', status: 'surplus' as const,
          companies: [
            { name: 'Godrej Interio (Godrej & Boyce)', contact: 'Mr. Anil K. (CEO)', phone: '+91-22-6791-8000', email: 'export@godrejinterio.com', website: 'https://godrejinterio.com', address: 'Godrej Interio, Mumbai 400079', certification: ['ISO 9001', 'ISO 14001', 'ISO 18001'], type: 'manufacturer' },
            { name: 'Featherlite Office Furniture', contact: 'Mr. Sunil G. (MD)', phone: '+91-44-4299-8000', email: 'export@featherlite.in', website: 'https://featherlite.in', address: 'Featherlite, Chennai 600001', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'JNPT Mumbai / Mundra', location: 'India', type: 'sea' as const, transitTime: '28-38 days', freightRate: '$1,000-1,800/TEU', handlingCapacity: 'Flat rack containers', forwarder: 'DSV India', forwarderContact: '+91-22-6782-0000' },
          ],
          regulations: [
            { authority: 'BIFMA (Business and Institutional Furniture Manufacturers Association)', requirement: 'BIFMA compliance for office furniture', document: 'BIFMA test reports + quality cert', processingTime: '30-60 days', notes: 'USA office furniture market requires BIFMA testing. Ergonomic standards critical.' },
          ],
        },
        {
          name: 'Germany', flag: '🇩🇪', value: '$280M', share: '20.0%', growth: '+8.4%', status: 'surplus' as const,
          companies: [
            { name: 'Wakefit Technologies', contact: 'Mr. Chaitanya R. (CEO)', phone: '+91-80-6800-0000', email: 'export@wakefit.co', website: 'https://wakefit.co', address: 'Wakefit, Bangalore 560100', certification: ['ISO 9001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Chennai / JNPT', location: 'India', type: 'sea' as const, transitTime: '32-40 days', freightRate: '$1,200-2,000/TEU', handlingCapacity: 'Flat rack containers', forwarder: 'Kuehne+Nagel India', forwarderContact: '+91-22-6640-1000' },
          ],
          regulations: [
            { authority: 'German Furniture Standards (DIN)', requirement: 'DIN quality standards', document: 'DIN compliance + COA', processingTime: '21-30 days', notes: 'Germany has strict quality and safety standards for furniture.' },
          ],
        },
      ],
    },
    {
      id: 'fn-hotel-furniture',
      name: 'Hotel Furniture',
      hsCode: '9403.60',
      value: '$680M',
      growth: '+6.8%',
      countries: [
        {
          name: 'UAE', flag: '🇦🇪', value: '$240M', share: '35.3%', growth: '+12.4%', status: 'surplus' as const,
          companies: [
            { name: 'Fabindia Overseas (Hotel Division)', contact: 'Mr. B. N. (President)', phone: '+91-11-4167-0000', email: 'export@fabindia.com', website: 'https://fabindia.com', address: 'Fabindia, New Delhi', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'JNPT / Mundra', location: 'India', type: 'sea' as const, transitTime: '10-16 days', freightRate: '$800-1,400/TEU', handlingCapacity: 'Flat rack + loose cargo', forwarder: 'Al Ghurair Logistics', forwarderContact: '+971-4-308-6000' },
          ],
          regulations: [
            { authority: 'UAE Civil Defence', requirement: 'Fire safety certification for furniture', document: 'Fire retardant cert + quality cert', processingTime: '30-60 days', notes: 'UAE hotel projects source heavily from India. Fire safety compliance mandatory.' },
          ],
        },
      ],
    },
  ],
};

// ─── NON-BASMATI RICE DATA (Export) ──────────────────────────────────────────
const nonBasmatiRiceData = {
  name: 'Non-Basmati Rice',
  type: 'export' as const,
  totalValue: '$8.6B',
  totalGrowth: '+22.4%',
  keyMarkets: ['China', 'Benin', 'Vietnam', 'UAE', 'Togo', 'Cote d\'Ivoire', 'Senegal', 'Bangladesh', 'Philippines', 'Indonesia'],
  items: [
    {
      id: 'ag-non-basmati-rice',
      name: 'Non-Basmati Rice',
      hsCode: '1006.30',
      value: '$8.6B',
      growth: '+22.4%',
      countries: [
        {
          name: 'China', flag: '🇨🇳', value: '$2.4B', share: '27.9%', growth: '+38.6%', status: 'surplus' as const,
          companies: [
            { name: 'Amira Nature Foods (KRBL Group)', contact: 'Mr. Gaurav K. (CEO)', phone: '+91-11-4184-7700', email: 'export@amirafoods.com', website: 'https://amirafoods.com', address: 'Amira Foods, Haryana', certification: ['ISO 9001', 'ISO 22000', 'FSSAI', 'HACCP'], type: 'manufacturer' },
            { name: 'Lakshmi Rice Mills (Adani Group)', contact: 'Mr. Dharmesh A. (MD)', phone: '+91-79-2644-1500', email: 'rice@adani.com', website: 'https://adani.com', address: 'Adani Agri Logistics, Ahmedabad', certification: ['ISO 9001', 'FSSAI', 'HACCP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Kolkata Port / Vizag Port', location: 'India', type: 'sea' as const, transitTime: '14-20 days', freightRate: '$400-700/MT', handlingCapacity: 'Bulk carriers', forwarder: 'China Shipping Line', forwarderContact: '+91-891-250-800' },
          ],
          regulations: [
            { authority: 'GACC China', requirement: 'Rice import registration and phytosanitary', document: 'GACC registration + phytosanitary certificate + COA', processingTime: '60-120 days', notes: 'China buys non-basmati for food processing. Broken rice popular. Quota system applies.' },
          ],
        },
        {
          name: 'Benin', flag: '🇧🇯', value: '$980M', share: '11.4%', growth: '+18.4%', status: 'surplus' as const,
          companies: [
            { name: 'Sunil Allied Foods', contact: 'Mr. Sunil A. (Director)', phone: '+91-9820-000-000', email: 'export@sunilallied.com', address: 'Mumbai', certification: ['ISO 9001', 'FSSAI'], type: 'manufacturer' },
            { name: 'Chaman Lal Grain Processing', contact: 'Mr. Chaman L. (Partner)', phone: '+91-9876-500-000', email: 'export@chamanlal.com', address: 'Delhi', certification: ['ISO 9001', 'FSSAI', 'HACCP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Mundra Port', location: 'Gujarat, India', type: 'sea' as const, transitTime: '22-28 days', freightRate: '$500-800/MT', handlingCapacity: 'Bulk carriers', forwarder: 'MSC India', forwarderContact: '+91-22-6734-9000' },
          ],
          regulations: [
            { authority: 'Benin Ministry of Commerce', requirement: 'Import authorization', document: 'Import permit + COA + quality cert', processingTime: '14-30 days', notes: 'Benin is West Africa hub. Non-basmati straight broken rice preferred. Port of Cotonou.' },
          ],
        },
        {
          name: 'UAE', flag: '🇦🇪', value: '$820M', share: '9.5%', growth: '+14.2%', status: 'surplus' as const,
          companies: [
            { name: 'Kohinoor Foods (LT Foods)', contact: 'Mr. Ashwani K. R. (President)', phone: '+91-11-4949-5300', email: 'info@kohinoorfoods.com', website: 'https://kohinoorfoods.com', address: 'Kohinoor Foods, Delhi', certification: ['ISO 9001', 'ISO 22000', 'BRCGS', 'HACCP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Mundra / JNPT', location: 'India', type: 'sea' as const, transitTime: '6-10 days', freightRate: '$350-600/MT', handlingCapacity: 'Bulk + bagged', forwarder: 'DP World Logistics', forwarderContact: '+971-4-808-0808' },
          ],
          regulations: [
            { authority: 'UAE MOCCAE', requirement: 'Food import permit + halal', document: 'Import permit + halal cert + COA', processingTime: '30-60 days', notes: 'UAE is re-export hub. Non-basmati rice distributed to neighbouring countries.' },
          ],
        },
        {
          name: 'Vietnam', flag: '🇻🇳', value: '$680M', share: '7.9%', growth: '+42.8%', status: 'surplus' as const,
          companies: [
            { name: 'Haryana Rice Exporters Association Members', contact: 'Mr. Rakesh K. (President)', phone: '+91-9355-000-000', email: 'info@hrea.in', address: 'Karnal, Haryana', certification: ['ISO 9001', 'FSSAI'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Kolkata / Paradip', location: 'India', type: 'sea' as const, transitTime: '8-12 days', freightRate: '$300-550/MT', handlingCapacity: 'Bulk carriers', forwarder: 'Pan Continental Shipping', forwarderContact: '+91-22-6630-0000' },
          ],
          regulations: [
            { authority: 'Vietnam Ministry of Agriculture', requirement: 'Import quality standards', document: 'Quality cert + COA + phytosanitary', processingTime: '21-30 days', notes: 'Vietnam buys non-basmati for processing and re-export. Steam broken rice popular.' },
          ],
        },
        {
          name: 'Togo', flag: '🇹🇬', value: '$540M', share: '6.3%', growth: '+24.6%', status: 'surplus' as const,
          companies: [
            { name: 'Doler Global Foods', contact: 'Mr. R. P. Singh (Director)', phone: '+91-9810-000-000', email: 'export@dolerfoods.com', address: 'Gurgaon', certification: ['ISO 9001', 'FSSAI', 'HACCP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Mundra / JNPT', location: 'India', type: 'sea' as const, transitTime: '24-32 days', freightRate: '$550-850/MT', handlingCapacity: 'Bulk carriers', forwarder: 'CMA CGM India', forwarderContact: '+91-22-6660-0000' },
          ],
          regulations: [
            { authority: 'Togo Ministry of Trade', requirement: 'Import authorization', document: 'Import permit + COA', processingTime: '14-30 days', notes: 'Togo Lome port is West Africa distribution hub. Non-basmati 5% broken preferred.' },
          ],
        },
        {
          name: 'Cote d\'Ivoire', flag: '🇨🇮', value: '$480M', share: '5.6%', growth: '+16.8%', status: 'surplus' as const,
          companies: [
            { name: 'Star Agri Infrastructure', contact: 'Mr. S. K. Jain (Director)', phone: '+91-22-4000-0000', email: 'export@staragri.com', website: 'https://staragri.com', address: 'Mumbai', certification: ['ISO 9001', 'FSSAI'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'JNPT / Mundra', location: 'India', type: 'sea' as const, transitTime: '24-30 days', freightRate: '$550-850/MT', handlingCapacity: 'Bulk carriers', forwarder: 'Maersk India', forwarderContact: '+91-22-6634-9000' },
          ],
          regulations: [
            { authority: 'Cote d\'Ivoire Ministry of Commerce', requirement: 'Import permit', document: 'Import license + COA', processingTime: '14-30 days', notes: 'Cote d\'Ivoire is top West Africa buyer. IR 64 and Sona Masoori popular varieties.' },
          ],
        },
        {
          name: 'Bangladesh', flag: '🇧🇩', value: '$420M', share: '4.9%', growth: '+62.4%', status: 'surplus' as const,
          companies: [
            { name: 'Punjab Rice Exporters', contact: 'Mr. Gurpreet S. (President)', phone: '+91-9876-000-000', email: 'export@punjabrice.in', address: 'Ludhiana, Punjab', certification: ['ISO 9001', 'FSSAI'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Kolkata Port / Petrapole', location: 'India-Bangladesh border', type: 'sea/land' as const, transitTime: '3-7 days', freightRate: '$200-400/MT', handlingCapacity: 'Multiple border points', forwarder: 'Transworld Border Logistics', forwarderContact: '+91-33-2220-0000' },
          ],
          regulations: [
            { authority: 'Bangladesh Ministry of Food', requirement: 'Import license + quality', document: 'Import license + COA', processingTime: '14-30 days', notes: 'Bangladesh buys non-basmati due to surplus. 15-20% broken rice preferred.' },
          ],
        },
        {
          name: 'Philippines', flag: '🇵🇭', value: '$380M', share: '4.4%', growth: '+34.2%', status: 'surplus' as const,
          companies: [
            { name: 'Krishna Commodity Exports', contact: 'Mr. Vijay G. (Director)', phone: '+91-22-4000-0000', email: 'export@krishnacomexp.com', address: 'Mumbai', certification: ['ISO 9001', 'FSSAI', 'HACCP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Chennai / JNPT', location: 'India', type: 'sea' as const, transitTime: '10-16 days', freightRate: '$400-700/MT', handlingCapacity: 'Bulk carriers', forwarder: 'Evergreen Line India', forwarderContact: '+91-22-6630-0000' },
          ],
          regulations: [
            { authority: 'Philippine Bureau of Plant Industry', requirement: 'Plant quarantine import permit', document: 'PQA permit + COA + phytosanitary', processingTime: '21-30 days', notes: 'Philippines NFA regulates rice imports. 25% broken non-basmati in demand.' },
          ],
        },
      ],
    },
  ],
};

// ─── MARINE PRODUCTS (specific items) DATA (Export) ─────────────────────────
const marineProductsData = {
  name: 'Marine Products',
  type: 'export' as const,
  totalValue: '$8.2B',
  totalGrowth: '+6.4%',
  keyMarkets: ['USA', 'China', 'Japan', 'EU', 'Vietnam', 'Thailand', 'Bangladesh', 'UAE'],
  items: [
    {
      id: 'mp-surimi',
      name: 'Surimi (Fish Paste)',
      hsCode: '0304.91',
      value: '$480M',
      growth: '+4.2%',
      countries: [
        {
          name: 'Japan', flag: '🇯🇵', value: '$180M', share: '37.5%', growth: '+6.8%', status: 'surplus' as const,
          companies: [
            { name: 'Mare Food India', contact: 'Mr. K. R. Murthy (Director)', phone: '+91-484-274-0000', email: 'export@marefood.in', address: 'Kochi, Kerala', certification: ['ISO 9001', 'ISO 22000', 'HACCP', 'EU Approved'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Cochin Port', location: 'Kerala, India', type: 'sea' as const, transitTime: '18-25 days', freightRate: '$1,200-1,800/TEU (reefer)', handlingCapacity: 'Reefer containers', forwarder: 'Mitsui OSK Lines India', forwarderContact: '+91-484-232-0000' },
          ],
          regulations: [
            { authority: 'Japan MAFF', requirement: 'Imported seafood standards', document: 'MAFF approval + COA + heavy metal test', processingTime: '60-120 days', notes: 'Japan is premium surimi market. Alaska pollock surimi in high demand.' },
          ],
        },
      ],
    },
  ],
};

// ─── MISSING AGRICULTURE ITEMS DATA (Export) ─────────────────────────────────
const agricultureMissingData = {
  name: 'Agriculture - Other Items',
  type: 'export' as const,
  totalValue: '$4.8B',
  totalGrowth: '+12.6%',
  keyMarkets: ['China', 'Bangladesh', 'UAE', 'USA', 'Indonesia', 'Saudi Arabia', 'Vietnam', 'EU'],
  items: [
    {
      id: 'ag-sugar',
      name: 'Sugar (Raw & White)',
      hsCode: '1701',
      value: '$2.8B',
      growth: '+18.4%',
      countries: [
        {
          name: 'Indonesia', flag: '🇮🇩', value: '$640M', share: '22.9%', growth: '+24.6%', status: 'surplus' as const,
          companies: [
            { name: 'Balrampur Chini Mills (VMF Group)', contact: 'Mr. Vivek K. (CEO)', phone: '+91-522-266-0000', email: 'export@balrampurchinimills.com', website: 'https://balrampurchinimills.com', address: 'Balrampur, Uttar Pradesh 271201', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
            { name: 'Tata Chemicals (Sugar)', contact: 'Mr. R. N. Singh (Head)', phone: '+91-22-6645-1000', email: 'sugar@tatachem.com', website: 'https://tatachem.com', address: 'Tata Chemicals, Mumbai', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Mundra / JNPT', location: 'Gujarat / Mumbai', type: 'sea' as const, transitTime: '12-18 days', freightRate: '$400-700/MT', handlingCapacity: 'Bulk carriers', forwarder: 'Swiss Singapore India', forwarderContact: '+91-22-6630-0000' },
          ],
          regulations: [
            { authority: 'DGFT', requirement: 'Sugar export monitoring', document: 'Export permit + sugar export quota', processingTime: '14-30 days', notes: 'India sugar exports subject to quota system. Indonesia is top buyer.' },
            { authority: 'Indonesia Percepatan', requirement: 'Import permit for sugar', document: 'Import license + COA', processingTime: '30-60 days', notes: 'Indonesia consumes large quantities. Raw sugar for refineries.' },
          ],
        },
        {
          name: 'Bangladesh', flag: '🇧🇩', value: '$480M', share: '17.1%', growth: '+32.4%', status: 'surplus' as const,
          companies: [
            { name: 'Dhampur Sugar Mills', contact: 'Mr. A. K. Goel (CMD)', phone: '+91-592-252-0000', email: 'export@dhampursugar.com', website: 'https://dhampursugar.com', address: 'Dhampur, Uttar Pradesh 246761', certification: ['ISO 9001', 'ISO 14001'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Petrapole Border / Kolkata', location: 'India-Bangladesh', type: 'land' as const, transitTime: '2-5 days', freightRate: '$50-100/MT', handlingCapacity: 'Bulk trucks', forwarder: 'Border Logistics', forwarderContact: '+91-33-2220-0000' },
          ],
          regulations: [
            { authority: 'Bangladesh Ministry of Industries', requirement: 'Import authorization', document: 'Import license + quality cert', processingTime: '14-30 days', notes: 'Bangladesh has growing sugar demand. White sugar preferred.' },
          ],
        },
      ],
    },
    {
      id: 'ag-guar',
      name: 'Guar & Guar Products',
      hsCode: '1301.90',
      value: '$1.2B',
      growth: '+48.2%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$480M', share: '40.0%', growth: '+62.4%', status: 'surplus' as const,
          companies: [
            { name: 'India Glycols Ltd', contact: 'Mr. U. K. Gupta (MD)', phone: '+91-591-230-0000', email: 'export@indiaglycols.com', website: 'https://indiaglycols.com', address: 'Govindpur, Kashipur, Uttarakhand', certification: ['ISO 9001', 'ISO 14001', 'USFDA'], type: 'manufacturer' },
            { name: 'Laxness Gum India', contact: 'Mr. S. K. Gaur (CEO)', phone: '+91-9829-000-000', email: 'export@laxgum.com', address: 'Jodhpur, Rajasthan', certification: ['ISO 9001', 'USFDA'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Mundra / JNPT', location: 'Gujarat / Mumbai', type: 'sea' as const, transitTime: '28-38 days', freightRate: '$800-1,400/TEU', handlingCapacity: 'Bagged cargo', forwarder: 'Albatross Freight', forwarderContact: '+91-22-6610-0000' },
          ],
          regulations: [
            { authority: 'US FDA', requirement: 'Food grade guar compliance', document: 'USFDA registration + COA + purity test', processingTime: '14-30 days', notes: 'USA is top guar buyer. Used in food, cosmetics, and fracking (oil field). Price volatile.' },
          ],
        },
        {
          name: 'China', flag: '🇨🇳', value: '$320M', share: '26.7%', growth: '+54.8%', status: 'surplus' as const,
          companies: [
            { name: 'Lucid Colloids', contact: 'Mr. S. K. S. (CEO)', phone: '+91-141-400-0000', email: 'export@lucidcolloids.com', website: 'https://lucidcolloids.com', address: 'Jaipur, Rajasthan', certification: ['ISO 9001', 'USFDA'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Mundra / JNPT', location: 'India', type: 'sea' as const, transitTime: '18-25 days', freightRate: '$600-1,000/TEU', handlingCapacity: 'Bagged cargo', forwarder: 'COSCO India', forwarderContact: '+91-22-6630-0000' },
          ],
          regulations: [
            { authority: 'GACC China', requirement: 'Guar gum import registration', document: 'GACC registration + COA', processingTime: '30-60 days', notes: 'China buys guar for oil field and food applications. Growing demand.' },
          ],
        },
      ],
    },
    {
      id: 'ag-castor-oil',
      name: 'Castor Oil & Derivatives',
      hsCode: '1515.30',
      value: '$980M',
      growth: '+22.4%',
      countries: [
        {
          name: 'China', flag: '🇨🇳', value: '$280M', share: '28.6%', growth: '+18.4%', status: 'surplus' as const,
          companies: [
            { name: 'Adani Wilmar (Castor)', contact: 'Mr. Angshu M. (CEO)', phone: '+91-79-2644-1500', email: 'castor@adaniwilmar.com', website: 'https://adaniwilmar.com', address: 'Ahmedabad', certification: ['ISO 9001', 'ISO 14001', 'USFDA', 'REACH'], type: 'manufacturer' },
            { name: 'Gujarat Amratum Holdings', contact: 'Mr. P. K. Patel (MD)', phone: '+91-79-2640-0000', email: 'export@gah.co.in', address: 'Gandhinagar', certification: ['ISO 9001', 'USFDA', 'REACH'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Mundra Port', location: 'Gujarat, India', type: 'sea' as const, transitTime: '18-25 days', freightRate: '$500-900/MT (flexi tanks)', handlingCapacity: 'Flexi tank / IBC', forwarder: 'Ocean Sparkle', forwarderContact: '+91-22-6630-0000' },
          ],
          regulations: [
            { authority: 'DGFT', requirement: 'Castor oil export registration', document: 'Export registration + COA', processingTime: '7-14 days', notes: 'India supplies 80%+ of global castor oil. China buys for industrial use.' },
            { authority: 'GACC China', requirement: 'Vegetable oil import standards', document: 'Quality cert + COA + import permit', processingTime: '30-60 days', notes: 'China uses castor oil for lubricants, coatings, and cosmetics.' },
          ],
        },
        {
          name: 'USA', flag: '🇺🇸', value: '$165M', share: '16.8%', growth: '+28.6%', status: 'surplus' as const,
          companies: [
            { name: 'Kalea Natural Ingredients', contact: 'Mr. R. K. Sharma (Director)', phone: '+91-9327-000-000', email: 'export@kaleanatural.com', address: 'Mumbai', certification: ['ISO 9001', 'USFDA', 'REACH'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Mundra / JNPT', location: 'India', type: 'sea' as const, transitTime: '28-38 days', freightRate: '$800-1,400/MT (flexi tanks)', handlingCapacity: 'Flexi tank', forwarder: 'Maersk India', forwarderContact: '+91-22-6634-9000' },
          ],
          regulations: [
            { authority: 'US FDA', requirement: 'Food grade and industrial grade compliance', document: 'USFDA COA + purity test', processingTime: '14-30 days', notes: 'USA uses castor oil for bio-lubricants, cosmetics, and pharmaceuticals.' },
          ],
        },
      ],
    },
    {
      id: 'ag-fresh-vegetables',
      name: 'Fresh Vegetables',
      hsCode: '07',
      value: '$520M',
      growth: '+8.4%',
      countries: [
        {
          name: 'Bangladesh', flag: '🇧🇩', value: '$180M', share: '34.6%', growth: '+12.4%', status: 'surplus' as const,
          companies: [
            { name: 'N焉P Exports (Maharashtra)', contact: 'Mr. S. K. Patil (Director)', phone: '+91-22-4000-0000', email: 'export@nnpexports.com', address: 'Mumbai', certification: ['FSSAI', 'ISO 9001', 'HACCP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'Petrapole Border', location: 'Indo-Bangladesh Border', type: 'land' as const, transitTime: '1-3 days', freightRate: '$20-40/MT', handlingCapacity: 'Refrigerated trucks', forwarder: 'Border Fresh Logistics', forwarderContact: '+91-33-2220-0000' },
          ],
          regulations: [
            { authority: 'Bangladesh Ministry of Agriculture', requirement: 'Import permit for fresh produce', document: 'Import permit + phytosanitary', processingTime: '14-30 days', notes: 'Onion is major export. Bangladesh depends heavily on Indian vegetables.' },
          ],
        },
      ],
    },
    {
      id: 'ag-processed-fruits',
      name: 'Processed Fruits & Fruit Juice',
      hsCode: '2009',
      value: '$480M',
      growth: '+10.2%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$120M', share: '25.0%', growth: '+14.6%', status: 'surplus' as const,
          companies: [
            { name: 'Alchemist Food Products', contact: 'Mr. P. K. Gupta (Director)', phone: '+91-181-500-0000', email: 'export@alchemistfoods.com', address: 'Jalandhar, Punjab', certification: ['ISO 9001', 'FSSAI', 'USFDA', 'HACCP'], type: 'manufacturer' },
          ],
          ports: [
            { port: 'JNPT Mumbai', location: 'Mumbai', type: 'sea' as const, transitTime: '28-35 days', freightRate: '$800-1,400/TEU', handlingCapacity: 'Aseptic bags in containers', forwarder: 'DHL India', forwarderContact: '+91-22-6630-0000' },
          ],
          regulations: [
            { authority: 'US FDA', requirement: 'FSMA compliance for processed foods', document: 'FDA registration + FSVP + HACCP', processingTime: '30-60 days', notes: 'USA requires FSMA compliance. Mango pulp, pomegranate juice in demand.' },
          ],
        },
      ],
    },
  ],
};

// ─── COAL DATA (Import) ─────────────────────────────────────────────────────
const coalData = {
  name: 'Coal',
  type: 'import' as const,
  totalValue: '$42.6B',
  totalGrowth: '-8.4%',
  keyMarkets: ['Indonesia', 'Australia', 'USA', 'South Africa', 'Russia'],
  items: [
    {
      id: 'cl-thermal-coal',
      name: 'Thermal Coal',
      hsCode: '2701',
      value: '$28.4B',
      growth: '-12.6%',
      countries: [
        {
          name: 'Indonesia', flag: '🇮🇩', value: '$14.2B', share: '50.0%', growth: '-8.4%', status: 'deficit' as const,
          companies: [
            { name: 'PT Bumi Resources (Import via India)', contact: 'Mr. D. S. (Coal Trading)', phone: '+91-22-6600-0000', email: 'import@bumi-coal.com', address: 'Trading via Mumbai', certification: [], type: 'buyer' },
          ],
          ports: [
            { port: 'Paradip / Mundra / Haldia', location: 'India', type: 'sea' as const, transitTime: '5-10 days', freightRate: '$8-15/MT (cape size)', handlingCapacity: 'Cape size bulk carriers', forwarder: 'Pacific Basin Shipping', forwarderContact: '+65-6321-0000' },
          ],
          regulations: [
            { authority: 'Directorate General of Foreign Trade (DGFT)', requirement: 'Coal import monitoring', document: 'Import declaration + quality cert', processingTime: '3-7 days', notes: 'Indonesia supplies 50%+ of Indian thermal coal. Used in power plants.' },
          ],
        },
        {
          name: 'Australia', flag: '🇦🇺', value: '$8.6B', share: '30.3%', growth: '-16.4%', status: 'deficit' as const,
          companies: [
            { name: 'BHP (Import via India)', contact: 'Mr. J. K. (Coal Trading)', phone: '+91-22-4000-0000', email: 'coal@bhpbilliton.in', website: 'https://bhp.com', address: 'Trading via Singapore', certification: ['ISO 9001', 'ISO 14001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Paradip / Vizag / Haldia', location: 'India', type: 'sea' as const, transitTime: '14-20 days', freightRate: '$12-20/MT (cape)', handlingCapacity: 'Cape size vessels', forwarder: 'Oldendorff Carriers', forwarderContact: '+65-6506-0000' },
          ],
          regulations: [
            { authority: 'Indian Customs', requirement: 'Coal import clearance', document: 'Bill of entry + quality cert + customs duty', processingTime: '2-5 days', notes: 'Australia provides high calorific value coal. Used in supercritical power plants.' },
          ],
        },
      ],
    },
    {
      id: 'cl-coking-coal',
      name: 'Coking Coal',
      hsCode: '2701.20',
      value: '$12.8B',
      growth: '-2.4%',
      countries: [
        {
          name: 'Australia', flag: '🇦🇺', value: '$8.4B', share: '65.6%', growth: '+4.2%', status: 'deficit' as const,
          companies: [
            { name: 'Tata Steel (Coking Coal Import)', contact: 'Mr. T. V. Narendran (CEO)', phone: '+91-33-6607-8282', email: 'import@tatasteel.com', website: 'https://tatasteel.com', address: 'Tata Steel, Jamshedpur 831001', certification: ['ISO 9001', 'ISO 14001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Paradip / Haldia / Dhamra', location: 'India', type: 'sea' as const, transitTime: '14-20 days', freightRate: '$15-25/MT (cape)', handlingCapacity: 'Cape size bulk carriers', forwarder: 'Star Bulk Carriers', forwarderContact: '+91-22-4000-0000' },
          ],
          regulations: [
            { authority: 'DGFT', requirement: 'Coking coal import for steel', document: 'Import declaration + quality cert (GCV, ash)', processingTime: '3-7 days', notes: 'Coking coal essential for steel making. Australia preferred for low ash content.' },
          ],
        },
      ],
    },
  ],
};

// ─── FERTILIZERS DATA (Import) ───────────────────────────────────────────────
const fertilizersImportData = {
  name: 'Fertilizers',
  type: 'import' as const,
  totalValue: '$12.4B',
  totalGrowth: '+18.6%',
  keyMarkets: ['China', 'UAE', 'Saudi Arabia', 'Russia', 'USA', 'Jordan', 'Morocco', 'Egypt'],
  items: [
    {
      id: 'fe-urea',
      name: 'Urea',
      hsCode: '3102.10',
      value: '$6.8B',
      growth: '+22.4%',
      countries: [
        {
          name: 'UAE', flag: '🇦🇪', value: '$1.8B', share: '26.5%', growth: '+16.8%', status: 'deficit' as const,
          companies: [
            { name: 'Fertil (UAE) - Indian Import', contact: 'Mr. A. K. (Procurement)', phone: '+971-2-603-5000', email: 'exports@fertil.ae', website: 'https://fertil.ae', address: 'Fertil, Abu Dhabi, UAE', certification: ['ISO 9001', 'ISO 14001'], type: 'buyer' },
            { name: 'Fertilizers and Chemicals (FACT)', contact: 'Mr. R. K. Singh (MD)', phone: '+91-471-257-2000', email: 'purchase@fact.co.in', website: 'https://fact.co.in', address: 'FACT, Udyogamandal, Kerala 683501', certification: ['ISO 9001', 'ISO 14001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Cochin / Mangalore / JNPT', location: 'India', type: 'sea' as const, transitTime: '7-12 days', freightRate: '$20-40/MT (bulk)', handlingCapacity: 'Bulk carriers + bagged', forwarder: 'Transocean Shipping', forwarderContact: '+91-484-232-0000' },
          ],
          regulations: [
            { authority: 'Department of Fertilizers, India', requirement: 'Import registration and subsidy clearance', document: 'Import permit + quality cert + subsidy claim', processingTime: '7-14 days', notes: 'Urea imports regulated by government. Subsidy scheme for domestic sale.' },
            { authority: 'UAE MOCCAE', requirement: 'Fertilizer export compliance', document: 'Export permit + COA + material safety data', processingTime: '14-30 days', notes: 'UAE is major urea exporter. OCP Morocco also supplies significant quantities.' },
          ],
        },
        {
          name: 'China', flag: '🇨🇳', value: '$1.2B', share: '17.6%', growth: '+28.4%', status: 'deficit' as const,
          companies: [
            { name: 'Sinofert Holdings (Import)', contact: 'Mr. K. L. (Trading)', phone: '+86-10-6600-0000', email: 'import@sinofert.cn', website: 'https://sinofert.cn', address: 'Beijing, China', certification: ['ISO 9001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Mangalore / JNPT', location: 'India', type: 'sea' as const, transitTime: '12-18 days', freightRate: '$25-45/MT', handlingCapacity: 'Bulk carriers', forwarder: 'COSCO India', forwarderContact: '+91-22-6630-0000' },
          ],
          regulations: [
            { authority: 'DGFT', requirement: 'Fertilizer import monitoring', document: 'Import declaration + quality cert', processingTime: '7-14 days', notes: 'China supplies urea in granular and prilled form.' },
          ],
        },
      ],
    },
    {
      id: 'fe-dap',
      name: 'DAP (Di-Ammonium Phosphate)',
      hsCode: '3103.10',
      value: '$4.2B',
      growth: '+14.8%',
      countries: [
        {
          name: 'Jordan', flag: '🇯🇴', value: '$980M', share: '23.3%', growth: '+18.6%', status: 'deficit' as const,
          companies: [
            { name: 'Jordan Phosphate Mines Company (JPMC)', contact: 'Mr. M. A. Al-Shaer (CEO)', phone: '+962-6-580-0000', email: 'export@jordanphosphate.com', website: 'https://jordanphosphate.com', address: 'Amman, Jordan', certification: ['ISO 9001', 'ISO 14001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Mundra / Kandla / JNPT', location: 'India', type: 'sea' as const, transitTime: '14-20 days', freightRate: '$25-45/MT', handlingCapacity: 'Bulk carriers', forwarder: 'GAC Shipping', forwarderContact: '+971-4-805-0000' },
          ],
          regulations: [
            { authority: 'Department of Fertilizers India', requirement: 'DAP import subsidy registration', document: 'Import registration + quality cert', processingTime: '7-14 days', notes: 'Jordan and Morocco are major DAP suppliers. India also imports from USA and Saudi Arabia.' },
          ],
        },
      ],
    },
    {
      id: 'fe-mop',
      name: 'MOP (Muriate of Potash)',
      hsCode: '3104.20',
      value: '$1.8B',
      growth: '+12.4%',
      countries: [
        {
          name: 'Jordan', flag: '🇯🇴', value: '$540M', share: '30.0%', growth: '+8.4%', status: 'deficit' as const,
          companies: [
            { name: 'Arab Potash Company (APC)', contact: 'Mr. K. F. (Export Manager)', phone: '+962-6-520-0000', email: 'export@apc.com.jo', website: 'https://apc.com.jo', address: 'Amman, Jordan', certification: ['ISO 9001', 'ISO 14001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Mundra / Kandla', location: 'India', type: 'sea' as const, transitTime: '14-20 days', freightRate: '$25-45/MT', handlingCapacity: 'Bulk carriers', forwarder: 'Ocean Freight India', forwarderContact: '+91-22-4000-0000' },
          ],
          regulations: [
            { authority: 'India FCO (Fertilizer Control Order)', requirement: 'MOP import quality control', document: 'Import permit + KCl content cert', processingTime: '14-30 days', notes: 'MOP imported from Jordan, Russia, Israel. KRL brand preferred.' },
          ],
        },
      ],
    },
  ],
};

// ─── PLASTIC RAW MATERIALS DATA (Import) ────────────────────────────────────
const plasticRawData = {
  name: 'Plastic Raw Materials',
  type: 'import' as const,
  totalValue: '$14.8B',
  totalGrowth: '-4.2%',
  keyMarkets: ['Saudi Arabia', 'UAE', 'China', 'South Korea', 'Taiwan', 'USA', 'Singapore', 'Japan'],
  items: [
    {
      id: 'prm-lldpe',
      name: 'LLDPE (Linear Low Density Polyethylene)',
      hsCode: '3901.10',
      value: '$3.2B',
      growth: '-2.8%',
      countries: [
        {
          name: 'Saudi Arabia', flag: '🇸🇦', value: '$960M', share: '30.0%', growth: '-4.2%', status: 'deficit' as const,
          companies: [
            { name: 'SABIC (Saudi Basic Industries)', contact: 'Mr. Yousef Al-Benyan (CEO)', phone: '+966-11-225-8000', email: 'export@sabic.com', website: 'https://sabic.com', address: 'SABIC HQ, Riyadh, Saudi Arabia', certification: ['ISO 9001', 'ISO 14001', 'REACH', 'RoHS'], type: 'buyer' },
          ],
          ports: [
            { port: 'JNPT / Mundra / Chennai', location: 'India', type: 'sea' as const, transitTime: '12-18 days', freightRate: '$150-300/MT', handlingCapacity: 'Flexi bags / granules', forwarder: 'Hapag-Lloyd India', forwarderContact: '+91-22-6630-0000' },
          ],
          regulations: [
            { authority: 'BIS', requirement: 'Plastic granule quality standards (IS 10146)', document: 'BIS certification + COA + test reports', processingTime: '30-60 days', notes: 'Saudi Arabia is top LLDPE supplier. Films and packaging applications.' },
          ],
        },
        {
          name: 'UAE', flag: '🇦🇪', value: '$480M', share: '15.0%', growth: '-1.8%', status: 'deficit' as const,
          companies: [
            { name: 'Borouge (Abu Dhabi)', contact: 'Mr. Ahmed Al Oboodi (Sales Dir)', phone: '+971-2-603-5000', email: 'sales@borouge.com', website: 'https://borouge.com', address: 'Borouge, Ruwais, Abu Dhabi', certification: ['ISO 9001', 'ISO 14001', 'REACH'], type: 'buyer' },
          ],
          ports: [
            { port: 'JNPT / Mundra', location: 'India', type: 'sea' as const, transitTime: '6-10 days', freightRate: '$100-200/MT', handlingCapacity: 'Granules in containers', forwarder: 'MSC India', forwarderContact: '+91-22-6734-9000' },
          ],
          regulations: [
            { authority: 'Indian Customs', requirement: 'Plastic import classification', document: 'Bill of entry + COO + COA', processingTime: '1-3 days', notes: 'UAE is regional plastics hub. Borouge and Borealis are key suppliers.' },
          ],
        },
      ],
    },
    {
      id: 'prm-pp',
      name: 'PP (Polypropylene)',
      hsCode: '3902.10',
      value: '$4.1B',
      growth: '-6.4%',
      countries: [
        {
          name: 'South Korea', flag: '🇰🇷', value: '$1.2B', share: '29.3%', growth: '-8.4%', status: 'deficit' as const,
          companies: [
            { name: 'SK Geocentric (SKGC)', contact: 'Mr. Ahn Joon-ki (VP)', phone: '+82-52-940-0000', email: 'export@skgc.com', website: 'https://skgc.com', address: 'Ulsan, South Korea', certification: ['ISO 9001', 'ISO 14001', 'REACH'], type: 'buyer' },
          ],
          ports: [
            { port: 'JNPT / Chennai / Tuticorin', location: 'India', type: 'sea' as const, transitTime: '10-16 days', freightRate: '$150-300/MT', handlingCapacity: 'Granules in containers', forwarder: 'HMM India', forwarderContact: '+82-2-3782-0000' },
          ],
          regulations: [
            { authority: 'Indian BIS', requirement: 'PP quality standard (IS 10948)', document: 'BIS cert + COA', processingTime: '30-60 days', notes: 'South Korea is major PP supplier. Homopolymer and copolymer grades.' },
          ],
        },
      ],
    },
    {
      id: 'prm-pvc',
      name: 'PVC (Polyvinyl Chloride)',
      hsCode: '3904.10',
      value: '$3.6B',
      growth: '-8.2%',
      countries: [
        {
          name: 'Taiwan', flag: '🇹🇼', value: '$980M', share: '27.2%', growth: '-6.8%', status: 'deficit' as const,
          companies: [
            { name: 'Formosa Plastics Taiwan', contact: 'Mr. C. C. (Sales)', phone: '+886-2-8961-0000', email: 'export@formosa.com.tw', website: 'https://formosa.com.tw', address: 'Taipei, Taiwan', certification: ['ISO 9001', 'REACH'], type: 'buyer' },
          ],
          ports: [
            { port: 'Chennai / JNPT / Mundra', location: 'India', type: 'sea' as const, transitTime: '8-14 days', freightRate: '$150-280/MT', handlingCapacity: 'Granules in containers', forwarder: 'Evergreen India', forwarderContact: '+886-2-7702-0000' },
          ],
          regulations: [
            { authority: 'BIS', requirement: 'PVC quality standard (IS 1745)', document: 'BIS cert + COA + heavy metal test', processingTime: '30-60 days', notes: 'Taiwan (Formosa) and South Korea are top PVC suppliers. Used in pipes and profiles.' },
          ],
        },
      ],
    },
  ],
};

// ─── VEGETABLE OILS DATA (Import) ───────────────────────────────────────────
const vegetableOilsData = {
  name: 'Vegetable Oils',
  type: 'import' as const,
  totalValue: '$18.4B',
  totalGrowth: '+6.8%',
  keyMarkets: ['Indonesia', 'Malaysia', 'Argentina', 'Brazil', 'Ukraine', 'Russia', 'UAE'],
  items: [
    {
      id: 'vo-cpo',
      name: 'Crude Palm Oil (CPO)',
      hsCode: '1511.10',
      value: '$8.2B',
      growth: '+8.4%',
      countries: [
        {
          name: 'Indonesia', flag: '🇮🇩', value: '$5.6B', share: '68.3%', growth: '+12.4%', status: 'deficit' as const,
          companies: [
            { name: 'PT Astra International (Trading via India)', contact: 'Mr. S. K. (Import Manager)', phone: '+91-22-4000-0000', email: 'cpo@import.co.in', website: 'https://astra.co.id', address: 'Jakarta, Indonesia', certification: ['RSPO', 'ISO 9001'], type: 'buyer' },
            { name: 'Musim Mas Group', contact: 'Mr. Hendri S. (Export Head)', phone: '+62-21-8799-0000', email: 'export@musimmas.com', website: 'https://musimmas.com', address: 'Medan, Sumatra, Indonesia', certification: ['RSPO', 'ISO 9001', 'ISO 14001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Mundra / JNPT / Kakinada', location: 'India', type: 'sea' as const, transitTime: '8-14 days', freightRate: '$80-150/MT (tanker)', handlingCapacity: 'LR tankers', forwarder: 'Pennstar Shipping', forwarderContact: '+91-22-4000-0000' },
          ],
          regulations: [
            { authority: 'FSSAI', requirement: 'Edible oil quality standards', document: 'FSSAI import clearance + COA + peroxide value', processingTime: '3-7 days', notes: 'Indonesia supplies 65%+ of Indian CPO. Palm oil used in food industry and cosmetics.' },
            { authority: 'Indonesia DGTrade', requirement: 'Export permit and FFB tracking', document: 'Export declaration + RSPO cert', processingTime: '7-14 days', notes: 'RSPO certification becoming mandatory for EU-aligned buyers.' },
          ],
        },
        {
          name: 'Malaysia', flag: '🇲🇾', value: '$2.1B', share: '25.6%', growth: '+2.8%', status: 'deficit' as const,
          companies: [
            { name: 'Wilmar International (Malaysia)', contact: 'Mr. Kuok Khoon Hong (CEO)', phone: '+60-3-8949-0000', email: 'export@wilmar.com', website: 'https://wilmar-international.com', address: 'Kuala Lumpur, Malaysia', certification: ['RSPO', 'ISO 9001', 'ISO 14001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Mundra / JNPT', location: 'India', type: 'sea' as const, transitTime: '6-10 days', freightRate: '$60-120/MT', handlingCapacity: 'Tanker vessels', forwarder: 'AET Tankers', forwarderContact: '+60-3-2084-0000' },
          ],
          regulations: [
            { authority: 'Malaysian Palm Oil Board (MPOB)', requirement: 'Export license and MPOB license', document: 'MPOB export license + COA + sustainability cert', processingTime: '7-14 days', notes: 'Malaysia and Indonesia are global CPO giants. India is worlds largest importer.' },
          ],
        },
      ],
    },
    {
      id: 'vo-soybean-oil',
      name: 'Soybean Oil',
      hsCode: '1507.10',
      value: '$4.8B',
      growth: '+4.2%',
      countries: [
        {
          name: 'Argentina', flag: '🇦🇷', value: '$2.4B', share: '50.0%', growth: '+6.8%', status: 'deficit' as const,
          companies: [
            { name: 'Cargill Argentina (Export to India)', contact: 'Mr. Pablo B. (Trading)', phone: '+54-11-4894-0000', email: 'export@cargill.com.ar', website: 'https://cargill.com', address: 'Buenos Aires, Argentina', certification: ['Non-GMO verified', 'ISO 9001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Mundra / JNPT / Kolkata', location: 'India', type: 'sea' as const, transitTime: '32-42 days', freightRate: '$100-180/MT', handlingCapacity: 'Tanker vessels', forwarder: 'Cargill Ocean Transportation', forwarderContact: '+1-952-742-0000' },
          ],
          regulations: [
            { authority: 'FSSAI', requirement: 'Soybean oil quality standards', document: 'COA + acidity + peroxide test', processingTime: '3-7 days', notes: 'Argentina is worlds largest soybean oil exporter. India imports for edible oil blending.' },
          ],
        },
      ],
    },
    {
      id: 'vo-sunflower-oil',
      name: 'Sunflower Oil',
      hsCode: '1512.11',
      value: '$4.1B',
      growth: '+12.8%',
      countries: [
        {
          name: 'Ukraine', flag: '🇺🇦', value: '$1.8B', share: '43.9%', growth: '+28.4%', status: 'deficit' as const,
          companies: [
            { name: 'Kernel Holding (Ukraine)', contact: 'Mr. I. M. (Export)', phone: '+380-44-591-0000', email: 'export@kernel.in.ua', website: 'https://kernel.in.ua', address: 'Kyiv, Ukraine', certification: ['ISO 9001', 'Non-GMO'], type: 'buyer' },
          ],
          ports: [
            { port: 'Mundra / JNPT', location: 'India', type: 'sea' as const, transitTime: '22-30 days', freightRate: '$120-200/MT', handlingCapacity: 'Tanker vessels', forwarder: 'CMA CGM India', forwarderContact: '+91-22-6660-0000' },
          ],
          regulations: [
            { authority: 'FSSAI', requirement: 'Sunflower oil quality (IS 3445)', document: 'COA + purity + peroxide test', processingTime: '3-7 days', notes: 'Ukraine supplies 40%+ despite conflict. High oleic sunflower oil in demand.' },
          ],
        },
        {
          name: 'Russia', flag: '🇷🇺', value: '$980M', share: '23.9%', growth: '+42.8%', status: 'deficit' as const,
          companies: [
            { name: 'Russian Grain & Oilseeds (Export)', contact: 'Mr. V. K. (Trade)', phone: '+7-495-000-0000', email: 'export@rusagro.com', website: 'https://rusagro.com', address: 'Moscow, Russia', certification: ['ISO 9001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Mundra / JNPT', location: 'India', type: 'sea' as const, transitTime: '18-26 days', freightRate: '$100-180/MT', handlingCapacity: 'Tanker vessels', forwarder: 'MSC India', forwarderContact: '+91-22-6734-9000' },
          ],
          regulations: [
            { authority: 'FSSAI', requirement: 'Edible oil standards', document: 'COA + quality test', processingTime: '3-7 days', notes: 'Russia sunflower oil imports surged due to Ukraine war supply shift.' },
          ],
        },
      ],
    },
  ],
};

// ─── PRECIOUS METALS DATA (Import) ──────────────────────────────────────────
const preciousMetalsData = {
  name: 'Gold & Precious Metals',
  type: 'import' as const,
  totalValue: '$62.4B',
  totalGrowth: '+8.2%',
  keyMarkets: ['Switzerland', 'UAE', 'Australia', 'USA', 'South Africa', 'Hong Kong', 'Singapore', 'UK'],
  items: [
    {
      id: 'gpm-gold-bullion',
      name: 'Gold Bullion',
      hsCode: '7108.13',
      value: '$54.2B',
      growth: '+9.4%',
      countries: [
        {
          name: 'Switzerland', flag: '🇨🇭', value: '$18.4B', share: '33.9%', growth: '+12.4%', status: 'deficit' as const,
          companies: [
            { name: 'Metalor Technologies SA', contact: 'Mr. F. M. (Export Director)', phone: '+41-32-730-7000', email: 'export@metalor.com', website: 'https://metalor.com', address: 'Marin-Epagnier, Switzerland', certification: ['LBMA', 'ISO 9001', 'RJC'], type: 'buyer' },
          ],
          ports: [
            { port: 'Chennai International Airport / Mumbai', location: 'India', type: 'air' as const, transitTime: '1-2 days', freightRate: '$0.5-1/g (armored)', handlingCapacity: 'Air cargo + secure vault', forwarder: 'Brinks India', forwarderContact: '+91-22-6630-0000' },
          ],
          regulations: [
            { authority: 'RBI (Reserve Bank of India)', requirement: 'Gold import via RBI approved channels', document: 'Import license + RBI approval + hallmark certification', processingTime: '7-14 days', notes: 'Switzerland is top gold supplier. LBMA approved refiners only. 24K 995 hallmark mandatory.' },
            { authority: 'DGFT', requirement: 'Gold import policy compliance', document: 'Import authorization + COA + purity cert', processingTime: '3-7 days', notes: 'India is worlds largest gold consumer. Gold used in jewellery and investment.' },
          ],
        },
        {
          name: 'UAE', flag: '🇦🇪', value: '$12.8B', share: '23.6%', growth: '+6.8%', status: 'deficit' as const,
          companies: [
            { name: 'Kaloti Precious Metals (UAE)', contact: 'Mr. M. K. (CEO)', phone: '+971-4-385-0000', email: 'export@kaloti.ae', website: 'https://kaloti.ae', address: 'Dubai Gold Souk Area, Dubai', certification: ['LBMA', 'ISO 9001', 'RJC'], type: 'buyer' },
          ],
          ports: [
            { port: 'Chennai Airport / Mumbai Port', location: 'India', type: 'air/sea' as const, transitTime: '1-5 days', freightRate: '$0.5-1/g', handlingCapacity: 'Armored transport', forwarder: 'Transguard Emirates', forwarderContact: '+971-4-600-0000' },
          ],
          regulations: [
            { authority: 'UAE DMCC', requirement: 'Gold export compliance', document: 'COO + LBMA cert + COA', processingTime: '3-7 days', notes: 'UAE (Dubai) is major gold hub. DGCZ (Dubai Good Delivery) certification needed.' },
          ],
        },
        {
          name: 'Australia', flag: '🇦🇺', value: '$6.4B', share: '11.8%', growth: '+18.4%', status: 'deficit' as const,
          companies: [
            { name: 'Perth Mint (Australia)', contact: 'Mr. Ross M. (CEO)', phone: '+61-8-9421-7000', email: 'export@perthmint.com', website: 'https://perthmint.com.au', address: 'Perth, Western Australia', certification: ['LBMA', 'ISO 9001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Chennai / Mumbai', location: 'India', type: 'air' as const, transitTime: '1-2 days', freightRate: '$0.5-1/g', handlingCapacity: 'Air cargo', forwarder: 'Qantas Freight', forwarderContact: '+61-2-9691-0000' },
          ],
          regulations: [
            { authority: 'Australian Government', requirement: 'Gold export documentation', document: 'COO + LBMA cert + purity report', processingTime: '3-7 days', notes: 'Australia is growing gold supplier. Perth Mint is renowned refiner.' },
          ],
        },
      ],
    },
    {
      id: 'gpm-silver-bullion',
      name: 'Silver Bullion',
      hsCode: '7106.91',
      value: '$3.8B',
      growth: '+24.6%',
      countries: [
        {
          name: 'UK', flag: '🇬🇧', value: '$1.1B', share: '28.9%', growth: '+32.4%', status: 'deficit' as const,
          companies: [
            { name: 'John Reed & Co (London)', contact: 'Mr. David H. (Director)', phone: '+44-20-7930-0000', email: 'export@johnreed.com', website: 'https://johnreed.com', address: 'London, UK', certification: ['LBMA', 'ISO 9001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Chennai Airport / Mumbai', location: 'India', type: 'air' as const, transitTime: '1-2 days', freightRate: '$0.2-0.5/g', handlingCapacity: 'Secure transport', forwarder: 'Malca Amit India', forwarderContact: '+91-22-4000-0000' },
          ],
          regulations: [
            { authority: 'RBI', requirement: 'Silver import guidelines', document: 'Import declaration + COO', processingTime: '3-7 days', notes: 'UK (mainly London) is silver trading hub. Silver used in jewellery, electronics, solar.' },
          ],
        },
      ],
    },
  ],
};

// ─── MACHINERY & EQUIPMENT DATA (Import) ────────────────────────────────────
const machineryImportData = {
  name: 'Machinery & Equipment',
  type: 'import' as const,
  totalValue: '$38.6B',
  totalGrowth: '+12.4%',
  keyMarkets: ['China', 'Germany', 'Japan', 'South Korea', 'USA', 'Taiwan', 'Italy', 'Switzerland'],
  items: [
    {
      id: 'me-cnc-machines',
      name: 'CNC Machines',
      hsCode: '8458',
      value: '$6.4B',
      growth: '+14.8%',
      countries: [
        {
          name: 'China', flag: '🇨🇳', value: '$2.8B', share: '43.8%', growth: '+18.4%', status: 'deficit' as const,
          companies: [
            { name: 'DMG Mori (China)', contact: 'Mr. Chen W. (Sales)', phone: '+86-21-6898-0000', email: 'export@dmgmori.cn', website: 'https://dmgmori.cn', address: 'Shanghai, China', certification: ['ISO 9001', 'CE'], type: 'buyer' },
          ],
          ports: [
            { port: 'JNPT / Chennai / Mundra', location: 'India', type: 'sea' as const, transitTime: '18-25 days', freightRate: '$1,000-2,000/TEU', handlingCapacity: 'Heavy lift cargo', forwarder: 'Rhenus Logistics India', forwarderContact: '+91-22-6630-0000' },
          ],
          regulations: [
            { authority: 'DGFT', requirement: 'Import of CNC machines', document: 'Import declaration + technical specs + warranty', processingTime: '7-14 days', notes: 'China supplies budget CNC machines. Germany and Japan for high-end.' },
          ],
        },
        {
          name: 'Germany', flag: '🇩🇪', value: '$1.6B', share: '25.0%', growth: '+8.4%', status: 'deficit' as const,
          companies: [
            { name: 'Trumpf India (German subsidiary)', contact: 'Mr. R. K. Sharma (MD)', phone: '+91-22-4000-0000', email: 'info@trumpf.com', website: 'https://trumpf.com', address: 'Pune, Maharashtra', certification: ['ISO 9001', 'CE'], type: 'buyer' },
          ],
          ports: [
            { port: 'JNPT / Chennai', location: 'India', type: 'sea' as const, transitTime: '28-35 days', freightRate: '$1,500-2,500/TEU', handlingCapacity: 'Heavy lift + flat rack', forwarder: 'Kuehne+Nagel India', forwarderContact: '+91-22-6640-1000' },
          ],
          regulations: [
            { authority: 'Indian Customs', requirement: 'CNC machine import classification', document: 'Bill of entry + technical docs + warranty', processingTime: '7-14 days', notes: 'Germany (DMG Mori, Trumpf, Siemens) dominates high-end CNC. 5-axis machines in demand.' },
          ],
        },
      ],
    },
    {
      id: 'me-solar-pv',
      name: 'Solar PV Equipment',
      hsCode: '8541.40',
      value: '$8.2B',
      growth: '+42.8%',
      countries: [
        {
          name: 'China', flag: '🇨🇳', value: '$6.8B', share: '82.9%', growth: '+48.6%', status: 'deficit' as const,
          companies: [
            { name: 'Longi Solar (China)', contact: 'Mr. Li Zhenguo (President)', phone: '+86-29-6699-6000', email: 'export@longisolar.com', website: 'https://longisolar.com', address: 'Xian, Shaanxi, China', certification: ['IEC', 'ISO 9001', 'ISO 14001'], type: 'buyer' },
            { name: 'Jinko Solar', contact: 'Mr. Xiande Li (Chairman)', phone: '+86-21-5183-1888', email: 'export@jinkosolar.com', website: 'https://jinkosolar.com', address: 'Shanghai, China', certification: ['IEC', 'ISO 9001'], type: 'buyer' },
          ],
          ports: [
            { port: 'JNPT / Mundra / Chennai', location: 'India', type: 'sea' as const, transitTime: '18-28 days', freightRate: '$800-1,500/TEU', handlingCapacity: 'Flat rack + containers', forwarder: 'CMA CGM India', forwarderContact: '+91-22-6660-0000' },
          ],
          regulations: [
            { authority: 'MNRE (Ministry of New & Renewable Energy)', requirement: 'ALMM (Approved List of Models and Manufacturers)', document: 'ALMM listing + BIS certification + IEC test report', processingTime: '60-120 days', notes: 'MNRE ALMM mandatory. Chinese modules under scrutiny due to PLI scheme and anti-dumping.' },
            { authority: 'BIS', requirement: 'Solar PV module standards (IS 14286)', document: 'BIS test report + factory inspection', processingTime: '60-90 days', notes: 'BIS certification mandatory for solar modules in India.' },
          ],
        },
      ],
    },
    {
      id: 'me-medical-equipment',
      name: 'Medical Equipment',
      hsCode: '9018',
      value: '$4.8B',
      growth: '+16.4%',
      countries: [
        {
          name: 'USA', flag: '🇺🇸', value: '$1.4B', share: '29.2%', growth: '+12.8%', status: 'deficit' as const,
          companies: [
            { name: 'Medtronic India', contact: 'Mr. Madan K. (MD)', phone: '+91-124-487-0000', email: 'info@medtronic.com', website: 'https://medtronic.com/in', address: 'Gurgaon, Haryana 122001', certification: ['USFDA', 'ISO 13485', 'CE'], type: 'buyer' },
            { name: 'Johnson & Johnson India', contact: 'Mr. Vikrant B. (MD)', phone: '+91-22-6665-8000', email: 'info@jnj.in', website: 'https://jnj.com/in', address: 'Mumbai', certification: ['USFDA', 'ISO 13485', 'CE'], type: 'buyer' },
          ],
          ports: [
            { port: 'JNPT / Chennai Airport', location: 'India', type: 'air/sea' as const, transitTime: '20-30 days (sea) / 2-5 days (air)', freightRate: '$1,000-2,000/TEU or $5-10/kg air', handlingCapacity: 'Temperature controlled', forwarder: 'Kuehne+Nagel India', forwarderContact: '+91-22-6640-1000' },
          ],
          regulations: [
            { authority: 'CDSCO (Central Drugs Standard Control Organization)', requirement: 'Medical device import registration', document: 'CDSCO registration + import license + Free Sale Certificate', processingTime: '90-180 days', notes: 'USA is top medical equipment supplier. CDSCO classification based on risk. Class A/B/C/D.' },
          ],
        },
        {
          name: 'Germany', flag: '🇩🇪', value: '$980M', share: '20.4%', growth: '+18.2%', status: 'deficit' as const,
          companies: [
            { name: 'Siemens Healthineers India', contact: 'Mr. G. K. (MD)', phone: '+91-22-3967-7000', email: 'info.healthineers@siemens.com', website: 'https://siemens-healthineers.com', address: 'Mumbai', certification: ['ISO 13485', 'CE'], type: 'buyer' },
          ],
          ports: [
            { port: 'JNPT / Mumbai Airport', location: 'India', type: 'air/sea' as const, transitTime: '25-35 days', freightRate: '$1,200-2,000/TEU', handlingCapacity: 'Sensitive cargo', forwarder: 'DHL India', forwarderContact: '+91-22-6630-0000' },
          ],
          regulations: [
            { authority: 'CDSCO', requirement: 'Medical device registration', document: 'Import license + device master file', processingTime: '90-180 days', notes: 'Germany (Siemens, Philips, Roche) supplies high-end imaging and diagnostics equipment.' },
          ],
        },
      ],
    },
  ],
};

// ─── CRUDE OIL DATA (Import) ─────────────────────────────────────────────────
const crudeOilData = {
  name: 'Crude Oil',
  type: 'import' as const,
  totalValue: '$168.2B',
  totalGrowth: '+4.2%',
  keyMarkets: ['Iraq', 'Saudi Arabia', 'UAE', 'Russia', 'USA', 'Nigeria', 'Angola', 'Colombia'],
  items: [
    {
      id: 'co-heavy-crude',
      name: 'Heavy Crude Oil',
      hsCode: '2709.00',
      value: '$92.4B',
      growth: '+6.8%',
      countries: [
        {
          name: 'Iraq', flag: '🇮🇶', value: '$38.4B', share: '41.6%', growth: '+8.4%', status: 'deficit' as const,
          companies: [
            { name: 'Basra Oil Company (Iraq)', contact: 'Mr. Alaa K. (Export Director)', phone: '+964-1-778-0000', email: 'export@basraoil.gov.iq', address: 'Basra, Iraq', certification: ['API', 'ISO 9001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Mundra / JNPT / Paradip', location: 'India', type: 'sea' as const, transitTime: '14-20 days', freightRate: '$15-25/MT (VLCC)', handlingCapacity: 'VLCC / Suezmax', forwarder: 'Frontline Shipping', forwarderContact: '+47-23-00-00-00' },
          ],
          regulations: [
            { authority: 'Directorate General of Hydrocarbons (DGH)', requirement: 'Crude oil import quality monitoring', document: 'Quality report + bill of entry + customs', processingTime: '2-5 days', notes: 'Iraq is top crude supplier. Basra medium/heavy crude preferred for Indian refineries.' },
          ],
        },
        {
          name: 'UAE', flag: '🇦🇪', value: '$18.6B', share: '20.1%', growth: '+2.8%', status: 'deficit' as const,
          companies: [
            { name: 'ADNOC (Abu Dhabi National Oil Company)', contact: 'Mr. Sultan A. (CEO)', phone: '+971-2-666-0000', email: 'trading@adnoc.ae', website: 'https://adnoc.ae', address: 'Abu Dhabi, UAE', certification: ['API', 'ISO 9001', 'ISO 14001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Sikka / Mundra / JNPT', location: 'India', type: 'sea' as const, transitTime: '5-8 days', freightRate: '$10-18/MT', handlingCapacity: 'Aframax / Suezmax', forwarder: 'Teekay Shipping', forwarderContact: '+971-4-800-0000' },
          ],
          regulations: [
            { authority: 'PPAC (Petroleum and Planning Analysis Cell)', requirement: 'Crude oil import reporting', document: 'Import report + quality certificate', processingTime: '1-3 days', notes: 'UAE (Murban crude) is key supplier. Close proximity reduces freight cost.' },
          ],
        },
      ],
    },
    {
      id: 'co-light-crude',
      name: 'Light Crude Oil',
      hsCode: '2709.00',
      value: '$75.8B',
      growth: '+1.2%',
      countries: [
        {
          name: 'Saudi Arabia', flag: '🇸🇦', value: '$28.4B', share: '37.5%', growth: '+4.2%', status: 'deficit' as const,
          companies: [
            { name: 'Aramco Saudi Arabia', contact: 'Mr. A. Al-Amin (Trading)', phone: '+966-11-276-0000', email: 'trading@aramco.com', website: 'https://aramco.com', address: 'Dhahran, Saudi Arabia', certification: ['API', 'ISO 9001', 'ISO 14001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Mundra / JNPT / Sikka', location: 'India', type: 'sea' as const, transitTime: '10-16 days', freightRate: '$12-20/MT', handlingCapacity: 'Suezmax / Aframax', forwarder: 'Bahri (Saudi)', forwarderContact: '+966-11-288-0000' },
          ],
          regulations: [
            { authority: 'DGH India', requirement: 'Crude import quality and quantity monitoring', document: 'Quality cert (API, sulphur) + bill of entry', processingTime: '2-5 days', notes: 'Saudi Arabia (Arab Light) is preferred light crude. Long-term supply contracts.' },
          ],
        },
        {
          name: 'USA', flag: '🇺🇸', value: '$12.4B', share: '16.4%', growth: '+42.8%', status: 'deficit' as const,
          companies: [
            { name: 'Chevron (USA)', contact: 'Mr. J. W. (Trading)', phone: '+1-925-842-1000', email: 'trading@chevron.com', website: 'https://chevron.com', address: 'San Ramon, CA, USA', certification: ['API', 'ISO 9001'], type: 'buyer' },
          ],
          ports: [
            { port: 'Mundra / JNPT / Paradip', location: 'India', type: 'sea' as const, transitTime: '30-40 days', freightRate: '$18-30/MT', handlingCapacity: 'VLCC', forwarder: 'Frontline Shipping', forwarderContact: '+47-23-00-00-00' },
          ],
          regulations: [
            { authority: 'DGH', requirement: 'Crude oil quality reporting', document: 'COA + API gravity', processingTime: '2-5 days', notes: 'US crude imports surged due to sanctions on Russia. WTI, Mars crude imported.' },
          ],
        },
      ],
    },
  ],
};

// ─── AGGREGATE DATA BY COMMODITY ID ─────────────────────────────────────────
const drillData: Record<string, typeof electronicsImportData | typeof pharmaExportData | typeof chemicalsData | typeof textilesData | typeof agricultureData | typeof petroleumData | typeof gemsJewelleryData | typeof engineeringData | typeof ironSteelData | typeof coffeeTeaData | typeof meatProductsData | typeof tobaccoData | typeof furnitureData | typeof nonBasmatiRiceData | typeof marineProductsData | typeof agricultureMissingData | typeof coalData | typeof fertilizersImportData | typeof plasticRawData | typeof vegetableOilsData | typeof preciousMetalsData | typeof machineryImportData | typeof crudeOilData> = {
  // ── Export Commodities ────────────────────────────────────────────────────

  // Electronics (export data)
  'electronic-goods': electronicsImportData,
  'el-mobile-phones': electronicsImportData,
  'el-consumer-electronics': electronicsImportData,
  'el-it-hardware': electronicsImportData,
  'el-electronic-components': electronicsImportData,
  'el-industrial-electronics': electronicsImportData,
  'el-led-lighting': electronicsImportData,
  'el-smart-watches': electronicsImportData,

  // Pharmaceutical Products
  'pharmaceuticals': pharmaExportData,
  'ph-generic-medicines': pharmaExportData,
  'ph-api': pharmaExportData,
  'ph-biosimilars': pharmaExportData,
  'ph-surgical-dressings': pharmaExportData,
  'ph-ayush': pharmaExportData,
  'ph-veterinary': pharmaExportData,
  'ph-nutraceuticals': pharmaExportData,
  'ph-medical-devices': pharmaExportData,

  // Chemicals
  'chemicals': chemicalsData,
  'ch-organic-chemicals': chemicalsData,
  'ch-inorganic-chemicals': chemicalsData,
  'ch-polymers': chemicalsData,
  'ch-fertilizers': chemicalsData,
  'ch-cosmetics': chemicalsData,
  'ch-paints': chemicalsData,
  'ch-adhesives': chemicalsData,
  'ch-agrochemicals': chemicalsData,
  'ch-dyes': chemicalsData,

  // Textiles & Apparel
  'textiles-apparel': textilesData,
  'textiles': textilesData,
  'ta-cotton-yarn': textilesData,
  'ta-rmg': textilesData,
  'ta-mmf': textilesData,
  'ta-carpets': textilesData,
  'ta-jute': textilesData,
  'ta-silk': textilesData,
  'ta-technical-textiles': textilesData,
  'ta-home-textiles': textilesData,
  'ta-handloom': textilesData,

  // Petroleum Products
  'petroleum': petroleumData,
  'pet-motor-spirit': petroleumData,
  'pet-hsd-diesel': petroleumData,
  'pet-naphtha': petroleumData,
  'pet-jet-fuel': petroleumData,
  'pet-fuel-oil': petroleumData,
  'pet-lubricants': petroleumData,
  'pet-petroleum-wax': petroleumData,
  'pet-lpg': petroleumData,
  'pet-bitumen': petroleumData,

  // Gems & Jewellery
  'gems-jewellery': gemsJewelleryData,
  'gj-cut-diamonds': gemsJewelleryData,
  'gj-gold-jewellery': gemsJewelleryData,
  'gj-coloured-gems': gemsJewelleryData,
  'gj-silver-jewellery': gemsJewelleryData,
  'gj-pearls': gemsJewelleryData,
  'gj-studded-jewellery': gemsJewelleryData,
  'gj-imitation-jewellery': gemsJewelleryData,
  'gj-gold-coins': gemsJewelleryData,

  // Engineering Goods
  'engineering-goods': engineeringData,
  'eg-auto-components': engineeringData,
  'eg-steel-structures': engineeringData,
  'eg-industrial-machinery': engineeringData,
  'eg-electrical-machinery': engineeringData,
  'eg-two-wheelers': engineeringData,
  'eg-bicycle': engineeringData,
  'eg-aluminum': engineeringData,
  'eg-copper': engineeringData,
  'eg-wind-parts': engineeringData,

  // Iron & Steel
  'iron-steel': ironSteelData,
  'is-iron-ore-pellets': ironSteelData,
  'is-steel-flat': ironSteelData,
  'is-steel-long': ironSteelData,

  // Coffee & Tea
  'coffee-tea': coffeeTeaData,
  'ct-coffee': coffeeTeaData,
  'ct-tea': coffeeTeaData,

  // Meat Products
  'meat-products': meatProductsData,
  'mp-buffalo-meat': meatProductsData,
  'mp-poultry-meat': meatProductsData,

  // Tobacco
  'tobacco': tobaccoData,
  'to-fcv-tobacco': tobaccoData,
  'to-bidis': tobaccoData,
  'to-cigarettes': tobaccoData,

  // Furniture
  'furniture': furnitureData,
  'fn-office-furniture': furnitureData,
  'fn-hotel-furniture': furnitureData,

  // Agriculture / Rice & Spices (and marine products)
  'agriculture': agricultureData,
  'ag-basmati-rice': agricultureData,
  'ag-non-basmati-rice': nonBasmatiRiceData,
  'ag-sugar': agricultureMissingData,
  'ag-guar': agricultureMissingData,
  'ag-castor-oil': agricultureMissingData,
  'ag-fresh-vegetables': agricultureMissingData,
  'ag-processed-fruits': agricultureMissingData,
  'sp-chilli': agricultureData,
  'sp-turmeric': agricultureData,
  'sp-cumin': agricultureData,
  'sp-coriander': agricultureData,
  'sp-cardamom': agricultureData,
  'sp-ginger': agricultureData,
  'sp-sesame': agricultureData,
  'ag-spices': agricultureData,
  'ag-marine-products': agricultureData,
  'mp-frozen-shrimp': agricultureData,
  'mp-frozen-fish': agricultureData,
  'mp-cuttlefish-squid': agricultureData,
  'mp-dried-fish': marineProductsData,
  'mp-surimi': marineProductsData,

  // Leather & Handicrafts (use textiles data as category fallback)
  'leather-goods': textilesData,
  'll-footwear': textilesData,
  'll-garments': textilesData,
  'll-goods': textilesData,
  'll-upper-leather': textilesData,
  'handicrafts': textilesData,
  'hc-carpets': textilesData,
  'hc-artware': textilesData,

  // ── Import Commodities ────────────────────────────────────────────────────

  // Crude Oil
  'crude-oil': crudeOilData,
  'co-light-crude': crudeOilData,
  'co-heavy-crude': crudeOilData,

  // Gold & Precious Metals
  'gold-precious-metals': preciousMetalsData,
  'gpm-gold-bullion': preciousMetalsData,
  'gpm-gold-dore': preciousMetalsData,
  'gpm-silver-bullion': preciousMetalsData,
  'gpm-platinum': preciousMetalsData,

  // Electronic Components (import side)
  'electronic-components': electronicsImportData,
  'ec-memory-chips': electronicsImportData,
  'ec-cpus': electronicsImportData,
  'ec-display-panels': electronicsImportData,
  'ec-pcbs': electronicsImportData,
  'ec-connectors': electronicsImportData,
  'ec-sensors': electronicsImportData,
  'ec-li-ion-batteries': electronicsImportData,

  // Machinery & Equipment
  'machinery-equipment': machineryImportData,
  'me-cnc-machines': machineryImportData,
  'me-power-generation': machineryImportData,
  'me-solar-pv': machineryImportData,
  'me-mining-machinery': machineryImportData,
  'me-medical-equipment': machineryImportData,
  'me-defence-equipment': machineryImportData,

  // Coal
  'coal': coalData,
  'cl-thermal-coal': coalData,
  'cl-coking-coal': coalData,
  'cl-anthracite': coalData,

  // Fertilizers
  'fertilizers': fertilizersImportData,
  'fe-urea': fertilizersImportData,
  'fe-dap': fertilizersImportData,
  'fe-npk': fertilizersImportData,
  'fe-mop': fertilizersImportData,

  // Plastic Raw Materials
  'plastic-raw-materials': plasticRawData,
  'prm-lldpe': plasticRawData,
  'prm-hdpe': plasticRawData,
  'prm-pp': plasticRawData,
  'prm-pvc': plasticRawData,
  'prm-ps-abs': plasticRawData,
  'prm-pet': plasticRawData,

  // Vegetable Oils
  'vegetable-oils': vegetableOilsData,
  'vo-cpo': vegetableOilsData,
  'vo-soybean-oil': vegetableOilsData,
  'vo-sunflower-oil': vegetableOilsData,
  'vo-canola-oil': vegetableOilsData,
};

export default function CommodityDrillPanel({ item, onClose }: CommodityDrillPanelProps) {
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [activeCountry, setActiveCountry] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'companies' | 'ports' | 'regulations' | 'contacts'>('overview');

  useEffect(() => {
    setActiveItem(null);
    setActiveCountry(null);
    setActiveTab('overview');
  }, [item.id]);

  const data = drillData[item.id] || drillData[item.category === 'Export Commodities' ? 'pharmaceuticals' : 'electronic-goods'];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={e => e.stopPropagation()}
        style={{ maxWidth: '90vw', width: '95vw', maxHeight: '90vh' }}
      >
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title-group">
            <Package />
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>{item.label}</h2>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {data.type === 'import' ? 'Import' : 'Export'} Drill-Down
                <span style={{ margin: '0 8px' }}>·</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{data.totalValue}</span>
                <span style={{ margin: '0 8px' }}>·</span>
                <span style={{ color: '#2D5016' }}>{data.totalGrowth} YoY</span>
              </div>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose}><X /></button>
        </div>

        {/* Body */}
        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', minHeight: '60vh' }}>
          {/* Left sidebar - Items list */}
          <div style={{ borderRight: '1px solid var(--border)', overflowY: 'auto', maxHeight: '70vh' }}>
            <div style={{ padding: '12px 16px', background: 'var(--bg-muted)', borderBottom: '1px solid var(--border)', fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-muted)' }}>
              Trade Items ({data.items.length})
            </div>
            {data.items.map(itm => (
              <div key={itm.id}>
                <button
                  onClick={() => { setActiveItem(itm.id); setActiveCountry(null); setActiveTab('overview'); }}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: 'none',
                    borderBottom: '1px solid var(--border-light)',
                    background: activeItem === itm.id ? 'var(--text-primary)' : 'transparent',
                    color: activeItem === itm.id ? 'var(--bg-base)' : 'var(--text-primary)',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 13,
                    fontWeight: 600,
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div style={{ marginBottom: 4 }}>{itm.name}</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 400, opacity: 0.7, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    <code style={{ background: 'transparent', padding: 0 }}>{itm.hsCode}</code>
                    <span style={{ margin: '0 6px' }}>·</span>
                    <span>{itm.value}</span>
                    <span style={{ margin: '0 6px' }}>·</span>
                    <span style={{ color: '#2D5016' }}>{itm.growth}</span>
                  </div>
                </button>

                {/* Countries for this item */}
                {activeItem === itm.id && itm.countries.map(country => (
                  <div key={country.name}>
                    <button
                      onClick={() => { setActiveCountry(country.name); setActiveTab('overview'); }}
                      style={{
                        width: '100%',
                        padding: '10px 16px 10px 32px',
                        border: 'none',
                        borderBottom: '1px solid var(--border-light)',
                        background: activeCountry === country.name ? (activeCountry ? 'var(--bg-muted)' : 'transparent') : 'transparent',
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 12,
                        color: 'var(--text-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        transition: 'all 0.15s ease',
                        borderLeft: activeCountry === country.name ? '3px solid var(--accent)' : '3px solid transparent',
                      }}
                    >
                      <span style={{ fontSize: 16 }}>{country.flag}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600 }}>{country.name}</div>
                        <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: 'var(--text-muted)' }}>
                          {country.value} <span style={{ color: country.status === 'surplus' ? '#2D5016' : 'var(--accent)' }}>({country.status === 'surplus' ? '+' : '-'})</span>
                        </div>
                      </div>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{country.share}</div>
                    </button>

                    {/* Detail for this country */}
                    {activeCountry === country.name && (
                      <div style={{ padding: '12px 16px 12px 48px', background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border-light)' }}>
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                          <button
                            onClick={() => setActiveTab('overview')}
                            style={{ padding: '4px 12px', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', border: '1px solid var(--border)', background: activeTab === 'overview' ? 'var(--text-primary)' : 'transparent', color: activeTab === 'overview' ? 'white' : 'var(--text-primary)', cursor: 'pointer', fontFamily: "'Inter', sans-serif" }}
                          >
                            Overview
                          </button>
                          <button
                            onClick={() => setActiveTab('companies')}
                            style={{ padding: '4px 12px', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', border: '1px solid var(--border)', background: activeTab === 'companies' ? 'var(--text-primary)' : 'transparent', color: activeTab === 'companies' ? 'white' : 'var(--text-primary)', cursor: 'pointer', fontFamily: "'Inter', sans-serif" }}
                          >
                            Companies
                          </button>
                          <button
                            onClick={() => setActiveTab('ports')}
                            style={{ padding: '4px 12px', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', border: '1px solid var(--border)', background: activeTab === 'ports' ? 'var(--text-primary)' : 'transparent', color: activeTab === 'ports' ? 'white' : 'var(--text-primary)', cursor: 'pointer', fontFamily: "'Inter', sans-serif" }}
                          >
                            Ports & Freight
                          </button>
                          <button
                            onClick={() => setActiveTab('regulations')}
                            style={{ padding: '4px 12px', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', border: '1px solid var(--border)', background: activeTab === 'regulations' ? 'var(--text-primary)' : 'transparent', color: activeTab === 'regulations' ? 'white' : 'var(--text-primary)', cursor: 'pointer', fontFamily: "'Inter', sans-serif" }}
                          >
                            Regulations
                          </button>
                          <button
                            onClick={() => setActiveTab('contacts')}
                            style={{ padding: '4px 12px', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', border: '1px solid var(--border)', background: activeTab === 'contacts' ? 'var(--text-primary)' : 'transparent', color: activeTab === 'contacts' ? 'white' : 'var(--text-primary)', cursor: 'pointer', fontFamily: "'Inter', sans-serif" }}
                          >
                            All Contacts
                          </button>
                        </div>

                        {/* OVERVIEW TAB */}
                        {activeTab === 'overview' && (
                          <div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 12 }}>
                              <div style={{ padding: '8px 12px', border: '1px solid var(--border-light)', background: 'var(--bg-base)' }}>
                                <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>Trade Value</div>
                                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, fontWeight: 700 }}>{country.value}</div>
                              </div>
                              <div style={{ padding: '8px 12px', border: '1px solid var(--border-light)', background: 'var(--bg-base)' }}>
                                <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>Market Share</div>
                                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, fontWeight: 700 }}>{country.share}</div>
                              </div>
                              <div style={{ padding: '8px 12px', border: '1px solid var(--border-light)', background: 'var(--bg-base)' }}>
                                <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>YoY Growth</div>
                                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, fontWeight: 700, color: '#2D5016' }}>{country.growth}</div>
                              </div>
                              <div style={{ padding: '8px 12px', border: '1px solid var(--border-light)', background: 'var(--bg-base)' }}>
                                <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>Balance</div>
                                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, fontWeight: 700, color: country.status === 'surplus' ? '#2D5016' : 'var(--accent)' }}>
                                  {country.status === 'surplus' ? 'SURPLUS' : 'DEFICIT'}
                                </div>
                              </div>
                            </div>
                            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                              <Building /> {country.companies.length} companies listed
                              <span style={{ margin: '0 8px' }}>·</span>
                              <Ship /> {country.ports.length} port routes
                              <span style={{ margin: '0 8px' }}>·</span>
                              <Shield /> {country.regulations.length} regulatory requirements
                            </div>
                          </div>
                        )}

                        {/* COMPANIES TAB */}
                        {activeTab === 'companies' && (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {country.companies.map(company => (
                              <div key={company.name} style={{ border: '1px solid var(--border)', padding: 12, background: 'var(--bg-base)' }}>
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}>
                                  <Building />
                                  <div style={{ flex: 1 }}>
                                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, fontWeight: 700 }}>{company.name}</div>
                                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: 4 }}>{company.type}</div>
                                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{company.contact}</div>
                                    <div style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}><MapPin /> {company.address}</div>
                                  </div>
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 8 }}>
                                  {company.certification.map(cert => (
                                    <span key={cert} style={{ fontSize: 9, padding: '1px 6px', border: '1px solid var(--border-light)', background: 'var(--bg-muted)', fontFamily: "'JetBrains Mono', monospace" }}>{cert}</span>
                                  ))}
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                  <div style={{ fontSize: 11, display: 'flex', alignItems: 'center', gap: 6 }}><Phone /> {company.phone}</div>
                                  <div style={{ fontSize: 11, display: 'flex', alignItems: 'center', gap: 6 }}><Mail /> {company.email}</div>
                                  {(company as { website?: string }).website && <div style={{ fontSize: 11, display: 'flex', alignItems: 'center', gap: 6 }}><Globe /> {(company as { website?: string }).website}</div>}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* PORTS TAB */}
                        {activeTab === 'ports' && (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {country.ports.map(route => (
                              <div key={route.port} style={{ border: '1px solid var(--border)', padding: 12, background: 'var(--bg-base)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                                  <Ship />
                                  <div style={{ flex: 1 }}>
                                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, fontWeight: 700 }}>{route.port}</div>
                                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}><MapPin /> {route.location}</div>
                                  </div>
                                  <span style={{ fontSize: 9, padding: '2px 8px', border: '1px solid var(--border)', background: 'var(--bg-muted)', textTransform: 'uppercase', fontWeight: 600 }}>{route.type}</span>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                                  <div>
                                    <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>Transit Time</div>
                                    <div style={{ fontSize: 12, fontWeight: 600 }}>{route.transitTime}</div>
                                  </div>
                                  <div>
                                    <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>Freight Rate</div>
                                    <div style={{ fontSize: 12, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>{route.freightRate}</div>
                                  </div>
                                  <div>
                                    <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>Capacity</div>
                                    <div style={{ fontSize: 12, fontWeight: 600 }}>{route.handlingCapacity}</div>
                                  </div>
                                  <div>
                                    <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>Forwarder</div>
                                    <div style={{ fontSize: 12, fontWeight: 600 }}>{route.forwarder}</div>
                                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{route.forwarderContact}</div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* REGULATIONS TAB */}
                        {activeTab === 'regulations' && (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {country.regulations.length === 0 && (
                              <div style={{ padding: 16, textAlign: 'center', color: 'var(--text-muted)', fontSize: 12 }}>No specific regulations for this country.</div>
                            )}
                            {country.regulations.map(reg => (
                              <div key={reg.authority} style={{ border: '1px solid var(--border)', padding: 12, background: 'var(--bg-base)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                                  <Shield />
                                  <div style={{ flex: 1 }}>
                                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, fontWeight: 700 }}>{reg.authority}</div>
                                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{reg.requirement}</div>
                                  </div>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                                  <div>
                                    <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif", marginBottom: 2 }}>Required Document</div>
                                    <div style={{ fontSize: 11 }}>{reg.document}</div>
                                  </div>
                                  <div>
                                    <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif", marginBottom: 2 }}>Processing Time</div>
                                    <div style={{ fontSize: 11, fontWeight: 600 }}>{reg.processingTime}</div>
                                  </div>
                                </div>
                                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6, padding: '6px 8px', background: 'var(--bg-muted)' }}>
                                  <Warning style={{ display: 'inline', marginRight: 4 }} />{reg.notes}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* ALL CONTACTS TAB */}
                        {activeTab === 'contacts' && (
                          <div>
                            <div style={{ marginBottom: 12 }}>
                              <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif", marginBottom: 8 }}>Manufacturers / Buyers in {country.name}</div>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                {country.companies.map(c => (
                                  <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', border: '1px solid var(--border-light)', background: 'var(--bg-base)', fontSize: 12 }}>
                                    <Building />
                                    <div style={{ flex: 1 }}>
                                      <div style={{ fontWeight: 600 }}>{c.name}</div>
                                      <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{c.contact} · {c.phone}</div>
                                    </div>
                                    <Mail style={{ flexShrink: 0 }} />
                                    <Phone style={{ flexShrink: 0 }} />
                                  </div>
                                ))}
                              </div>
                            </div>

                            {(data as any).associations && (data as any).associations.length > 0 && (
                              <div style={{ marginBottom: 12 }}>
                                <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif", marginBottom: 8 }}>Indian Associations</div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                  {(data as any).associations.map((a: any) => (
                                    <div key={a.name} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', border: '1px solid var(--border-light)', background: 'var(--bg-base)', fontSize: 12 }}>
                                      <Globe />
                                      <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 600 }}>{a.name}</div>
                                        <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{a.contact} · {a.phone}</div>
                                      </div>
                                      <Mail style={{ flexShrink: 0 }} />
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {(data as any).govtContacts && (data as any).govtContacts.length > 0 && (
                              <div style={{ marginBottom: 12 }}>
                                <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif", marginBottom: 8 }}>Government Bodies</div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                  {(data as any).govtContacts.map((g: any) => (
                                    <div key={g.name} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', border: '1px solid var(--border-light)', background: 'var(--bg-base)', fontSize: 12 }}>
                                      <Shield />
                                      <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 600 }}>{g.name}</div>
                                        <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{g.contact} · {g.phone}</div>
                                      </div>
                                      <Mail style={{ flexShrink: 0 }} />
                                      <Phone style={{ flexShrink: 0 }} />
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {(data as any).freightForwarders && (data as any).freightForwarders.length > 0 && (
                              <div>
                                <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif", marginBottom: 8 }}>Freight Forwarders</div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                  {(data as any).freightForwarders.map((f: any) => (
                                    <div key={f.name} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', border: '1px solid var(--border-light)', background: 'var(--bg-base)', fontSize: 12 }}>
                                      <Ship />
                                      <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 600 }}>{f.name}</div>
                                        <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{f.contact} · {f.phone}</div>
                                      </div>
                                      <Mail style={{ flexShrink: 0 }} />
                                      <Phone style={{ flexShrink: 0 }} />
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Right panel - Summary */}
          <div style={{ padding: 20, overflowY: 'auto', maxHeight: '70vh' }}>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', marginBottom: 8 }}>Key Export Markets</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                {data.keyMarkets.map(m => (
                  <span key={m} style={{ padding: '4px 10px', border: '1px solid var(--border)', fontSize: 11, fontFamily: "'Inter', sans-serif" }}>{m}</span>
                ))}
              </div>
            </div>

            {(data as any).regulations && (
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', marginBottom: 12 }}>Regulatory Framework</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {(data as any).regulations.map((reg: any) => (
                    <div key={reg.authority} style={{ border: '1px solid var(--border)', padding: 12 }}>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 700, marginBottom: 4 }}>{reg.authority}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{reg.requirement}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
                        <span style={{ marginRight: 12 }}><Clock /> {reg.processingTime}</span>
                        {reg.notes}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', marginBottom: 12 }}>Trade Support Contacts</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, fontFamily: "'Inter', sans-serif" }}>
                Contact associations, government bodies, and freight forwarders for export assistance.
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent)', marginBottom: 8 }}>Associations</div>
                  {(data as any).associations && (data as any).associations.map((a: any) => (
                    <div key={a.name} style={{ marginBottom: 8, padding: '6px 8px', border: '1px solid var(--border-light)', background: 'var(--bg-subtle)' }}>
                      <div style={{ fontSize: 11, fontWeight: 600 }}>{a.name}</div>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{a.phone}</div>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{a.email}</div>
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent)', marginBottom: 8 }}>Freight Forwarders</div>
                  {(data as any).freightForwarders && (data as any).freightForwarders.map((f: any) => (
                    <div key={f.name} style={{ marginBottom: 8, padding: '6px 8px', border: '1px solid var(--border-light)', background: 'var(--bg-subtle)' }}>
                      <div style={{ fontSize: 11, fontWeight: 600 }}>{f.name}</div>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{f.phone}</div>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{f.email}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}