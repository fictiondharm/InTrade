import { useState } from 'react';
import { X, Gear, Globe, KeyIcon } from './Icons';
import { apiService } from '../services/tradeApi';

interface ApiConfigProps {
  onClose: () => void;
}

export default function ApiConfig({ onClose }: ApiConfigProps) {
  const [fastgstKey, setFastgstKey] = useState(() => localStorage.getItem('intrade_fastgst_key') || '');
  const [comtradeKey, setComtradeKey] = useState(() => localStorage.getItem('intrade_comtrade_key') || '');
  const [saved, setSaved] = useState(false);
  const [testResult, setTestResult] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  const handleSave = () => {
    apiService.setFastGSTKey(fastgstKey.trim());
    apiService.setComtradeKey(comtradeKey.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleTestFastGST = async () => {
    if (!fastgstKey.trim()) {
      setTestResult({ type: 'error', msg: 'Enter API key first' });
      return;
    }
    try {
      const original = apiService.setFastGSTKey(fastgstKey.trim());
      apiService.setFastGSTKey(fastgstKey.trim());
      const results = await apiService.searchHSN('rice');
      setTestResult({ type: 'success', msg: `Connected! Found ${results.length} HSN codes for "rice"` });
    } catch (e: unknown) {
      const err = e instanceof Error ? e.message : String(e);
      setTestResult({ type: 'error', msg: `Error: ${err}` });
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 520 }}>
        <div className="modal-header">
          <div className="modal-title-group">
            <KeyIcon />
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.25rem', margin: 0 }}>API Configuration</h2>
          </div>
          <button className="icon-btn" onClick={onClose}><X /></button>
        </div>

        <div style={{ padding: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* FastGST */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <Globe />
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 14, fontWeight: 700 }}>FastGST HSN/GST API</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    Search HSN codes and get live Indian GST rates
                  </div>
                </div>
              </div>
              <div style={{ marginBottom: 8, padding: '10px 12px', background: 'var(--bg-muted)', border: '1px solid var(--border-light)', fontSize: 11, fontFamily: "'Inter', sans-serif" }}>
                <strong>Free tier available.</strong> Get API key from{' '}
                <a href="https://www.fastgst.in" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
                  fastgst.in
                </a>{' '}
                → ConsoleDesk → Create API Key. Pass in X-API-Key header.
              </div>
              <input
                type="password"
                value={fastgstKey}
                onChange={e => setFastgstKey(e.target.value)}
                placeholder="FGST_TEST_************************"
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid var(--border)',
                  fontSize: 13,
                  fontFamily: "'JetBrains Mono', monospace",
                  outline: 'none',
                }}
              />
              <button
                onClick={handleTestFastGST}
                style={{
                  marginTop: 8,
                  padding: '6px 16px',
                  border: '1px solid var(--border)',
                  background: 'var(--bg-muted)',
                  cursor: 'pointer',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                Test Connection
              </button>
            </div>

            {/* UN Comtrade */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <Globe />
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 14, fontWeight: 700 }}>UN Comtrade API</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    Live India trade data by HS code and country
                  </div>
                </div>
              </div>
              <div style={{ marginBottom: 8, padding: '10px 12px', background: 'var(--bg-muted)', border: '1px solid var(--border-light)', fontSize: 11, fontFamily: "'Inter', sans-serif" }}>
                <strong>Free tier available.</strong> Register at{' '}
                <a href="https://comtradeplus.un.org" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
                  comtradeplus.un.org
                </a>{' '}
                → Get subscription key. Free tier allows limited queries.
              </div>
              <input
                type="password"
                value={comtradeKey}
                onChange={e => setComtradeKey(e.target.value)}
                placeholder="Your UN Comtrade subscription key"
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid var(--border)',
                  fontSize: 13,
                  fontFamily: "'JetBrains Mono', monospace",
                  outline: 'none',
                }}
              />
            </div>

            {/* API Status */}
            <div style={{ display: 'flex', gap: 12 }}>
              <div style={{ flex: 1, padding: '8px 12px', border: '1px solid var(--border-light)', background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif", marginBottom: 2 }}>FastGST</div>
                <div style={{ fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>{fastgstKey ? 'Configured' : 'Not set'}</div>
              </div>
              <div style={{ flex: 1, padding: '8px 12px', border: '1px solid var(--border-light)', background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontFamily: "'Inter', sans-serif", marginBottom: 2 }}>UN Comtrade</div>
                <div style={{ fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>{comtradeKey ? 'Configured' : 'Not set'}</div>
              </div>
            </div>

            {/* Test Result */}
            {testResult && (
              <div style={{
                padding: '8px 12px',
                border: `1px solid ${testResult.type === 'success' ? '#2D5016' : 'var(--accent)'}`,
                background: testResult.type === 'success' ? '#dcfce7' : '#fee2e2',
                fontSize: 12,
                fontFamily: "'Inter', sans-serif",
              }}>
                {testResult.msg}
              </div>
            )}

            {/* Save */}
            <div style={{ display: 'flex', gap: 12 }}>
              <button
                onClick={handleSave}
                style={{
                  flex: 1,
                  padding: '10px 20px',
                  border: '1px solid var(--border)',
                  background: saved ? '#2D5016' : 'var(--text-primary)',
                  color: 'white',
                  cursor: 'pointer',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                {saved ? 'Saved!' : 'Save & Apply'}
              </button>
              <button
                onClick={() => apiService.clearCache()}
                style={{
                  padding: '10px 16px',
                  border: '1px solid var(--border-light)',
                  background: 'var(--bg-muted)',
                  cursor: 'pointer',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 12,
                }}
              >
                Clear Cache
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}