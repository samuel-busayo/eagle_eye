'use client';

interface Props {
  summary: any;
  loading: boolean;
}

export default function ReportingIndicator({ summary, loading }: Props) {
  const pct = summary?.reportingPct ?? 0;
  const reporting = summary?.reportingPUs ?? 0;
  const total = summary?.totalPUs ?? 0;
  const isLow = pct < 25;
  const isMid = pct >= 25 && pct < 70;

  const color = isLow
    ? 'var(--color-text-dim)'
    : isMid
      ? 'var(--color-gold)'
      : 'var(--color-success)';

  return (
    <div
      className="card"
      style={{
        padding: '1.25rem',
        minWidth: 180,
        textAlign: 'center',
        opacity: isLow ? 0.65 : 1,
        transition: 'opacity 0.4s ease',
      }}
    >
      <p className="section-label" style={{ marginBottom: '0.75rem' }}>
        Reporting
      </p>

      {/* Circular progress */}
      <div style={{ position: 'relative', width: 80, height: 80, margin: '0 auto 0.75rem' }}>
        <svg width="80" height="80" viewBox="0 0 80 80" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="40" cy="40" r="32" fill="none" stroke="var(--color-border)" strokeWidth="6" />
          <circle
            cx="40"
            cy="40"
            r="32"
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeDasharray={`${2 * Math.PI * 32}`}
            strokeDashoffset={`${2 * Math.PI * 32 * (1 - pct / 100)}`}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 0.8s ease, stroke 0.4s ease' }}
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
          }}
        >
          <span style={{ fontSize: '1.1rem', fontWeight: 800, color, lineHeight: 1 }}>
            {loading ? '—' : `${pct}%`}
          </span>
        </div>
      </div>

      <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>
        {loading ? '…' : `${reporting} / ${total} PUs`}
      </div>

      {isLow && !loading && (
        <div
          style={{
            marginTop: '0.5rem',
            fontSize: '0.65rem',
            color: 'var(--color-text-dim)',
            lineHeight: 1.4,
          }}
        >
          Too early to call
        </div>
      )}
    </div>
  );
}
