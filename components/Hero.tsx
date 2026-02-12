'use client';

import { useEffect, useRef } from 'react';
import { heroStats, searchSuggestions } from '@/lib/data';
import AnimatedCounter from './AnimatedCounter';

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!bgRef.current) return;
      const scrollY = window.scrollY;
      // Move background at 40% of scroll speed for a subtle parallax
      bgRef.current.style.transform = `translate3d(0, ${scrollY * 0.4}px, 0)`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section style={{ position: 'relative', overflow: 'hidden', padding: '68px 0 0' }} className="hero-section">
      {/* Background with parallax */}
      <div
        ref={bgRef}
        style={{
          position: 'absolute',
          top: '-60px',
          left: 0,
          right: 0,
          bottom: '-120px',
          willChange: 'transform',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/skylar-zilka-StY_L-5o8vE-unsplash.jpg"
          alt="Edina cityscape"
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 35%',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(0,40,25,.88) 0%, rgba(0,40,25,.78) 45%, rgba(0,40,25,.92) 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="cx" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
        {/* Overline */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 11.5,
            fontWeight: 700,
            letterSpacing: '.18em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,.85)',
            marginBottom: 20,
          }}
        >
          <span style={{ width: 20, height: 1, background: 'rgba(255,255,255,.5)' }} />
          City of Edina, Minnesota
          <span style={{ width: 20, height: 1, background: 'rgba(255,255,255,.5)' }} />
        </div>

        {/* H1 */}
        <h1
          style={{
            fontFamily: 'var(--font-fraunces), serif',
            fontSize: 'clamp(30px, 5.2vw, 56px)',
            fontWeight: 400,
            lineHeight: 1.06,
            color: '#fff',
            textShadow: '0 2px 16px rgba(0,0,0,.18)',
            letterSpacing: '-.035em',
            maxWidth: 640,
            margin: '0 auto 12px',
          }}
        >
          Your voice shapes<br />
          <em style={{ fontWeight: 500, fontStyle: 'italic', color: '#7ee0be' }}>Edina&apos;s future</em>
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: 16,
            fontWeight: 500,
            lineHeight: 1.7,
            color: 'rgba(255,255,255,.9)',
            maxWidth: 440,
            margin: '0 auto 28px',
            letterSpacing: '.01em',
          }}
        >
          Explore city projects, share feedback, and stay connected to the decisions shaping our community.
        </p>

        {/* Search Bar */}
        <div
          style={{
            maxWidth: 560,
            margin: '0 auto',
            background: '#fff',
            borderRadius: 8,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <svg
            viewBox="0 0 24 24"
            style={{
              marginLeft: 14,
              width: 16,
              height: 16,
              flexShrink: 0,
              stroke: 'var(--color-silver)',
              fill: 'none',
              strokeWidth: 2,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search projects, neighborhoods, or topics..."
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              padding: '12px 10px',
              fontSize: 14,
              fontFamily: 'inherit',
              background: 'transparent',
              color: 'var(--color-ink)',
              minWidth: 0,
            }}
          />
          <button
            className="search-btn"
            style={{
              background: 'var(--color-green)',
              color: '#fff',
              border: 'none',
              borderRadius: 6,
              padding: '8px 18px',
              fontSize: 12.5,
              fontWeight: 600,
              margin: 3,
              fontFamily: 'inherit',
              transition: 'background .18s cubic-bezier(.4,0,.2,1)',
              whiteSpace: 'nowrap',
              cursor: 'pointer',
            }}
          >
            <span className="search-btn-text">Search</span>
          </button>
        </div>

        {/* Tags */}
        <div
          style={{
            marginTop: 10,
            fontSize: 12,
            color: 'rgba(255,255,255,.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 4,
            flexWrap: 'wrap',
          }}
        >
          {searchSuggestions.map((tag) => (
            <span
              key={tag}
              style={{
                padding: '2px 8px',
                border: '1px solid rgba(255,255,255,.35)',
                borderRadius: 3,
                cursor: 'pointer',
                transition: 'all .18s cubic-bezier(.4,0,.2,1)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div
          className="hero-stats"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            marginTop: 40,
            borderTop: '1px solid rgba(255,255,255,.22)',
          }}
        >
          {heroStats.map((stat, i) => (
            <div
              key={stat.label}
              className="hero-stat"
              style={{
                padding: '22px 12px',
                textAlign: 'center',
                borderRight: i < heroStats.length - 1 ? '1px solid rgba(255,255,255,.2)' : 'none',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-fraunces), serif',
                  fontSize: 22,
                  fontWeight: 500,
                  color: '#fff',
                  letterSpacing: '-.02em',
                }}
              >
                <AnimatedCounter value={stat.value} />
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: 'rgba(255,255,255,.85)',
                  fontWeight: 600,
                  letterSpacing: '.07em',
                  textTransform: 'uppercase',
                  marginTop: 2,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .hero-section { padding-top: 52px !important; }
          .hero-stats { grid-template-columns: repeat(2, 1fr) !important; }
          .hero-stat:nth-child(2) { border-right: none !important; }
        }
      `}</style>
    </section>
  );
}
