import { monthlyTradeData } from '../data/tradeData'
import { formatBillions } from '../utils'

export default function MonthlyTrend() {
  const data = monthlyTradeData.map(d => ({ ...d, deficit: d.imports - d.exports }))
  const maxVal = Math.max(...data.map(d => d.imports)) * 1.1

  return (
    <div className="card-news animate-fade-in-up delay-400">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <h2 className="font-display" style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>Monthly Trade Trend</h2>
        <span className="info-icon" data-tip="Source: PIB Monthly Trade Releases">i</span>
      </div>
      <p className="font-body" style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 24 }}>
        May 2024 — May 2025 · Last 13 months
      </p>

      <div style={{ overflowX: 'auto' }}>
        <div style={{ minWidth: 600 }}>
          <div style={{ display: 'flex', height: 200, alignItems: 'flex-end', gap: 6, paddingBottom: 30, position: 'relative' }}>
            {data.map((d, i) => {
              const expH = (d.exports / maxVal) * 200
              const impH = (d.imports / maxVal) * 200
              return (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                    <div style={{ 
                      width: '100%', 
                      background: '#2D5016', 
                      height: expH, 
                      minHeight: 4, 
                      border: '2px solid var(--border)',
                      borderBottom: 'none',
                      transition: 'height 0.3s' 
                    }} />
                    <div style={{ 
                      width: '100%', 
                      background: '#CC0000', 
                      height: impH, 
                      minHeight: 4, 
                      border: '2px solid var(--border)',
                      borderBottom: 'none',
                      borderTop: 'none',
                      transition: 'height 0.3s' 
                    }} />
                  </div>
                  <span className="font-mono" style={{ fontSize: 10, color: 'var(--text-muted)', position: 'absolute', bottom: -24, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>
                    {d.month.split(' ')[0]}
                  </span>
                </div>
              )
            })}
          </div>
          <div style={{ display: 'flex', gap: 20, marginTop: 32, justifyContent: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 14, height: 14, background: '#2D5016', border: '2px solid var(--border)' }} />
              <span className="font-mono" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Exports</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 14, height: 14, background: '#CC0000', border: '2px solid var(--border)' }} />
              <span className="font-mono" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Imports</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 28, padding: '18px', background: 'var(--bg-subtle)', border: '2px solid var(--border)', boxShadow: '3px 3px 0px 0px var(--border)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {[
            { label: 'Highest Export', value: '$' + Math.max(...data.map(d => d.exports)).toFixed(1) + 'B', month: data.find(d => d.exports === Math.max(...data.map(x => x.exports)))?.month },
            { label: 'Highest Deficit', value: '$' + Math.max(...data.map(d => d.deficit)).toFixed(1) + 'B', month: data.find(d => d.deficit === Math.max(...data.map(x => x.deficit)))?.month },
            { label: 'Average Monthly Export', value: '$' + (data.reduce((s, d) => s + d.exports, 0) / data.length).toFixed(1) + 'B', month: '' },
          ].map((stat, i) => (
            <div key={i}>
              <span className="label-uppercase" style={{ color: 'var(--text-muted)' }}>{stat.label}</span>
              <p className="font-display" style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginTop: 4 }}>{stat.value}</p>
              {stat.month && <span className="font-body" style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{stat.month}</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}