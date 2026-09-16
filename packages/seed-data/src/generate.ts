/**
 * Eagle Eye 2027 — Seed Data Generator
 * Produces a realistic synthetic fixture for all 5 Abia LGAs.
 * Run: ts-node src/generate.ts
 */

import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import * as fs from 'fs';
import * as path from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import type {
  Party,
  LGA,
  Ward,
  PollingUnit,
  ResultRecord,
  ActivityMetric,
  SeedFixture,
} from '../../shared-types/src/index';

// ─── Deterministic RNG (seeded) ──────────────────────────────────────────────
// Using a simple mulberry32 so the fixture is reproducible across runs
function createRng(seed: number) {
  let s = seed;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rng = createRng(20270101);

function randInt(min: number, max: number) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(rng() * arr.length)];
}

function uid(prefix: string, n: number | string) {
  return `${prefix}_${n}`;
}

// ─── Parties ─────────────────────────────────────────────────────────────────

const parties: Party[] = [
  { id: 'apc',  name: 'All Progressives Congress',    short_code: 'APC',  color_hex: '#16a34a' },
  { id: 'pdp',  name: "People's Democratic Party",    short_code: 'PDP',  color_hex: '#dc2626' },
  { id: 'lp',   name: 'Labour Party',                 short_code: 'LP',   color_hex: '#0d9488' },
  { id: 'nnpp', name: 'New Nigeria Peoples Party',    short_code: 'NNPP', color_hex: '#7c3aed' },
];

// ─── LGAs ────────────────────────────────────────────────────────────────────

const lgas: LGA[] = [
  { id: 'lga_arochukwu',  name: 'Arochukwu' },
  { id: 'lga_bende',      name: 'Bende' },
  { id: 'lga_isuikwuato', name: 'Isuikwuato' },
  { id: 'lga_ohafia',     name: 'Ohafia' },
  { id: 'lga_umunneochi', name: 'Umunneochi' },
];

// ─── Wards ───────────────────────────────────────────────────────────────────
// ~55 wards total distributed across 5 LGAs

const wardDefs: Array<{ lga_id: string; names: string[] }> = [
  {
    lga_id: 'lga_arochukwu',
    names: [
      'Arochukwu I', 'Arochukwu II', 'Arochukwu III',
      'Ihechiowa', 'Nkporo', 'Ohaozara', 'Ututu',
      'Arochukwu IV', 'Ndi Oji', 'Abiriba',
    ],
  },
  {
    lga_id: 'lga_bende',
    names: [
      'Bende I', 'Bende II', 'Bende III',
      'Uzuakoli', 'Itumbuzo', 'Ozu Abam',
      'Amaekpu', 'Igbere', 'Nkporo East',
      'Bende IV', 'Iheagwa',
    ],
  },
  {
    lga_id: 'lga_isuikwuato',
    names: [
      'Isuikwuato I', 'Isuikwuato II', 'Isuikwuato III',
      'Amaeke', 'Asaga', 'Ndi Agbo',
      'Achu', 'Okoroete', 'Ihechiowa North',
      'Uturu', 'Amaogwugwu',
    ],
  },
  {
    lga_id: 'lga_ohafia',
    names: [
      'Ohafia North I', 'Ohafia North II',
      'Ohafia South I', 'Ohafia South II',
      'Ebem Ohafia', 'Akanu', 'Asaga Ohafia',
      'Elu Ohafia', 'Nkporo Ohafia', 'Abiriba East',
      'Ndi Okoro', 'Amurri',
    ],
  },
  {
    lga_id: 'lga_umunneochi',
    names: [
      'Umunneochi I', 'Umunneochi II', 'Umunneochi III',
      'Ndi Okoro West', 'Agbobu', 'Akpahalu',
      'Umunneochi IV', 'Isiala', 'Eke Market',
      'Ndiawa', 'Ahaba',
    ],
  },
];

const classifications: Array<'strong' | 'competitive' | 'weak'> = ['strong', 'competitive', 'weak'];

