export interface LgaPerformanceItem {
  id: string;
  name: string;
  reportingPct: number;
  totalPUs: number;
  reportingPUs: number;
  leadCandidate: string;
  leadPartyCode: string;
  leadPartyColor: string;
  trend: 'up' | 'down';
  trendAlert?: boolean;
  status: 'healthy' | 'warning' | 'critical';
  coordinates: [number, number];
  incidentCount: number;
}

export interface WardReportingItem {
  rank: number;
  wardId: string;
  wardName: string;
  lgaName: string;
  reportingPct: number;
  totalPUs: number;
  reportingPUs: number;
  status: 'healthy' | 'warning';
}

export interface CandidateResult {
  id: string;
  name: string;
  partyCode: string;
  partyName: string;
  color: string;
  votes: number;
  percentage: number;
}

export interface IncidentItem {
  id: string;
  type: string;
  location: string;
  lga: string;
  severity: 'Critical' | 'Major' | 'Minor';
  status: 'Open' | 'Investigating' | 'Monitoring' | 'Resolved';
  time: string;
  description?: string;
  wardId?: string;
  puId?: string;
}

export interface ActivityEvent {
  id: string;
  time: string;
  type:
    | 'result_submitted'
    | 'reconciliation_flag'
    | 'result_verified'
    | 'incident_created'
    | 'agent_online';
  title: string;
  location: string;
  lga?: string;
  severity?: 'critical' | 'warning' | 'info' | 'success';
}

export interface QuickInsightItem {
  id: string;
  lga: string;
  message: string;
  type: 'critical' | 'warning' | 'healthy';
  icon: 'alert-triangle' | 'alert-circle' | 'check-circle' | 'trending-up';
}

export interface ResultEvidenceData {
  puId: string;
  puName: string;
  wardId: string;
  wardName: string;
  lgaName: string;
  agentName: string;
  agentId: string;
  gpsCoordinates: string;
  gpsAccuracy: string;
  captureTime: string;
  submissionTime: string;
  networkState: string;
  ocrConfidence: number;
  extractedResults: {
    candidate: string;
    party: string;
    votes: number;
    color: string;
    note?: string;
  }[];
  verificationChecks: {
    label: string;
    passed: boolean;
    detail: string;
  }[];
  reconciliation: {
    puSum: number;
    wardCollation: number;
    difference: number;
    marginPct: number;
    status: 'flagged' | 'verified';
    statusText: string;
  };
  auditTrail: {
    time: string;
    action: string;
    detail: string;
    type:
      | 'capture'
      | 'extraction'
      | 'review'
      | 'edit'
      | 'submission'
      | 'verification'
      | 'reconciliation';
  }[];
}

// ── Initial Mock Dataset (Abia North Command Centre) ─────────────────────────

export const INITIAL_KPIS = {
  lgas: { count: 5, subtitle: 'All LGAs reporting', status: 'normal' },
  wards: { count: 52, subtitle: '2 with issues', status: 'warning', issuesCount: 2 },
  pollingUnits: { count: 512, reportingCount: 445, subtitle: '445 reporting' },
  completeness: { pct: 87.4, trendPct: 2.3, subtitle: '+2.3% since last hour' },
  activeIncidents: { count: 14, critical: 3, warnings: 11, subtitle: '3 critical • 11 warnings' },
};

