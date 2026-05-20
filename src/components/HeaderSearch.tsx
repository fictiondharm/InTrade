import { useState, useEffect, useRef, useCallback } from 'react';
import { searchItems, groupResultsByCategory, categoryColors, SearchItem } from '../data/searchIndex';

interface HeaderSearchProps {
  onSelect: (item: SearchItem) => void;
}

export default function HeaderSearch({ onSelect }: HeaderSearchProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const results = query.trim()
    ? searchItems.filter(item => {
        const q = query.toLowerCase();
        return (
          item.label.toLowerCase().includes(q) ||
          item.sublabel?.toLowerCase().includes(q) ||
          item.id.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      }).slice(0, 20)
    : searchItems.slice(0, 12);

  const groupedResults = groupResultsByCategory(results);
  const flatResults = results;

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => Math.min(prev + 1, flatResults.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && flatResults[selectedIndex]) {
      e.preventDefault();
      handleSelect(flatResults[selectedIndex]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setQuery('');
    }
  }, [flatResults, selectedIndex]);

  const handleSelect = (item: SearchItem) => {
    onSelect(item);
    setQuery('');
    setIsOpen(false);
  };

  let globalIdx = -1;

  return (
    <div ref={wrapperRef} style={{ position: 'relative', flex: 1, maxWidth: 480 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '8px 12px',
          border: `1px solid ${isOpen ? 'var(--border)' : 'var(--border-light)'}`,
          background: isOpen ? 'white' : 'var(--bg-subtle)',
          transition: 'all 0.15s ease-out',
        }}
      >
        <span style={{ fontSize: 14, color: 'var(--text-muted)', flexShrink: 0 }}>⌕</span>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={e => { setQuery(e.target.value); setIsOpen(true); }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search commodities, countries, ports, HS codes..."
          style={{
            flex: 1,
            border: 'none',
            background: 'none',
            outline: 'none',
            fontSize: 13,
            fontFamily: "'Inter', sans-serif",
            color: 'var(--text-primary)',
          }}
        />
        {query && (
          <button
            onClick={() => { setQuery(''); inputRef.current?.focus(); }}
            style={{
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              fontSize: 12,
              color: 'var(--text-muted)',
              padding: 0,
              lineHeight: 1,
            }}
          >
            ✕
          </button>
        )}
      </div>

      {isOpen && (query.length > 0 || true) && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 4px)',
            left: 0,
            right: 0,
            background: 'var(--bg-base)',
            border: '1px solid var(--border)',
            maxHeight: '60vh',
            overflowY: 'auto',
            zIndex: 999,
            boxShadow: '4px 4px 0 var(--border)',
          }}
        >
          {flatResults.length === 0 && query && (
            <div style={{ padding: '24px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13, fontFamily: "'Inter', sans-serif" }}>
              No results for "{query}"
            </div>
          )}

          {Object.entries(groupedResults).map(([category, items]) => (
            <div key={category}>
              <div
                style={{
                  padding: '8px 12px',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 10,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  color: categoryColors[category] || 'var(--text-muted)',
                  borderBottom: '1px solid var(--border-light)',
                  background: 'var(--bg-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                {category}
                <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontWeight: 400 }}>{items.length}</span>
              </div>
              {items.map((item) => {
                globalIdx++;
                const isSelected = globalIdx === selectedIndex;
                return (
                  <div
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(globalIdx)}
                    style={{
                      padding: '10px 12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      cursor: 'pointer',
                      background: isSelected ? 'var(--bg-muted)' : 'transparent',
                      borderLeft: isSelected ? `3px solid ${categoryColors[category] || 'var(--border)'}` : '3px solid transparent',
                      borderBottom: '1px solid var(--border-light)',
                      transition: 'background 0.1s ease',
                    }}
                  >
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
        </div>
      )}
    </div>
  );
}