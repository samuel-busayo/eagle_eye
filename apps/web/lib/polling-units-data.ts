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

export const TOTAL_DISTRICT_POLLING_UNITS = 1847;
export const TOTAL_DISTRICT_BALLOTS_TALLIED = 405370;

let _allPusCache: PollingUnitAuditItem[] | null = null;

export function getAllAbiaNorthPUs(): PollingUnitAuditItem[] {
  if (_allPusCache) return _allPusCache;

  const result: PollingUnitAuditItem[] = [...ABIA_NORTH_PUS];
  const sampleSum = ABIA_NORTH_PUS.reduce((acc, p) => acc + p.votes, 0);
  const remainingCount = TOTAL_DISTRICT_POLLING_UNITS - ABIA_NORTH_PUS.length;
  const remainingTargetVotes = TOTAL_DISTRICT_BALLOTS_TALLIED - sampleSum;

  const lgas = [
    {
      name: 'Ohafia',
      id: 'lga_ohafia',
      wards: [
        { name: 'Ward 1 (Isiama)', id: 'ward_oh_1' },
        { name: 'Ward 2 (Ebem Ohafia I)', id: 'ward_oh_2' },
        { name: 'Ward 3 (Ebem Ohafia II)', id: 'ward_oh_3' },
        { name: 'Ward 4 (Ania)', id: 'ward_oh_4' },
        { name: 'Ward 5 (Amaekpu)', id: 'ward_oh_5' },
        { name: 'Ward 6 (Ohafor)', id: 'ward_oh_6' },
        { name: 'Ward 7 (Asaga/Ohafor)', id: 'ward_oh_7' },
        { name: 'Ward 8 (Abiriba I)', id: 'ward_oh_8' },
        { name: 'Ward 9 (Abiriba II)', id: 'ward_oh_9' },
        { name: 'Ward 10 (Nkporo I)', id: 'ward_oh_10' },
        { name: 'Ward 11 (Nkporo II)', id: 'ward_oh_11' },
      ],
      poNames: ['Kalu Nnamdi', 'Awa Uduma', 'Idika Kalu', 'Ukoha Agwu', 'Nnanna Oji', 'Agwu Kalu', 'Uche Eke'],
    },
    {
      name: 'Bende',
      id: 'lga_bende',
      wards: [
        { name: 'Ward 1 (Bende South)', id: 'ward_bd_1' },
        { name: 'Ward 2 (Bende North)', id: 'ward_bd_2' },
        { name: 'Ward 3 (Bende Central)', id: 'ward_bd_3' },
        { name: 'Ward 4 (Uzuakoli I)', id: 'ward_bd_4' },
        { name: 'Ward 5 (Uzuakoli II)', id: 'ward_bd_5' },
        { name: 'Ward 6 (Item A)', id: 'ward_bd_6' },
        { name: 'Ward 7 (Item B)', id: 'ward_bd_7' },
        { name: 'Ward 8 (Item C)', id: 'ward_bd_8' },
        { name: 'Ward 9 (Alayi)', id: 'ward_bd_9' },
        { name: 'Ward 10 (Ozuitem)', id: 'ward_bd_10' },
        { name: 'Ward 11 (Umuhu)', id: 'ward_bd_11' },
        { name: 'Ward 12 (Itumbauzo)', id: 'ward_bd_12' },
        { name: 'Ward 13 (Ugwueke)', id: 'ward_bd_13' },
      ],
      poNames: ['Nwosu Emeka', 'Nwankwo Chidiebere', 'Okafor Peter', 'Chukwu David', 'Iro Nnamdi', 'Onwuka Sunday'],
    },
    {
      name: 'Arochukwu',
      id: 'lga_arochukwu',
      wards: [
        { name: 'Ward 1 (Arochukwu I)', id: 'ward_ar_1' },
        { name: 'Ward 2 (Arochukwu II)', id: 'ward_ar_2' },
        { name: 'Ward 3 (Aro North)', id: 'ward_ar_3' },
        { name: 'Ward 4 (Aro South)', id: 'ward_ar_4' },
        { name: 'Ward 5 (Ututu I)', id: 'ward_ar_5' },
        { name: 'Ward 6 (Ututu II)', id: 'ward_ar_6' },
        { name: 'Ward 7 (Ihechiowa I)', id: 'ward_ar_7' },
        { name: 'Ward 8 (Ihechiowa II)', id: 'ward_ar_8' },
        { name: 'Ward 9 (Isu)', id: 'ward_ar_9' },
        { name: 'Ward 10 (Eleoha)', id: 'ward_ar_10' },
      ],
      poNames: ['Okoronkwo James', 'Ibe Uchenna', 'Okoro Moses', 'Kanu Blessing', 'Torti Ugochukwu', 'Ufere Obinna'],
    },
    {
      name: 'Isuikwuato',
      id: 'lga_isuikwuato',
      wards: [
        { name: 'Ward 1 (Isuikwuato I)', id: 'ward_is_1' },
        { name: 'Ward 2 (Amaba / Ovim)', id: 'ward_is_2' },
        { name: 'Ward 3 (Otikpo)', id: 'ward_is_3' },
        { name: 'Ward 4 (Umuasua)', id: 'ward_is_4' },
        { name: 'Ward 5 (Ikeagha I)', id: 'ward_is_5' },
        { name: 'Ward 6 (Ikeagha II)', id: 'ward_is_6' },
        { name: 'Ward 7 (Achara)', id: 'ward_is_7' },
        { name: 'Ward 8 (Ezere)', id: 'ward_is_8' },
        { name: 'Ward 9 (Oguduasa)', id: 'ward_is_9' },
      ],
      poNames: ['Ogbonna Sunday', 'Eze Chinyere', 'Onyeche Victor', 'Chima Emmanuel', 'Ihedioha Kingsley'],
    },
    {
      name: 'Umunneochi',
      id: 'lga_umunneochi',
      wards: [
        { name: 'Ward 1 (Nkwoagu)', id: 'ward_um_1' },
        { name: 'Ward 2 (Umunneochi II)', id: 'ward_um_2' },
        { name: 'Ward 3 (Lokpa I)', id: 'ward_um_3' },
        { name: 'Ward 4 (Lokpa II)', id: 'ward_um_4' },
        { name: 'Ward 5 (Lokpaukwu)', id: 'ward_um_5' },
        { name: 'Ward 6 (Nneato I)', id: 'ward_um_6' },
        { name: 'Ward 7 (Nneato II)', id: 'ward_um_7' },
        { name: 'Ward 8 (Isuochi I)', id: 'ward_um_8' },
        { name: 'Ward 9 (Isuochi II)', id: 'ward_um_9' },
        { name: 'Ward 10 (Ngodo)', id: 'ward_um_10' },
      ],
      poNames: ['Okoli Ifeanyi', 'Ude Kenneth', 'Nwafor Jude', 'Chukwuma Paul', 'Onyema Stephen'],
    },
  ];

  const venuePrefixes = [
    'Community Primary School',
    'Town Hall',
    'Central School',
    'Civic Centre',
    'Village Square',
    'Comprehensive High School',
    'Maternity Clinic Premises',
    'Customary Court Premises',
    'Union Primary School',
    'Market Square Open Space',
    'Practising School',
    'Eze Palace Square',
    'Agricultural Extension Centre',
    'St. Jude Primary School',
  ];

  const baseVotes = Math.floor(remainingTargetVotes / remainingCount);
  let remainder = remainingTargetVotes - baseVotes * remainingCount;

  for (let i = 0; i < remainingCount; i++) {
    const unitIndex = i + 13;
    const puId = `PU-${String(unitIndex).padStart(4, '0')}`;
    const lgaIndex = i % lgas.length;
    const currentLga = lgas[lgaIndex];
    const wardIndex = Math.floor(i / lgas.length) % currentLga.wards.length;
    const currentWard = currentLga.wards[wardIndex];
    const venue = venuePrefixes[i % venuePrefixes.length];
    const poName = currentLga.poNames[i % currentLga.poNames.length];
    const poCode = `PO-${1000 + ((i * 17) % 8999)}`;

    const variance = ((i * 37 + 11) % 71) - 35;
    let extra = 0;
    if (remainder > 0) {
      extra = 1;
      remainder--;
    }
    const votes = Math.max(120, baseVotes + variance + extra);
    const registered = Math.round(votes * 1.85 + ((i * 19) % 80));
    const accredited = votes + (i % 5 === 0 ? 2 : i % 7 === 0 ? 4 : 1);

    const lpVotes = Math.round(votes * 0.432);
    const apcVotes = Math.round(votes * 0.315);
    const pdpVotes = Math.round(votes * 0.228);
    const othVotes = Math.max(0, votes - (lpVotes + apcVotes + pdpVotes));

    let status: 'reported' | 'verified' | 'delayed' | 'flagged' = 'verified';
    let verified = true;
    let ocrScore = 98.2 + Number(((i % 15) * 0.1).toFixed(1));
    let flagReason: string | undefined;

    const modStatus = i % 50;
    if (modStatus === 13) {
      status = 'flagged';
      verified = false;
      ocrScore = 93.4;
      flagReason = 'Form EC8A barcode verification discrepancy against BVAS hash';
    } else if (modStatus === 27) {
      status = 'delayed';
      verified = false;
      ocrScore = 0;
      flagReason = 'Field mesh network relay pending batch transmission';
    } else if (modStatus % 6 === 0) {
      status = 'reported';
      verified = false;
      ocrScore = 96.5;
    }

    const hour = 11 + Math.floor(i / 600);
    const min = (i * 7) % 60;
    const captureTime = `${hour}:${String(min).padStart(2, '0')}:15 PM`;

    result.push({
      id: puId,
      name: `${venue}, ${currentWard.name.split(' (')[0]} Area`,
      ward: currentWard.name,
      wardId: currentWard.id,
      lga: currentLga.name,
      lgaId: currentLga.id,
      status,
      votes,
      registeredVoters: registered,
      bvasAccredited: accredited,
      verified,
      presidingOfficer: `${poName} (${poCode})`,
      captureTime,
      ocrScore: Math.min(99.8, ocrScore),
      results: [
        { party: 'LP', candidate: 'Nnamdi Iro Orji', votes: lpVotes, color: '#06B6D4' },
        { party: 'APC', candidate: 'Orji Uzor Kalu', votes: apcVotes, color: '#3B82F6' },
        { party: 'PDP', candidate: 'Mao Ohuabunwa', votes: pdpVotes, color: '#F5B72B' },
        { party: 'OTH', candidate: 'Other Candidates', votes: othVotes, color: '#8B5CF6' },
      ],
      flagReason,
    });
  }

  _allPusCache = result;
  return result;
}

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