export const INITIAL_LGAS: LgaPerformanceItem[] = [
  {
    id: 'lga_ohafia',
    name: 'Ohafia',
    reportingPct: 78.2,
    totalPUs: 102,
    reportingPUs: 80,
    leadCandidate: 'Candidate A',
    leadPartyCode: 'APC',
    leadPartyColor: '#3B82F6',
    trend: 'up',
    trendAlert: true,
    status: 'critical',
    coordinates: [5.614, 7.82],
    incidentCount: 5,
  },
  {
    id: 'lga_arochukwu',
    name: 'Arochukwu',
    reportingPct: 92.4,
    totalPUs: 98,
    reportingPUs: 91,
    leadCandidate: 'Candidate A',
    leadPartyCode: 'APC',
    leadPartyColor: '#3B82F6',
    trend: 'up',
    status: 'warning',
    coordinates: [5.37, 7.903],
    incidentCount: 3,
  },
  {
    id: 'lga_bende',
    name: 'Bende',
    reportingPct: 90.7,
    totalPUs: 104,
    reportingPUs: 94,
    leadCandidate: 'Candidate B',
    leadPartyCode: 'PDP',
    leadPartyColor: '#F5B72B',
    trend: 'up',
    status: 'healthy',
    coordinates: [5.528, 7.632],
    incidentCount: 2,
  },
  {
    id: 'lga_umuahia_north',
    name: 'Umuahia North',
    reportingPct: 88.9,
    totalPUs: 96,
    reportingPUs: 85,
    leadCandidate: 'Candidate A',
    leadPartyCode: 'APC',
    leadPartyColor: '#3B82F6',
    trend: 'up',
    status: 'healthy',
    coordinates: [5.532, 7.486],
    incidentCount: 2,
  },
  {
    id: 'lga_umuahia_south',
    name: 'Umuahia South',
    reportingPct: 85.6,
    totalPUs: 112,
    reportingPUs: 95,
    leadCandidate: 'Candidate B',
    leadPartyCode: 'PDP',
    leadPartyColor: '#F5B72B',
    trend: 'up',
    status: 'healthy',
    coordinates: [5.48, 7.495],
    incidentCount: 2,
  },
];

export const INITIAL_TOP_WARDS: WardReportingItem[] = [
  {
    rank: 1,
    wardId: 'ward_un_5',
    wardName: 'Ward 5',
    lgaName: 'Umuahia North',
    reportingPct: 98.7,
    totalPUs: 10,
    reportingPUs: 10,
    status: 'healthy',
  },
  {
    rank: 2,
    wardId: 'ward_bd_3',
    wardName: 'Ward 3',
    lgaName: 'Bende',
    reportingPct: 96.2,
    totalPUs: 11,
    reportingPUs: 11,
    status: 'healthy',
  },
  {
    rank: 3,
    wardId: 'ward_ar_8',
    wardName: 'Ward 8',
    lgaName: 'Arochukwu',
    reportingPct: 94.3,
    totalPUs: 10,
    reportingPUs: 9,
    status: 'healthy',
  },
  {
    rank: 4,
    wardId: 'ward_oh_7',
    wardName: 'Ward 7',
    lgaName: 'Ohafia',
    reportingPct: 91.6,
    totalPUs: 12,
    reportingPUs: 11,
    status: 'warning',
  },
  {
    rank: 5,
    wardId: 'ward_us_12',
    wardName: 'Ward 12',
    lgaName: 'Umuahia South',
    reportingPct: 89.4,
    totalPUs: 11,
    reportingPUs: 10,
    status: 'healthy',
  },
];

export const INITIAL_CANDIDATES: CandidateResult[] = [
  {
    id: 'cand_a',
    name: 'Candidate A',
    partyCode: 'APC',
    partyName: 'All Progressives Congress',
    color: '#3B82F6',
    votes: 42381,
    percentage: 48.2,
  },
  {
    id: 'cand_b',
    name: 'Candidate B',
    partyCode: 'PDP',
    partyName: 'Peoples Democratic Party',
    color: '#F5B72B',
    votes: 35214,
    percentage: 40.1,
  },
  {
    id: 'cand_c',
    name: 'Candidate C',
    partyCode: 'LP',
    partyName: 'Labour Party',
    color: '#06B6D4',
    votes: 8921,
    percentage: 10.2,
  },
  {
    id: 'cand_others',
    name: 'Others',
    partyCode: 'OTH',
    partyName: 'Other Political Parties',
    color: '#8B5CF6',
    votes: 905,
    percentage: 1.5,
  },
];

