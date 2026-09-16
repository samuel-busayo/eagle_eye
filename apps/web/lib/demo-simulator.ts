import {
  INITIAL_KPIS,
  INITIAL_LGAS,
  INITIAL_TOP_WARDS,
  INITIAL_CANDIDATES,
  INITIAL_ACTIVITY_FEED,
  INITIAL_QUICK_INSIGHTS,
  INITIAL_INCIDENTS,
  INITIAL_CAMPAIGN_PERFORMANCE,
  LgaPerformanceItem,
  WardReportingItem,
  CandidateResult,
  ActivityEvent,
  QuickInsightItem,
  IncidentItem,
} from './mock-data';

export type DemoEventType =
  | 'RESULT_RECEIVED'
  | 'RESULT_VERIFIED'
  | 'REPORT_DELAYED'
  | 'INCIDENT_CREATED'
  | 'RECONCILIATION_FLAG'
  | 'WARD_RESOLVED';

export interface CommandCentreState {
  kpis: typeof INITIAL_KPIS;
  lgas: LgaPerformanceItem[];
  topWards: WardReportingItem[];
  candidates: CandidateResult[];
  activityFeed: ActivityEvent[];
  quickInsights: QuickInsightItem[];
  incidents: IncidentItem[];
  campaign: typeof INITIAL_CAMPAIGN_PERFORMANCE;
  selectedLga: string | null;
  highlightedIncidentId: string | null;
  lastSimulatedEvent: string | null;
}

type Listener = (state: CommandCentreState) => void;

class DemoSimulatorStore {
  private state: CommandCentreState;
  private listeners: Set<Listener> = new Set();

  constructor() {
    this.state = {
      kpis: { ...INITIAL_KPIS },
      lgas: [...INITIAL_LGAS],
      topWards: [...INITIAL_TOP_WARDS],
      candidates: [...INITIAL_CANDIDATES],
      activityFeed: [...INITIAL_ACTIVITY_FEED],
      quickInsights: [...INITIAL_QUICK_INSIGHTS],
      incidents: [...INITIAL_INCIDENTS],
      campaign: { ...INITIAL_CAMPAIGN_PERFORMANCE },
      selectedLga: null,
      highlightedIncidentId: null,
      lastSimulatedEvent: null,
    };
  }

  public getState(): CommandCentreState {
    return this.state;
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    const cloned = { ...this.state };
    this.listeners.forEach((l) => l(cloned));
  }

  public setSelectedLga(lgaId: string | null) {
    this.state.selectedLga = lgaId;
    this.notify();
  }

  public setHighlightedIncident(id: string | null) {
    this.state.highlightedIncidentId = id;
    this.notify();
  }

  public addActivityEvent(event: ActivityEvent) {
    this.state = {
      ...this.state,
      activityFeed: [event, ...this.state.activityFeed.slice(0, 7)],
    };
    this.notify();
  }

