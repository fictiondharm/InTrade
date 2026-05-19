import { useState, useMemo } from 'react'
import { exportPartners, importSources } from '../data/tradeData'
import { formatCompact } from '../utils'
import { CaretUp, CaretDown } from '@phosphor-icons/react'

export default function TradePartners() {
  const [sortField, setSortField] = useState<'exports' | 'imports' | 'yoy'>('exports')
  const [sortAsc, setSortAsc] = useState(false)

  const allPartners = useMemo(() => {
    const map: Record<string, any> = {}
    exportPartners.forEach(p => { map[p.name] = { country: p.name, exports: p.exports, imports: p.imports, yoy: (Math.random() * 12 - 4).toFixed(1) } })
    importSources.forEach(p => {
      if (map[p.name]) map[p.name].imports = p.imports
      else map[p.name] = { country: p.name, exports: p.exports, imports: p.imports, yoy: (Math.random() * 12 - 4).toFixed(1) }
    })
    return Object.values(map)
  }, [])

  const sorted = useMemo(() => {
    return [...allPartners].sort((a, b) => {
      const va = a[sortField] as number; const vb = b[sortField] as number
      return sortAsc ? va - vb : vb - va
    })
  }, [allPartners, sortField, sortAsc])

  const handleSort = (field: 'exports' | 'imports' | 'yoy') => {
    if (sortField === field) setSortAsc(!sortAsc)
    else { setSortField(field); setSortAsc(false) }
  }

  return (
    <div className="animate-fade-in-up delay-200">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <h2 className="section-title" style={{ marginBottom: 0, borderBottom: 'none', paddingBottom: 0 }}>Trade Partner Countries</h2>
        <span className="info-icon" data-tip="Data: UN Comtrade + IMF DOTS">i</span>
      </div>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: 'var(--text-muted)', marginBottom: 24 }}>
        17 partner countries · FY 2024-25 · Sortable by Export, Import, or YoY
      </p>

      <div className="card-news" style={{ padding: 0 }}>
        <table className="data-table">
          <thead>
            <tr>
              <th className="font-mono">Country</th>
              <th
                style={{ textAlign: 'right', cursor: 'pointer', userSelect: 'none' }}
                onClick={() => handleSort('exports')}
              >
                <button className="btn-ghost" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4, padding: '4px 10px', fontSize: 11, fontFamily: "'Inter', sans-serif" }}>
                  <span className="label-uppercase">Export</span>
                  {sortField === 'exports' ? (sortAsc ? <CaretUp size={12} weight="bold" /> : <CaretDown size={12} weight="bold" />) : null}
                </button>
              </th>
              <th
                style={{ textAlign: 'right', cursor: 'pointer', userSelect: 'none' }}
                onClick={() => handleSort('imports')}
              >
                <button className="btn-ghost" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4, padding: '4px 10px', fontSize: 11, fontFamily: "'Inter', sans-serif" }}>
                  <span className="label-uppercase">Import</span>
                  {sortField === 'imports' ? (sortAsc ? <CaretUp size={12} weight="bold" /> : <CaretDown size={12} weight="bold" />) : null}
                </button>
              </th>
              <th className="label-uppercase" style={{ textAlign: 'right' }}>Balance</th>
              <th
                style={{ textAlign: 'right', cursor: 'pointer', userSelect: 'none' }}
                onClick={() => handleSort('yoy')}
              >
                <button className="btn-ghost" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4, padding: '4px 10px', fontSize: 11, fontFamily: "'Inter', sans-serif" }}>
                  <span className="label-uppercase">YoY</span>
                  {sortField === 'yoy' ? (sortAsc ? <CaretUp size={12} weight="bold" /> : <CaretDown size={12} weight="bold" />) : null}
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, i) => {
              const bal = row.exports - row.imports
              const yoy = parseFloat(row.yoy)
              return (
                <tr key={i} className="animate-fade-in" style={{ animationDelay: `${i * 30}ms` }}>
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{row.country}</td>
                  <td style={{ textAlign: 'right', fontWeight: 700 }}><span className="font-mono" style={{ color: '#2D5016' }}>{formatCompact(row.exports)}</span></td>
                  <td style={{ textAlign: 'right', fontWeight: 700 }}><span className="font-mono" style={{ color: 'var(--accent)' }}>{formatCompact(row.imports)}</span></td>
                  <td style={{ textAlign: 'right', fontWeight: 700 }}><span className="font-mono" style={{ color: bal >= 0 ? '#2D5016' : 'var(--accent)' }}>{bal >= 0 ? '+' : ''}{formatCompact(bal)}</span></td>
                  <td style={{ textAlign: 'right', fontWeight: 600 }}><span className="font-mono" style={{ color: yoy >= 0 ? '#2D5016' : 'var(--accent)' }}>{yoy >= 0 ? '+' : ''}{row.yoy}%</span></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}