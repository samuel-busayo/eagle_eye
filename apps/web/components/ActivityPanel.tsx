'use client';

interface Props {
  activity: any;
  loading: boolean;
}

function MetricCard({
  label,
  value,
  unit,
  color,
}: {
  label: string;
  value: number;
  unit: string;
  color: string;
}) {
  return (
    <div
      style={{
        background: 'var(--color-surface-2)',
        border: '1px solid var(--color-border)',
        borderRadius: 12,
        padding: '1rem 1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.25rem',
      }}
    >
      <div
        style={{
          fontSize: '0.7rem',
          color: 'var(--color-text-muted)',
          fontWeight: 600,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: '1.6rem', fontWeight: 800, color, lineHeight: 1 }}>
        {value.toLocaleString()}
        <span
          style={{
            fontSize: '0.8rem',
            fontWeight: 400,
            color: 'var(--color-text-muted)',
            marginLeft: 2,
          }}
        >
          {unit}
        </span>
      </div>
    </div>
  );
}

export default function ActivityPanel({ activity, loading }: Props) {
  if (loading || !activity) {
    return (
      <div
        style={{
          padding: '2rem',
          textAlign: 'center',
          color: 'var(--color-text-dim)',
          fontSize: '0.85rem',
        }}
      >
        Loading campaign data…
      </div>
    );
  }

  const acts: any[] = activity.activities ?? [];

  if (acts.length === 0) {
    return (
      <div
        style={{
          padding: '2rem',
          textAlign: 'center',
          color: 'var(--color-text-dim)',
          fontSize: '0.85rem',
        }}
      >
        No campaign data available
      </div>
    );
  }

  // Totals
  const totals = acts.reduce(
    (acc, a) => ({
      events: acc.events + (a.metric?.events_conducted ?? 0),
      volunteers: acc.volunteers + (a.metric?.volunteers_active ?? 0),
      communities: acc.communities + (a.metric?.communities_reached ?? 0),
    }),
    { events: 0, volunteers: 0, communities: 0 }
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <p className="section-label" style={{ marginBottom: '1rem' }}>
          Campaign Performance Overview
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '0.75rem',
          }}
        >
          <MetricCard
            label="Events Conducted"
            value={totals.events}
            unit="events"
            color="var(--color-gold)"
          />
          <MetricCard
            label="Volunteers Active"
            value={totals.volunteers}
            unit="people"
            color="var(--color-success)"
          />
          <MetricCard
            label="Communities Reached"
            value={totals.communities}
            unit="communities"
            color="#818cf8"
          />
        </div>
      </div>

      <div>
        <p className="section-label" style={{ marginBottom: '0.75rem' }}>
          Ward Activity Breakdown
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Ward</th>
                <th>Events</th>
                <th>Volunteers</th>
                <th>Communities</th>
                <th>Support Growth</th>
              </tr>
            </thead>
            <tbody>
              {acts
                .sort((a, b) => (b.metric?.support_growth ?? 0) - (a.metric?.support_growth ?? 0))
                .map((row) => {
                  const m = row.metric;
                  const growth = m?.support_growth ?? 0;
                  const isPos = growth >= 0;
                  return (
                    <tr key={row.ward.id}>
                      <td>
                        <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>
                          {row.ward.name}
                        </span>
                      </td>
                      <td>
                        <span className="badge badge-muted">{m?.events_conducted ?? '—'}</span>
                      </td>
                      <td style={{ fontWeight: 600 }}>{m?.volunteers_active ?? '—'}</td>
                      <td>{m?.communities_reached ?? '—'}</td>
                      <td>
                        <span
                          style={{
                            fontWeight: 700,
                            fontSize: '0.85rem',
                            color: isPos ? 'var(--color-success)' : 'var(--color-danger)',
                          }}
                        >
                          {isPos ? '+' : ''}
                          {growth.toFixed(1)}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
