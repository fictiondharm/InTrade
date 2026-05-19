import { yearlyTradeData } from '../data/tradeData'
import { formatBillions } from '../utils'

export default function YearlyTrendsChart() {
  const data = yearlyTradeData.map(d => ({ ...d, deficit: d.imports - d.exports }))

  return (
    <div className="card-news animate-fade-in-up delay-100">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <h2 className="font-display" style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>Yearly Trade Trends</h2>
        <span className="info-icon" data-tip="Source: World Bank + Ministry of Commerce">i</span>
      </div>
      <p className="edition-meta" style={{ marginBottom: 24 }}>2015 — 2025 · USD Billions</p>
      <div style={{ display: 'flex', gap: 24, marginBottom: 24 }}>
        {[
          { label: 'Exports 2025', value: '$538.7B', color: '#2D5016' },
          { label: 'Imports 2025', value: '$703.2B', color: '#CC0000' },
          { label: 'Trade Gap', value: '-$164.5B', color: '#1F6C9F' },
        ].map((stat, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span className="label-uppercase" style={{ color: 'var(--text-muted)' }}>{stat.label}</span>
            <span className="font-display" style={{ fontSize: 22, fontWeight: 700, color: stat.color, letterSpacing: '-0.02em' }}>{stat.value}</span>
          </div>
        ))}
      </div>
      <div style={{ overflowX: 'auto' }}>
        <div style={{ minWidth: 600, height: 280 }}>
          <svg width="100%" height="280" viewBox="0 0 600 280" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="defGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1F6C9F" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#1F6C9F" stopOpacity="0" />
              </linearGradient>
            </defs>
            {data.map((d, i) => {
              const x = (i / (data.length - 1)) * 560 + 20
              const expY = 260 - ((d.exports - 250) / 500) * 240
              const impY = 260 - ((d.imports - 250) / 500) * 240
              const nextD = data[i + 1]
              if (!nextD) return null
              const nx = ((i + 1) / (data.length - 1)) * 560 + 20
              const nExpY = 260 - ((nextD.exports - 250) / 500) * 240
              const nImpY = 260 - ((nextD.imports - 250) / 500) * 240
              return (
                <g key={i}>
                  <line x1={x} y1={impY} x2={nx} y2={nImpY} stroke="#CC0000" strokeWidth="3" strokeLinecap="round" />
                  <line x1={x} y1={expY} x2={nx} y2={nExpY} stroke="#2D5016" strokeWidth="3" strokeLinecap="round" />
                  <circle cx={x} cy={expY} r="5" fill="#2D5016" stroke="white" strokeWidth="2" />
                  <circle cx={x} cy={impY} r="5" fill="#CC0000" stroke="white" strokeWidth="2" />
                  <text x={x} y="274" textAnchor="middle" fill="var(--text-muted)" fontSize="11" className="font-mono">{d.year}</text>
                  <text x={x} y={expY - 10} textAnchor="middle" fill="#2D5016" fontSize="10" className="font-mono" fontWeight="700" opacity={0}>{d.exports}B</text>
                </g>
              )
            })}
          </svg>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 24, marginTop: 20, padding: '14px 0', borderTop: '2px dashed var(--border)' }}>
        {[
          { color: '#2D5016', label: 'Exports' },
          { color: '#CC0000', label: 'Imports' },
          { color: '#1F6C9F', label: 'Deficit' },
        ].map((l, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 28, height: 4, background: l.color, border: '1px solid var(--border)' }} />
            <span className="font-mono" style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 500 }}>{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}