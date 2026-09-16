'use client';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface Props {
  summary: any;
  loading: boolean;
}

const RADIAN = Math.PI / 180;

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percentage }: any) => {
  if (percentage < 5) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text
      x={x}
      y={y}
      fill="#fff"
      textAnchor="middle"
      dominantBaseline="central"
      style={{ fontSize: 12, fontWeight: 700 }}
    >
      {`${percentage.toFixed(1)}%`}
    </text>
  );
};

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div
      style={{
        background: 'var(--color-surface-2)',
        border: '1px solid var(--color-border)',
        borderRadius: 8,
        padding: '0.6rem 0.875rem',
      }}
    >
      <div style={{ fontWeight: 700, fontSize: '0.85rem', color: d.party.color_hex }}>
        {d.party.short_code}
      </div>
      <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: 2 }}>
        {d.party.name}
      </div>
      <div style={{ fontSize: '1rem', fontWeight: 600 }}>{d.percentage}%</div>
      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
        {d.votes.toLocaleString()} votes
      </div>
    </div>
  );
};

export default function VoteSharePieChart({ summary, loading }: Props) {
  if (loading || !summary) {
    return (
      <div style={{ height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: 'var(--color-text-dim)', fontSize: '0.8rem' }}>Loading…</div>
      </div>
    );
  }

  const data = summary.tallies
    .filter((t: any) => t.votes > 0)
    .map((t: any) => ({
      ...t,
      fill: t.party.color_hex,
    }));

  if (data.length === 0) {
    return (
      <div style={{ height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: 'var(--color-text-dim)', fontSize: '0.85rem', textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>⏳</div>
          Awaiting first results…
        </div>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={55}
          outerRadius={85}
          dataKey="votes"
          labelLine={false}
          label={renderCustomLabel}
          animationBegin={0}
          animationDuration={600}
          isAnimationActive
        >
          {data.map((entry: any, i: number) => (
            <Cell key={i} fill={entry.fill} stroke="var(--color-surface)" strokeWidth={2} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          formatter={(value, entry: any) => (
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>
              {entry.payload?.party?.short_code ?? value}
            </span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
