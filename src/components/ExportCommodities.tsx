import { exportCommodities } from '../data/tradeData'
import { formatBillions } from '../utils'
import { ArrowUp, ArrowDown } from '@phosphor-icons/react'

interface ExportCommoditiesProps {
  onCategoryClick: (id: string) => void
}

export default function ExportCommodities({ onCategoryClick }: ExportCommoditiesProps) {
  const sorted = [...exportCommodities].sort((a, b) => b.value - a.value)
  const total = sorted.reduce((sum, c) => sum + c.value, 0)

  return (
    <div className="animate-fade-in-up delay-200">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <h2 className="section-title" style={{ marginBottom: 0, borderBottom: 'none', paddingBottom: 0 }}>Top Export Commodities</h2>
        <span className="info-icon" data-tip="Source: TradeStat + UN Comtrade">i</span>
      </div>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 20, fontFamily: "'Inter', sans-serif" }}>
        15 categories · FY 2024-25 · Click any row for detailed breakdown
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
        {sorted.map((cat, i) => {
          const pct = (cat.value / total) * 100
          return (
            <div
              key={cat.id}
              className="card-news hard-shadow-hover"
              style={{ cursor: 'pointer', padding: 0 }}
              onClick={() => onCategoryClick(cat.id)}
            >
              <div style={{ padding: '18px 20px 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{
                      width: 28, height: 28,
                      background: 'var(--bg-muted)', color: 'var(--text-primary)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 11, fontWeight: 700, border: '1px solid var(--border)',
                      fontFamily: "'JetBrains Mono', monospace"
                    }}>{String(i + 1).padStart(2, '0')}</span>
                    <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', fontFamily: "'Lora', serif" }}>{cat.name}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 8 }}>
                  <span className="font-display" style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent)', letterSpacing: '-0.02em' }}>{formatBillions(cat.value)}</span>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>{pct.toFixed(1)}% share</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-bar-fill" style={{ width: `${pct}%`, background: 'var(--accent)' }} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, padding: '12px 20px 16px', borderTop: '1px solid var(--border)', marginTop: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  {cat.growth >= 0
                    ? <ArrowUp size={12} color="#2D5016" weight="bold" />
                    : <ArrowDown size={12} color="var(--accent)" weight="bold" />}
                  <span className="font-mono" style={{ fontSize: 12, fontWeight: 600, color: cat.growth >= 0 ? '#2D5016' : 'var(--accent)' }}>{Math.abs(cat.growth)}%</span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>YoY</span>
                </div>
                <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>{cat.items.length} sub-categories</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}