/**
 * Eagle Eye 2027 — Shared demo data
 * Used by Next.js API Route Handlers when no database is connected.
 * Mirrors the shape returned by the NestJS DashboardService.
 */

export const DEMO_PARTIES = [
  { id: 'lp', name: 'Labour Party', short_code: 'LP', color: '#00a651' },
  { id: 'pdp', name: "People's Democratic Party", short_code: 'PDP', color: '#1a5276' },
  { id: 'apc', name: 'All Progressives Congress', short_code: 'APC', color: '#c0392b' },
  { id: 'nnpp', name: 'New Nigeria Peoples Party', short_code: 'NNPP', color: '#f39c12' },
];

export const DEMO_LGAS = [
  { id: 'aba-north', name: 'Aba North', state: 'Abia' },
  { id: 'aba-south', name: 'Aba South', state: 'Abia' },
  { id: 'arochukwu', name: 'Arochukwu', state: 'Abia' },
  { id: 'bende', name: 'Bende', state: 'Abia' },
  { id: 'isuikwuato', name: 'Isuikwuato', state: 'Abia' },
];

export const DEMO_WARDS = [
  { id: 'w001', lga_id: 'aba-south', name: 'Eziama Ward' },
  { id: 'w002', lga_id: 'aba-south', name: 'Ogbor Hill Ward' },
  { id: 'w003', lga_id: 'aba-south', name: 'Umuoha Ward' },
  { id: 'w004', lga_id: 'aba-north', name: 'Ariaria Ward' },
  { id: 'w005', lga_id: 'aba-north', name: 'Ndiegoro Ward' },
  { id: 'w006', lga_id: 'arochukwu', name: 'Ihechiowa Ward' },
  { id: 'w007', lga_id: 'arochukwu', name: 'Oror Ward' },
  { id: 'w008', lga_id: 'bende', name: 'Bende Central Ward' },
  { id: 'w009', lga_id: 'isuikwuato', name: 'Uturu Ward' },
  { id: 'w010', lga_id: 'isuikwuato', name: 'Lokpanta Ward' },
];

// ── Summary (district level) ───────────────────────────────────────────────────

export function buildDemoSummary(level: string = 'district', id?: string) {
  const lpVotes = 184_320;
  const pdpVotes = 142_100;
  const apcVotes = 78_950;
  const nnppVotes = 21_400;
  const totalVotes = lpVotes + pdpVotes + apcVotes + nnppVotes;
  const totalPUs = 1_847;
  const reportingPUs = 1_412;
  const reportingPct = Math.round((reportingPUs / totalPUs) * 100);

  const tallies = [
    {
      party: DEMO_PARTIES[0],
      votes: lpVotes,
      percentage: Math.round((lpVotes / totalVotes) * 1000) / 10,
    },
    {
      party: DEMO_PARTIES[1],
      votes: pdpVotes,
      percentage: Math.round((pdpVotes / totalVotes) * 1000) / 10,
    },
    {
      party: DEMO_PARTIES[2],
      votes: apcVotes,
      percentage: Math.round((apcVotes / totalVotes) * 1000) / 10,
    },
    {
      party: DEMO_PARTIES[3],
      votes: nnppVotes,
      percentage: Math.round((nnppVotes / totalVotes) * 1000) / 10,
    },
  ];

  const scopeName =
    level === 'district'
      ? 'Abia South District'
      : level === 'lga'
        ? (DEMO_LGAS.find((l) => l.id === id)?.name ?? id ?? 'Selected LGA')
        : (DEMO_WARDS.find((w) => w.id === id)?.name ?? id ?? 'Selected Ward');

  return {
    level,
    id: id ?? null,
    name: scopeName,
    totalVotes,
    totalPUs,
    reportingPUs,
    reportingPct,
    tallies,
    leadingParty: DEMO_PARTIES[0],
    narrative: `With ${reportingPct}% of polling units reporting in ${scopeName}, LP leads with ${tallies[0].percentage}% to PDP's ${tallies[1].percentage}%. Results are still incoming — interpret with caution.`,
  };
}

// ── Wards ─────────────────────────────────────────────────────────────────────

export function buildDemoWards(lgaId?: string) {
  const lga = lgaId ? (DEMO_LGAS.find((l) => l.id === lgaId) ?? null) : null;
  const wards = lgaId ? DEMO_WARDS.filter((w) => w.lga_id === lgaId) : DEMO_WARDS;

  const wardData = wards.map((ward, i) => {
    const totalPUs = 80 + i * 12;
    const reportingPUs = Math.floor(totalPUs * (0.6 + Math.random() * 0.35));
    const reportingPct = Math.round((reportingPUs / totalPUs) * 100);
    const totalVotes = reportingPUs * (220 + i * 15);

    return {
      ward,
      lga: DEMO_LGAS.find((l) => l.id === ward.lga_id) ?? null,
      leadingParty: DEMO_PARTIES[i % 2 === 0 ? 0 : 1],
      margin: 1200 + i * 340,
      totalPUs,
      reportingPUs,
      reportingPct,
      totalVotes,
    };
  });

  return {
    lga,
    wards: wardData.sort((a, b) => b.reportingPct - a.reportingPct),
  };
}

// ── Activity ──────────────────────────────────────────────────────────────────

export function buildDemoActivity(lgaId?: string) {
  const lga = lgaId ? (DEMO_LGAS.find((l) => l.id === lgaId) ?? null) : null;
  const wards = lgaId ? DEMO_WARDS.filter((w) => w.lga_id === lgaId) : DEMO_WARDS;

  const activities = wards.map((ward, i) => ({
    ward,
    metric: {
      id: `m${i}`,
      ward_id: ward.id,
      agents_deployed: 4 + (i % 3),
      incidents_reported: i % 4,
      last_ping: new Date(Date.now() - i * 180_000).toISOString(),
      status: i % 5 === 0 ? 'alert' : 'active',
    },
  }));

  return { lga, activities };
}
