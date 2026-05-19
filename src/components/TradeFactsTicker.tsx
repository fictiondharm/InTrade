import { tradeFacts } from '../data/tradeData'

export default function TradeFactsTicker() {
  const doubled = [...tradeFacts, ...tradeFacts]

  return (
    <div style={{ background: 'var(--text-primary)', border: '3px solid var(--border)', overflow: 'hidden', marginBottom: 28 }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ background: '#CC0000', padding: '14px 22px', flexShrink: 0, display: 'flex', alignItems: 'center', gap: 10, borderRight: '3px solid var(--border)' }}>
          <span className="font-mono" style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'white' }}>Key Facts</span>
        </div>
        <div style={{ overflow: 'hidden', flex: 1 }}>
          <div className="ticker-wrap" style={{ padding: '14px 0', display: 'flex' }}>
            {doubled.map((fact, i) => (
              <span key={i} className="font-mono" style={{ fontSize: 14, color: 'white', marginRight: 56, display: 'inline-flex', alignItems: 'center', gap: 12, whiteSpace: 'nowrap' }}>
                <span style={{ width: 5, height: 5, background: 'white', display: 'inline-block', flexShrink: 0, border: '1px solid white' }} />
                {fact}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}