'use client';

export default function AccessibilityWidget() {
  return (
    <div style={{ position: 'fixed', bottom: 16, right: 16, zIndex: 50 }}>
      <button
        aria-label="Accessibility"
        style={{
          width: 38,
          height: 38,
          borderRadius: '50%',
          background: 'var(--color-green)',
          border: 'none',
          display: 'grid',
          placeItems: 'center',
          transition: 'background .18s cubic-bezier(.4,0,.2,1)',
          boxShadow: '0 2px 8px rgba(0,0,0,.15)',
          cursor: 'pointer',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = '#005840')}
        onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--color-green)')}
      >
        <svg viewBox="0 0 24 24" style={{ width: 16, height: 16, fill: '#fff' }}>
          <circle cx="12" cy="4" r="2" />
          <path d="M12 8c-4 0-7 1-7 2v1h14v-1c0-1-3-2-7-2z" />
          <path d="M9 14l-2 8h2l1.5-5h3L15 22h2l-2-8" />
        </svg>
      </button>
    </div>
  );
}
