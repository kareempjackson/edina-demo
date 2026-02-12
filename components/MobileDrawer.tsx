'use client';

import { useState, useEffect, useCallback } from 'react';
import { navLinks } from '@/lib/data';

export default function MobileDrawer() {
  const [open, setOpen] = useState(false);

  const openDrawer = useCallback(() => setOpen(true), []);
  const closeDrawer = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // Listen for burger click
  useEffect(() => {
    const handler = () => openDrawer();
    const burgers = document.querySelectorAll('[data-open-drawer]');
    burgers.forEach((b) => b.addEventListener('click', handler));
    return () => {
      burgers.forEach((b) => b.removeEventListener('click', handler));
    };
  }, [openDrawer]);

  return (
    <>
      {/* Overlay */}
      <div
        onClick={closeDrawer}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 199,
          background: 'rgba(0,0,0,.3)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity .25s ease',
        }}
      />
      {/* Drawer */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          zIndex: 200,
          width: 'min(320px, 85vw)',
          background: '#fff',
          transform: open ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform .3s cubic-bezier(.32,.72,0,1)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 20px',
            borderBottom: '1px solid var(--color-tint)',
          }}
        >
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 9, textDecoration: 'none' }}>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: 'var(--color-green)',
                display: 'grid',
                placeItems: 'center',
                color: '#fff',
                fontFamily: 'var(--font-fraunces), serif',
                fontSize: 11,
                fontWeight: 600,
                lineHeight: 1,
              }}
            >
              E
            </div>
            <span
              style={{
                fontFamily: 'var(--font-fraunces), serif',
                fontSize: 14.5,
                fontWeight: 500,
                lineHeight: 1,
                color: 'var(--color-green)',
                letterSpacing: '-.02em',
              }}
            >
              Better Together Edina
            </span>
          </a>
          <button
            onClick={closeDrawer}
            aria-label="Close"
            style={{
              background: 'none',
              border: 'none',
              padding: 6,
              color: 'var(--color-muted)',
              cursor: 'pointer',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Links */}
        <div style={{ flex: 1, padding: '8px 0', overflowY: 'auto' }}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                height: 48,
                padding: '0 24px',
                textDecoration: 'none',
                fontSize: 16,
                fontWeight: 500,
                color: link.active ? 'var(--color-green)' : 'var(--color-text)',
                transition: 'background .18s cubic-bezier(.4,0,.2,1)',
              }}
            >
              {link.label === 'Hearings' ? 'Public Hearings' : link.label}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div
          style={{
            padding: '16px 20px',
            borderTop: '1px solid var(--color-tint)',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <button
            style={{
              background: 'var(--color-green)',
              color: '#fff',
              border: 'none',
              textAlign: 'center',
              padding: 12,
              fontSize: 14,
              borderRadius: 8,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Create Account
          </button>
          <a
            href="#"
            style={{
              textAlign: 'center',
              fontSize: 14,
              padding: 10,
              fontWeight: 600,
              color: 'var(--color-green)',
              textDecoration: 'none',
            }}
          >
            Sign In
          </a>
        </div>
      </div>
    </>
  );
}
