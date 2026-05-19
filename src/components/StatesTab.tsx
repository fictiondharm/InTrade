import { useState } from 'react'
import { MapPin, TrendUp, TrendDown, Globe, MagnifyingGlass } from '@phosphor-icons/react'
import { indianStates, totalStateExports, totalStateImports, STATE_REGIONS } from '../data/statesData'
import StateModal from './StateModal'

export default function StatesTab() {
  const [selectedState, setSelectedState] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [regionFilter, setRegionFilter] = useState('All')

  const filteredStates = indianStates.filter(state => {
    const matchesSearch = state.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRegion = regionFilter === 'All' || state.region === regionFilter
    return matchesSearch && matchesRegion
  })

  const formatNumber = (num: number) => {
    if (num >= 1) return `$${num.toFixed(1)}B`
    return `$${(num * 1000).toFixed(0)}M`
  }

  const getTrendDirection = (balance: number) => {
    if (balance >= 3) return 'up'
    if (balance <= -3) return 'down'
    return 'stable'
  }

  const regions = STATE_REGIONS.filter(r => r !== 'Northeast')

  return (
    <div>
      <div className="mb-4">
        <h2 className="section-title">
          <Globe size={16} weight="fill" />
          Indian States & Union Territories
        </h2>
        <p className="label-uppercase" style={{ marginTop: 4 }}>
          Regional trade intelligence — total exports {formatNumber(totalStateExports)} vs imports {formatNumber(totalStateImports)}
        </p>
      </div>

      <div className="search-input mb-4">
        <MagnifyingGlass size={16} />
        <input
          type="text"
          placeholder="Search states..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="flex gap-2 flex-wrap mb-4">
        <button
          className={`filter-pill ${regionFilter === 'All' ? 'active' : ''}`}
          onClick={() => setRegionFilter('All')}
        >
          All
        </button>
        {regions.map(region => (
          <button
            key={region}
            className={`filter-pill ${regionFilter === region ? 'active' : ''}`}
            onClick={() => setRegionFilter(region)}
          >
            {region}
          </button>
        ))}
      </div>

      <div className="news-grid news-grid-4" style={{ marginLeft: -1 }}>
        {filteredStates.map((state, idx) => {
          const isPositive = state.tradeBalance >= 0
          const trend = getTrendDirection(state.tradeBalance)

          return (
            <button
              key={state.id}
              onClick={() => setSelectedState(state.id)}
              className={`card-news hard-shadow-hover ${idx % 4 !== 3 ? 'cell-border-right' : ''}`}
              style={{
                padding: 20,
                cursor: 'pointer',
                textAlign: 'left',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
              }}
            >
              <div className="mb-3">
                <div className="flex items-center gap-1.5 mb-2">
                  <MapPin size={14} weight="fill" style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  <span className="font-display" style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>
                    {state.name}
                  </span>
                </div>
                <span className="badge badge-black" style={{ fontSize: '0.625rem', padding: '2px 6px' }}>
                  {state.type === 'ut' ? 'UT' : state.region}
                </span>
              </div>

              <div className="mb-3">
                <div className="flex gap-3">
                  <div>
                    <div className="label-uppercase" style={{ fontSize: '0.5625rem', marginBottom: 2 }}>Exports</div>
                    <div className="font-mono" style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {formatNumber(state.totalExports)}
                    </div>
                  </div>
                  <div>
                    <div className="label-uppercase" style={{ fontSize: '0.5625rem', marginBottom: 2 }}>Imports</div>
                    <div className="font-mono" style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                      {formatNumber(state.totalImports)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <div className="flex items-center gap-1.5">
                  {trend === 'up' && <TrendUp size={14} style={{ color: 'var(--accent)' }} />}
                  {trend === 'down' && <TrendDown size={14} style={{ color: 'var(--text-muted)' }} />}
                  {trend === 'stable' && <span style={{ width: 14, display: 'inline-block' }} />}
                  <span className="font-mono" style={{ 
                    fontSize: '0.8125rem', 
                    fontWeight: 700,
                    color: isPositive ? 'var(--text-primary)' : 'var(--text-muted)'
                  }}>
                    {isPositive ? '+' : ''}{formatNumber(state.tradeBalance)}
                  </span>
                  <span className="label-uppercase" style={{ fontSize: '0.5625rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
                    {state.gdpShare}% GDP
                  </span>
                </div>
              </div>

              <div style={{ paddingTop: 8, borderTop: '1px solid var(--border)', marginTop: 'auto' }}>
                <span className="label-uppercase" style={{ fontSize: '0.5625rem', color: 'var(--text-muted)' }}>Top Export: </span>
                <span className="font-body" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {state.topExports[0]?.name}
                </span>
              </div>
            </button>
          )
        })}
      </div>

      {filteredStates.length === 0 && (
        <div className="p-4 text-center" style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
          <p className="font-body" style={{ color: 'var(--text-muted)' }}>No states found matching your search.</p>
        </div>
      )}

      {selectedState && (
        <StateModal stateId={selectedState} onClose={() => setSelectedState(null)} />
      )}
    </div>
  )
}