export const INITIAL_ACTIVITY_FEED: ActivityEvent[] = [
  {
    id: 'act_1',
    time: '12:42',
    type: 'result_submitted',
    title: 'New result submitted',
    location: 'PU-0234 • Ward 7 • Ohafia',
    lga: 'Ohafia',
    severity: 'success',
  },
  {
    id: 'act_2',
    time: '12:41',
    type: 'reconciliation_flag',
    title: 'Reconciliation flag raised',
    location: 'Ward 7 • Ohafia',
    lga: 'Ohafia',
    severity: 'warning',
  },
  {
    id: 'act_3',
    time: '12:39',
    type: 'result_verified',
    title: 'Result verified',
    location: 'PU-0187 • Ward 4 • Bende',
    lga: 'Bende',
    severity: 'info',
  },
  {
    id: 'act_4',
    time: '12:36',
    type: 'incident_created',
    title: 'Incident created',
    location: 'Delayed submission • Ward 12 • Arochukwu',
    lga: 'Arochukwu',
    severity: 'critical',
  },
  {
    id: 'act_5',
    time: '12:32',
    type: 'result_submitted',
    title: 'New result submitted',
    location: 'PU-0142 • Ward 3 • Umuahia North',
    lga: 'Umuahia North',
    severity: 'success',
  },
  {
    id: 'act_6',
    time: '12:28',
    type: 'agent_online',
    title: 'Agent online',
    location: 'PU Agent 0234 • Ohafia',
    lga: 'Ohafia',
    severity: 'info',
  },
];

export const INITIAL_QUICK_INSIGHTS: QuickInsightItem[] = [
  {
    id: 'qi_1',
    lga: 'Ohafia LGA',
    message: 'Reporting dropped 8% in last 30 mins',
    type: 'critical',
    icon: 'alert-triangle',
  },
  {
    id: 'qi_2',
    lga: 'Arochukwu LGA',
    message: '3 PUs yet to submit',
    type: 'warning',
    icon: 'alert-circle',
  },
  {
    id: 'qi_3',
    lga: 'Bende LGA',
    message: 'Back to normal',
    type: 'healthy',
    icon: 'check-circle',
  },
  {
    id: 'qi_4',
    lga: 'Umuahia North LGA',
    message: 'Strong reporting trend',
    type: 'healthy',
    icon: 'trending-up',
  },
  {
    id: 'qi_5',
    lga: 'Umuahia South LGA',
    message: 'On track',
    type: 'healthy',
    icon: 'trending-up',
  },
];

export const INITIAL_INCIDENTS: IncidentItem[] = [
  {
    id: 'INC-0042',
    type: 'Reconciliation flag',
    location: 'Ward 7',
    lga: 'Ohafia',
    severity: 'Critical',
    status: 'Open',
    time: '12:41 PM',
    description: 'PU submission total (4,821) differs from collation (5,103) by 282 votes (5.84%).',
    wardId: 'ward_oh_7',
    puId: 'PU-0234',
  },
  {
    id: 'INC-0041',
    type: 'Delayed submission',
    location: 'Ward 12',
    lga: 'Arochukwu',
    severity: 'Major',
    status: 'Investigating',
    time: '12:36 PM',
    description: 'Network packet drop reported by 3 field agents; manual retry ongoing.',
  },
  {
    id: 'INC-0040',
    type: 'Low reporting',
    location: 'Ward 3',
    lga: 'Bende',
    severity: 'Minor',
    status: 'Monitoring',
    time: '12:22 PM',
    description: 'Collation commenced 20 mins later than scheduled.',
  },
  {
    id: 'INC-0039',
    type: 'Data mismatch',
    location: 'PU-0187',
    lga: 'Umuahia North',
    severity: 'Major',
    status: 'Open',
    time: '12:18 PM',
    description: 'Ballot count exceeds voter accreditation count by 4 votes.',
  },
];

