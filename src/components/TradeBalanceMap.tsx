import { tradeBalanceCountries } from '../data/tradeData'
import { formatCompact } from '../utils'

export default function TradeBalanceMap() {
  const sorted = [...tradeBalanceCountries].sort((a, b) => (a.exports - a.imports) - (b.exports - b.imports))

  return (
    <div className="animate-fade-in-up delay-300">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <h2 className="section-title" style={{ marginBottom: 0, borderBottom: 'none', paddingBottom: 0 }}>India's Trade Balance by Country</h2>
        <span className="info-icon" data-tip="Data: UN Comtrade">i</span>
      </div>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: 'var(--text-muted)', marginBottom: 24 }}>
        20 partner countries · Green = Surplus · Red = Deficit
      </p>

      <div className="card-news" style={{ padding: 0 }}>
        <table className="data-table">
          <thead>
            <tr>
              <th className="font-mono">Country</th>
              <th className="font-mono" style={{ textAlign: 'right' }}>Exports</th>
              <th className="font-mono" style={{ textAlign: 'right' }}>Imports</th>
              <th className="font-mono" style={{ textAlign: 'right' }}>Balance</th>
              <th className="font-mono" style={{ textAlign: 'center' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, i) => {
              const bal = row.exports - row.imports
              const isSurplus = row.status === 'surplus'
              return (
                <tr key={i} className="animate-fade-in" style={{ 
                  animationDelay: `${i * 40}ms`, 
                  background: isSurplus ? '#dcfce7' : '#fee2e2',
                  borderBottom: '1px solid var(--border)'
                }}>
                  <td style={{ fontWeight: 600 }}>{row.country}</td>
                  <td style={{ textAlign: 'right', fontWeight: 600 }}><span className="font-mono" style={{ color: '#2D5016' }}>{formatCompact(row.exports)}</span></td>
                  <td style={{ textAlign: 'right', fontWeight: 600 }}><span className="font-mono" style={{ color: 'var(--accent)' }}>{formatCompact(row.imports)}</span></td>
                  <td style={{ textAlign: 'right', fontWeight: 700 }}><span className="font-mono" style={{ color: bal >= 0 ? '#2D5016' : 'var(--accent)' }}>{bal >= 0 ? '+' : ''}{formatCompact(bal)}</span></td>
                  <td style={{ textAlign: 'center' }}>
                    <span className={`badge ${isSurplus ? 'badge-black' : 'badge-red'}`} style={{ 
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 10,
                      fontWeight: 700,
                      padding: '3px 12px',
                      border: '1px solid var(--border)'
                    }}>{isSurplus ? 'SURPLUS' : 'DEFICIT'}</span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}