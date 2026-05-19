import { useState } from 'react'
import { Anchor, Package, Globe, MagnifyingGlass } from '@phosphor-icons/react'
import { indianPorts, totalPortThroughput } from '../data/portsData'
import PortModal from './PortModal'

const typeLabels: Record<string, string> = {
  major: 'Major',
  intermediate: 'Inter.',
  minor: 'Minor',
  private: 'Private',
  icd: 'ICD',
}

const typeColors: Record<string, string> = {
  major: 'var(--accent)',
  intermediate: 'var(--text-secondary)',
  minor: 'var(--text-muted)',
  private: 'var(--text-secondary)',
  icd: 'var(--text-muted)',
}

const regionColors: Record<string, string> = {
  West: 'var(--accent)',
  East: 'var(--text-primary)',
  South: 'var(--text-secondary)',
  North: 'var(--text-muted)',
  Central: 'var(--text-secondary)',
}

const regions = ['All', 'West', 'East', 'South', 'North', 'Central']

export default function PortsTab() {
  const [selectedPort, setSelectedPort] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [regionFilter, setRegionFilter] = useState('All')

  const filteredPorts = indianPorts.filter(port => {
    const matchesSearch = searchQuery === '' || 
      port.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      port.state.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRegion = regionFilter === 'All' || port.region === regionFilter
    return matchesSearch && matchesRegion
  })

  return (
    <div>
      <div className="mb-4">
        <h2 className="section-title">
          <Anchor size={16} weight="fill" />
          Indian Ports & ICDs
        </h2>
        <p className="label-uppercase" style={{ marginTop: 4 }}>
          {indianPorts.length} ports tracked — total throughput {totalPortThroughput.toFixed(1)}M MT
        </p>
      </div>

      <div className="search-input mb-4">
        <MagnifyingGlass size={16} />
        <input
          type="text"
          placeholder="Search ports by name or state..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="flex gap-2 flex-wrap mb-4">
        {regions.map(region => (
          <button
            key={region}
            className={`filter-pill ${regionFilter === region ? 'active' : ''}`}
            onClick={() => setRegionFilter(region)}
          >
            {region === 'All' ? 'All Ports' : region}
          </button>
        ))}
      </div>

      <div className="news-grid news-grid-4" style={{ marginLeft: -1 }}>
        {filteredPorts.map((port, idx) => (
          <button
            key={port.id}
            onClick={() => setSelectedPort(port.id)}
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
                <Anchor size={14} weight="fill" style={{ color: typeColors[port.type], flexShrink: 0 }} />
                <span className="font-display" style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>
                  {port.name}
                </span>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap mb-2">
                <span className="badge badge-outline" style={{ fontSize: '0.625rem', padding: '2px 6px' }}>
                  {typeLabels[port.type]}
                </span>
                <span className="badge badge-gray" style={{ fontSize: '0.625rem', padding: '2px 6px' }}>
                  {port.state}
                </span>
                <span className="badge badge-black" style={{ fontSize: '0.625rem', padding: '2px 6px' }}>
                  {port.region}
                </span>
              </div>
            </div>

            <div className="mb-3">
              <div className="label-uppercase" style={{ fontSize: '0.625rem', marginBottom: 2 }}>Throughput</div>
              <div className="font-mono" style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>
                {port.totalThroughput} <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 400 }}>M MT</span>
              </div>
            </div>

            <div className="mb-3">
              <div className="flex gap-1">
                {port.cargoMix.slice(0, 2).map(c => (
                  <div key={c.name} className="flex-1">
                    <div className="label-uppercase" style={{ fontSize: '0.5rem', marginBottom: 2 }}>
                      {c.name.split(' ')[0]}
                    </div>
                    <div style={{ height: 4, border: '1px solid var(--border)', background: 'var(--bg-muted)' }}>
                      <div style={{ width: `${c.share}%`, height: '100%', background: typeColors[port.type] }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ paddingTop: 8, borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 'auto' }}>
              <Package size={10} style={{ color: 'var(--text-muted)' }} />
              <span className="label-uppercase" style={{ fontSize: '0.625rem', color: 'var(--text-secondary)' }}>
                Top: {port.topExports[0]?.name || port.topImports[0]?.name}
              </span>
            </div>
          </button>
        ))}
      </div>

      {selectedPort && (
        <PortModal portId={selectedPort} onClose={() => setSelectedPort(null)} />
      )}
    </div>
  )
}