export const INITIAL_CAMPAIGN_PERFORMANCE = {
  overallScore: 72,
  weeklyGrowth: '+4.2% vs last week',
  volunteerActivity: { count: 1248, change: '+12%' },
  communityReach: { count: 48320, change: '+18%' },
  engagementRate: { rate: '23.6%', change: '+6%' },
};

// ── Evidence & Verification Sample Payload ───────────────────────────────────

export const SAMPLE_EVIDENCE: ResultEvidenceData = {
  puId: 'PU-0234',
  puName: 'Community Primary School, Asaga II',
  wardId: 'ward_oh_7',
  wardName: 'Ward 7 (Asaga/Ohafor)',
  lgaName: 'Ohafia',
  agentName: 'Kalu Nnamdi',
  agentId: 'AGT-0428',
  gpsCoordinates: '5.6142° N, 7.8209° E',
  gpsAccuracy: '± 3.2 meters (Within designated geofence)',
  captureTime: '12:38:14 PM',
  submissionTime: '12:41:22 PM',
  networkState: '4G LTE (MTN Nigeria, -74 dBm)',
  ocrConfidence: 96.4,
  extractedResults: [
    { candidate: 'Candidate A', party: 'APC', votes: 142, color: '#3B82F6', note: 'OCR verified' },
    {
      candidate: 'Candidate B',
      party: 'PDP',
      votes: 87,
      color: '#F5B72B',
      note: 'Agent adjusted 82 → 87 per physical stamp',
    },
    { candidate: 'Candidate C', party: 'LP', votes: 31, color: '#06B6D4', note: 'OCR verified' },
    { candidate: 'Others', party: 'OTH', votes: 4, color: '#8B5CF6', note: 'OCR verified' },
  ],
  verificationChecks: [
    {
      label: 'Agent Identity & Biometrics',
      passed: true,
      detail: 'Agent token & device fingerprint validated',
    },
    {
      label: 'Geofence Proximity Check',
      passed: true,
      detail: 'Captured within 18m of designated PU center',
    },
    {
      label: 'EC8A Form Security Watermark',
      passed: true,
      detail: 'INEC watermark & cryptographic stamp verified',
    },
    {
      label: 'Server Dual OCR Verification',
      passed: true,
      detail: 'Google Document AI confidence 97.1%',
    },
    {
      label: 'Ward Reconciliation Integrity',
      passed: false,
      detail: 'Collation variance exceeds 2.5% threshold (+5.84%)',
    },
  ],
  reconciliation: {
    puSum: 4821,
    wardCollation: 5103,
    difference: 282,
    marginPct: 5.84,
    status: 'flagged',
    statusText: 'RECONCILIATION REQUIRED — Discrepancy exceeds 2.5% margin',
  },
  auditTrail: [
    {
      time: '12:38:14',
      action: 'CAPTURE',
      detail: 'Agent captured EC8A form; GPS stamped (5.6142, 7.8209)',
      type: 'capture',
    },
    {
      time: '12:38:17',
      action: 'EXTRACTION',
      detail: 'On-device OCR complete (Confidence 96.4%)',
      type: 'extraction',
    },
    {
      time: '12:39:04',
      action: 'REVIEW',
      detail: 'Agent opened verification screen on handheld terminal',
      type: 'review',
    },
    {
      time: '12:39:27',
      action: 'EDIT',
      detail: 'Candidate B corrected from 82 to 87 per presiding officer endorsement',
      type: 'edit',
    },
    {
      time: '12:41:22',
      action: 'SUBMISSION',
      detail: 'Encrypted result payload submitted to cloud gateway',
      type: 'submission',
    },
    {
      time: '12:41:25',
      action: 'SERVER VERIFICATION',
      detail: 'Document AI re-verified tallies; checksum passed',
      type: 'verification',
    },
    {
      time: '12:41:40',
      action: 'RECONCILIATION',
      detail: 'Discrepancy flag raised: Ward collation total differs by +282 votes',
      type: 'reconciliation',
    },
  ],
};
