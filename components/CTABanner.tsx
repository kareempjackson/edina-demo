export default function CTABanner() {
  return (
    <>
      <div
        className="cta-banner"
        style={{
          background: 'var(--color-green-deep)',
          borderRadius: 12,
          padding: '40px 44px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 28,
        }}
      >
        <div>
          <h2
            style={{
              fontFamily: 'var(--font-fraunces), serif',
              fontSize: 21,
              fontWeight: 400,
              color: '#fff',
              lineHeight: 1.28,
              letterSpacing: '-.01em',
            }}
          >
            Stay in the loop on what matters to you
          </h2>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,.38)', marginTop: 4, lineHeight: 1.6, maxWidth: 380 }}>
            Create your free account to follow projects, receive updates, and share your voice.
          </p>
        </div>
        <div className="cta-form" style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
          <input
            type="email"
            placeholder="Your email address"
            style={{
              padding: '10px 14px',
              borderRadius: 6,
              border: '1px solid rgba(255,255,255,.08)',
              background: 'rgba(255,255,255,.04)',
              color: '#fff',
              fontSize: 13,
              fontFamily: 'inherit',
              width: 220,
              outline: 'none',
            }}
          />
          <button
            style={{
              background: '#fff',
              color: 'var(--color-green)',
              border: 'none',
              borderRadius: 6,
              padding: '10px 20px',
              fontSize: 13,
              fontWeight: 700,
              whiteSpace: 'nowrap',
              fontFamily: 'inherit',
              transition: 'background .18s cubic-bezier(.4,0,.2,1)',
              cursor: 'pointer',
            }}
          >
            Get Started
          </button>
        </div>
      </div>
      <style>{`
        @media (max-width: 700px) {
          .cta-banner { flex-direction: column !important; padding: 28px 22px !important; text-align: center !important; }
          .cta-form { width: 100% !important; flex-direction: column !important; }
          .cta-form input { width: 100% !important; }
        }
      `}</style>
    </>
  );
}
