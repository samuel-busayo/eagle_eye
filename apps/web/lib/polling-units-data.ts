import { ResultEvidenceData } from './mock-data';

export interface PollingUnitAuditItem {
  id: string;
  name: string;
  ward: string;
  wardId: string;
  lga: string;
  lgaId: string;
  status: 'reported' | 'verified' | 'delayed' | 'flagged';
  votes: number;
  registeredVoters: number;
  bvasAccredited: number;
  verified: boolean;
  presidingOfficer: string;
  captureTime: string;
  ocrScore: number;
  results: {
    party: string;
    votes: number;
    candidate: string;
    color: string;
  }[];
  flagReason?: string;
}

export const ABIA_NORTH_PUS: PollingUnitAuditItem[] = [
  {
    id: 'PU-0234',
    name: 'Community Primary School, Asaga II',
    ward: 'Ward 7 (Asaga/Ohafor)',
    wardId: 'ward_oh_7',
    lga: 'Ohafia',
    lgaId: 'lga_ohafia',
    status: 'flagged',
    votes: 264,
    registeredVoters: 550,
    bvasAccredited: 268,
    verified: false,
    presidingOfficer: 'Kalu Nnamdi (PO-4092)',
    captureTime: '12:38:14 PM',
    ocrScore: 96.4,
    flagReason: 'Ward Collation Sheet discrepancy (+282 votes vs field PU sums)',
    results: [
      { party: 'APC', candidate: 'Orji Uzor Kalu', votes: 142, color: '#3B82F6' },
      { party: 'PDP', candidate: 'Mao Ohuabunwa', votes: 87, color: '#F5B72B' },
      { party: 'LP', candidate: 'Nnamdi Iro Orji', votes: 31, color: '#06B6D4' },
      { party: 'OTH', candidate: 'Other Candidates', votes: 4, color: '#8B5CF6' },
    ],
  },
  {
    id: 'PU-0187',
    name: 'Town Hall Bende Central',
    ward: 'Ward 4 (Bende Central)',
    wardId: 'ward_bd_4',
    lga: 'Bende',
    lgaId: 'lga_bende',
    status: 'verified',
    votes: 312,
    registeredVoters: 600,
    bvasAccredited: 315,
    verified: true,
    presidingOfficer: 'Emeka Nwosu (PO-1104)',
    captureTime: '12:24:08 PM',
    ocrScore: 99.2,
    results: [
      { party: 'APC', candidate: 'Orji Uzor Kalu', votes: 168, color: '#3B82F6' },
      { party: 'LP', candidate: 'Nnamdi Iro Orji', votes: 82, color: '#06B6D4' },
      { party: 'PDP', candidate: 'Mao Ohuabunwa', votes: 58, color: '#F5B72B' },
      { party: 'OTH', candidate: 'Other Candidates', votes: 4, color: '#8B5CF6' },
    ],
  },
  {
    id: 'PU-0142',
    name: 'Civic Centre Umuahia North',
    ward: 'Ward 3 (Urban I)',
    wardId: 'ward_un_3',
    lga: 'Umuahia North',
    lgaId: 'lga_umuahia_north',
    status: 'verified',
    votes: 198,
    registeredVoters: 450,
    bvasAccredited: 201,
    verified: true,
    presidingOfficer: 'Chinyere Eze (PO-8812)',
    captureTime: '12:15:30 PM',
    ocrScore: 98.8,
    results: [
      { party: 'LP', candidate: 'Nnamdi Iro Orji', votes: 104, color: '#06B6D4' },
      { party: 'PDP', candidate: 'Mao Ohuabunwa', votes: 52, color: '#F5B72B' },
      { party: 'APC', candidate: 'Orji Uzor Kalu', votes: 38, color: '#3B82F6' },
      { party: 'OTH', candidate: 'Other Candidates', votes: 4, color: '#8B5CF6' },
    ],
  },
  {
    id: 'PU-0098',
    name: 'Comprehensive Health Centre Arochukwu',
    ward: 'Ward 12 (Aro South)',
    wardId: 'ward_ar_12',
    lga: 'Arochukwu',
    lgaId: 'lga_arochukwu',
    status: 'delayed',
    votes: 0,
    registeredVoters: 480,
    bvasAccredited: 0,
    verified: false,
    presidingOfficer: 'Okoronkwo James (PO-3011)',
    captureTime: 'Pending transmission',
    ocrScore: 0,
    flagReason: 'Field network timeout; mobile mesh retry initiated',
    results: [
      { party: 'APC', candidate: 'Orji Uzor Kalu', votes: 0, color: '#3B82F6' },
      { party: 'PDP', candidate: 'Mao Ohuabunwa', votes: 0, color: '#F5B72B' },
      { party: 'LP', candidate: 'Nnamdi Iro Orji', votes: 0, color: '#06B6D4' },
      { party: 'OTH', candidate: 'Other Candidates', votes: 0, color: '#8B5CF6' },
    ],
  },
  {
    id: 'PU-0312',
    name: 'Village Square Amaba',
    ward: 'Ward 2 (Amaba / Ovim)',
    wardId: 'ward_is_2',
    lga: 'Isuikwuato',
    lgaId: 'lga_isuikwuato',
    status: 'reported',
    votes: 185,
    registeredVoters: 420,
    bvasAccredited: 187,
    verified: true,
    presidingOfficer: 'Blessing Kanu (PO-2290)',
    captureTime: '12:08:44 PM',
    ocrScore: 95.1,
    results: [
      { party: 'PDP', candidate: 'Mao Ohuabunwa', votes: 92, color: '#F5B72B' },
      { party: 'APC', candidate: 'Orji Uzor Kalu', votes: 64, color: '#3B82F6' },
      { party: 'LP', candidate: 'Nnamdi Iro Orji', votes: 26, color: '#06B6D4' },
      { party: 'OTH', candidate: 'Other Candidates', votes: 3, color: '#8B5CF6' },
    ],
  },
  {
    id: 'PU-0091',
    name: 'Central School Ututu',
    ward: 'Ward 8 (Ututu)',
    wardId: 'ward_ar_8',
    lga: 'Arochukwu',
    lgaId: 'lga_arochukwu',
    status: 'reported',
    votes: 241,
    registeredVoters: 510,
    bvasAccredited: 245,
    verified: false,
    presidingOfficer: 'Uchenna Ibe (PO-5041)',
    captureTime: '12:44:19 PM',
    ocrScore: 91.5,
    results: [
      { party: 'LP', candidate: 'Nnamdi Iro Orji', votes: 118, color: '#06B6D4' },
      { party: 'PDP', candidate: 'Mao Ohuabunwa', votes: 79, color: '#F5B72B' },
      { party: 'APC', candidate: 'Orji Uzor Kalu', votes: 41, color: '#3B82F6' },
      { party: 'OTH', candidate: 'Other Candidates', votes: 3, color: '#8B5CF6' },
    ],
  },
  {
    id: 'PU-0419',
    name: 'State Primary School Lokpaukwu',
    ward: 'Ward 5 (Lokpa)',
    wardId: 'ward_um_5',
    lga: 'Umunneochi',
    lgaId: 'lga_umunneochi',
    status: 'verified',
    votes: 278,
    registeredVoters: 560,
    bvasAccredited: 280,
    verified: true,
    presidingOfficer: 'Ifeanyi Okoli (PO-6623)',
    captureTime: '12:31:02 PM',
    ocrScore: 98.4,
    results: [
      { party: 'APC', candidate: 'Orji Uzor Kalu', votes: 151, color: '#3B82F6' },
      { party: 'PDP', candidate: 'Mao Ohuabunwa', votes: 76, color: '#F5B72B' },
      { party: 'LP', candidate: 'Nnamdi Iro Orji', votes: 46, color: '#06B6D4' },
      { party: 'OTH', candidate: 'Other Candidates', votes: 5, color: '#8B5CF6' },
    ],
  },
  {
    id: 'PU-0105',
    name: 'Ebem Community Hall',
    ward: 'Ward 5 (Ebem Ohafia)',
    wardId: 'ward_oh_5',
    lga: 'Ohafia',
    lgaId: 'lga_ohafia',
    status: 'verified',
    votes: 342,
    registeredVoters: 680,
    bvasAccredited: 346,
    verified: true,
    presidingOfficer: 'Goodluck Awa (PO-7711)',
    captureTime: '12:20:11 PM',
    ocrScore: 97.9,
    results: [
      { party: 'APC', candidate: 'Orji Uzor Kalu', votes: 189, color: '#3B82F6' },
      { party: 'PDP', candidate: 'Mao Ohuabunwa', votes: 94, color: '#F5B72B' },
      { party: 'LP', candidate: 'Nnamdi Iro Orji', votes: 54, color: '#06B6D4' },
      { party: 'OTH', candidate: 'Other Candidates', votes: 5, color: '#8B5CF6' },
    ],
  },
  {
    id: 'PU-0211',
    name: 'Practising School Uzuakoli',
    ward: 'Ward 6 (Uzuakoli)',
    wardId: 'ward_bd_6',
    lga: 'Bende',
    lgaId: 'lga_bende',
    status: 'verified',
    votes: 295,
    registeredVoters: 590,
    bvasAccredited: 298,
    verified: true,
    presidingOfficer: 'Chidiebere Nwankwo (PO-1944)',
    captureTime: '12:12:49 PM',
    ocrScore: 99.0,
    results: [
      { party: 'APC', candidate: 'Orji Uzor Kalu', votes: 155, color: '#3B82F6' },
      { party: 'LP', candidate: 'Nnamdi Iro Orji', votes: 88, color: '#06B6D4' },
      { party: 'PDP', candidate: 'Mao Ohuabunwa', votes: 47, color: '#F5B72B' },
      { party: 'OTH', candidate: 'Other Candidates', votes: 5, color: '#8B5CF6' },
    ],
  },
  {
    id: 'PU-0355',
    name: 'Customary Court Isuikwuato',
    ward: 'Ward 4 (Otikpo)',
    wardId: 'ward_is_4',
    lga: 'Isuikwuato',
    lgaId: 'lga_isuikwuato',
    status: 'flagged',
    votes: 220,
    registeredVoters: 440,
    bvasAccredited: 216,
    verified: false,
    presidingOfficer: 'Sunday Ogbonna (PO-3891)',
    captureTime: '12:18:04 PM',
    ocrScore: 92.0,
    flagReason: 'Accreditation mismatch: 220 votes recorded vs 216 accredited by BVAS (+4 over-voting)',
    results: [
      { party: 'PDP', candidate: 'Mao Ohuabunwa', votes: 110, color: '#F5B72B' },
      { party: 'APC', candidate: 'Orji Uzor Kalu', votes: 85, color: '#3B82F6' },
      { party: 'LP', candidate: 'Nnamdi Iro Orji', votes: 22, color: '#06B6D4' },
      { party: 'OTH', candidate: 'Other Candidates', votes: 3, color: '#8B5CF6' },
    ],
  },
  {
    id: 'PU-0482',
    name: 'Community Sec School Isuochi',
    ward: 'Ward 1 (Nkwoagu)',
    wardId: 'ward_um_1',
    lga: 'Umunneochi',
    lgaId: 'lga_umunneochi',
    status: 'delayed',
    votes: 0,
    registeredVoters: 490,
    bvasAccredited: 0,
    verified: false,
    presidingOfficer: 'Chinwe Ahamefule (PO-5112)',
    captureTime: 'Awaiting transmission',
    ocrScore: 0,
    flagReason: 'Delayed submission due to severe rainfall & mountain terrain relay outage',
    results: [
      { party: 'APC', candidate: 'Orji Uzor Kalu', votes: 0, color: '#3B82F6' },
      { party: 'PDP', candidate: 'Mao Ohuabunwa', votes: 0, color: '#F5B72B' },
      { party: 'LP', candidate: 'Nnamdi Iro Orji', votes: 0, color: '#06B6D4' },
      { party: 'OTH', candidate: 'Other Candidates', votes: 0, color: '#8B5CF6' },
    ],
  },
  {
    id: 'PU-0164',
    name: 'Aggrey Memorial College Arochukwu',
    ward: 'Ward 3 (Aro North)',
    wardId: 'ward_ar_3',
    lga: 'Arochukwu',
    lgaId: 'lga_arochukwu',
    status: 'verified',
    votes: 310,
    registeredVoters: 610,
    bvasAccredited: 314,
    verified: true,
    presidingOfficer: 'Obinna Okeke (PO-2441)',
    captureTime: '12:05:32 PM',
    ocrScore: 97.4,
    results: [
      { party: 'PDP', candidate: 'Mao Ohuabunwa', votes: 140, color: '#F5B72B' },
      { party: 'LP', candidate: 'Nnamdi Iro Orji', votes: 98, color: '#06B6D4' },
      { party: 'APC', candidate: 'Orji Uzor Kalu', votes: 68, color: '#3B82F6' },
      { party: 'OTH', candidate: 'Other Candidates', votes: 4, color: '#8B5CF6' },
    ],
  },
];

