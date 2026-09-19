'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { fetchSummary, fetchWards, fetchActivity } from '@/lib/api';
import { useResultsSocket } from '@/hooks/useResultsSocket';
import { demoSimulator, CommandCentreState } from '@/lib/demo-simulator';
import { MissionBrief } from '@/components/dashboard/MissionBrief';
import { OperationalStatusStrip } from '@/components/dashboard/OperationalStatusStrip';
import { LiveMap } from '@/components/dashboard/LiveMap';
import { LiveOperationsFeed } from '@/components/dashboard/LiveOperationsFeed';
import { QuickInsights } from '@/components/dashboard/QuickInsights';
import { SecurityTrendsDeck } from '@/components/dashboard/SecurityTrendsDeck';
import { RecentIncidents } from '@/components/dashboard/RecentIncidents';
import { ActiveUserSessions } from '@/components/dashboard/ActiveUserSessions';
import { ResultsOverview } from '@/components/dashboard/ResultsOverview';
import { LgaPerformance } from '@/components/dashboard/LgaPerformance';
import { TopWards } from '@/components/dashboard/TopWards';
import { CampaignPerformance } from '@/components/dashboard/CampaignPerformance';
import { EagleBannerCard } from '@/components/dashboard/EagleBannerCard';
import { ResultEvidenceModal } from '@/components/results/ResultEvidenceModal';
import { DemoControlsModal } from '@/components/shell/DemoControlsModal';
import { SAMPLE_EVIDENCE, ActivityEvent, IncidentItem } from '@/lib/mock-data';

