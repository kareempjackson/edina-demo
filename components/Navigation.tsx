import { navLinks } from '@/lib/data';

export default function Navigation({ onOpenDrawer }: { onOpenDrawer?: string }) {
  return (
    <div
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(255,255,255,.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-rule)',
      }}
    >
      <div className="cx">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 52,
          }}
        >
          {/* Brand */}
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

          {/* Center Links */}
          <ul
            className="nav-links"
            style={{
              display: 'flex',
              gap: 1,
              listStyle: 'none',
              margin: 0,
              padding: 0,
            }}
          >
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  style={{
                    textDecoration: 'none',
                    fontSize: 13,
                    fontWeight: 500,
                    color: link.active ? 'var(--color-green)' : 'var(--color-muted)',
                    padding: '5px 12px',
                    borderRadius: 5,
                    background: link.active ? 'var(--color-green-tint)' : 'transparent',
                    transition: 'all .18s cubic-bezier(.4,0,.2,1)',
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <button
              className="nav-lang"
              style={{
                fontSize: 11.5,
                color: 'var(--color-muted)',
                padding: '4px 9px',
                borderRadius: 4,
                border: '1px solid var(--color-rule)',
                background: '#fff',
                transition: 'border-color .18s cubic-bezier(.4,0,.2,1)',
              }}
            >
              EN / ES
            </button>
            <a
              href="#"
              className="nav-signin"
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: 'var(--color-green)',
                textDecoration: 'none',
                padding: '5px 10px',
              }}
            >
              Sign In
            </a>
            <button
              className="nav-cta"
              style={{
                background: 'var(--color-green)',
                color: '#fff',
                border: 'none',
                padding: '6px 15px',
                borderRadius: 5,
                fontSize: 12.5,
                fontWeight: 600,
                transition: 'background .18s cubic-bezier(.4,0,.2,1)',
              }}
            >
              Create Account
            </button>
            {/* Burger - mobile only */}
            <button
              className="burger"
              aria-label="Menu"
              data-open-drawer
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                padding: 6,
                color: 'var(--color-ink)',
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .nav-links, .nav-lang, .nav-signin, .nav-cta { display: none !important; }
          .burger { display: block !important; }
        }
      `}</style>
    </div>
  );
}
