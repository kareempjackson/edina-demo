'use client';

import { Update } from '@/lib/types';

export default function UpdateCard({ update }: { update: Update }) {
  return (
    <div
      style={{
        background: '#fff',
        borderRadius: 12,
        border: '1px solid var(--color-rule)',
        padding: '18px 20px',
        display: 'flex',
        gap: 14,
        transition: 'border-color .18s cubic-bezier(.4,0,.2,1)',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--color-silver)')}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--color-rule)')}
    >
      {/* Date */}
      <div style={{ textAlign: 'center', flexShrink: 0, minWidth: 36 }}>
        <div
          style={{
            fontSize: 9,
            fontWeight: 700,
            color: 'var(--color-green)',
            letterSpacing: '.08em',
            textTransform: 'uppercase',
          }}
        >
          {update.month}
        </div>
        <div
          style={{
            fontFamily: 'var(--font-fraunces), serif',
            fontSize: 20,
            fontWeight: 500,
            color: 'var(--color-ink)',
            lineHeight: 1.1,
          }}
        >
          {update.day < 10 ? `0${update.day}` : update.day}
        </div>
      </div>

      {/* Body */}
      <div>
        <h3 style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--color-ink)', marginBottom: 2, lineHeight: 1.35 }}>
          {update.title}
        </h3>
        <p
          className="line-clamp-2"
          style={{ fontSize: 12, color: 'var(--color-muted)', lineHeight: 1.5, margin: 0 }}
        >
          {update.excerpt}
        </p>
        <span
          style={{
            display: 'inline-block',
            marginTop: 6,
            padding: '2px 6px',
            borderRadius: 3,
            fontSize: 9,
            fontWeight: 700,
            background: 'var(--color-green-tint)',
            color: 'var(--color-green)',
            letterSpacing: '.03em',
            textTransform: 'uppercase',
          }}
        >
          {update.tag}
        </span>
      </div>
    </div>
  );
}
