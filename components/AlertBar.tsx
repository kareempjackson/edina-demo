'use client';

import { useState } from 'react';

export default function AlertBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      style={{
        background: '#0e1311',
        color: 'rgba(255,255,255,.7)',
        padding: '9px 24px',
        fontSize: '12.5px',
        textAlign: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        position: 'relative',
        letterSpacing: '.01em',
      }}
    >
      <span
        style={{
          width: 4,
          height: 4,
          borderRadius: '50%',
          background: '#d4a017',
          flexShrink: 0,
        }}
      />
      Vernon Ave &amp; Hwy 100 — noise wall work begins Jan 21{' '}
      <a
        href="#"
        style={{
          color: '#fff',
          fontWeight: 600,
          textDecoration: 'none',
          borderBottom: '1px solid rgba(255,255,255,.2)',
          transition: 'border-color .18s cubic-bezier(.4,0,.2,1)',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#fff')}
        onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,.2)')}
      >
        View updates
      </a>
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss"
        style={{
          position: 'absolute',
          right: 14,
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'none',
          border: 'none',
          color: 'rgba(255,255,255,.2)',
          fontSize: 16,
          padding: '4px 6px',
          lineHeight: 1,
          transition: 'color .18s cubic-bezier(.4,0,.2,1)',
          cursor: 'pointer',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,.5)')}
        onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,.2)')}
      >
        &times;
      </button>
    </div>
  );
}