  public triggerEvent(type: DemoEventType) {
    const now = new Date();
    const timeStr = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;

    switch (type) {
      case 'RESULT_RECEIVED': {
        // Increment PU count, votes, and add to feed
        const newFeedItem: ActivityEvent = {
          id: `act_${Date.now()}`,
          time: timeStr,
          type: 'result_submitted',
          title: 'New result submitted',
          location: 'PU-0312 • Ward 4 • Bende',
          lga: 'Bende',
          severity: 'success',
        };

        const updatedReporting = Math.min(546, this.state.kpis.pollingUnits.reportingCount + 1);
        const updatedPct = Number(((updatedReporting / 546) * 100).toFixed(1));

        this.state = {
          ...this.state,
          kpis: {
            ...this.state.kpis,
            pollingUnits: {
              ...this.state.kpis.pollingUnits,
              reportingCount: updatedReporting,
              subtitle: `${updatedReporting} reporting`,
            },
            completeness: {
              ...this.state.kpis.completeness,
              pct: updatedPct,
              subtitle: `+${(updatedPct - 85.1).toFixed(1)}% since last hour`,
            },
          },
          candidates: this.state.candidates.map((c, i) =>
            i === 0 ? { ...c, votes: c.votes + 128 } : i === 1 ? { ...c, votes: c.votes + 94 } : c
          ),
          activityFeed: [newFeedItem, ...this.state.activityFeed.slice(0, 7)],
          lastSimulatedEvent: 'Result PU-0312 submitted in Bende LGA',
        };
        break;
      }

      case 'RECONCILIATION_FLAG': {
        const newFeedItem: ActivityEvent = {
          id: `act_${Date.now()}`,
          time: timeStr,
          type: 'reconciliation_flag',
          title: 'Reconciliation flag raised',
          location: 'Ward 7 • Ohafia',
          lga: 'Ohafia',
          severity: 'warning',
        };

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

        this.state = {
          ...this.state,
          kpis: {
            ...this.state.kpis,
            activeIncidents: {
              ...this.state.kpis.activeIncidents,
              count: this.state.kpis.activeIncidents.count + 1,
              critical: this.state.kpis.activeIncidents.critical + 1,
              subtitle: `${this.state.kpis.activeIncidents.critical + 1} critical • 11 warnings`,
            },
          },
          activityFeed: [newFeedItem, ...this.state.activityFeed.slice(0, 7)],
          incidents: [newIncident, ...this.state.incidents],
          selectedLga: 'lga_ohafia',
          highlightedIncidentId: newIncident.id,
          lastSimulatedEvent: 'Reconciliation flag raised in Ward 7 Ohafia',
        };
        break;
      }

      case 'RESULT_VERIFIED': {
        const newFeedItem: ActivityEvent = {
          id: `act_${Date.now()}`,
          time: timeStr,
          type: 'result_verified',
          title: 'Result verified',
          location: 'PU-0234 • Ward 7 • Ohafia',
          lga: 'Ohafia',
          severity: 'info',
        };

        this.state = {
          ...this.state,
          activityFeed: [newFeedItem, ...this.state.activityFeed.slice(0, 7)],
          lastSimulatedEvent: 'PU-0234 result verified by Document AI and Director',
        };
        break;
      }

      case 'INCIDENT_CREATED': {
        const newFeedItem: ActivityEvent = {
          id: `act_${Date.now()}`,
          time: timeStr,
          type: 'incident_created',
          title: 'Incident created',
          location: 'Delayed submission • Ward 2 • Umunneochi',
          lga: 'Umunneochi',
          severity: 'critical',
        };

        this.state = {
          ...this.state,
          kpis: {
            ...this.state.kpis,
            activeIncidents: {
              ...this.state.kpis.activeIncidents,
              count: this.state.kpis.activeIncidents.count + 1,
              warnings: this.state.kpis.activeIncidents.warnings + 1,
            },
          },
          activityFeed: [newFeedItem, ...this.state.activityFeed.slice(0, 7)],
          lastSimulatedEvent: 'New incident reported in Ward 2 Umunneochi',
        };
        break;
      }

      case 'WARD_RESOLVED': {
        this.state = {
          ...this.state,
          kpis: {
            ...this.state.kpis,
            wards: {
              ...this.state.kpis.wards,
              issuesCount: Math.max(0, this.state.kpis.wards.issuesCount - 1),
              subtitle: `${Math.max(0, this.state.kpis.wards.issuesCount - 1)} with issues`,
            },
          },
          lastSimulatedEvent: 'Ward discrepancy resolved and reconciled',
        };
        break;
      }

      default:
        break;
    }

    this.notify();
  }

  public reset() {
    this.state = {
      kpis: { ...INITIAL_KPIS },
      lgas: [...INITIAL_LGAS],
      topWards: [...INITIAL_TOP_WARDS],
      candidates: [...INITIAL_CANDIDATES],
      activityFeed: [...INITIAL_ACTIVITY_FEED],
      quickInsights: [...INITIAL_QUICK_INSIGHTS],
      incidents: [...INITIAL_INCIDENTS],
      campaign: { ...INITIAL_CAMPAIGN_PERFORMANCE },
      selectedLga: null,
      highlightedIncidentId: null,
      lastSimulatedEvent: 'Command Centre state reset to baseline',
    };
    this.notify();
  }
}

export const demoSimulator = new DemoSimulatorStore();
