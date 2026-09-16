'use client';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from 'recharts';

interface Props {
  summary: any;
  loading: boolean;
}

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
        boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
      }}
    >
      <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: 2 }}>{d.name}</div>
      <div style={{ color: d.fill, fontSize: '0.95rem', fontWeight: 600 }}>
        {d.votes.toLocaleString()} votes
      </div>
      <div style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>{d.percentage}%</div>
    </div>
  );
};

export default function VoteBarChart({ summary, loading }: Props) {
  if (loading || !summary) {
    return (
      <div style={{ height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: 'var(--color-text-dim)', fontSize: '0.8rem' }}>Loading…</div>
      </div>
    );
  }

  const data = summary.tallies.map((t: any) => ({
    name: t.party.short_code,
    fullName: t.party.name,
    votes: t.votes,
    percentage: t.percentage,
    fill: t.party.color_hex,
  }));

  if (data.every((d: any) => d.votes === 0)) {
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
      <BarChart
        data={data}
        margin={{ top: 16, right: 4, left: -16, bottom: 0 }}
        barCategoryGap="30%"
      >
        <XAxis
          dataKey="name"
          tick={{ fill: 'var(--color-text-muted)', fontSize: 12, fontWeight: 600 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: 'var(--color-text-dim)', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v)}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(245,158,11,0.05)' }} />
        <Bar dataKey="votes" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={600}>
          {data.map((entry: any, i: number) => (
            <Cell key={i} fill={entry.fill} />
          ))}
          <LabelList
            dataKey="percentage"
            position="top"
            formatter={(v: any) => (Number(v) > 0 ? `${v}%` : '')}
            style={{ fill: 'var(--color-text-muted)', fontSize: 11 }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
