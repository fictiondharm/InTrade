import { dataSources } from '../data/tradeData'
import { ArrowSquareOut } from '@phosphor-icons/react'

export default function DataSourcesPanel() {
  return (
    <div className="animate-fade-in-up delay-200">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <h2 className="font-display" style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>Data Sources</h2>
        <span className="info-icon" data-tip="All official sources used in this dashboard">i</span>
      </div>
      <p className="font-body" style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 28 }}>
        8 data sources · Official government and international organizations
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 18 }}>
        {dataSources.map((src, i) => (
          <div key={i} className="card-news hard-shadow-hover animate-fade-in-up" style={{ 
            padding: '20px 24px', 
            animationDelay: `${i * 80}ms`
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 44, height: 44, 
                background: 'linear-gradient(135deg, #2D5016, #1F3B0A)',
                border: '2px solid var(--border)',
                boxShadow: '3px 3px 0px 0px var(--border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: 'white'
              }}>{src.name.charAt(0)}</div>
              <div style={{ flex: 1 }}>
                <h3 className="font-display" style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{src.name}</h3>
                <span className="badge badge-gray" style={{ 
                  marginTop: 4, 
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 11,
                  fontWeight: 600,
                  padding: '2px 10px',
                  border: '2px solid var(--border)'
                }}>{src.access}</span>
              </div>
            </div>
            <p className="font-body" style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 14, lineHeight: 1.5 }}>{src.desc}</p>
            <a
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                marginTop: 18, fontFamily: "'Lora', serif", fontSize: 13, fontWeight: 600, color: '#2D5016',
                textDecoration: 'none', transition: 'gap 0.2s'
              }}
              onMouseOver={e => { e.currentTarget.style.gap = '10px' }}
              onMouseOut={e => { e.currentTarget.style.gap = '6px' }}
            >
              Visit Source
              <ArrowSquareOut size={14} weight="bold" />
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}