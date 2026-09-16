'use client';
import { DashboardLevel } from '@/lib/api';

interface Props {
  wards: any;
  onDrillDown: (level: DashboardLevel, id: string, name: string) => void;
}

function classificationBadge(c: string) {
  if (c === 'strong') return <span className="badge badge-green">{c}</span>;
  if (c === 'competitive') return <span className="badge badge-gold">{c}</span>;
  return <span className="badge badge-red">{c}</span>;
}

export default function WardTable({ wards, onDrillDown }: Props) {
  if (!wards?.wards?.length) {
    return (
      <div
        style={{
          padding: '2rem',
          textAlign: 'center',
          color: 'var(--color-text-dim)',
          fontSize: '0.85rem',
        }}
      >
        {wards ? 'No ward data available' : 'Loading…'}
      </div>
    );
  }

  const rows = wards.wards as any[];

  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="data-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Ward</th>
            <th>LGA</th>
            <th>Baseline</th>
            <th>Leader</th>
            <th>Margin</th>
            <th>Reporting</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.ward.id}
              onClick={() => onDrillDown('ward', row.ward.id, row.ward.name)}
              title={`Click to drill into ${row.ward.name}`}
            >
              <td
                style={{
                  color: 'var(--color-text-dim)',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  width: 28,
                }}
              >
                {i + 1}
              </td>
              <td>
                <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{row.ward.name}</span>
              </td>
              <td style={{ color: 'var(--color-text-muted)', fontSize: '0.78rem' }}>
                {row.lga?.name ?? '—'}
              </td>
              <td>{classificationBadge(row.ward.baseline_classification)}</td>
              <td>
                {row.leadingParty ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: row.leadingParty.color_hex,
                        flexShrink: 0,
                      }}
                    />
                    <span
                      style={{
                        fontWeight: 600,
                        fontSize: '0.82rem',
                        color: row.leadingParty.color_hex,
                      }}
                    >
                      {row.leadingParty.short_code}
                    </span>
                  </div>
                ) : (
                  <span style={{ color: 'var(--color-text-dim)' }}>—</span>
                )}
              </td>
              <td>
                <span style={{ fontWeight: 600, fontSize: '0.82rem' }}>
                  {row.margin > 0 ? `+${row.margin.toLocaleString()}` : '—'}
                </span>
              </td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div className="progress-bar" style={{ width: 48 }}>
                    <div className="progress-bar-fill" style={{ width: `${row.reportingPct}%` }} />
                  </div>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color:
                        row.reportingPct < 25 ? 'var(--color-text-dim)' : 'var(--color-text-muted)',
                    }}
                  >
                    {row.reportingPct}%
                  </span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
