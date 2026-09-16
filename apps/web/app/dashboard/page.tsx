'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { fetchSummary, fetchWards, fetchActivity } from '@/lib/api';
import { useResultsSocket } from '@/hooks/useResultsSocket';
import { demoSimulator, CommandCentreState } from '@/lib/demo-simulator';
import { MissionBrief } from '@/components/dashboard/MissionBrief';
import { OperationalStatusStrip } from '@/components/dashboard/OperationalStatusStrip';
import { LiveMap } from '@/components/dashboard/LiveMap';
import { LiveOperationsFeed } from '@/components/dashboard/LiveOperationsFeed';
import { QuickInsights } from '@/components/dashboard/QuickInsights';
import { ResultsOverview } from '@/components/dashboard/ResultsOverview';
import { LgaPerformance } from '@/components/dashboard/LgaPerformance';
import { TopWards } from '@/components/dashboard/TopWards';
import { RecentIncidents } from '@/components/dashboard/RecentIncidents';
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

  // Subscribe to the Demo Simulator store
  useEffect(() => {
    const unsubscribe = demoSimulator.subscribe((newState) => {
      setSimState(newState);
    });
    return () => unsubscribe();
  }, []);

  // Fetch from existing API backend to keep real backend integrated
  const loadBackendData = useCallback(async () => {
    try {
      const [summary] = await Promise.all([
        fetchSummary('district'),
        fetchWards(),
        fetchActivity(),
      ]);

      if (summary?.tallies?.length) {
        const updated = simState.candidates.map((cand) => {
          const match = summary.tallies.find(
            (t: any) => t.party?.short_code === cand.partyCode || t.party_code === cand.partyCode
          );
          return match ? { ...cand, votes: match.votes, percentage: match.percentage } : cand;
        });
        simState.candidates = updated;
      }
    } catch {
      // Graceful fallback to rich mock data if offline
    }
  }, [simState]);

  useEffect(() => {
    loadBackendData();
  }, [loadBackendData]);

  // Socket.io integration: on real socket event, trigger simulated update and refetch
  useResultsSocket(() => {
    demoSimulator.triggerEvent('RESULT_RECEIVED');
    loadBackendData();
  });

  // Handlers
  function handleSelectLga(lgaId: string | null) {
    demoSimulator.setSelectedLga(lgaId);
  }

  function handleDrillDown(level: 'lga' | 'ward' | 'pu', id: string) {
    if (level === 'pu') {
      setIsEvidenceModalOpen(true);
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
    <div className="space-y-4 md:space-y-5 lg:space-y-6 max-w-[1920px] mx-auto animate-command-fade pb-12 w-full min-w-0">
      {/* ── ROW 0: Hero Command Directive (Behance SOC Style) ── */}
      <MissionBrief
        state={simState}
        onSituationRoom={() => router.push('/dashboard/situation-room')}
        onGenerateReport={() => router.push('/dashboard/reports')}
        onRunSimulator={() => setIsSimulatorOpen(true)}
      />

      {/* ── ROW 1: 5-Card SOC Metric Strip ── */}
      <OperationalStatusStrip
        state={simState}
        onKpiClick={handleKpiClick}
      />

      {/* ── ROW 2: Command & Control Deck (Map + Feed + Insights) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-4.5">
        {/* Geo Intel Map — dominant 6 cols */}
        <div className="lg:col-span-6 command-card overflow-hidden min-h-[575px] lg:min-h-[615px]">
          <LiveMap
            selectedLga={simState.selectedLga}
            onSelectLga={handleSelectLga}
            onDrillDown={handleDrillDown}
          />
        </div>

        {/* Live Operations Feed — 3 cols */}
        <div className="lg:col-span-3 command-card p-5 sm:p-6 overflow-hidden flex flex-col justify-between min-h-[575px] lg:min-h-[615px]">
          <LiveOperationsFeed
            events={simState.activityFeed}
            onViewAll={handleViewAllResults}
            onEventClick={handleActivityClick}
          />
        </div>

        {/* Tactical Intel Advisory — 3 cols */}
        <div className="lg:col-span-3 command-card p-5 sm:p-6 overflow-hidden flex flex-col justify-between min-h-[575px] lg:min-h-[615px]">
          <QuickInsights
            insights={simState.quickInsights}
            onItemClick={(item) => {
              const matched = simState.lgas.find((l) =>
                item.lga.toLowerCase().includes(l.name.toLowerCase())
              );
              handleSelectLga(matched ? matched.id : null);
            }}
            onViewDetailedReport={() => router.push('/dashboard/analytics')}
          />
        </div>
      </div>

      {/* ── ROW 3: Analytics & Collation Deck (Responsive 3 Columns) ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-4.5">
        {/* Vote Distribution (Donut Chart & Breakdown) */}
        <div className="command-card p-5 sm:p-6 flex flex-col justify-between min-h-[400px]">
          <ResultsOverview
            candidates={simState.candidates}
            totalVotes={simState.candidates.reduce((acc, c) => acc + c.votes, 0)}
            onViewResults={handleViewAllResults}
          />
        </div>

        {/* LGA Node Collation Status Table */}
        <div className="command-card p-5 sm:p-6 flex flex-col justify-between min-h-[400px]">
          <LgaPerformance
            lgas={simState.lgas}
            onSelectLga={handleSelectLga}
            onViewAll={handleViewAllResults}
          />
        </div>

        {/* Submission Velocity Table */}
        <div className="md:col-span-2 lg:col-span-1 command-card p-5 sm:p-6 flex flex-col justify-between min-h-[400px]">
          <TopWards
            wards={simState.topWards}
            onSelectWard={(wId) => router.push(`/dashboard/results?ward=${wId}`)}
            onViewAll={handleViewAllResults}
          />
        </div>
      </div>

      {/* ── ROW 4: Incident Response & Operational Health (Responsive 3 Columns) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-4.5">
        {/* Incident Management Table — 12 cols on mobile/tablet, 5 cols on desktop */}
        <div className="lg:col-span-12 xl:col-span-5 command-card p-5 sm:p-6 flex flex-col justify-between min-h-[325px]">
          <RecentIncidents
            incidents={simState.incidents}
            onIncidentClick={handleIncidentClick}
            onViewAll={() => router.push('/dashboard/incidents')}
          />
        </div>

        {/* Operations Health Index — 6 cols on tablet, 4 cols on desktop */}
        <div className="lg:col-span-6 xl:col-span-4 command-card p-5 sm:p-6 flex flex-col justify-between min-h-[325px]">
          <CampaignPerformance
            data={simState.campaign}
            onViewAll={() => router.push('/dashboard/campaign')}
          />
        </div>

        {/* Eagle Eye Platform Callout — 6 cols on tablet, 3 cols on desktop */}
        <div className="lg:col-span-6 xl:col-span-3 command-card overflow-hidden min-h-[325px]">
          <EagleBannerCard
            onActionClick={() => router.push('/dashboard/situation-room')}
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
      <DemoControlsModal
        isOpen={isSimulatorOpen}
        onClose={() => setIsSimulatorOpen(false)}
      />
    </div>
  );
}
