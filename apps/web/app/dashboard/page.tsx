'use client';
import { useState, useCallback, useEffect } from 'react';
import { fetchSummary, fetchWards, fetchActivity, resetDemo, DashboardLevel } from '@/lib/api';
import { useResultsSocket } from '@/hooks/useResultsSocket';
import VoteBarChart from '@/components/VoteBarChart';
import VoteSharePieChart from '@/components/VoteSharePieChart';
import WardTable from '@/components/WardTable';
import NarrativePanel from '@/components/NarrativePanel';
import ReportingIndicator from '@/components/ReportingIndicator';
import ActivityPanel from '@/components/ActivityPanel';
import WardMap from '@/components/WardMap';

type ViewState = {
  level: DashboardLevel;
  id?: string;
  name?: string;
};

export default function DashboardPage() {
  const [view, setView] = useState<ViewState>({ level: 'district' });
  const [summary, setSummary] = useState<any>(null);
  const [wards, setWards] = useState<any>(null);
  const [activity, setActivity] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'results' | 'campaign'>('results');
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [flashUpdate, setFlashUpdate] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const lgaId = view.level === 'lga' ? view.id : view.level === 'ward' ? undefined : undefined;
      const [s, w, a] = await Promise.all([
        fetchSummary(view.level, view.id),
        fetchWards(lgaId),
        fetchActivity(lgaId),
      ]);
      setSummary(s);
      setWards(w);
      setActivity(a);
      setLastUpdate(new Date());
    } catch (err) {
      console.error('Failed to load dashboard data', err);
    } finally {
      setLoading(false);
    }
  }, [view]);

  // Initial load + on view change
  useEffect(() => {
    setLoading(true);
    loadData();
  }, [loadData]);

  // Live feed — refetch on socket event + flash animation
  const handleSocketUpdate = useCallback(() => {
    loadData();
    setFlashUpdate(true);
    setTimeout(() => setFlashUpdate(false), 800);
  }, [loadData]);

  useResultsSocket(handleSocketUpdate);

  function drillDown(level: DashboardLevel, id: string, name: string) {
    setView({ level, id, name });
  }

  function drillUp() {
    if (view.level === 'ward') setView({ level: 'lga', id: undefined });
    else if (view.level === 'lga') setView({ level: 'district' });
  }

  const isLowReporting = summary && summary.reportingPct < 25;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      {/* ── Header row: Breadcrumb + Level filter + Reset ── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button
            onClick={() => setView({ level: 'district' })}
            style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              color: view.level === 'district' ? 'var(--color-gold)' : 'var(--color-text-muted)',
              fontWeight: 700, fontSize: '0.9rem',
            }}
          >
            Abia South District
          </button>
          {view.level !== 'district' && (
            <>
              <span style={{ color: 'var(--color-text-dim)' }}>/</span>
              <button
                onClick={drillUp}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                  color: view.level === 'lga' ? 'var(--color-gold)' : 'var(--color-text-muted)',
                  fontWeight: 600, fontSize: '0.9rem',
                }}
              >
                {view.name ?? view.id}
              </button>
            </>
          )}
          {flashUpdate && (
            <span className="badge badge-green animate-fade-in" style={{ marginLeft: '0.5rem' }}>
              ↑ Updated
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          {/* Level tabs */}
          <div className="tab-bar" style={{ fontSize: '0.78rem' }}>
            {(['district', 'lga', 'ward'] as DashboardLevel[]).map((l) => (
              <button
                key={l}
                className={`tab-btn ${view.level === l ? 'active' : ''}`}
                onClick={() => setView({ level: l })}
                style={{ textTransform: 'capitalize', minWidth: 64 }}
              >
                {l === 'district' ? 'District' : l.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            className="btn-ghost"
            style={{ fontSize: '0.75rem', padding: '0.4rem 0.875rem' }}
            onClick={async () => { setLoading(true); await resetDemo(); await loadData(); }}
          >
            ↺ Reset Demo
          </button>
        </div>
      </div>

      {/* ── Narrative + Reporting ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', alignItems: 'start' }}>
        <NarrativePanel summary={summary} loading={loading} />
        <ReportingIndicator summary={summary} loading={loading} />
      </div>

      {/* ── Tab: Results / Campaign ── */}
      <div className="tab-bar" style={{ maxWidth: 320 }}>
        <button className={`tab-btn ${activeTab === 'results' ? 'active' : ''}`} onClick={() => setActiveTab('results')}>
          📊 Live Results
        </button>
        <button className={`tab-btn ${activeTab === 'campaign' ? 'active' : ''}`} onClick={() => setActiveTab('campaign')}>
          🗓 Campaign
        </button>
      </div>

      {activeTab === 'results' ? (
        <>
          {/* ── Charts row ── */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '1.25rem',
          }}>
            <div className={`card ${isLowReporting ? 'low-reporting' : ''}`}>
              <p className="section-label" style={{ marginBottom: '1rem' }}>Vote Count by Party</p>
              <VoteBarChart summary={summary} loading={loading} />
            </div>
            <div className={`card ${isLowReporting ? 'low-reporting' : ''}`}>
              <p className="section-label" style={{ marginBottom: '1rem' }}>Vote Share</p>
              <VoteSharePieChart summary={summary} loading={loading} />
            </div>
          </div>

          {/* ── Map + Table row ── */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(340px, 1fr) minmax(340px, 1fr)',
            gap: '1.25rem',
          }}>
            <div className="card" style={{ minHeight: 420 }}>
              <p className="section-label" style={{ marginBottom: '1rem' }}>Ward Map</p>
              <WardMap wards={wards} onDrillDown={drillDown} />
            </div>
            <div className="card" style={{ minHeight: 420, overflow: 'auto' }}>
              <p className="section-label" style={{ marginBottom: '1rem' }}>Ward Rankings</p>
              <WardTable wards={wards} onDrillDown={drillDown} />
            </div>
          </div>
        </>
      ) : (
        <div className="card">
          <ActivityPanel activity={activity} loading={loading} />
        </div>
      )}

      {/* Last update timestamp */}
      {lastUpdate && (
        <div style={{ textAlign: 'right', fontSize: '0.7rem', color: 'var(--color-text-dim)', marginTop: '-0.5rem' }}>
          Last updated: {lastUpdate.toLocaleTimeString()}
        </div>
      )}
    </div>
  );
}
