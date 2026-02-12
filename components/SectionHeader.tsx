export default function SectionHeader({
  title,
  subtitle,
  link,
}: {
  title: string;
  subtitle: string;
  link?: string;
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 22, gap: 12 }}>
      <div>
        <h2
          style={{
            fontFamily: 'var(--font-fraunces), serif',
            fontSize: 19,
            fontWeight: 500,
            color: 'var(--color-ink)',
            letterSpacing: '-.015em',
          }}
        >
          {title}
        </h2>
        <small style={{ fontSize: 12.5, color: 'var(--color-dim)', display: 'block', marginTop: 1, fontWeight: 400 }}>
          {subtitle}
        </small>
      </div>
      {link && (
        <a
          href="#"
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: 'var(--color-green)',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          {link}
        </a>
      )}
    </div>
  );
}
