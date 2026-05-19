import { useState } from 'react'
import { X, Globe, ChartBar, CalendarBlank, ArrowUp, ArrowDown, MapPin } from '@phosphor-icons/react'
import { exportCommodities, importCommodities } from '../data/tradeData'

interface CategoryModalProps {
  categoryId: string
  type: 'export' | 'import'
  onClose: () => void
}

type ViewTab = 'overview' | 'items' | 'monthly'

const monthNames = ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr']

function getMonthlyValues(index: number, total: number): number[] {
  const seeds = [
    [12.4, 10.8, 9.6, 11.2, 14.8, 16.2, 15.8, 17.4, 16.8, 14.2, 18.6, 16.4],
    [8.6, 7.4, 6.8, 7.8, 10.2, 11.8, 11.2, 12.4, 11.8, 10.2, 13.4, 11.8],
    [6.2, 5.4, 4.8, 5.8, 7.8, 9.2, 8.8, 9.8, 9.4, 8.0, 10.4, 9.2],
    [5.8, 5.0, 4.4, 5.2, 7.0, 8.2, 7.8, 8.8, 8.4, 7.2, 9.4, 8.2],
    [4.2, 3.6, 3.2, 3.8, 5.2, 6.0, 5.7, 6.4, 6.1, 5.2, 6.8, 5.9],
    [3.8, 3.2, 2.8, 3.4, 4.6, 5.4, 5.1, 5.7, 5.4, 4.6, 6.0, 5.3],
    [3.4, 2.8, 2.5, 3.0, 4.1, 4.8, 4.6, 5.2, 4.9, 4.2, 5.5, 4.8],
    [2.8, 2.4, 2.1, 2.5, 3.4, 4.0, 3.8, 4.3, 4.1, 3.5, 4.5, 4.0],
    [2.2, 1.9, 1.7, 2.0, 2.7, 3.2, 3.0, 3.4, 3.2, 2.8, 3.6, 3.2],
    [1.8, 1.5, 1.4, 1.6, 2.2, 2.5, 2.4, 2.7, 2.6, 2.2, 2.9, 2.5],
    [1.4, 1.2, 1.1, 1.3, 1.7, 2.0, 1.9, 2.1, 2.0, 1.7, 2.2, 2.0],
    [1.0, 0.9, 0.8, 0.9, 1.3, 1.5, 1.4, 1.6, 1.5, 1.3, 1.7, 1.5],
    [0.8, 0.7, 0.6, 0.7, 1.0, 1.1, 1.1, 1.2, 1.2, 1.0, 1.3, 1.1],
    [0.6, 0.5, 0.5, 0.5, 0.7, 0.9, 0.8, 0.9, 0.9, 0.8, 1.0, 0.9],
    [0.5, 0.4, 0.4, 0.4, 0.6, 0.7, 0.6, 0.7, 0.7, 0.6, 0.8, 0.7],
  ]
  return seeds[Math.min(index, seeds.length - 1)].map(v => +(v * total / 20).toFixed(2))
}

