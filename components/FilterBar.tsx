'use client';

import { useState } from 'react';
import { filterChips } from '@/lib/data';

export default function FilterBar() {
  const [activeChip, setActiveChip] = useState('All');
  const [activeView, setActiveView] = useState('Grid');

  return (
    <div style={{ background: '#fff', borderBottom: '1px solid var(--color-rule)', padding: '10px 0', overflow: 'hidden' }}>
      <div className="cx">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          {/* Left - Chips */}
          <div
            className="scrollbar-hide"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              overflowX: 'auto',
              WebkitOverflowScrolling: 'touch',
              flex: 1,
            }}
          >
            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: 'var(--color-dim)',
                textTransform: 'uppercase',
                letterSpacing: '.08em',
                marginRight: 2,
                whiteSpace: 'nowrap',
              }}
            >
              Filter
            </span>
            {filterChips.map((chip) => (
              <button
                key={chip}
                onClick={() => setActiveChip(chip)}
                style={{
                  padding: '5px 13px',
                  borderRadius: 5,
                  fontSize: 12,
                  fontWeight: 500,
                  border: `1px solid ${activeChip === chip ? 'var(--color-green)' : 'var(--color-rule)'}`,
                  background: activeChip === chip ? 'var(--color-green)' : '#fff',
                  color: activeChip === chip ? '#fff' : 'var(--color-muted)',
                  whiteSpace: 'nowrap',
                  transition: 'all .18s cubic-bezier(.4,0,.2,1)',
                  fontFamily: 'inherit',
                  cursor: 'pointer',
                }}
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Right - View Toggle */}
          <div
            className="view-toggle"
            style={{
              display: 'flex',
              border: '1px solid var(--color-rule)',
              borderRadius: 5,
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            {['Grid', 'List', 'Map'].map((view, i) => (
              <button
                key={view}
                onClick={() => setActiveView(view)}
                style={{
                  padding: '5px 11px',
                  border: 'none',
                  background: activeView === view ? 'var(--color-tint)' : '#fff',
                  fontSize: 11,
                  fontWeight: 500,
                  color: activeView === view ? 'var(--color-ink)' : 'var(--color-dim)',
                  borderRight: i < 2 ? '1px solid var(--color-rule)' : 'none',
                  transition: 'all .18s cubic-bezier(.4,0,.2,1)',
                  fontFamily: 'inherit',
                  cursor: 'pointer',
                }}
              >
                {view}
              </button>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 600px) {
          .view-toggle { display: none !important; }
        }
      `}</style>
    </div>
  );
}
