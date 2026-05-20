import { useState } from 'react';
import { X, Globe, Gear, TrendingUp, TrendingDown, Clock, Shield, Download, Copy } from './Icons';
import { apiService } from '../services/tradeApi';
import { HSCodeSearchResult, HSTaxResult, HSCodeLookupResult } from '../services/tradeApi';

interface HSCodeSearchProps {
  onClose: () => void;
}

export default function HSCodeSearch({ onClose }: HSCodeSearchProps) {
  const [query, setQuery] = useState('');
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<HSCodeSearchResult[]>([]);
  const [details, setDetails] = useState<HSCodeLookupResult | null>(null);
  const [taxes, setTaxes] = useState<HSTaxResult | null>(null);
  const [hasKey, setHasKey] = useState(false);

  const checkKey = () => {
    const hasFastGST = apiService.hasFastGSTKey();
    setHasKey(hasFastGST);
    return hasFastGST;
  };

  const handleSearch = async () => {
    if (!query.trim()) return;
    if (!checkKey()) {
      setError('FASTGST_API_KEY_MISSING: Please configure your FastGST API key first.');
      return;
    }
    setLoading(true);
    setError(null);
    setSearchResults([]);
    setDetails(null);
    setTaxes(null);
    setSelectedCode(null);
    try {
      const results = await apiService.searchHSN(query.trim());
      setSearchResults(results);
      if (results.length > 0) {
        setSelectedCode(results[0].hsn_code);
        await loadDetails(results[0].hsn_code);
      }
    } catch (e: unknown) {
      const err = e instanceof Error ? e.message : String(e);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCode = async (code: string) => {
    setSelectedCode(code);
    setDetails(null);
    setTaxes(null);
    await loadDetails(code);
  };

  const loadDetails = async (code: string) => {
    try {
      const [d, t] = await Promise.all([
        apiService.getHSNDetails(code),
        apiService.getHSNTaxes(code),
      ]);
      setDetails(d);
      setTaxes(t);
    } catch (e: unknown) {
      const err = e instanceof Error ? e.message : String(e);
      setError(err);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 760 }}>
        <div className="modal-header">
          <div className="modal-title-group">
            <Globe />
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.25rem', margin: 0 }}>HSN Code & GST Lookup</h2>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>
                Search Indian HSN codes for GST rates, tax breakdown & product details
              </div>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose}><X /></button>
        </div>

        <div style={{ padding: 0 }}>
          {/* Search bar */}
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 8 }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', border: '1px solid var(--border)', background: 'var(--bg-base)' }}>
              <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>⌕</span>
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search HSN by keyword (e.g. rice, cotton, pharmaceutical) or enter code..."
                style={{ flex: 1, border: 'none', background: 'none', outline: 'none', fontSize: 14, fontFamily: "'Inter', sans-serif" }}
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={loading || !query.trim()}
              style={{
                padding: '8px 24px',
                border: '1px solid var(--border)',
                background: query.trim() ? 'var(--text-primary)' : 'var(--bg-muted)',
                color: query.trim() ? 'white' : 'var(--text-muted)',
                cursor: query.trim() ? 'pointer' : 'not-allowed',
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>

          {/* Error */}
          {error && (
            <div style={{
              margin: '12px 20px 0',
              padding: '10px 12px',
              border: '1px solid var(--accent)',
              background: '#fee2e2',
              fontSize: 12,
              fontFamily: "'Inter', sans-serif",
            }}>
              <strong>Error:</strong> {error}
              {!apiService.hasFastGSTKey() && (
                <div style={{ marginTop: 8 }}>
                  <a href="https://www.fastgst.in" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
                    Get free API key from fastgst.in → ConsoleDesk
                  </a>
                </div>
              )}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', minHeight: '50vh' }}>
            {/* Left: results list */}
            <div style={{ borderRight: '1px solid var(--border)', overflowY: 'auto', maxHeight: '60vh' }}>
              <div style={{ padding: '8px 12px', background: 'var(--bg-muted)', borderBottom: '1px solid var(--border-light)', fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>
                HSN Codes ({searchResults.length})
              </div>
              {searchResults.length === 0 && !loading && (
                <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-muted)', fontSize: 12, fontFamily: "'Inter', sans-serif" }}>
                  Search for HSN codes by keyword or product name
                </div>
              )}
              {searchResults.map((result, i) => (
                <button
                  key={i}
                  onClick={() => handleSelectCode(result.hsn_code)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    border: 'none',
                    borderBottom: '1px solid var(--border-light)',
                    background: selectedCode === result.hsn_code ? 'var(--text-primary)' : 'transparent',
                    color: selectedCode === result.hsn_code ? 'white' : 'var(--text-primary)',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontFamily: "'Inter', sans-serif",
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 600 }}>{result.hsn_code}</div>
                  <div style={{ fontSize: 11, opacity: 0.8, marginTop: 2 }}>{result.description}</div>
                  <div style={{ fontSize: 9, opacity: 0.6, marginTop: 2 }}>Match: {(result.match_score * 100).toFixed(0)}%</div>
                </button>
              ))}
            </div>

            {/* Right: details */}
            <div style={{ padding: 20, overflowY: 'auto', maxHeight: '60vh' }}>
              {!details && !taxes && !loading && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 200, color: 'var(--text-muted)', gap: 12 }}>
                  <Globe style={{ width: 40, height: 40, opacity: 0.3 }} />
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13 }}>Select an HSN code to see GST rates and details</div>
                </div>
              )}

              {loading && (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 200, color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>
                  Loading...
                </div>
              )}

              {/* Tax Summary Card */}
              {taxes && (
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', marginBottom: 12 }}>Tax Information</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 12 }}>
                    <div style={{ padding: '12px', border: '2px solid var(--border)', background: 'var(--text-primary)', textAlign: 'center' }}>
                      <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>GST Rate</div>
                      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 24, fontWeight: 700, color: 'white' }}>{taxes.gst_rate}%</div>
                    </div>
                    <div style={{ padding: '12px', border: '1px solid var(--border)', textAlign: 'center' }}>
                      <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 4 }}>CGST</div>
                      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, fontWeight: 700 }}>{taxes.gst_breakdown.cgst}%</div>
                    </div>
                    <div style={{ padding: '12px', border: '1px solid var(--border)', textAlign: 'center' }}>
                      <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 4 }}>SGST</div>
                      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, fontWeight: 700 }}>{taxes.gst_breakdown.sgst}%</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                    <span style={{ padding: '2px 8px', border: '1px solid var(--border-light)', fontSize: 10, fontFamily: "'Inter', sans-serif" }}>
                      <strong>IGST:</strong> {taxes.gst_breakdown.igst}%
                    </span>
                    <span style={{ padding: '2px 8px', border: '1px solid var(--border-light)', fontSize: 10, fontFamily: "'Inter', sans-serif" }}>
                      <strong>Exemption:</strong> {taxes.is_exempted ? 'Yes' : 'No - ' + taxes.exemption_status}
                    </span>
                    <span style={{ padding: '2px 8px', border: '1px solid var(--border-light)', fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }}>
                      {taxes.cess_breakdown}
                    </span>
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif" }}>
                    <Clock /> Last updated: {taxes.last_updated} · Source: {taxes.source}
                  </div>
                </div>
              )}

              {/* Hierarchy */}
              {details && (
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', marginBottom: 12 }}>HSN Hierarchy</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
                    <div style={{ padding: '8px 12px', background: 'var(--bg-muted)', border: '1px solid var(--border-light)' }}>
                      <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 2 }}>Section</div>
                      <div style={{ fontSize: 13, fontFamily: "'Inter', sans-serif" }}>{details.hierarchy.section?.code}: {details.hierarchy.section?.description}</div>
                    </div>
                    <div style={{ padding: '8px 12px', background: 'var(--bg-muted)', border: '1px solid var(--border-light)' }}>
                      <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 2 }}>Chapter</div>
                      <div style={{ fontSize: 13, fontFamily: "'Inter', sans-serif" }}>{details.hierarchy.chapter?.code}: {details.hierarchy.chapter?.description}</div>
                    </div>
                    <div style={{ padding: '8px 12px', background: 'var(--bg-muted)', border: '1px solid var(--border-light)' }}>
                      <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 2 }}>Heading</div>
                      <div style={{ fontSize: 13, fontFamily: "'Inter', sans-serif" }}>{details.hierarchy.heading?.code}: {details.hierarchy.heading?.description}</div>
                    </div>
                    {details.hierarchy.sub_heading && (
                      <div style={{ padding: '8px 12px', background: 'var(--bg-muted)', border: '1px solid var(--border-light)' }}>
                        <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 2 }}>Sub-heading</div>
                        <div style={{ fontSize: 13, fontFamily: "'Inter', sans-serif" }}>{details.hierarchy.sub_heading?.code}: {details.hierarchy.sub_heading?.description}</div>
                      </div>
                    )}
                    {details.hierarchy.tariff_item && (
                      <div style={{ padding: '8px 12px', border: '2px solid var(--border)', background: 'var(--bg-base)' }}>
                        <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 2 }}>Tariff Item</div>
                        <div style={{ fontSize: 14, fontFamily: "'Inter', sans-serif", fontWeight: 700 }}>{details.hierarchy.tariff_item?.code}: {details.hierarchy.tariff_item?.description}</div>
                      </div>
                    )}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif", marginBottom: 8 }}>
                    Schedule: {details.schedule}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}