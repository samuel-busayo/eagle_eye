// ─── Core Entities ───────────────────────────────────────────────────────────

export interface Party {
  id: string;
  name: string;
  short_code: string;
  color_hex: string;
}

export interface LGA {
  id: string;
  name: string;
}

export type WardClassification = 'strong' | 'competitive' | 'weak';

export interface Ward {
  id: string;
  lga_id: string;
  name: string;
  baseline_classification: WardClassification;
}

export interface PollingUnit {
  id: string;
  ward_id: string;
  name: string;
  registered_voters: number;
}

export interface ResultRecord {
  id: string;
  polling_unit_id: string;
  party_id: string;
  votes: number;
  reported_at: string; // ISO timestamp
}

export interface ActivityMetric {
  id: string;
  ward_id: string;
  events_conducted: number;
  volunteers_active: number;
  communities_reached: number;
  support_growth: number; // percentage points, can be negative
}

// ─── Seed Fixture ────────────────────────────────────────────────────────────

export interface SeedFixture {
  parties: Party[];
  lgas: LGA[];
  wards: Ward[];
  pollingUnits: PollingUnit[];
  resultRecords: ResultRecord[];
  activityMetrics: ActivityMetric[];
}

// ─── Dashboard API Shapes ─────────────────────────────────────────────────────

export type DashboardLevel = 'district' | 'lga' | 'ward';

export interface PartyTally {
  party: Party;
  votes: number;
  percentage: number;
}

export interface SummaryResponse {
  level: DashboardLevel;
  id: string | null;
  name: string;
  totalVotes: number;
  totalPUs: number;
  reportingPUs: number;
  reportingPct: number;
  tallies: PartyTally[];
  leadingParty: Party | null;
  narrative: string;
}

export interface WardRow {
  ward: Ward;
  lga: LGA;
  leadingParty: Party | null;
  margin: number; // vote difference between 1st and 2nd
  totalPUs: number;
  reportingPUs: number;
  reportingPct: number;
  totalVotes: number;
}

export interface WardListResponse {
  lga: LGA | null;
  wards: WardRow[];
}

export interface ActivityRow {
  ward: Ward;
  metric: ActivityMetric;
}

export interface ActivityResponse {
  lga: LGA | null;
  activities: ActivityRow[];
}

// ─── WebSocket Events ─────────────────────────────────────────────────────────

export interface ResultUpdateEvent {
  ward_id: string;
  lga_id: string;
  polling_unit_id: string;
}

// ─── Auth ────────────────────────────────────────────────────────────────────

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  user: {
    email: string;
    name: string;
    role: string;
  };
}