export default function DashboardPage() {
  const router = useRouter();
  const [simState, setSimState] = useState<CommandCentreState>(demoSimulator.getState());
  const [isEvidenceModalOpen, setIsEvidenceModalOpen] = useState(false);
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [selectedEvidence, setSelectedEvidence] = useState(SAMPLE_EVIDENCE);
  const [recentlyUpdatedLga, setRecentlyUpdatedLga] = useState<string | null>(null);
  const [recentlyUpdatedWard, setRecentlyUpdatedWard] = useState<string | null>(null);
  const [recentlyUpdatedPu, setRecentlyUpdatedPu] = useState<string | null>(null);
  const [latestVoteCount, setLatestVoteCount] = useState<number | null>(null);
  const lgaTimerRef = useRef<NodeJS.Timeout | null>(null);
  const wardTimerRef = useRef<NodeJS.Timeout | null>(null);
  const puTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isFetchingRef = useRef(false);


  // Fetch from existing API backend to keep real backend integrated
  const loadBackendData = useCallback(async () => {
    if (isFetchingRef.current) return;
    isFetchingRef.current = true;
    try {
      const [summary, wardsData] = await Promise.all([
        fetchSummary('district'),
        fetchWards(),
        fetchActivity(),
      ]);

      if (summary || wardsData?.wards?.length) {
        setSimState((prev) => {
          const updatedCandidates = summary?.tallies?.length
            ? prev.candidates.map((cand) => {
                const match = summary.tallies.find(
                  (t: any) => t.party?.short_code === cand.partyCode || t.party_code === cand.partyCode
                );
                return match ? { ...cand, votes: match.votes, percentage: match.percentage } : cand;
              })
            : prev.candidates;

          const totalPUs = summary?.totalPUs ?? prev.kpis.pollingUnits.count ?? 546;
          const reportingPUs = summary?.reportingPUs ?? totalPUs;
          const reportingPct = summary?.reportingPct ?? (totalPUs > 0 ? Number(((reportingPUs / totalPUs) * 100).toFixed(1)) : 100);

          // Process real LGA collation performance
          let updatedLgas = prev.lgas;
          if (wardsData?.wards?.length) {
            const lgaMap = new Map<
              string,
              {
                id: string;
                name: string;
                totalPUs: number;
                reportingPUs: number;
                totalVotes: number;
                partyVotes: Record<string, { code: string; color: string; votes: number }>;
              }
            >();

            wardsData.wards.forEach((w: any) => {
              const lgaId = w.lga?.id || 'lga_unknown';
              const lgaName = w.lga?.name || 'LGA';
              if (!lgaMap.has(lgaId)) {
                lgaMap.set(lgaId, {
                  id: lgaId,
                  name: lgaName,
                  totalPUs: 0,
                  reportingPUs: 0,
                  totalVotes: 0,
                  partyVotes: {},
                });
              }
              const entry = lgaMap.get(lgaId)!;
              entry.totalPUs += w.totalPUs || 0;
              entry.reportingPUs += w.reportingPUs || 0;
              entry.totalVotes += w.totalVotes || 0;
              if (w.leadingParty) {
                const code = w.leadingParty.short_code;
                if (!entry.partyVotes[code]) {
                  entry.partyVotes[code] = {
                    code,
                    color: w.leadingParty.color_hex || '#3B82F6',
                    votes: 0,
                  };
                }
                entry.partyVotes[code].votes += w.totalVotes || 1;
              }
            });

            updatedLgas = Array.from(lgaMap.values()).map((item) => {
              const pct = item.totalPUs > 0
                ? Number(((item.reportingPUs / item.totalPUs) * 100).toFixed(1))
                : 0;

              const sortedParties = Object.values(item.partyVotes).sort((a, b) => b.votes - a.votes);
              const leader = sortedParties[0];
              const leadPartyCode = leader ? leader.code : 'APC';
              const leadPartyColor = leader ? leader.color : '#3B82F6';
              const candLetter =
                leadPartyCode === 'APC' ? 'A' : leadPartyCode === 'PDP' ? 'B' : leadPartyCode === 'LP' ? 'C' : 'D';

              const existing = prev.lgas.find(
                (l) => l.id === item.id || l.name.toLowerCase() === item.name.toLowerCase()
              );

              return {
                id: item.id,
                name: item.name,
                reportingPct: pct,
                totalPUs: item.totalPUs,
                reportingPUs: item.reportingPUs,
                leadCandidate: `Cand. ${candLetter} (${leadPartyCode})`,
                leadPartyCode,
                leadPartyColor,
                trend: pct >= 50 ? 'up' : 'down',
                trendAlert: pct < 40 && pct > 0,
                status: pct >= 80 ? 'healthy' : pct >= 50 ? 'warning' : 'critical',
                coordinates: existing?.coordinates || [5.5, 7.5],
                incidentCount: existing?.incidentCount || 0,
              };
            });
          }

          // Process top fastest reporting wards
          let updatedTopWards = prev.topWards;
          if (wardsData?.wards?.length) {
            updatedTopWards = wardsData.wards
              .slice()
              .sort((a: any, b: any) => {
                if (b.reportingPct !== a.reportingPct) {
                  return b.reportingPct - a.reportingPct;
                }
                return (b.reportingPUs || 0) - (a.reportingPUs || 0);
              })
              .slice(0, 5)
              .map((w: any, index: number) => {
                const pct = Number((w.reportingPct || 0).toFixed(1));
                return {
                  rank: index + 1,
                  wardId: w.ward?.id || `ward_${index}`,
                  wardName: w.ward?.name || `Ward ${index + 1}`,
                  lgaName: w.lga?.name || 'Abia North',
                  reportingPct: pct,
                  totalPUs: w.totalPUs || 10,
                  reportingPUs: w.reportingPUs || 0,
                  status: pct >= 80 ? 'healthy' : pct >= 50 ? 'warning' : 'critical',
                };
              });
          }

          return {
            ...prev,
            candidates: updatedCandidates,
            lgas: updatedLgas,
            topWards: updatedTopWards,
            kpis: {
              ...prev.kpis,
              pollingUnits: {
                ...prev.kpis.pollingUnits,
                count: totalPUs,
                reportingCount: reportingPUs,
                subtitle: `${reportingPUs} reporting`,
              },
              completeness: {
                ...prev.kpis.completeness,
                pct: reportingPct,
                subtitle: reportingPct >= 100 ? 'All LGAs transmitting' : `+${reportingPct}% collated`,
              },
            },
          };
        });
      }
    } catch {
      // Graceful fallback to rich mock data if offline or unauthorized
    } finally {
      isFetchingRef.current = false;
    }
  }, []);

  useEffect(() => {
    loadBackendData();
    const interval = setInterval(() => {
      loadBackendData();
    }, 5000);
    return () => clearInterval(interval);
  }, [loadBackendData]);

  // Listen for global reset and scenario events from DemoControlsModal
  useEffect(() => {
    const handleResetEvent = () => {
      setSimState((prev) => ({
        ...prev,
        candidates: prev.candidates.map((c) => ({ ...c, votes: 0, percentage: 0 })),
        kpis: {
          ...prev.kpis,
          pollingUnits: {
            ...prev.kpis.pollingUnits,
            reportingCount: 0,
            subtitle: '0 reporting',
          },
          completeness: {
            ...prev.kpis.completeness,
            pct: 0,
            subtitle: 'Awaiting first collation',
          },
        },
        lgas: prev.lgas.map((l) => ({
          ...l,
          reportingPct: 0,
          reportingPUs: 0,
          status: 'healthy' as const,
          trendAlert: false,
        })),
        topWards: prev.topWards.map((w) => ({
          ...w,
          reportingPct: 0,
          reportingPUs: 0,
          status: 'healthy' as const,
        })),
        activityFeed: [
          {
            id: `act_${Date.now()}`,
            time: `${new Date().getHours()}:${String(new Date().getMinutes()).padStart(2, '0')}`,
            type: 'result_submitted',
            title: 'Simulation Reset — Empty Ballot Box',
            location: 'Abia North Senatorial District',
            lga: 'Abia North',
            severity: 'info',
          },
          ...prev.activityFeed.slice(0, 6),
        ],
      }));

      loadBackendData();
    };

    const handleScenarioEvent = (e: any) => {
      const type = e.detail;
      const now = new Date();
      const timeStr = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;

      switch (type) {
        case 'RECONCILIATION_FLAG': {
          const newIncident: IncidentItem = {
            id: `INC-00${43 + Math.floor(Math.random() * 10)}`,
            type: 'Reconciliation flag',
            location: 'Ward 7',
            lga: 'Ohafia',
            severity: 'Critical',
            status: 'Open',
            time: `${timeStr} PM`,
            description: 'Discrepancy of 5.84% between PU totals and ward collation.',
            wardId: 'ward_oh_7',
            puId: 'PU-0234',
          };

          setSimState((prev) => ({
            ...prev,
            selectedLga: 'lga_ohafia',
            highlightedIncidentId: newIncident.id,
            incidents: [newIncident, ...prev.incidents],
            kpis: {
              ...prev.kpis,
              activeIncidents: {
                ...prev.kpis.activeIncidents,
                count: prev.kpis.activeIncidents.count + 1,
                critical: prev.kpis.activeIncidents.critical + 1,
                subtitle: `${prev.kpis.activeIncidents.critical + 1} critical • 11 warnings`,
              },
            },
            activityFeed: [
              {
                id: `act_${Date.now()}`,
                time: timeStr,
                type: 'reconciliation_flag',
                title: 'Reconciliation flag raised',
                location: 'Ward 7 • Ohafia',
                lga: 'Ohafia',
                severity: 'warning',
              },
              ...prev.activityFeed.slice(0, 6),
            ],
          }));
          break;
        }

        case 'RESULT_VERIFIED': {
          setSimState((prev) => ({
            ...prev,
            activityFeed: [
              {
                id: `act_${Date.now()}`,
                time: timeStr,
                type: 'result_verified',
                title: 'Result verified by Document AI & Director',
                location: 'PU-0234 • Ward 7 • Ohafia',
                lga: 'Ohafia',
                severity: 'info',
              },
              ...prev.activityFeed.slice(0, 6),
            ],
          }));
          break;
        }

        case 'INCIDENT_CREATED': {
          const newIncident: IncidentItem = {
            id: `INC-00${80 + Math.floor(Math.random() * 10)}`,
            type: 'Delayed Submission',
            location: 'Ward 3',
            lga: 'Umunneochi',
            severity: 'Major',
            status: 'Investigating',
            time: `${timeStr} PM`,
            description: 'Mobile network black spot causing transmission back-pressure.',
            wardId: 'ward_um_3',
          };

          setSimState((prev) => ({
            ...prev,
            selectedLga: 'lga_umunneochi',
            incidents: [newIncident, ...prev.incidents],
            kpis: {
              ...prev.kpis,
              activeIncidents: {
                ...prev.kpis.activeIncidents,
                count: prev.kpis.activeIncidents.count + 1,
                warnings: prev.kpis.activeIncidents.warnings + 1,
              },
            },
            activityFeed: [
              {
                id: `act_${Date.now()}`,
                time: timeStr,
                type: 'incident_created',
                title: 'Delayed submission alert in Umunneochi',
                location: 'Ward 3 • Umunneochi',
                lga: 'Umunneochi',
                severity: 'warning',
              },
              ...prev.activityFeed.slice(0, 6),
            ],
          }));
          break;
        }

        case 'RESULT_RECEIVED': {
          loadBackendData();
          break;
        }

        default:
          break;
      }
    };

    window.addEventListener('eagle_demo_reset', handleResetEvent);
    window.addEventListener('eagle_demo_event', handleScenarioEvent);

    return () => {
      window.removeEventListener('eagle_demo_reset', handleResetEvent);
      window.removeEventListener('eagle_demo_event', handleScenarioEvent);
    };
  }, [loadBackendData]);

  // Socket.io integration — smoothly syncs real backend tallies directly without artificial pre-spikes
  useResultsSocket((data) => {
    loadBackendData();
    if (data?.lga_name) {
      setRecentlyUpdatedLga(data.lga_name);
      if (lgaTimerRef.current) clearTimeout(lgaTimerRef.current);
      lgaTimerRef.current = setTimeout(() => setRecentlyUpdatedLga(null), 3500);
    }
    if (data?.ward_name) {
      setRecentlyUpdatedWard(data.ward_name);
      if (wardTimerRef.current) clearTimeout(wardTimerRef.current);
      wardTimerRef.current = setTimeout(() => setRecentlyUpdatedWard(null), 3500);
    }

    if (data?.polling_unit_id || data?.pu_name) {
      const puIdent = data.pu_name || data.polling_unit_id;
      setRecentlyUpdatedPu(puIdent);
      if (data.votes_count) setLatestVoteCount(data.votes_count);
      if (puTimerRef.current) clearTimeout(puTimerRef.current);
      puTimerRef.current = setTimeout(() => setRecentlyUpdatedPu(null), 4000);

      const now = new Date();
      const timeStr = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
      const rawNum = data.polling_unit_id ? data.polling_unit_id.replace('pu_', '') : '001';
      const puNum = rawNum.padStart(4, '0');
      const puLabel = data.pu_name ? data.pu_name : `PU-${puNum}`;
      const wardLabel = data.ward_name ? data.ward_name : `Ward ${(parseInt(rawNum, 10) % 12) + 1}`;
      const lgaLabel = data.lga_name || 'Abia North';
      const votesText = data.votes_count ? ` • ${data.votes_count.toLocaleString()} votes` : '';

      setSimState((prev) => ({
        ...prev,
        activityFeed: [
          {
            id: `act_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
            time: timeStr,
            type: 'result_submitted',
            title: `New result submitted${votesText}`,
            location: `${puLabel} • ${wardLabel} • ${lgaLabel}`,
            lga: lgaLabel,
            severity: 'success',
          },
          ...prev.activityFeed.slice(0, 7),
        ],
      }));
    }
  });

  // Handlers
  function handleSelectLga(lgaId: string | null) {
    setSimState((prev) => ({ ...prev, selectedLga: lgaId }));
  }

  function handleDrillDown(level: 'lga' | 'ward' | 'pu', id: string, name?: string) {
    if (level === 'pu') {
      setIsEvidenceModalOpen(true);
    } else if (level === 'lga') {
      const lgaName = name || id.replace('lga_', '');
      router.push(`/dashboard/results?lga=${encodeURIComponent(lgaName)}`);
    } else {
      router.push(`/dashboard/results?level=${level}&id=${id}`);
    }
  }

  function handleActivityClick(event: ActivityEvent) {
    if (event.type === 'reconciliation_flag' || event.type === 'result_submitted') {
      setIsEvidenceModalOpen(true);
    }
  }

  function handleIncidentClick(incident: IncidentItem) {
    if (incident.puId || incident.wardId) {
      setSelectedEvidence({
        ...SAMPLE_EVIDENCE,
        puId: incident.puId || SAMPLE_EVIDENCE.puId,
        lgaName: incident.lga,
      });
      setIsEvidenceModalOpen(true);
    } else {
      router.push('/dashboard/incidents');
    }
  }

  function handleViewAllResults() {
    router.push('/dashboard/results');
  }

  function handleKpiClick(type: string) {
    if (type === 'incidents') {
      router.push('/dashboard/incidents');
    } else if (type === 'completeness' || type === 'votes') {
      router.push('/dashboard/results');
    } else if (type === 'pollingUnits') {
      setIsEvidenceModalOpen(true);
    } else if (type === 'risk') {
      router.push('/dashboard/analytics');
    }
  }

  return (
    <div className="flex flex-col gap-8 sm:gap-10 max-w-[1920px] mx-auto animate-command-fade w-full min-w-0">
      {/* ── ROW 0: Hero Command Directive (Sentinel & MyPortal Hero) ── */}
      <MissionBrief state={simState} />

      {/* ── ROW 1: 5-Card SOC Metric Strip ── */}
      <OperationalStatusStrip state={simState} onKpiClick={handleKpiClick} />

      {/* ── ROW 2: Command & Control Deck (Map + Live Feed + Tactical Advisory) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-6 items-stretch">
        {/* Geo Intel Map — dominant 6 cols */}
        <div
          className="lg:col-span-6 command-card rounded-2xl overflow-hidden h-[610px] flex flex-col shadow-xl"
          style={{ padding: '24px 28px', boxSizing: 'border-box' }}
        >
          <LiveMap
            selectedLga={simState.selectedLga}
            onSelectLga={handleSelectLga}
            onDrillDown={handleDrillDown}
            lgas={simState.lgas}
            recentlyUpdatedLga={recentlyUpdatedLga}
            recentlyUpdatedWard={recentlyUpdatedWard}
            recentlyUpdatedPu={recentlyUpdatedPu}
            latestVoteCount={latestVoteCount}
            activityEvents={simState.activityFeed}
            kpis={simState.kpis}
          />
        </div>

        {/* Live Operations Feed — 3 cols */}
        <div
          className="lg:col-span-3 command-card rounded-2xl overflow-hidden h-[610px] flex flex-col shadow-xl"
          style={{ padding: '24px 28px', boxSizing: 'border-box' }}
        >
          <LiveOperationsFeed
            events={simState.activityFeed}
            onViewAll={handleViewAllResults}
            onEventClick={handleActivityClick}
          />
        </div>

        {/* Tactical Intel Advisory — 3 cols */}
        <div
          className="lg:col-span-3 command-card rounded-2xl overflow-hidden h-[610px] flex flex-col shadow-xl"
          style={{ padding: '24px 28px', boxSizing: 'border-box' }}
        >
          <QuickInsights
            insights={simState.quickInsights}
            onItemClick={(item) => {
              const matched = simState.lgas.find((l) =>
                item.lga.toLowerCase().includes(l.name.toLowerCase())
              );
              handleSelectLga(matched ? matched.id : null);
            }}
            onViewDetailedReport={() => router.push('/dashboard/analytics')}
            onViewSentimentReader={() => router.push('/dashboard/campaign')}
          />
        </div>
      </div>

      {/* ── ROW 3: Incident Management Table ── */}
      <div
        className="command-card rounded-2xl min-h-[340px]"
        style={{ padding: '24px 28px' }}
      >
        <RecentIncidents
          incidents={simState.incidents}
          onIncidentClick={handleIncidentClick}
          onViewAll={() => router.push('/dashboard/incidents')}
        />
      </div>

      {/* ── ROW 4: Active User Sessions & Access Control (Screenshot 1: Bottom Row) ── */}
      <ActiveUserSessions />

      {/* ── ROW 5: Security Trends & Infrastructure Analytics (Screenshot 2) ── */}
      <SecurityTrendsDeck />

      {/* ── ROW 6: Collation & Ward Performance Decks ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
        {/* Vote Distribution */}
        <div
          className="command-card rounded-2xl flex flex-col justify-between min-h-[380px]"
          style={{ padding: '24px 28px' }}
        >
          <ResultsOverview
            candidates={simState.candidates}
            totalVotes={simState.candidates.reduce((acc, c) => acc + c.votes, 0)}
            onViewResults={handleViewAllResults}
          />
        </div>

        {/* LGA Node Collation Table */}
        <div
          className="command-card rounded-2xl flex flex-col justify-between min-h-[380px]"
          style={{ padding: '24px 28px' }}
        >
          <LgaPerformance
            lgas={simState.lgas}
            recentlyUpdatedLga={recentlyUpdatedLga}
            onSelectLga={handleSelectLga}
            onViewAll={handleViewAllResults}
          />
        </div>

        {/* Submission Velocity Table */}
        <div
          className="md:col-span-2 lg:col-span-1 command-card rounded-2xl flex flex-col justify-between min-h-[380px]"
          style={{ padding: '24px 28px' }}
        >
          <TopWards
            wards={simState.topWards}
            recentlyUpdatedWard={recentlyUpdatedWard}
            onSelectWard={(wId) => router.push(`/dashboard/results?ward=${wId}`)}
            onViewAll={handleViewAllResults}
          />
        </div>
      </div>

      {/* ── Result Evidence & Cryptographic Verification Modal ── */}
      <ResultEvidenceModal
        isOpen={isEvidenceModalOpen}
        onClose={() => setIsEvidenceModalOpen(false)}
        evidence={selectedEvidence}
      />

      {/* ── Scenario Simulator Modal ── */}
      <DemoControlsModal isOpen={isSimulatorOpen} onClose={() => setIsSimulatorOpen(false)} />
    </div>
  );
}
