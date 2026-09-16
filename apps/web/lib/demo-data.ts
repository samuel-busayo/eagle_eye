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

/**
 * How long the demo simulation runs before reaching 100%.
 * Default: 5 minutes — adjust via DEMO_DURATION_MS env var.
 */
export const DEMO_DURATION_MS = Number(process.env.DEMO_DURATION_MS ?? 5 * 60 * 1000);

// ── Summary (district level) ───────────────────────────────────────────────────

/**
 * @param progress - 0.0 (just reset) → 1.0 (fully reported). Defaults to 1.0 (static).
 */
export function buildDemoSummary(level: string = 'district', id?: string, progress = 1) {
  // Clamp progress between 0 and 1
  const p = Math.max(0, Math.min(1, progress));

  const LP_FINAL = 184_320;
  const PDP_FINAL = 142_100;
  const APC_FINAL = 78_950;
  const NNPP_FINAL = 21_400;

  const lpVotes = Math.floor(LP_FINAL * p);
  const pdpVotes = Math.floor(PDP_FINAL * p);
  const apcVotes = Math.floor(APC_FINAL * p);
  const nnppVotes = Math.floor(NNPP_FINAL * p);
  const totalVotes = lpVotes + pdpVotes + apcVotes + nnppVotes;

  const totalPUs = 1_847;
  const reportingPUs = Math.floor(totalPUs * p);
  const reportingPct = Math.round(p * 100);

  const tallies = [
    {
      party: DEMO_PARTIES[0],
      votes: lpVotes,
      percentage: totalVotes > 0 ? Math.round((lpVotes / totalVotes) * 1000) / 10 : 43.5,
    },
    {
      party: DEMO_PARTIES[1],
      votes: pdpVotes,
      percentage: totalVotes > 0 ? Math.round((pdpVotes / totalVotes) * 1000) / 10 : 33.5,
    },
    {
      party: DEMO_PARTIES[2],
      votes: apcVotes,
      percentage: totalVotes > 0 ? Math.round((apcVotes / totalVotes) * 1000) / 10 : 18.7,
    },
    {
      party: DEMO_PARTIES[3],
      votes: nnppVotes,
      percentage: totalVotes > 0 ? Math.round((nnppVotes / totalVotes) * 1000) / 10 : 5.1,
    },
  ];

  const scopeName =
    level === 'district'
      ? 'Abia South District'
      : level === 'lga'
        ? (DEMO_LGAS.find((l) => l.id === id)?.name ?? id ?? 'Selected LGA')
        : (DEMO_WARDS.find((w) => w.id === id)?.name ?? id ?? 'Selected Ward');

  const earlyWarning = p < 0.25 ? ' Results are early — interpret with caution.' : '';
  const narrative =
    reportingPct === 0
      ? 'No results yet. The live feed will begin populating results shortly.'
      : `With ${reportingPct}% of polling units reporting in ${scopeName}, LP leads with ${tallies[0].percentage}% to PDP's ${tallies[1].percentage}%.${earlyWarning}`;

  return {
    level,
    id: id ?? null,
    name: scopeName,
    totalVotes,
    totalPUs,
    reportingPUs,
    reportingPct,
    tallies,
    leadingParty: p > 0 ? DEMO_PARTIES[0] : null,
    narrative,
  };
}

// ── Wards ─────────────────────────────────────────────────────────────────────

export function buildDemoWards(lgaId?: string, progress = 1) {
  const p = Math.max(0, Math.min(1, progress));
  const lga = lgaId ? (DEMO_LGAS.find((l) => l.id === lgaId) ?? null) : null;
  const wards = lgaId ? DEMO_WARDS.filter((w) => w.lga_id === lgaId) : DEMO_WARDS;

  // Deterministic per-ward variance (seeded by index — no Math.random() so
  // the same progress value always returns the same data on every request)
  const wardData = wards.map((ward, i) => {
    const totalPUs = 80 + i * 12;
    const wardVariance = 0.7 + (i % 4) * 0.08; // 0.70 → 0.94 deterministic spread
    const reportingPUs = Math.floor(totalPUs * Math.min(1, p * wardVariance * 1.3));
    const reportingPct = Math.round((reportingPUs / totalPUs) * 100);
    const totalVotes = reportingPUs * (220 + i * 15);

    return {
      ward,
      lga: DEMO_LGAS.find((l) => l.id === ward.lga_id) ?? null,
      leadingParty: p > 0 ? DEMO_PARTIES[i % 2 === 0 ? 0 : 1] : null,
      margin: Math.floor((1200 + i * 340) * p),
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