const wards: Ward[] = [];
wardDefs.forEach(({ lga_id, names }) => {
  names.forEach((name, i) => {
    wards.push({
      id: uid(lga_id + '_ward', i + 1),
      lga_id,
      name,
      // Roughly: strong 30%, competitive 50%, weak 20%
      baseline_classification: rng() < 0.3 ? 'strong' : rng() < 0.7 ? 'competitive' : 'weak',
    });
  });
});

// ─── Polling Units ────────────────────────────────────────────────────────────
// ~500 total, 8–12 per ward

const pollingUnits: PollingUnit[] = [];
let puCounter = 1;

wards.forEach((ward) => {
  const count = randInt(8, 12);
  for (let i = 1; i <= count; i++) {
    pollingUnits.push({
      id: uid('pu', puCounter++),
      ward_id: ward.id,
      name: `${ward.name} / PU ${String(i).padStart(3, '0')}`,
      registered_voters: randInt(350, 1800),
    });
  }
});

// ─── Result Records ───────────────────────────────────────────────────────────
// One ResultRecord per PU per party.
// Votes are assigned with a "dominant party" per ward to create realistic margins.

const resultRecords: ResultRecord[] = [];
let recCounter = 1;

// Assign a dominant party per ward (weighted toward APC/PDP for realism)
const wardDominant = new Map<string, string>();
wards.forEach((w) => {
  const r = rng();
  if (r < 0.35) wardDominant.set(w.id, 'apc');
  else if (r < 0.65) wardDominant.set(w.id, 'pdp');
  else if (r < 0.85) wardDominant.set(w.id, 'lp');
  else wardDominant.set(w.id, 'nnpp');
});

// Base timestamp — results start arriving ~6h before "now"
const baseTime = new Date('2027-02-20T14:00:00Z').getTime();

pollingUnits.forEach((pu) => {
  const dominant = wardDominant.get(pu.ward_id) ?? 'apc';
  const registeredVoters = pu.registered_voters;
  const turnoutPct = 0.35 + rng() * 0.30; // 35-65% turnout
  const totalVotes = Math.round(registeredVoters * turnoutPct);

  // Distribute votes: dominant gets 40-65%, rest split remainder
  const dominantPct = 0.40 + rng() * 0.25;
  const dominantVotes = Math.round(totalVotes * dominantPct);
  let remaining = totalVotes - dominantVotes;

  // Slight random timestamp within the 6h window
  const reportedAt = new Date(baseTime + rng() * 6 * 60 * 60 * 1000).toISOString();

  parties.forEach((party) => {
    let votes: number;
    if (party.id === dominant) {
      votes = dominantVotes;
    } else {
      // Distribute remaining votes among non-dominant parties
      // Last party gets whatever is left to ensure sum = totalVotes
      const share = rng();
      votes = Math.round(remaining * share * 0.8);
      remaining -= votes;
      if (votes < 0) votes = 0;
    }

    resultRecords.push({
      id: uid('result', recCounter++),
      polling_unit_id: pu.id,
      party_id: party.id,
      votes,
      reported_at: reportedAt,
    });
  });
});

// ─── Activity Metrics ─────────────────────────────────────────────────────────

const activityMetrics: ActivityMetric[] = wards.map((ward, i) => ({
  id: uid('activity', i + 1),
  ward_id: ward.id,
  events_conducted: randInt(2, 18),
  volunteers_active: randInt(5, 60),
  communities_reached: randInt(1, 12),
  support_growth: Math.round((rng() * 20 - 5) * 10) / 10, // -5.0 to +15.0
}));

// ─── Write Fixture ────────────────────────────────────────────────────────────

const fixture: SeedFixture = {
  parties,
  lgas,
  wards,
  pollingUnits,
  resultRecords,
  activityMetrics,
};

const outDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const outPath = path.join(outDir, 'seed.json');
fs.writeFileSync(outPath, JSON.stringify(fixture, null, 2));

console.log('✅ Eagle Eye seed data generated:');
console.log(`   Parties:         ${parties.length}`);
console.log(`   LGAs:            ${lgas.length}`);
console.log(`   Wards:           ${wards.length}`);
console.log(`   Polling Units:   ${pollingUnits.length}`);
console.log(`   Result Records:  ${resultRecords.length}`);
console.log(`   Activity Rows:   ${activityMetrics.length}`);
console.log(`   Output:          ${outPath}`);
