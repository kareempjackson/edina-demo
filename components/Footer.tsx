'use client';

import { footerImages } from '@/lib/data';

export default function Footer() {
  return (
    <footer style={{ background: '#080b0a', color: 'rgba(255,255,255,.5)' }}>
      {/* Tier 1 - Image Band */}
      <div
        className="footer-img-band"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          height: 120,
        }}
      >
        {footerImages.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(.35) saturate(.45)',
              transition: 'filter .4s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.filter = 'brightness(.55) saturate(.65)')}
            onMouseLeave={(e) => (e.currentTarget.style.filter = 'brightness(.35) saturate(.45)')}
          />
        ))}
      </div>

      {/* Tier 2 - Newsletter */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,.06)', padding: '36px 0' }}>
        <div className="cx">
          <div className="footer-newsletter" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-fraunces), serif',
                  fontSize: 18,
                  fontWeight: 400,
                  color: '#fff',
                  letterSpacing: '-.01em',
                }}
              >
                Never miss an update
              </h3>
              <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,.45)', marginTop: 2, maxWidth: 340 }}>
                Weekly digests of projects in your neighborhood.
              </p>
            </div>
            <div className="footer-newsletter-form" style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
              <input
                type="email"
                placeholder="Your email address"
                style={{
                  padding: '9px 14px',
                  borderRadius: 5,
                  border: '1px solid rgba(255,255,255,.1)',
                  background: 'rgba(255,255,255,.05)',
                  color: '#fff',
                  fontSize: 12.5,
                  fontFamily: 'inherit',
                  width: 230,
                  outline: 'none',
                }}
              />
              <button
                style={{
                  background: 'var(--color-green)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 5,
                  padding: '9px 18px',
                  fontSize: 12.5,
                  fontWeight: 600,
                  fontFamily: 'inherit',
                  transition: 'background .18s cubic-bezier(.4,0,.2,1)',
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tier 3 - Main Grid */}
      <div style={{ padding: '44px 0', borderBottom: '1px solid rgba(255,255,255,.06)' }}>
        <div className="cx">
          <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr 1.2fr', gap: 28 }}>
            {/* Brand column */}
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-fraunces), serif',
                  fontSize: 16,
                  fontWeight: 500,
                  color: '#fff',
                  marginBottom: 8,
                  letterSpacing: '-.01em',
                }}
              >
                Better Together Edina
              </div>
              <p style={{ fontSize: 12.5, lineHeight: 1.65, maxWidth: 220, marginBottom: 16, color: 'rgba(255,255,255,.5)' }}>
                The City of Edina&apos;s engagement platform. Your voice matters in every decision.
              </p>
              <div style={{ display: 'flex', gap: 5 }}>
                {[
                  { label: 'Facebook', path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
                  { label: 'X', path: 'M4 4l6.5 8L4 20h2l5.5-6.8L16 20h4l-6.8-8.5L20 4h-2l-5.2 6.3L8 4H4z' },
                  { label: 'Instagram' },
                  { label: 'YouTube' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#"
                    aria-label={social.label}
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 5,
                      border: '1px solid rgba(255,255,255,.1)',
                      display: 'grid',
                      placeItems: 'center',
                      textDecoration: 'none',
                      transition: 'all .18s cubic-bezier(.4,0,.2,1)',
                    }}
                  >
                    <svg viewBox="0 0 24 24" style={{ width: 13, height: 13, fill: 'rgba(255,255,255,.45)' }}>
                      {social.label === 'Facebook' && <path d={social.path} />}
                      {social.label === 'X' && <path d={social.path} />}
                      {social.label === 'Instagram' && (
                        <>
                          <rect x="2" y="2" width="20" height="20" rx="5" />
                          <circle cx="12" cy="12" r="5" />
                          <circle cx="17.5" cy="6.5" r="1.5" />
                        </>
                      )}
                      {social.label === 'YouTube' && (
                        <>
                          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.35z" />
                          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48" />
                        </>
                      )}
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Explore */}
            <div>
              <h4
                style={{
                  fontSize: 9,
                  fontWeight: 700,
                  color: 'rgba(255,255,255,.3)',
                  letterSpacing: '.12em',
                  textTransform: 'uppercase',
                  marginBottom: 12,
                }}
              >
                Explore
              </h4>
              {['All Projects', 'Project Map', 'Public Hearings', 'Surveys', 'Updates'].map((link) => (
                <a
                  key={link}
                  href="#"
                  style={{
                    display: 'block',
                    color: 'rgba(255,255,255,.55)',
                    textDecoration: 'none',
                    fontSize: 12.5,
                    padding: '3px 0',
                    transition: 'color .18s cubic-bezier(.4,0,.2,1)',
                  }}
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Resources */}
            <div>
              <h4
                style={{
                  fontSize: 9,
                  fontWeight: 700,
                  color: 'rgba(255,255,255,.3)',
                  letterSpacing: '.12em',
                  textTransform: 'uppercase',
                  marginBottom: 12,
                }}
              >
                Resources
              </h4>
              {['How It Works', 'FAQs', 'Accessibility', 'Privacy', 'Terms'].map((link) => (
                <a
                  key={link}
                  href="#"
                  style={{
                    display: 'block',
                    color: 'rgba(255,255,255,.55)',
                    textDecoration: 'none',
                    fontSize: 12.5,
                    padding: '3px 0',
                    transition: 'color .18s cubic-bezier(.4,0,.2,1)',
                  }}
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Departments */}
            <div>
              <h4
                style={{
                  fontSize: 9,
                  fontWeight: 700,
                  color: 'rgba(255,255,255,.3)',
                  letterSpacing: '.12em',
                  textTransform: 'uppercase',
                  marginBottom: 12,
                }}
              >
                Departments
              </h4>
              {['Public Works', 'Community Dev', 'Parks & Rec', 'Finance', 'Engineering'].map((link) => (
                <a
                  key={link}
                  href="#"
                  style={{
                    display: 'block',
                    color: 'rgba(255,255,255,.55)',
                    textDecoration: 'none',
                    fontSize: 12.5,
                    padding: '3px 0',
                    transition: 'color .18s cubic-bezier(.4,0,.2,1)',
                  }}
                >
                  {link}
                </a>
              ))}
            </div>

            {/* City of Edina */}
            <div>
              <h4
                style={{
                  fontSize: 9,
                  fontWeight: 700,
                  color: 'rgba(255,255,255,.3)',
                  letterSpacing: '.12em',
                  textTransform: 'uppercase',
                  marginBottom: 12,
                }}
              >
                City of Edina
              </h4>
              <div style={{ fontSize: 12.5, lineHeight: 1.7, marginBottom: 12, color: 'rgba(255,255,255,.55)' }}>
                4801 W. 50th Street<br />
                Edina, MN 55424
              </div>
              <a
                href="tel:9529278861"
                style={{
                  fontSize: 13,
                  color: 'rgba(255,255,255,.7)',
                  fontWeight: 600,
                  textDecoration: 'none',
                  display: 'block',
                  marginBottom: 3,
                  transition: 'color .18s cubic-bezier(.4,0,.2,1)',
                }}
              >
                952-927-8861
              </a>
              <a
                href="mailto:mail@EdinaMN.gov"
                style={{
                  fontSize: 12.5,
                  color: 'var(--color-green)',
                  textDecoration: 'none',
                  borderBottom: '1px solid rgba(0,105,78,.25)',
                  transition: 'border-color .18s cubic-bezier(.4,0,.2,1)',
                }}
              >
                mail@EdinaMN.gov
              </a>
              <div
                style={{
                  marginTop: 12,
                  paddingTop: 12,
                  borderTop: '1px solid rgba(255,255,255,.06)',
                  fontSize: 11,
                  lineHeight: 1.6,
                  color: 'rgba(255,255,255,.35)',
                }}
              >
                <strong style={{ color: 'rgba(255,255,255,.5)', fontWeight: 600 }}>City Hall</strong><br />
                Mon&ndash;Fri, 8 AM &ndash; 4:30 PM
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tier 4 - Bottom Bar */}
      <div style={{ padding: '18px 0' }}>
        <div className="cx">
          <div
            className="footer-bar"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              flexWrap: 'wrap',
            }}
          >
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,.3)', margin: 0 }}>
              &copy; 2026 City of Edina, Minnesota
            </p>
            <div style={{ display: 'flex', gap: 14 }}>
              {['Accessibility', 'Privacy', 'Terms', 'EdinaMN.gov'].map((link) => (
                <a
                  key={link}
                  href="#"
                  style={{
                    fontSize: 11,
                    color: 'rgba(255,255,255,.3)',
                    textDecoration: 'none',
                    transition: 'color .18s cubic-bezier(.4,0,.2,1)',
                  }}
                >
                  {link}
                </a>
              ))}
            </div>
            <div
              style={{
                fontSize: 9.5,
                color: 'rgba(255,255,255,.25)',
                border: '1px solid rgba(255,255,255,.08)',
                padding: '3px 9px',
                borderRadius: 3,
                letterSpacing: '.04em',
              }}
            >
              WCAG 2.2 AA
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-img-band { grid-template-columns: repeat(3, 1fr) !important; height: 90px !important; }
        }
        @media (max-width: 700px) {
          .footer-newsletter { flex-direction: column !important; text-align: center !important; }
          .footer-newsletter-form { width: 100% !important; flex-direction: column !important; }
          .footer-newsletter-form input { width: 100% !important; }
        }
        @media (max-width: 600px) {
          .footer-bar { flex-direction: column !important; align-items: center !important; text-align: center !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 24px 16px !important; }
        }
        @media (max-width: 500px) {
          .footer-img-band { grid-template-columns: 1fr 1fr !important; height: 70px !important; }
        }
        @media (max-width: 1000px) {
          .footer-grid { grid-template-columns: 1fr 1fr 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
