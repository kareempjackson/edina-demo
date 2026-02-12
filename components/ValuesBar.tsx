import { Users, Shield, Heart, Globe, TrendingUp } from 'lucide-react';

const values = [
  { Icon: Users, title: 'Engagement', desc: 'Inclusive participation' },
  { Icon: Shield, title: 'Equity', desc: 'Accessible to all' },
  { Icon: Heart, title: 'Health', desc: 'Community wellbeing' },
  { Icon: Globe, title: 'Stewardship', desc: 'Transparent governance' },
  { Icon: TrendingUp, title: 'Sustainability', desc: 'Built for the long term' },
];

export default function ValuesBar() {
  return (
    <div style={{ borderTop: '1px solid var(--color-rule)', borderBottom: '1px solid var(--color-rule)', background: '#fff', padding: '28px 0' }}>
      <div className="cx">
        <div
          className="values-row"
          style={{ display: 'flex', justifyContent: 'center', gap: 40 }}
        >
          {values.map(({ Icon, title, desc }) => (
            <div key={title} style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 8,
                  display: 'grid',
                  placeItems: 'center',
                  margin: '0 auto 7px',
                  background: 'var(--color-green-tint)',
                }}
              >
                <Icon size={15} strokeWidth={1.8} style={{ color: 'var(--color-green)' }} />
              </div>
              <h3 style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 1 }}>{title}</h3>
              <p style={{ fontSize: 10.5, color: 'var(--color-dim)', maxWidth: 110, margin: '0 auto' }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 700px) {
          .values-row { flex-wrap: wrap !important; gap: 20px 28px !important; }
        }
      `}</style>
    </div>
  );
}
