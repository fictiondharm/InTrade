import { useState } from 'react'
import { TABS, TabName } from './data/tradeData'

import LandingPage from './components/LandingPage'
import OverviewCards from './components/OverviewCards'
import YearlyTrendsChart from './components/YearlyTrendsChart'
import ExportCommodities from './components/ExportCommodities'
import ImportCommodities from './components/ImportCommodities'
import TradePartners from './components/TradePartners'
import ServicesTrade from './components/ServicesTrade'
import MonthlyTrend from './components/MonthlyTrend'
import TradeBalanceMap from './components/TradeBalanceMap'
import TradeFactsTicker from './components/TradeFactsTicker'
import DataSourcesPanel from './components/DataSourcesPanel'
import CategoryModal from './components/CategoryModal'
import StatesTab from './components/StatesTab'
import PortsTab from './components/PortsTab'

export default function App() {
  const [showDashboard, setShowDashboard] = useState(false)
  const [activeTab, setActiveTab] = useState<TabName>('Overview')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [categoryType, setCategoryType] = useState<'export' | 'import'>('export')

  const handleCategoryClick = (id: string) => {
    setCategoryType(activeTab === 'Imports' ? 'import' : 'export')
    setSelectedCategory(id)
  }

  if (!showDashboard) {
    return <LandingPage onEnter={() => setShowDashboard(true)} />
  }

  return (
    <div style={{ minHeight: '100dvh', background: 'var(--bg-base)', color: 'var(--text-primary)', fontFamily: "'Inter', sans-serif" }}>

      {/* HEADER - Newspaper masthead style */}
      <header style={{ borderBottom: '2px solid var(--border)', background: 'rgba(249,249,247,0.97)', position: 'sticky', top: 0, zIndex: 40 }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0 10px', borderBottom: '1px solid var(--border-light)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 40, height: 40,
                border: '2px solid var(--border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'var(--accent)',
              }}>
                <span style={{ color: 'white', fontWeight: 900, fontSize: 14, fontFamily: "'Playfair Display', serif" }}>IN</span>
              </div>
              <div>
                <h1 className="font-display" style={{ fontSize: 18, fontWeight: 900, letterSpacing: '-0.02em' }}>India Trade Intelligence</h1>
                <div className="edition-meta">FY 2024-25 | Vol. 1</div>
              </div>
            </div>
            <div className="live-indicator">
              <div className="live-dot" />
              <span>Live Data</span>
            </div>
          </div>

          {/* NEWSPRINT TABS */}
          <nav className="tab-bar">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`tab-item ${activeTab === tab ? 'active' : ''}`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main style={{ maxWidth: 1280, margin: '0 auto', padding: '24px 24px 60px' }}>

        <div style={{ marginBottom: 24 }}>
          <TradeFactsTicker />
        </div>

        <div style={{ marginBottom: 24 }}>
          <OverviewCards />
        </div>

        {/* Two-column newsprint grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: 0, border: '1px solid var(--border)' }}>
          {(activeTab === 'Overview' || activeTab === 'Trends') && (
            <>
              <div style={{ borderRight: '1px solid var(--border)', padding: 0 }}>
                <YearlyTrendsChart />
              </div>
              <div style={{ padding: 0 }}>
                <ServicesTrade />
              </div>
            </>
          )}
        </div>

        {(activeTab === 'Overview' || activeTab === 'Trends') && (
          <div style={{ marginTop: 0, border: '1px solid var(--border)', borderTop: 'none' }}>
            <MonthlyTrend />
          </div>
        )}

        {(activeTab === 'Overview' || activeTab === 'Exports' || activeTab === 'Commodities') && (
          <div style={{ marginTop: 0, border: '1px solid var(--border)', borderTop: 'none' }}>
            <ExportCommodities onCategoryClick={handleCategoryClick} />
          </div>
        )}

        {(activeTab === 'Overview' || activeTab === 'Imports' || activeTab === 'Commodities') && (
          <div style={{ marginTop: 0, border: '1px solid var(--border)', borderTop: 'none' }}>
            <ImportCommodities onCategoryClick={handleCategoryClick} />
          </div>
        )}

        {(activeTab === 'Overview' || activeTab === 'Trade Partners') && (
          <>
            <div style={{ marginTop: 0, border: '1px solid var(--border)', borderTop: 'none' }}>
              <TradePartners />
            </div>
            <div style={{ marginTop: 0, border: '1px solid var(--border)', borderTop: 'none' }}>
              <TradeBalanceMap />
            </div>
          </>
        )}

        {(activeTab === 'Overview' || activeTab === 'Sources') && (
          <div style={{ marginTop: 0, border: '1px solid var(--border)', borderTop: 'none' }}>
            <DataSourcesPanel />
          </div>
        )}

        {activeTab === 'States' && (
          <div style={{ marginTop: 0, border: '1px solid var(--border)', borderTop: 'none' }}>
            <StatesTab />
          </div>
        )}

        {activeTab === 'Ports' && (
          <div style={{ marginTop: 0, border: '1px solid var(--border)', borderTop: 'none' }}>
            <PortsTab />
          </div>
        )}
      </main>

      {/* FOOTER - Edition style */}
      <footer style={{ borderTop: '3px solid var(--border)', background: 'var(--text-primary)', color: 'var(--bg-base)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ border: '2px solid var(--bg-base)', padding: '4px 12px' }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 900, color: 'white' }}>IN</span>
              </div>
              <div>
                <p style={{ fontFamily: "'Lora', serif", fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>
                  India Trade Intelligence
                </p>
                <p className="edition-meta" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  Data from official government & international organizations
                </p>
              </div>
            </div>
            <div className="edition-meta" style={{ color: 'rgba(255,255,255,0.5)' }}>
              FY 2024-25 | All values in USD | Printed in Digital Edition
            </div>
          </div>
        </div>
      </footer>

      {selectedCategory && (
        <CategoryModal
          categoryId={selectedCategory}
          type={categoryType}
          onClose={() => setSelectedCategory(null)}
        />
      )}
    </div>
  )
}