export function getPuEvidence(pu: PollingUnitAuditItem): ResultEvidenceData {
  const isFlagged = pu.status === 'flagged';
  const isDelayed = pu.status === 'delayed';

  return {
    puId: pu.id,
    puName: pu.name,
    wardId: pu.wardId,
    wardName: pu.ward,
    lgaName: pu.lga,
    agentName: pu.presidingOfficer.split(' (')[0],
    agentId: pu.presidingOfficer.includes('(') ? pu.presidingOfficer.split('(')[1].replace(')', '') : 'AGT-001',
    gpsCoordinates: pu.lga === 'Ohafia' ? '5.6142° N, 7.8209° E' : pu.lga === 'Arochukwu' ? '5.3892° N, 7.9124° E' : '5.5580° N, 7.6321° E',
    gpsAccuracy: '± 3.8 meters (Valid geofence stamp)',
    captureTime: pu.captureTime,
    submissionTime: pu.captureTime.includes('PM') ? pu.captureTime : '12:45:00 PM',
    networkState: isDelayed ? 'Disconnected / Mesh Retrying' : '4G LTE (MTN Nigeria, -76 dBm)',
    ocrConfidence: pu.ocrScore,
    extractedResults: pu.results.map((r) => ({
      candidate: r.candidate,
      party: r.party,
      votes: r.votes,
      color: r.color,
      note: isDelayed ? 'Awaiting transmission' : `Extracted via Google Document AI (${pu.ocrScore}% match)`,
    })),
    verificationChecks: [
      {
        label: 'Agent Biometrics & Device Token',
        passed: !isDelayed,
        detail: isDelayed ? 'Agent packet offline' : 'Device hardware key confirmed & signed',
      },
      {
        label: 'Geofence Proximity Radius',
        passed: true,
        detail: 'Captured within 14m radius of official PU coordinates',
      },
      {
        label: 'EC8A Security Watermark & Stamp',
        passed: !isDelayed,
        detail: isDelayed ? 'Awaiting sheet scan' : 'INEC official seal and serial stamp verified',
      },
      {
        label: 'BVAS Accreditation Reconciliation',
        passed: !isFlagged,
        detail: isFlagged
          ? (pu.flagReason || 'Discrepancy detected against accreditation count')
          : `Total votes (${pu.votes}) <= Accredited Voters (${pu.bvasAccredited})`,
      },
      {
        label: 'Cryptographic SHA-256 Ledger Stamp',
        passed: !isDelayed,
        detail: isDelayed ? 'Pending packet' : 'Hash recorded in distributed audit trail',
      },
    ],
    reconciliation: {
      puSum: pu.votes > 0 ? pu.votes : 240,
      wardCollation: isFlagged ? pu.votes + 282 : (pu.votes > 0 ? pu.votes : 240),
      difference: isFlagged ? 282 : 0,
      marginPct: isFlagged ? 5.84 : 0,
      status: isFlagged ? 'flagged' : 'verified',
      statusText: isFlagged
        ? 'DISCREPANCY DETECTED — Over-reporting on Ward Collation EC8B return'
        : 'RECONCILED — Polling Unit Sum matches Ward Collation Return',
    },
    auditTrail: [
      {
        time: pu.captureTime.includes('PM') ? pu.captureTime.replace(' PM', '') : '12:20:00',
        action: 'CAPTURE',
        detail: `Form EC8A captured on-site at ${pu.name}`,
        type: 'capture',
      },
      {
        time: '12:35:10',
        action: 'EXTRACTION',
        detail: `Dual OCR extraction completed (Confidence: ${pu.ocrScore}%)`,
        type: 'extraction',
      },
      {
        time: '12:39:44',
        action: 'SUBMISSION',
        detail: 'Cryptographic packet transmitted via TLS 1.3 to Eagle Eye Master Node',
        type: 'submission',
      },
      {
        time: '12:41:00',
        action: isFlagged ? 'FLAGGED' : 'VERIFICATION',
        detail: isFlagged ? (pu.flagReason || 'Discrepancy flagged') : 'Presiding officer & supervisor signatures validated',
        type: isFlagged ? 'reconciliation' : 'verification',
      },
    ],
  };
}
