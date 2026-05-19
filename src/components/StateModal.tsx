import { X, MapPin, Globe, TrendUp, TrendDown, Factory, Anchor, Calendar } from '@phosphor-icons/react'
import { indianStates } from '../data/statesData'

interface StateModalProps {
  stateId: string
  onClose: () => void
}

export default function StateModal({ stateId, onClose }: StateModalProps) {
  const state = indianStates.find(s => s.id === stateId)
  if (!state) return null

  const maxTrend = Math.max(...state.annualTrend.map(d => d.exports + d.imports))

  const formatNumber = (num: number) => {
    if (num >= 1) return `$${num.toFixed(1)}B`
    return `$${(num * 1000).toFixed(0)}M`
  }

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-content">
        <div className="modal-header" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', width: '100%', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <div style={{
                width: 48, height: 48,
                background: 'var(--bg-muted)', color: 'var(--text-primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid var(--border)',
              }}>
                <MapPin size={22} weight="fill" />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <h2 className="font-display" style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' }}>{state.name}</h2>
                  <span className="badge badge-gray" style={{ fontSize: 10 }}>{state.type === 'ut' ? 'UT' : 'State'}</span>
                  <span className="badge badge-outline" style={{ fontSize: 10 }}>{state.region}</span>
                </div>
                <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 4, maxWidth: 480, fontFamily: "'Lora', serif" }}>{state.description.split('.')[0]}.</p>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 6, display: 'flex', alignItems: 'center', gap: 4, fontFamily: "'Inter', sans-serif" }}>
                  <MapPin size={12} /> Capital: {state.capital}
                </p>
              </div>
            </div>
            <button className="modal-close" onClick={onClose}>
              <X size={16} weight="bold" />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, width: '100%' }}>
            <div className="card-news" style={{ padding: '12px 14px' }}>
              <div className="label-uppercase">Total Exports</div>
              <div className="font-display" style={{ fontSize: 16, fontWeight: 700, color: '#2D5016', marginTop: 4 }}>{formatNumber(state.totalExports)}</div>
            </div>
            <div className="card-news" style={{ padding: '12px 14px' }}>
              <div className="label-uppercase">Total Imports</div>
              <div className="font-display" style={{ fontSize: 16, fontWeight: 700, color: 'var(--accent)', marginTop: 4 }}>{formatNumber(state.totalImports)}</div>
            </div>
            <div className="card-news" style={{ padding: '12px 14px' }}>
              <div className="label-uppercase">Trade Balance</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                {state.tradeBalance >= 0
                  ? <TrendUp size={14} color="#2D5016" weight="bold" />
                  : <TrendDown size={14} color="var(--accent)" weight="bold" />
                }
                <span className="font-display" style={{ fontSize: 16, fontWeight: 700, color: state.tradeBalance >= 0 ? '#2D5016' : 'var(--accent)' }}>
                  {state.tradeBalance >= 0 ? '+' : ''}{formatNumber(state.tradeBalance)}
                </span>
              </div>
            </div>
            <div className="card-news" style={{ padding: '12px 14px' }}>
              <div className="label-uppercase">GDP Share</div>
              <div className="font-mono" style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginTop: 4 }}>{state.gdpShare}%</div>
            </div>
            <div className="card-news" style={{ padding: '12px 14px' }}>
              <div className="label-uppercase">Population</div>
              <div className="font-mono" style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginTop: 4 }}>{state.population}M</div>
            </div>
          </div>
        </div>

        <div className="modal-body" style={{ maxHeight: 'calc(88vh - 220px)', overflowY: 'auto' }}>
          <div style={{ marginBottom: 20 }}>
            <h3 className="section-title">
              <Factory size={14} />
              Key Industries
            </h3>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {state.keyIndustries.map(ind => (
                <span key={ind} className="filter-pill" style={{ fontSize: 11 }}>{ind}</span>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, marginBottom: 20 }}>
            <div className="card-news" style={{ padding: '14px 16px' }}>
              <h3 className="section-title" style={{ color: '#2D5016', borderBottomColor: '#2D5016' }}>
                <TrendUp size={14} />
                Top Exports
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
                {state.topExports.slice(0, 5).map((item, i) => {
                  return (
                    <div key={item.name} style={{ display: 'grid', gridTemplateColumns: '20px 1fr 50px 40px', gap: 8, alignItems: 'center' }}>
                      <span className="font-mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>{i + 1}</span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', fontFamily: "'Lora', serif" }}>{item.name}</span>
                      <span className="font-mono" style={{ fontSize: 12, fontWeight: 700, color: '#2D5016', textAlign: 'right' }}>${item.value}B</span>
                      <div style={{ height: 4, background: 'var(--bg-muted)', border: '1px solid var(--border)' }}>
                        <div style={{ width: `${item.share}%`, height: '100%', background: '#2D5016' }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="card-news" style={{ padding: '14px 16px' }}>
              <h3 className="section-title" style={{ color: 'var(--accent)', borderBottomColor: 'var(--accent)' }}>
                <TrendDown size={14} />
                Top Imports
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
                {state.topImports.slice(0, 5).map((item, i) => {
                  return (
                    <div key={item.name} style={{ display: 'grid', gridTemplateColumns: '20px 1fr 50px 40px', gap: 8, alignItems: 'center' }}>
                      <span className="font-mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>{i + 1}</span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', fontFamily: "'Lora', serif" }}>{item.name}</span>
                      <span className="font-mono" style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)', textAlign: 'right' }}>${item.value}B</span>
                      <div style={{ height: 4, background: 'var(--bg-muted)', border: '1px solid var(--border)' }}>
                        <div style={{ width: `${item.share}%`, height: '100%', background: 'var(--accent)' }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <h3 className="section-title">
              <Globe size={14} />
              Trade Partners
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
              <div>
                <h4 className="label-uppercase" style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>Top Export Destinations</h4>
                {state.tradePartners.exports.slice(0, 3).map((partner, i) => (
                  <div key={partner.name} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderBottom: '1px solid var(--border-light)' }}>
                    <span className="font-mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>{i + 1}</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', fontFamily: "'Lora', serif", flex: 1 }}>{partner.name}</span>
                    <span className="font-mono" style={{ fontSize: 11, color: '#2D5016' }}>${partner.value}B</span>
                    <span className="font-mono" style={{ fontSize: 10, color: 'var(--text-muted)' }}>({partner.share}%)</span>
                  </div>
                ))}
              </div>
              <div>
                <h4 className="label-uppercase" style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>Top Import Sources</h4>
                {state.tradePartners.imports.slice(0, 3).map((partner, i) => (
                  <div key={partner.name} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderBottom: '1px solid var(--border-light)' }}>
                    <span className="font-mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>{i + 1}</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', fontFamily: "'Lora', serif", flex: 1 }}>{partner.name}</span>
                    <span className="font-mono" style={{ fontSize: 11, color: 'var(--accent)' }}>${partner.value}B</span>
                    <span className="font-mono" style={{ fontSize: 10, color: 'var(--text-muted)' }}>({partner.share}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <h3 className="section-title">
              <Calendar size={14} />
              Annual Trend (5 Years)
            </h3>
            <div className="card-news" style={{ padding: '16px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 80, marginBottom: 12 }}>
                {state.annualTrend.slice(-5).map((d) => {
                  const total = d.exports + d.imports
                  return (
                    <div key={d.year} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                      <div style={{ display: 'flex', gap: 2, width: '100%', height: 60 }}>
                        <div style={{ flex: 1, background: '#2D5016', border: '1px solid var(--border)', height: `${(d.exports / maxTrend) * 60}px` }} />
                        <div style={{ flex: 1, background: 'var(--accent)', border: '1px solid var(--border)', height: `${(d.imports / maxTrend) * 60}px` }} />
                      </div>
                      <span className="font-mono" style={{ fontSize: 10, color: 'var(--text-muted)' }}>{d.year}</span>
                    </div>
                  )
                })}
              </div>
              <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
                <span style={{ fontSize: 11, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4, fontFamily: "'Inter', sans-serif" }}>
                  <span style={{ width: 10, height: 10, background: '#2D5016', border: '1px solid var(--border)' }} /> Exports
                </span>
                <span style={{ fontSize: 11, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4, fontFamily: "'Inter', sans-serif" }}>
                  <span style={{ width: 10, height: 10, background: 'var(--accent)', border: '1px solid var(--border)' }} /> Imports
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
            <div className="card-news" style={{ padding: '14px 16px' }}>
              <div className="font-display" style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Anchor size={13} />
                Major Ports
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {state.majorPorts.map(p => (
                  <span key={p} className="filter-pill" style={{ fontSize: 10 }}>{p}</span>
                ))}
              </div>
            </div>
            <div className="card-news" style={{ padding: '14px 16px' }}>
              <div className="font-display" style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Globe size={13} />
                Connected States
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {state.connectingStates.map(s => (
                  <span key={s} className="filter-pill" style={{ fontSize: 10 }}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}