export default function CategoryModal({ categoryId, type, onClose }: CategoryModalProps) {
  const [viewTab, setViewTab] = useState<ViewTab>('overview')
  const allCategories = type === 'export' ? exportCommodities : importCommodities
  const category = allCategories.find(c => c.id === categoryId)

  if (!category) return null

  const accentColor = type === 'export' ? '#2D5016' : 'var(--accent)'
  const accentLight = type === 'export' ? '#dcfce7' : '#ffebee'
  const total = category.items.reduce((sum, i) => sum + i.value, 0)

  const statCardStyle = { background: 'white', padding: '10px 12px', border: '1px solid var(--border)' }
  const statLabelStyle = { fontSize: '10px', fontWeight: 600, textTransform: 'uppercase' as const, letterSpacing: '0.12em', color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }
  const statValueStyle = { fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', marginTop: '4px', letterSpacing: '-0.02em', fontFamily: "'Playfair Display', serif" }

  const metricCardStyle = { background: 'white', border: '1px solid var(--border)', padding: '14px 16px' }
  const metricLabelStyle = { fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px', fontFamily: "'Inter', sans-serif", fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }
  const metricValueStyle = { fontSize: '20px', fontWeight: 700, letterSpacing: '-0.03em', fontFamily: "'Playfair Display', serif" as const }

  const chartBoxStyle = { background: 'white', border: '1px solid var(--border)', padding: '14px 18px', marginBottom: '20px' }
  const chartLabelStyle = { fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '10px', textTransform: 'uppercase' as const, letterSpacing: '0.06em', fontFamily: "'Inter', sans-serif" }

  const TABS: { id: ViewTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <Globe size={13} /> },
    { id: 'items', label: `All Items (${category.items.length})`, icon: <ChartBar size={13} /> },
    { id: 'monthly', label: 'Monthly Breakdown', icon: <CalendarBlank size={13} /> },
  ]

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-content">
        <div style={{ display: 'flex', flexDirection: 'column', maxHeight: '88vh' }}>
          <div className="modal-header">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 40, height: 40,
                  background: accentLight, color: accentColor,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18, fontWeight: 700, border: '1px solid var(--border)',
                  fontFamily: "'Playfair Display', serif"
                }}>
                  {category.name.charAt(0)}
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <h2 className="font-display" style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
                      {category.name}
                    </h2>
                    <span className="badge" style={{
                      fontSize: 10,
                      padding: '2px 10px',
                      background: accentLight, color: accentColor, fontWeight: 600,
                      border: '1px solid var(--border)'
                    }}>
                      {type === 'export' ? 'Export' : 'Import'}
                    </span>
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 4, maxWidth: 520, lineHeight: 1.5, fontFamily: "'Lora', serif" }}>
                    {category.description}
                  </p>
                </div>
              </div>
              <button className="modal-close" onClick={onClose}>
                <X size={16} weight="bold" />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginTop: 14, width: '100%' }}>
              {category.keyStats.map((stat, i) => (
                <div key={i} style={statCardStyle}>
                  <span style={statLabelStyle}>{stat.label}</span>
                  <p style={statValueStyle}>{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="tab-bar">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setViewTab(tab.id)}
                className={`tab-item ${viewTab === tab.id ? 'active' : ''}`}
                style={{ display: 'flex', alignItems: 'center', gap: 6 }}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          <div style={{ overflowY: 'auto', flex: 1 }}>
            {viewTab === 'overview' && (
              <div className="modal-body">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 20 }}>
                  <div style={metricCardStyle}>
                    <div style={metricLabelStyle}>Category Value</div>
                    <div className="font-display" style={{ ...metricValueStyle, color: 'var(--text-primary)' }}>${category.value}B</div>
                  </div>
                  <div style={metricCardStyle}>
                    <div style={metricLabelStyle}>Share of Total</div>
                    <div className="font-display" style={{ ...metricValueStyle, color: accentColor }}>{category.share}%</div>
                  </div>
                  <div style={metricCardStyle}>
                    <div style={metricLabelStyle}>YoY Growth</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      {category.growth >= 0
                        ? <ArrowUp size={16} color={accentColor} weight="bold" />
                        : <ArrowDown size={16} color="var(--accent)" weight="bold" />
                      }
                      <span className="font-display" style={{ ...metricValueStyle, color: category.growth >= 0 ? accentColor : 'var(--accent)' }}>
                        {Math.abs(category.growth)}%
                      </span>
                    </div>
                  </div>
                </div>

                <h3 className="section-title">Top 5 Sub-Categories</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {category.items.slice(0, 5).map((item, i) => {
                    const pct = (item.value / total) * 100
                    return (
                      <div key={i} style={{ padding: '12px 14px', background: 'white', border: '1px solid var(--border)', display: 'grid', gridTemplateColumns: '24px 1fr 72px 56px', gap: 12, alignItems: 'center' }}>
                        <span style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: "'JetBrains Mono', monospace" }}>{i + 1}</span>
                        <div>
                          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', fontFamily: "'Lora', serif" }}>{item.name}</span>
                          <div style={{ marginTop: 4, height: 6, background: 'var(--bg-muted)', border: '1px solid var(--border)' }}>
                            <div style={{ width: `${pct}%`, height: '100%', background: accentColor }} />
                          </div>
                        </div>
                        <span className="font-mono" style={{ fontSize: 14, fontWeight: 700, color: accentColor, textAlign: 'right' }}>${item.value}B</span>
                        <span className="font-mono" style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'right' }}>{pct.toFixed(1)}%</span>
                      </div>
                    )
                  })}
                </div>

                <h3 className="section-title" style={{ marginTop: 20 }}>Top Export Markets</h3>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {[...new Set(category.items.flatMap(i => i.topMarkets))].slice(0, 10).map(m => (
                    <span key={m} className="filter-pill" style={{ fontSize: 11 }}>
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {viewTab === 'items' && (
              <div style={{ padding: '16px 24px 24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <h3 className="font-display" style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
                    All Sub-Categories
                  </h3>
                  <span className="badge badge-gray" style={{ fontSize: 10 }}>
                    {category.items.length} items
                  </span>
                </div>

                <div style={{ overflowX: 'auto' }}>
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th className="font-mono">Sub-Category</th>
                        <th className="font-mono" style={{ textAlign: 'right' }}>Value</th>
                        <th className="font-mono" style={{ textAlign: 'right' }}>Growth</th>
                        <th className="font-mono" style={{ textAlign: 'right' }}>Share</th>
                        <th className="font-mono" style={{ textAlign: 'right' }}>Unit</th>
                      </tr>
                    </thead>
                    <tbody>
                      {category.items.map((item, i) => {
                        const pct = (item.value / total) * 100
                        return (
                          <tr key={i}>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <span className="font-mono" style={{ fontSize: 10, color: 'var(--text-muted)', background: 'var(--bg-muted)', padding: '2px 6px', border: '1px solid var(--border)' }}>
                                  {item.hsCode}
                                </span>
                                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', fontFamily: "'Lora', serif" }}>{item.name}</span>
                              </div>
                              <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2, lineHeight: 1.4, fontFamily: "'Lora', serif" }}>{item.description}</p>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                                <MapPin size={9} color="var(--text-muted)" />
                                <span className="font-mono" style={{ fontSize: 10, color: 'var(--text-muted)' }}>{item.topMarkets.slice(0, 3).join(' · ')}</span>
                              </div>
                            </td>
                            <td style={{ textAlign: 'right' }}>
                              <span className="font-mono" style={{ fontSize: 14, fontWeight: 700, color: accentColor }}>${item.value}B</span>
                            </td>
                            <td style={{ textAlign: 'right' }}>
                              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 3 }}>
                                {item.growth >= 0
                                  ? <ArrowUp size={11} color={accentColor} weight="bold" />
                                  : <ArrowDown size={11} color="var(--accent)" weight="bold" />
                                }
                                <span className="font-mono" style={{ fontSize: 13, fontWeight: 700, color: item.growth >= 0 ? accentColor : 'var(--accent)' }}>
                                  {Math.abs(item.growth)}%
                                </span>
                              </div>
                            </td>
                            <td style={{ textAlign: 'right' }}>
                              <div style={{ height: 6, background: 'var(--bg-muted)', marginBottom: 2, width: '100%', border: '1px solid var(--border)' }}>
                                <div style={{ width: `${Math.min(pct * 2.5, 100)}%`, height: '100%', background: accentColor }} />
                              </div>
                              <span className="font-mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>{pct.toFixed(1)}%</span>
                            </td>
                            <td style={{ textAlign: 'right' }}>
                              <span className="font-mono" style={{ fontSize: 11, color: 'var(--text-muted)', background: 'var(--bg-muted)', padding: '2px 8px', border: '1px solid var(--border)' }}>
                                {item.unit}
                              </span>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {viewTab === 'monthly' && (
              <div style={{ padding: '16px 24px 24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <h3 className="font-display" style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
                    Monthly Trend
                  </h3>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>
                    All sub-categories · FY 2024-25
                  </span>
                </div>

                <div style={chartBoxStyle}>
                  <div style={chartLabelStyle}>Category Aggregate Monthly Trend</div>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 72 }}>
                    {monthNames.map((m, i) => {
                      const catMonthlyVals = category.items.slice(0, 12).map((_, idx) => {
                        const vals = getMonthlyValues(idx, category.value)
                        return vals[i] || 0
                      })
                      const totalMonthly = catMonthlyVals.reduce((s, v) => s + v, 0)
                      const maxMonthly = 20

                      return (
                        <div key={m} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                          <span className="font-mono" style={{ fontSize: 9, color: 'var(--text-muted)' }}>${totalMonthly.toFixed(1)}B</span>
                          <div style={{ width: '100%', height: `${(totalMonthly / maxMonthly) * 72}px`, background: accentColor, border: '1px solid var(--border)' }} />
                          <span style={{ fontSize: 9, color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>{m}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {category.items.slice(0, 15).map((item, idx) => {
                    const vals = getMonthlyValues(idx, item.value)
                    const maxVal = Math.max(...vals)
                    return (
                      <div key={item.name} style={{ padding: '10px 14px', background: 'white', border: '1px solid var(--border)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                          <div>
                            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', fontFamily: "'Lora', serif" }}>{item.name}</span>
                            <span className="font-mono" style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 8 }}>${item.value}B total</span>
                          </div>
                          <span className="font-mono" style={{ fontSize: 10, color: 'var(--text-muted)' }}>FY 2024-25</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 36 }}>
                          {vals.map((v, i) => (
                            <div key={i} style={{ flex: 1, height: `${(v / maxVal) * 36}px`, background: accentColor, border: '1px solid var(--border)', opacity: 0.5 + (i / vals.length) * 0.5 }} />
                          ))}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                          <span style={{ fontSize: 9, color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>May</span>
                          <span style={{ fontSize: 9, color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>Apr</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}