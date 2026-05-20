import { useState, useEffect, useRef, useCallback } from 'react';
import { SearchItem, searchItemsFunc, groupResultsByCategory, categoryColors, categoryIcons } from '../data/searchIndex';

interface GlobalSearchProps {
  onSelect?: (item: SearchItem) => void;
}

export default function GlobalSearch({ onSelect }: GlobalSearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const searchResults = searchItemsFunc(query);
    setResults(searchResults);
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => Math.min(prev + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      if (onSelect) {
        onSelect(results[selectedIndex]);
      } else {
        alert(`Selected: ${results[selectedIndex].label} (${results[selectedIndex].category})`);
      }
      setIsOpen(false);
      setQuery('');
    }
  }, [results, selectedIndex, onSelect]);

  useEffect(() => {
    if (resultsRef.current) {
      const selectedElement = resultsRef.current.querySelector(`[data-index="${selectedIndex}"]`);
      selectedElement?.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setIsOpen(false);
      setQuery('');
    }
  };

  if (!isOpen) return null;

  const groupedResults = groupResultsByCategory(results);
  let globalIndex = -1;

  return (
    <div 
      className="modal-overlay" 
      onClick={handleOverlayClick}
      style={{ background: 'rgba(17,17,17,0.85)', backdropFilter: 'blur(4px)' }}
    >
      <div 
        style={{
          width: '100%',
          maxWidth: 640,
          background: 'var(--bg-base)',
          border: '1px solid var(--border)',
          margin: '60px auto 0',
          maxHeight: 'calc(100vh - 120px)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div 
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span style={{ fontSize: 18, color: 'var(--text-muted)' }}>⌕</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search commodities, ports, countries..."
            style={{
              flex: 1,
              border: 'none',
              background: 'none',
              outline: 'none',
              fontSize: 15,
              fontFamily: "'Inter', sans-serif",
              color: 'var(--text-primary)',
            }}
          />
          <span 
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              padding: '4px 8px',
              border: '1px solid var(--border-light)',
              color: 'var(--text-muted)',
              background: 'var(--bg-muted)',
            }}
          >
            ESC
          </span>
        </div>

        <div 
          ref={resultsRef}
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '8px 0',
          }}
        >
          {Object.entries(groupedResults).map(([category, items]) => (
            <div key={category} style={{ marginBottom: 8 }}>
              <div 
                style={{
                  padding: '8px 20px',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 10,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  color: categoryColors[category] || 'var(--text-muted)',
                  borderBottom: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span>{categoryIcons[category]}</span>
                <span>{category}</span>
                <span style={{ color: 'var(--text-muted)', marginLeft: 'auto' }}>{items.length}</span>
              </div>
              {items.map((item) => {
                globalIndex++;
                const isSelected = globalIndex === selectedIndex;
                return (
                  <div
                    key={item.id}
                    data-index={globalIndex}
                    onClick={() => {
                      if (onSelect) {
                        onSelect(item);
                      } else {
                        alert(`Selected: ${item.label} (${item.category})`);
                      }
                      setIsOpen(false);
                      setQuery('');
                    }}
                    style={{
                      padding: '10px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      cursor: 'pointer',
                      background: isSelected ? 'var(--bg-muted)' : 'transparent',
                      borderLeft: isSelected ? `3px solid ${categoryColors[category] || 'var(--border)'}` : '3px solid transparent',
                      transition: 'background 0.1s ease',
                    }}
                    onMouseEnter={() => setSelectedIndex(globalIndex)}
                  >
                    <span 
                      style={{
                        width: 28,
                        height: 28,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid var(--border)',
                        fontSize: 12,
                        color: categoryColors[category] || 'var(--text-primary)',
                        flexShrink: 0,
                      }}
                    >
                      {categoryIcons[category]}
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div 
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: 14,
                          fontWeight: 600,
                          color: 'var(--text-primary)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item.label}
                      </div>
                      {item.sublabel && (
                        <div 
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: 11,
                            color: 'var(--text-muted)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {item.sublabel}
                        </div>
                      )}
                    </div>
                    <span 
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 9,
                        padding: '2px 6px',
                        border: '1px solid var(--border-light)',
                        color: 'var(--text-muted)',
                        flexShrink: 0,
                      }}
                    >
                      {item.type}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
          
          {results.length === 0 && (
            <div 
              style={{
                padding: '40px 20px',
                textAlign: 'center',
                color: 'var(--text-muted)',
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
              }}
            >
              No results found for "{query}"
            </div>
          )}
        </div>

        <div 
          style={{
            padding: '10px 20px',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'var(--bg-muted)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span 
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10,
                color: 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span style={{ padding: '2px 4px', border: '1px solid var(--border)', fontSize: 9 }}>↑</span>
              <span style={{ padding: '2px 4px', border: '1px solid var(--border)', fontSize: 9 }}>↓</span>
              <span style={{ marginLeft: 4 }}>Navigate</span>
            </span>
            <span 
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10,
                color: 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span style={{ padding: '2px 8px', border: '1px solid var(--border)', fontSize: 9 }}>↵</span>
              <span style={{ marginLeft: 4 }}>Select</span>
            </span>
          </div>
          <span 
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              color: 'var(--text-muted)',
            }}
          >
            {results.length} results
          </span>
        </div>
      </div>
    </div>
  );
}

export function SearchIcon({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '6px 12px',
        background: 'transparent',
        border: '1px solid var(--border)',
        cursor: 'pointer',
        fontFamily: "'Inter', sans-serif",
        fontSize: 12,
        color: 'var(--text-secondary)',
        transition: 'all 0.15s ease-out',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'var(--bg-muted)';
        e.currentTarget.style.color = 'var(--text-primary)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'transparent';
        e.currentTarget.style.color = 'var(--text-secondary)';
      }}
    >
      <span style={{ fontSize: 14 }}>⌕</span>
      <span style={{ fontWeight: 500 }}>Search</span>
      <span 
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 9,
          padding: '2px 4px',
          border: '1px solid var(--border-light)',
          marginLeft: 4,
        }}
      >
        Ctrl+K
      </span>
    </button>
  );
}