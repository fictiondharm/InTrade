import { X, Anchor, TrendUp, TrendDown, Cube, Calendar, ArrowRight } from '@phosphor-icons/react'
import { indianPorts } from '../data/portsData'

interface PortModalProps {
  portId: string
  onClose: () => void
}

const typeAccents: Record<string, string> = {
  major: 'var(--accent)',
  intermediate: '#1F6C9F',
  minor: 'var(--accent)',
  private: 'var(--accent)',
  icd: '#1F6C9F',
}

const typeLabels: Record<string, string> = {
  major: 'Major Port',
  intermediate: 'Intermediate',
  minor: 'Minor Port',
  private: 'Private',
  icd: 'ICD / Dry Port',
}

export default function PortModal({ portId, onClose }: PortModalProps) {
  const port = indianPorts.find(p => p.id === portId)
  if (!port) return null

  const maxThroughput = Math.max(...port.monthlyData.map(d => d.throughput))
  const maxAnnual = Math.max(...port.annualTrend.map(d => d.throughput))

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-content">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
            <div
              style={{
                width: 48,
                height: 48,
                background: typeAccents[port.type],
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--border)'
              }}
            >
              <Anchor size={22} weight="fill" color="white" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <h2 className="font-display" style={{
                  fontSize: '1.125rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.02em'
                }}>{port.name}</h2>
                <span className="badge badge-gray" style={{ fontSize: 10 }}>
                  {typeLabels[port.type]}
                </span>
                <span className="badge badge-outline" style={{ fontSize: 10 }}>
                  {port.state}
                </span>
              </div>
              <p style={{
                fontSize: 12,
                color: 'var(--text-muted)',
                marginTop: 2,
                fontFamily: "'Lora', serif"
              }}>{port.description.split('.')[0]}.</p>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 24 }}>
            <div className="card-news" style={{
              flex: '1 1 140px',
              padding: '14px',
              border: '1px solid var(--border)'
            }}>
              <div className="label-uppercase" style={{ fontSize: 10, marginBottom: 4 }}>Total Throughput</div>
              <div className="font-display" style={{
                fontSize: '1.125rem',
                fontWeight: 700,
                color: 'var(--text-primary)'
              }}>{port.totalThroughput}M MT</div>
            </div>
            <div className="card-news" style={{
              flex: '1 1 140px',
              padding: '14px',
              border: '1px solid var(--border)'
            }}>
              <div className="label-uppercase" style={{ fontSize: 10, marginBottom: 4 }}>Capacity</div>
              <div className="font-display" style={{
                fontSize: '0.875rem',
                fontWeight: 700,
                color: 'var(--text-primary)'
              }}>{port.capacity}</div>
            </div>
            <div className="card-news" style={{
              flex: '1 1 140px',
              padding: '14px',
              border: '1px solid var(--border)'
            }}>
              <div className="label-uppercase" style={{ fontSize: 10, marginBottom: 4 }}>Trade Balance</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                {port.annualTrend[port.annualTrend.length - 1].exports >= port.annualTrend[port.annualTrend.length - 1].imports
                  ? <TrendUp size={16} color="#2D5016" /> : <TrendDown size={16} color="var(--accent)" />}
                <span className="font-display" style={{
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)'
                }}>
                  {port.annualTrend[port.annualTrend.length - 1].exports >= port.annualTrend[port.annualTrend.length - 1].imports ? 'Export+' : 'Import+'}
                </span>
              </div>
            </div>
            <div className="card-news" style={{
              flex: '1 1 140px',
              padding: '14px',
              border: '1px solid var(--border)'
            }}>
              <div className="label-uppercase" style={{ fontSize: 10, marginBottom: 4 }}>Operator</div>
              <div style={{
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--text-primary)',
                fontFamily: "'Lora', serif"
              }}>{port.operator}</div>
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <h3 className="section-title">
              <Cube size={14} /> Cargo Mix
            </h3>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {port.cargoMix.map(c => (
                <div key={c.name} className="card-news" style={{
                  flex: '1 1 120px',
                  padding: '10px',
                  border: '1px solid var(--border)'
                }}>
                  <div className="label-uppercase" style={{ fontSize: 9, marginBottom: 4 }}>{c.name}</div>
                  <div className="font-display" style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)'
                  }}>{c.share}%</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, marginBottom: 20 }}>
            <div>
              <h3 className="section-title" style={{ color: '#2D5016', borderBottomColor: '#2D5016' }}>
                <TrendUp size={14} /> Top Exports
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {port.topExports.map((item, i) => (
                  <div key={item.name} className="card-news" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px',
                    border: '1px solid var(--border)'
                  }}>
                    <span className="font-mono" style={{
                      fontSize: 10,
                      color: 'var(--text-muted)',
                      width: 16
                    }}>{i + 1}</span>
                    <span style={{
                      fontSize: 12,
                      color: 'var(--text-primary)',
                      flex: 1,
                      fontFamily: "'Lora', serif"
                    }}>{item.name}</span>
                    <span className="font-mono" style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: '#2D5016'
                    }}>{item.volume}M MT</span>
                    <div className="chart-bar" style={{
                      width: 48,
                      height: 4,
                      background: 'var(--bg-muted)',
                      border: '1px solid var(--border)'
                    }}>
                      <div style={{
                        width: `${item.share * 2}%`,
                        height: '100%',
                        background: '#2D5016'
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="section-title" style={{ color: '#1F6C9F', borderBottomColor: '#1F6C9F' }}>
                <TrendDown size={14} /> Top Imports
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {port.topImports.map((item, i) => (
                  <div key={item.name} className="card-news" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px',
                    border: '1px solid var(--border)'
                  }}>
                    <span className="font-mono" style={{
                      fontSize: 10,
                      color: 'var(--text-muted)',
                      width: 16
                    }}>{i + 1}</span>
                    <span style={{
                      fontSize: 12,
                      color: 'var(--text-primary)',
                      flex: 1,
                      fontFamily: "'Lora', serif"
                    }}>{item.name}</span>
                    <span className="font-mono" style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: '#1F6C9F'
                    }}>{item.volume}M MT</span>
                    <div style={{
                      width: 48,
                      height: 4,
                      background: 'var(--bg-muted)',
                      border: '1px solid var(--border)'
                    }}>
                      <div style={{
                        width: `${item.share * 2}%`,
                        height: '100%',
                        background: '#1F6C9F'
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <h3 className="section-title">
              <Calendar size={14} /> Monthly Throughput (M MT)
            </h3>
            <div className="card-news" style={{
              border: '1px solid var(--border)',
              padding: '16px',
              overflow: 'hidden'
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 1, height: 80 }}>
                {port.monthlyData.map((d, i) => (
                  <div key={d.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                    <div
                      className="chart-bar blue"
                      style={{
                        width: 14,
                        height: `${(d.throughput / maxThroughput) * 80}px`,
                        border: '1px solid var(--border)',
                        opacity: 0.8
                      }}
                    />
                    {i % 2 === 0 && (
                      <span className="font-mono" style={{
                        fontSize: 8,
                        color: 'var(--text-muted)'
                      }}>
                        {d.month.split(' ')[0]}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <h3 className="section-title">
              <Calendar size={14} /> Annual Throughput Trend (6 Years)
            </h3>
            <div className="card-news" style={{
              border: '1px solid var(--border)',
              padding: '16px',
              overflow: 'hidden'
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 80 }}>
                {port.annualTrend.map((d, i) => (
                  <div key={d.year} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                    <div
                      style={{
                        width: 32,
                        height: `${(d.throughput / maxAnnual) * 80}px`,
                        background: '#1F6C9F',
                        border: '1px solid var(--border)',
                        opacity: 0.8
                      }}
                    />
                    <span className="font-mono" style={{
                      fontSize: 8,
                      color: 'var(--text-muted)'
                    }}>
                      {d.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="section-title">
              <ArrowRight size={14} /> Connected States
            </h3>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {port.connections.map(s => (
                <span key={s} className="filter-pill" style={{ fontSize: 11 }}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}