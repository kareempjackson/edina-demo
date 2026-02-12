import { mapPins } from '@/lib/data';

const pinColors = {
  green: 'var(--color-green)',
  amber: 'var(--color-amber)',
  blue: 'var(--color-blue)',
};

export default function InteractiveMap() {
  return (
    <div
      className="map-wrapper"
      style={{
        borderRadius: 12,
        border: '1px solid var(--color-rule)',
        overflow: 'hidden',
        height: 340,
        position: 'relative',
        background: '#fff',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          background: 'linear-gradient(155deg, #cdd6cf 0%, #b9c4bc 50%, #aeb9b2 100%)',
          position: 'relative',
        }}
      >
        {/* SVG Roads & Labels */}
        <svg
          viewBox="0 0 1240 340"
          preserveAspectRatio="none"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        >
          {/* HWY 100 - vertical */}
          <rect x="550" y="0" width="4" height="340" fill="rgba(255,255,255,.1)" rx="2" />
          <text x="560" y="20" fill="rgba(255,255,255,.14)" fontSize="8" fontWeight="600" fontFamily="var(--font-body), sans-serif">
            HWY 100
          </text>
          {/* HWY 62 - horizontal */}
          <rect x="0" y="145" width="1240" height="4" fill="rgba(255,255,255,.1)" rx="2" />
          <text x="12" y="140" fill="rgba(255,255,255,.14)" fontSize="8" fontWeight="600" fontFamily="var(--font-body), sans-serif">
            HWY 62
          </text>
          {/* I-494 - horizontal */}
          <rect x="0" y="280" width="1240" height="4" fill="rgba(255,255,255,.07)" rx="2" />
          <text x="12" y="275" fill="rgba(255,255,255,.11)" fontSize="8" fontWeight="600" fontFamily="var(--font-body), sans-serif">
            I-494
          </text>
          {/* Neighborhood labels */}
          <text x="260" y="64" fill="rgba(255,255,255,.06)" fontSize="10" fontWeight="500" fontFamily="var(--font-body), sans-serif">
            MORNINGSIDE
          </text>
          <text x="670" y="64" fill="rgba(255,255,255,.06)" fontSize="10" fontWeight="500" fontFamily="var(--font-body), sans-serif">
            HIGHLANDS
          </text>
          <text x="260" y="220" fill="rgba(255,255,255,.06)" fontSize="10" fontWeight="500" fontFamily="var(--font-body), sans-serif">
            COUNTRYSIDE
          </text>
          <text x="670" y="220" fill="rgba(255,255,255,.06)" fontSize="10" fontWeight="500" fontFamily="var(--font-body), sans-serif">
            SOUTHDALE
          </text>
        </svg>

        {/* Pins */}
        {mapPins.map((pin) => (
          <div
            key={pin.id}
            className="map-pin"
            style={{
              position: 'absolute',
              top: pin.top,
              left: pin.left,
              cursor: 'pointer',
              transition: 'transform .18s cubic-bezier(.4,0,.2,1)',
            }}
          >
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                fontSize: 9,
                fontWeight: 700,
                color: '#fff',
                border: '2px solid #fff',
                background: pinColors[pin.color],
              }}
            >
              {pin.letter}
            </div>
            {/* Tooltip */}
            <div
              className="map-tooltip"
              style={{
                position: 'absolute',
                bottom: 'calc(100% + 6px)',
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'var(--color-ink)',
                color: '#fff',
                padding: '3px 8px',
                borderRadius: 3,
                fontSize: 10,
                fontWeight: 600,
                whiteSpace: 'nowrap',
                opacity: 0,
                pointerEvents: 'none',
                transition: 'all .18s cubic-bezier(.4,0,.2,1)',
              }}
            >
              {pin.label}
              {/* Arrow */}
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 0,
                  height: 0,
                  borderLeft: '4px solid transparent',
                  borderRight: '4px solid transparent',
                  borderTop: '4px solid var(--color-ink)',
                }}
              />
            </div>
          </div>
        ))}

        {/* Info card - top left */}
        <div
          style={{
            position: 'absolute',
            top: 12,
            left: 12,
            background: '#fff',
            borderRadius: 8,
            padding: '10px 14px',
            border: '1px solid var(--color-rule)',
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-fraunces), serif',
              fontSize: 12.5,
              fontWeight: 500,
              lineHeight: 1.2,
              color: 'var(--color-ink)',
              marginBottom: 1,
            }}
          >
            Edina, MN
          </h3>
          <p style={{ fontSize: 10.5, color: 'var(--color-muted)', margin: 0 }}>7 active projects</p>
        </div>

        {/* Search - top right */}
        <div
          className="map-search"
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            background: '#fff',
            borderRadius: 5,
            display: 'flex',
            border: '1px solid var(--color-rule)',
            overflow: 'hidden',
          }}
        >
          <input
            type="text"
            placeholder="Search address..."
            style={{
              border: 'none',
              outline: 'none',
              padding: '7px 10px',
              fontSize: 11.5,
              width: 140,
              fontFamily: 'inherit',
              background: 'transparent',
            }}
          />
          <button
            style={{
              background: 'var(--color-green)',
              color: '#fff',
              border: 'none',
              padding: '7px 10px',
              fontSize: 10.5,
              fontWeight: 600,
              fontFamily: 'inherit',
              cursor: 'pointer',
            }}
          >
            Find
          </button>
        </div>

        {/* Legend - bottom right */}
        <div
          style={{
            position: 'absolute',
            bottom: 12,
            right: 12,
            background: '#fff',
            borderRadius: 5,
            padding: '8px 12px',
            border: '1px solid var(--color-rule)',
            display: 'flex',
            gap: 12,
          }}
        >
          {[
            { color: 'var(--color-green)', label: 'Feedback' },
            { color: 'var(--color-amber)', label: 'In Progress' },
            { color: 'var(--color-blue)', label: 'Info' },
          ].map((item) => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 10, color: 'var(--color-muted)', fontWeight: 500 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: item.color }} />
              {item.label}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .map-wrapper { height: 260px !important; }
          .map-search { display: none !important; }
        }
      `}</style>
    </div>
  );
}
