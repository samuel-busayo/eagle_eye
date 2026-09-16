/**
 * Eagle Eye 2027 — Seed Data Generator (plain Node.js, no TypeScript needed)
 * Run: node packages/seed-data/src/generate.js
 */

const fs = require('fs');
const path = require('path');

// ─── Deterministic RNG ───────────────────────────────────────────────────────
function createRng(seed) {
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
const randInt = (min, max) => Math.floor(rng() * (max - min + 1)) + min;
const uid = (prefix, n) => `${prefix}_${n}`;

// ─── Parties ─────────────────────────────────────────────────────────────────
const parties = [
  { id: 'apc',  name: 'All Progressives Congress', short_code: 'APC',  color_hex: '#16a34a' },
  { id: 'pdp',  name: "People's Democratic Party",  short_code: 'PDP',  color_hex: '#dc2626' },
  { id: 'lp',   name: 'Labour Party',               short_code: 'LP',   color_hex: '#0d9488' },
  { id: 'nnpp', name: 'New Nigeria Peoples Party',   short_code: 'NNPP', color_hex: '#7c3aed' },
];

// ─── LGAs ────────────────────────────────────────────────────────────────────
const lgas = [
  { id: 'lga_arochukwu',  name: 'Arochukwu'   },
  { id: 'lga_bende',      name: 'Bende'        },
  { id: 'lga_isuikwuato', name: 'Isuikwuato'  },
  { id: 'lga_ohafia',     name: 'Ohafia'       },
  { id: 'lga_umunneochi', name: 'Umunneochi'  },
];

// ─── Wards ───────────────────────────────────────────────────────────────────
const wardDefs = [
  { lga_id: 'lga_arochukwu',  names: ['Arochukwu I','Arochukwu II','Arochukwu III','Ihechiowa','Nkporo','Ohaozara','Ututu','Arochukwu IV','Ndi Oji','Abiriba'] },
  { lga_id: 'lga_bende',      names: ['Bende I','Bende II','Bende III','Uzuakoli','Itumbuzo','Ozu Abam','Amaekpu','Igbere','Nkporo East','Bende IV','Iheagwa'] },
  { lga_id: 'lga_isuikwuato', names: ['Isuikwuato I','Isuikwuato II','Isuikwuato III','Amaeke','Asaga','Ndi Agbo','Achu','Okoroete','Ihechiowa North','Uturu','Amaogwugwu'] },
  { lga_id: 'lga_ohafia',     names: ['Ohafia North I','Ohafia North II','Ohafia South I','Ohafia South II','Ebem Ohafia','Akanu','Asaga Ohafia','Elu Ohafia','Nkporo Ohafia','Abiriba East','Ndi Okoro','Amurri'] },
  { lga_id: 'lga_umunneochi', names: ['Umunneochi I','Umunneochi II','Umunneochi III','Ndi Okoro West','Agbobu','Akpahalu','Umunneochi IV','Isiala','Eke Market','Ndiawa','Ahaba'] },
];

const wards = [];
wardDefs.forEach(({ lga_id, names }) => {
  names.forEach((name, i) => {
    const r = rng();
    const classification = r < 0.3 ? 'strong' : r < 0.75 ? 'competitive' : 'weak';
    wards.push({ id: uid(lga_id + '_ward', i + 1), lga_id, name, baseline_classification: classification });
  });
});

// ─── Polling Units ────────────────────────────────────────────────────────────
const pollingUnits = [];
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

// ─── Results ─────────────────────────────────────────────────────────────────
const resultRecords = [];
let recCounter = 1;

// Assign dominant party per ward
const wardDominant = {};
wards.forEach((w) => {
  const r = rng();
  wardDominant[w.id] = r < 0.35 ? 'apc' : r < 0.65 ? 'pdp' : r < 0.85 ? 'lp' : 'nnpp';
});

const baseTime = new Date('2027-02-20T14:00:00Z').getTime();

pollingUnits.forEach((pu) => {
  const dominant = wardDominant[pu.ward_id] || 'apc';
  const totalVotes = Math.round(pu.registered_voters * (0.35 + rng() * 0.30));
  const dominantPct = 0.40 + rng() * 0.25;
  const dominantVotes = Math.round(totalVotes * dominantPct);
  let remaining = totalVotes - dominantVotes;
  const reportedAt = new Date(baseTime + rng() * 6 * 60 * 60 * 1000).toISOString();

  parties.forEach((party) => {
    let votes;
    if (party.id === dominant) {
      votes = dominantVotes;
    } else {
      const share = rng() * 0.8;
      votes = Math.max(0, Math.round(remaining * share));
      remaining -= votes;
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

// ─── Activity Metrics ────────────────────────────────────────────────────────
const activityMetrics = wards.map((ward, i) => ({
  id: uid('activity', i + 1),
  ward_id: ward.id,
  events_conducted:  randInt(2, 18),
  volunteers_active: randInt(5, 60),
  communities_reached: randInt(1, 12),
  support_growth: Math.round((rng() * 20 - 5) * 10) / 10,
}));

// ─── Write ───────────────────────────────────────────────────────────────────
const fixture = { parties, lgas, wards, pollingUnits, resultRecords, activityMetrics };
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
