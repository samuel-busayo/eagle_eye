'use client';

interface Props {
  summary: any;
  loading: boolean;
}

export default function NarrativePanel({ summary, loading }: Props) {
  const narrative = summary?.narrative ?? '';
  const isEarly = summary?.reportingPct < 25;

  return (
    <div
      className="card"
      style={{
        background: 'linear-gradient(135deg, rgba(245,158,11,0.06) 0%, rgba(15,22,41,1) 50%)',
        borderColor: 'rgba(245,158,11,0.2)',
        padding: '1.25rem 1.5rem',
      }}
    >
      <div
        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        <span className="section-label">Situation Report</span>
        {isEarly && !loading && (
          <span className="badge badge-muted" style={{ marginLeft: '0.5rem', fontSize: '0.65rem' }}>
            ⚠ Early Results
          </span>
        )}
      </div>
      {loading ? (
        <div style={{ display: 'flex', gap: '0.5rem', flexDirection: 'column' }}>
          {[100, 80, 60].map((w, i) => (
            <div
              key={i}
              style={{
                height: 12,
                borderRadius: 6,
                background: 'var(--color-border)',
                width: `${w}%`,
                opacity: 0.6,
              }}
            />
          ))}
        </div>
      ) : (
        <p
          style={{
            fontSize: '0.95rem',
            lineHeight: 1.7,
            color: isEarly ? 'var(--color-text-muted)' : 'var(--color-text)',
            fontStyle: isEarly ? 'italic' : 'normal',
          }}
        >
          {narrative || 'Awaiting results from the field…'}
        </p>
      )}
    </div>
  );
}
