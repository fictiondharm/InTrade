import { TrendUp, Globe, Package, ArrowDownRight } from '@phosphor-icons/react'
import { yearlyTradeData, exportPartners, importSources } from '../data/tradeData'
import { formatBillions, getYoYGrowth } from '../utils'

interface KpiCardProps {
  label: string
  value: string
  sub: string
  color: 'green' | 'red' | 'blue'
  icon: React.ReactNode
  delay?: string
}

function KpiCard({ label, value, sub, color, icon, delay }: KpiCardProps) {
  const colorMap = {
    green: { text: '#2D5016', bg: '#F5F5F0', border: '#2D5016' },
    red: { text: '#CC0000', bg: '#FDF2F2', border: '#CC0000' },
    blue: { text: '#1F6C9F', bg: '#F0F4F8', border: '#1F6C9F' },
  }
  const c = colorMap[color]

  return (
    <div className={`card-news hard-shadow-hover animate-fade-in-up ${delay}`} style={{ 
      padding: '20px 24px', 
      display: 'flex', 
      flexDirection: 'column', 
      gap: 8,
      borderWidth: '1px 0 1px 1px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span className="label-uppercase" style={{ color: 'var(--text-muted)' }}>{label}</span>
        <div style={{ 
          width: 32, height: 32, 
          background: c.bg, 
          border: '2px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', 
          color: c.text, flexShrink: 0 
        }}>
          {icon}
        </div>
      </div>
      <span className="font-display" style={{ fontSize: 28, fontWeight: 700, color: c.text, letterSpacing: '-0.03em', lineHeight: 1.1 }}>{value}</span>
      <span style={{ fontFamily: "'Lora', serif", fontSize: 13, color: 'var(--text-secondary)' }}>{sub}</span>
    </div>
  )
}

export default function OverviewCards() {
  const cur = yearlyTradeData[yearlyTradeData.length - 1]
  const prev = yearlyTradeData[yearlyTradeData.length - 2]
  const deficit = cur.exports - cur.imports
  const expG = getYoYGrowth(cur.exports, prev.exports)
  const impG = getYoYGrowth(cur.imports, prev.imports)
  const uniquePartners = new Set([...exportPartners.map(p => p.name), ...importSources.map(p => p.name)])

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 0 }}>
      <KpiCard label="Total Exports" value={formatBillions(cur.exports)} sub={`YoY ${expG >= 0 ? '+' : ''}${expG.toFixed(1)}%`} color="green" icon={<TrendUp weight="bold" size={16} />} delay="delay-100" />
      <KpiCard label="Total Imports" value={formatBillions(cur.imports)} sub={`YoY ${impG >= 0 ? '+' : ''}${impG.toFixed(1)}%`} color="red" icon={<ArrowDownRight weight="bold" size={16} />} delay="delay-200" />
      <KpiCard label="Trade Balance" value={`${deficit < 0 ? '-' : ''}${formatBillions(Math.abs(deficit))}`} sub={deficit < 0 ? 'Merchandise Deficit' : 'Merchandise Surplus'} color={deficit < 0 ? 'red' : 'green'} icon={<Package weight="bold" size={16} />} delay="delay-300" />
      <KpiCard label="Export Growth" value={`+${expG.toFixed(1)}%`} sub="Year over year" color="green" icon={<TrendUp weight="bold" size={16} />} delay="delay-400" />
      <KpiCard label="Import Growth" value={`+${impG.toFixed(1)}%`} sub="Year over year" color="red" icon={<ArrowDownRight weight="bold" size={16} />} delay="delay-500" />
      <KpiCard label="Trade Partners" value={String(uniquePartners.size)} sub="Countries & Regions" color="blue" icon={<Globe weight="bold" size={16} />} delay="delay-600" />
    </div>
  )
}