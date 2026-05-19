import { useMemo } from 'react'
import { servicesData } from '../data/tradeData'
import { formatBillions } from '../utils'

const COLORS: Record<string, string> = {
  'IT & Software': '#2D5016',
  'Travel': '#B45309',
  'Transport': '#7C3AED',
  'Financial Services': '#047857',
  'Business Services': '#EA580C',
  'Services Imports': '#CC0000',
}

export default function ServicesTrade() {
  const cur = servicesData[servicesData.length - 1]
  const totalServ = useMemo(() => cur.it + cur.travel + cur.transport + cur.financial + cur.business, [cur])
  const surplus = totalServ - cur.servImports

  return (
    <div className="card-news animate-fade-in-up delay-300">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <h2 className="font-display" style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>Services Trade</h2>
        <span className="live-indicator">
          <span className="live-dot" />
          Live
        </span>
        <span className="info-icon" data-tip="Source: PIB Press Releases + World Bank">i</span>
      </div>
      <p className="font-body" style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 24 }}>
        India runs a services surplus that offsets part of the merchandise trade gap
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 28 }}>
        {[
          { label: 'Services Exports', value: formatBillions(totalServ), color: '#2D5016', bg: '#F5F5F0' },
          { label: 'Services Imports', value: formatBillions(cur.servImports), color: '#CC0000', bg: '#FDF2F2' },
          { label: 'Services Surplus', value: formatBillions(surplus), color: '#1F6C9F', bg: '#F0F4F8' },
        ].map((stat, i) => (
          <div key={i} style={{ 
            background: stat.bg, 
            border: '2px solid var(--border)',
            padding: '16px 20px',
            boxShadow: '3px 3px 0px 0px var(--border)'
          }}>
            <span className="label-uppercase" style={{ color: stat.color }}>{stat.label}</span>
            <p className="font-display" style={{ fontSize: 22, fontWeight: 700, color: stat.color, marginTop: 6, letterSpacing: '-0.02em' }}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div style={{ overflowX: 'auto' }}>
        <div style={{ minWidth: 500 }}>
          {servicesData.map((d, i) => {
            const total = d.it + d.travel + d.transport + d.financial + d.business
            return (
              <div key={i} style={{ marginBottom: 14, animationDelay: `${i * 80}ms` }} className="animate-fade-in">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span className="font-mono" style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{d.year}</span>
                  <span className="font-mono" style={{ fontSize: 13, fontWeight: 700, color: '#1F6C9F' }}>+${(total - d.servImports).toFixed(1)}B net</span>
                </div>
                <div style={{ display: 'flex', height: 36, border: '2px solid var(--border)', overflow: 'hidden', gap: 2 }}>
                  {Object.entries(COLORS).map(([key, color]) => {
                    const val = d[key as keyof typeof d] as number
                    const pct = (val / (total + d.servImports)) * 100
                    if (!val || key === 'Services Imports') return null
                    return <div key={key} className="chart-bar" style={{ 
                      width: `${pct}%`, 
                      background: color, 
                      borderRadius: 0,
                      position: 'relative',
                      borderRight: '1px dashed var(--border)'
                    }}>
                      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                        <span className="font-mono" style={{ fontSize: 10, fontWeight: 700, color: 'white', whiteSpace: 'nowrap', padding: '0 4px' }}>{val.toFixed(0)}B</span>
                      </div>
                    </div>
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 24, paddingTop: 18, borderTop: '2px dashed var(--border)' }}>
        {Object.entries(COLORS).map(([key, color]) => (
          <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 12, height: 12, background: color, border: '1px solid var(--border)' }} />
            <span className="font-mono" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{key}</span>
          </div>
        ))}
      </div>
    </div>
  )
}