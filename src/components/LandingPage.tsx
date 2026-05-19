import { TrendUp, Package, Globe, ChartLine, Database, Anchor, MapPin, ArrowRight } from '@phosphor-icons/react'
import { ArrowSquareOut } from '@phosphor-icons/react'

interface LandingPageProps {
  onEnter: () => void
}

export default function LandingPage({ onEnter }: LandingPageProps) {
  const features = [
    { icon: <TrendUp size={18} />, title: 'Export Intelligence', desc: '15 commodity categories with sub-items, HS codes, top markets, and growth trends across all major export sectors.' },
    { icon: <Package size={18} />, title: 'Import Analysis', desc: '8 major import streams — from crude oil to semiconductors — with complete sub-category breakdowns and source markets.' },
    { icon: <Globe size={18} />, title: 'Trade Partners', desc: '17 key partner countries with export/import values, trade balance, YoY changes, and detailed country profiles.' },
    { icon: <ChartLine size={18} />, title: 'Yearly & Monthly Trends', desc: '10-year export-import trajectories and 13-month monthly patterns for pattern recognition and forecasting.' },
    { icon: <Anchor size={18} />, title: 'Ports & ICDs', desc: '17 Indian ports and inland container depots with throughput, cargo mix, top commodities, and state connectivity.' },
    { icon: <MapPin size={18} />, title: 'State Profiles', desc: '16 Indian states with trade breakdowns, top commodities, major ports, connected states, and annual trends.' },
  ]

  const stats = [
    { label: 'Total Exports', value: '$538.7B', pct: 76 },
    { label: 'Total Imports', value: '$703.2B', pct: 100 },
    { label: 'Services Surplus', value: '$115.4B', pct: 52 },
  ]

  return (
    <div style={{ minHeight: '100dvh', background: 'var(--bg-base)', fontFamily: "'Lora', serif" }}>
      {/* MASTHEAD */}
      <div style={{ borderBottom: '4px solid var(--border)', background: 'var(--text-primary)', color: 'var(--bg-base)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0 12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ border: '2px solid var(--bg-base)', padding: '8px 16px' }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 900, color: 'white' }}>IN</span>
              </div>
              <div>
                <h1 className="font-display" style={{ fontSize: 28, fontWeight: 900, letterSpacing: '-0.02em', color: 'white' }}>
                  India Trade Intelligence
                </h1>
                <p className="edition-meta" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  Vol. 1 | FY 2024-25 Edition
                </p>
              </div>
            </div>
            <div className="live-indicator" style={{ color: 'rgba(255,255,255,0.7)' }}>
              <div className="live-dot" />
              <span>Live Data</span>
            </div>
          </div>
        </div>
      </div>

      {/* HERO SECTION */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 0, borderBottom: '2px solid var(--border)' }}>

          {/* Main headline */}
          <div style={{ gridColumn: 'span 8', padding: '48px 40px 48px 0', borderRight: '1px solid var(--border)' }}>
            <div className="label-uppercase" style={{ marginBottom: 16 }}>
              Dashboard Coverage Report
            </div>
            <h2 className="headline-xl" style={{ marginBottom: 16 }}>
              India&apos;s Trade<br />
              <span style={{ color: 'var(--accent)' }}>At A Glance</span>
            </h2>
            <div style={{ maxWidth: 540 }}>
              <p className="font-body" style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 8 }}>
                A comprehensive dashboard tracking India&apos;s merchandise and services trade — exports, imports, partners, commodities, ports, and states — with full sub-category breakdowns across 23 major product categories.
              </p>
              <p className="edition-meta" style={{ marginBottom: 32 }}>
                Data sourced from: UN Comtrade · World Bank · Ministry of Commerce TradeStat · PIB · WTO · IMF · DGCI&S
              </p>
            </div>
            <button className="btn-primary" onClick={onEnter} style={{ padding: '14px 28px', fontSize: 13 }}>
              Enter Dashboard
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Stats card */}
          <div style={{ gridColumn: 'span 4', padding: '48px 0 48px 40px' }}>
            <div className="label-uppercase" style={{ marginBottom: 20 }}>
              FY 2024-25 Summary
            </div>

            {stats.map((s, i) => (
              <div key={i} style={{ marginBottom: 20, paddingBottom: 20, borderBottom: i < stats.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
                  <span className="label-uppercase">{s.label}</span>
                  <span className="font-mono" style={{ fontSize: 18, fontWeight: 700, color: i === 1 ? 'var(--accent)' : 'var(--text-primary)' }}>
                    {s.value}
                  </span>
                </div>
                <div className="progress-bar" style={{ height: 8, border: '1px solid var(--border)' }}>
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${s.pct}%`, height: '100%', background: i === 1 ? 'var(--accent)' : 'var(--text-primary)' }}
                  />
                </div>
              </div>
            ))}

            <div style={{ padding: 16, background: 'var(--bg-subtle)', border: '1px solid var(--border)', marginTop: 8 }}>
              <div className="label-uppercase" style={{ marginBottom: 8 }}>Top Export Category</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="font-display" style={{ fontSize: 15, fontWeight: 700 }}>Petroleum Products</span>
                <span className="font-mono" style={{ fontSize: 14, fontWeight: 600 }}>$71.2B</span>
              </div>
              <div className="edition-meta" style={{ marginTop: 4 }}>15 sub-categories · 17 markets</div>
            </div>
          </div>
        </div>

        {/* FEATURES GRID */}
        <div style={{ padding: '48px 0', borderBottom: '2px solid var(--border)' }}>
          <div className="label-uppercase" style={{ marginBottom: 32 }}>
            Fig. 1.1 — What This Dashboard Covers
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0 }}>
            {features.map((f, i) => {
              const isLastInRow = (i + 1) % 3 === 0
              const isLastRow = i >= features.length - (features.length % 3 || 3)
              return (
                <div
                  key={i}
                  className="card-news"
                  style={{
                    borderRight: isLastInRow ? 'none' : 'none',
                    borderBottom: isLastRow ? 'none' : 'none',
                    display: 'flex',
                    gap: 16,
                    padding: 24,
                    borderTop: i < 3 ? 'none' : '1px solid var(--border)',
                    borderLeft: i === 0 || i === 3 ? 'none' : 'none',
                    marginLeft: i % 3 !== 0 ? '-1px' : 0,
                  }}
                >
                  <div style={{
                    width: 44, height: 44, border: '1px solid var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'var(--bg-subtle)', flexShrink: 0, color: 'var(--text-primary)'
                  }}>
                    <div style={{ color: 'var(--accent)' }}>{f.icon}</div>
                  </div>
                  <div>
                    <h3 className="font-display" style={{ fontSize: 17, fontWeight: 700, marginBottom: 6, color: 'var(--text-primary)' }}>
                      {f.title}
                    </h3>
                    <p className="font-body" style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      {f.desc}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* CALL TO ACTION */}
        <div style={{ padding: '48px 0', display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 0, alignItems: 'center' }}>
          <div style={{ gridColumn: 'span 8', borderRight: '1px solid var(--border)', paddingRight: 40 }}>
            <div className="label-uppercase" style={{ marginBottom: 12 }}>Ready to Explore</div>
            <h3 className="headline-lg" style={{ marginBottom: 12 }}>
              Click any item to explore<br />in depth
            </h3>
            <p className="font-body" style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: 520 }}>
              Commodities, partners, ports, and states all have detailed breakdowns with trends, source markets, connected states, and annual patterns. Every data point links to its full context.
            </p>
          </div>
          <div style={{ gridColumn: 'span 4', paddingLeft: 40, display: 'flex', alignItems: 'center', gap: 16 }}>
            <button className="btn-primary" onClick={onEnter} style={{ padding: '16px 32px', fontSize: 13 }}>
              Start Exploring
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* FOOTER */}
        <div style={{ borderTop: '2px solid var(--border)', padding: '20px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="edition-meta">India Trade Intelligence · FY 2024-25 · Digital Edition</div>
          <div className="edition-meta">All values in USD · Data updated continuously</div>
        </div>
      </div>
    </div>
  )
}