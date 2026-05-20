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
import HeaderSearch from './components/HeaderSearch'
import CountryModal from './components/CountryModal'
import BuyerSellerPanel from './components/BuyerSellerPanel'
import CommodityDrillPanel from './components/CommodityDrillPanel'
import ApiConfig from './components/ApiConfig'
import HSCodeSearch from './components/HSCodeSearch'
import { SearchItem } from './data/searchIndex'

export default function App() {
  const [showDashboard, setShowDashboard] = useState(false)
  const [activeTab, setActiveTab] = useState<TabName>('Overview')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [categoryType, setCategoryType] = useState<'export' | 'import'>('export')
  const [showCountryModal, setShowCountryModal] = useState(false)
  const [showBuyerSellerPanel, setShowBuyerSellerPanel] = useState(false)
  const [drillItem, setDrillItem] = useState<SearchItem | null>(null)
  const [showApiConfig, setShowApiConfig] = useState(false)
  const [showHSCodeSearch, setShowHSCodeSearch] = useState(false)

  const handleCategoryClick = (id: string) => {
    setCategoryType(activeTab === 'Imports' ? 'import' : 'export')
    setSelectedCategory(id)
  }

  const handleSearchSelect = (item: SearchItem) => {
    if (item.type === 'category' || item.type === 'commodity') {
      setDrillItem(item)
    } else if (item.type === 'country') {
      setShowCountryModal(true)
    } else if (item.type === 'port') {
      setActiveTab('Ports')
    } else if (item.type === 'state') {
      setActiveTab('States')
    }
  }

  if (!showDashboard) {
    return <LandingPage onEnter={() => setShowDashboard(true)} />
  }

  return (
    <div style={{ minHeight: '100dvh', background: 'var(--bg-base)', color: 'var(--text-primary)', fontFamily: "'Inter', sans-serif" }}>

      {/* HEADER */}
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
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <HeaderSearch onSelect={handleSearchSelect} />
              <button
                onClick={() => setShowCountryModal(true)}
                style={{ padding: '8px 12px', border: '1px solid var(--border)', background: 'none', cursor: 'pointer', fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}
              >
                Countries
              </button>
              <button
                onClick={() => setShowBuyerSellerPanel(true)}
                style={{ padding: '8px 12px', border: '1px solid var(--border)', background: 'none', cursor: 'pointer', fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}
              >
                Buyers & Sellers
              </button>
              <button
                onClick={() => setShowHSCodeSearch(true)}
                style={{ padding: '8px 12px', border: '1px solid var(--border)', background: 'none', cursor: 'pointer', fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}
              >
                HSN Lookup
              </button>
              <button
                onClick={() => setShowApiConfig(true)}
                style={{ padding: '8px 12px', border: '1px solid var(--border)', background: 'none', cursor: 'pointer', fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}
              >
                API Config
              </button>
              <div className="live-indicator">
                <div className="live-dot" />
                <span>Live Data</span>
              </div>
            </div>
          </div>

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

      {/* FOOTER */}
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

      {showCountryModal && <CountryModal onClose={() => setShowCountryModal(false)} />}
      {showBuyerSellerPanel && <BuyerSellerPanel onClose={() => setShowBuyerSellerPanel(false)} />}
      {drillItem && <CommodityDrillPanel item={drillItem} onClose={() => setDrillItem(null)} />}
      {showApiConfig && <ApiConfig onClose={() => setShowApiConfig(false)} />}
      {showHSCodeSearch && <HSCodeSearch onClose={() => setShowHSCodeSearch(false)} />}
    </div>
  )
}