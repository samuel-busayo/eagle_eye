import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Party } from '../entities/party.entity';
import { Lga } from '../entities/lga.entity';
import { Ward } from '../entities/ward.entity';
import { PollingUnit } from '../entities/polling-unit.entity';
import { ResultRecord } from '../entities/result-record.entity';
import { ActivityMetric } from '../entities/activity-metric.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(Party) private partyRepo: Repository<Party>,
    @InjectRepository(Lga) private lgaRepo: Repository<Lga>,
    @InjectRepository(Ward) private wardRepo: Repository<Ward>,
    @InjectRepository(PollingUnit) private puRepo: Repository<PollingUnit>,
    @InjectRepository(ResultRecord) private resultRepo: Repository<ResultRecord>,
    @InjectRepository(ActivityMetric) private activityRepo: Repository<ActivityMetric>,
  ) {}

  // ─── Summary ─────────────────────────────────────────────────────────────────

  async getSummary(level: 'district' | 'lga' | 'ward', id?: string) {
    const parties = await this.partyRepo.find();

    // Determine which PUs are in scope
    let scopeName = 'All District';
    let puIds: string[] = [];

    if (level === 'district' || !id) {
      const allPUs = await this.puRepo.find();
      puIds = allPUs.map((p) => p.id);
      scopeName = 'Abia South District';
    } else if (level === 'lga') {
      const lga = await this.lgaRepo.findOne({ where: { id } });
      scopeName = lga?.name ?? id;
      const wards = await this.wardRepo.find({ where: { lga_id: id } });
      const wardIds = wards.map((w) => w.id);
      if (wardIds.length > 0) {
        const pus = await this.puRepo.createQueryBuilder('pu')
          .where('pu.ward_id IN (:...wardIds)', { wardIds })
          .getMany();
        puIds = pus.map((p) => p.id);
      }
    } else if (level === 'ward') {
      const ward = await this.wardRepo.findOne({ where: { id } });
      scopeName = ward?.name ?? id;
      const pus = await this.puRepo.find({ where: { ward_id: id } });
      puIds = pus.map((p) => p.id);
    }

    const totalPUs = puIds.length;

    if (totalPUs === 0) {
      return this.emptyResponse(level, id, scopeName, parties);
    }

    // Get results for this scope
    const results = puIds.length > 0
      ? await this.resultRepo.createQueryBuilder('r')
          .where('r.polling_unit_id IN (:...puIds)', { puIds })
          .getMany()
      : [];

    // Reporting PUs = PUs that have at least one result record
    const reportingPuIds = new Set(results.map((r) => r.polling_unit_id));
    const reportingPUs = reportingPuIds.size;
    const reportingPct = totalPUs > 0 ? Math.round((reportingPUs / totalPUs) * 100) : 0;

    // Aggregate votes per party
    const tallyMap = new Map<string, number>();
    parties.forEach((p) => tallyMap.set(p.id, 0));
    results.forEach((r) => {
      tallyMap.set(r.party_id, (tallyMap.get(r.party_id) ?? 0) + r.votes);
    });

    const totalVotes = Array.from(tallyMap.values()).reduce((a, b) => a + b, 0);

    const tallies = parties
      .map((party) => ({
        party,
        votes: tallyMap.get(party.id) ?? 0,
        percentage: totalVotes > 0
          ? Math.round(((tallyMap.get(party.id) ?? 0) / totalVotes) * 1000) / 10
          : 0,
      }))
      .sort((a, b) => b.votes - a.votes);

    const leadingParty = tallies[0]?.votes > 0 ? tallies[0].party : null;
    const narrative = this.buildNarrative(tallies, reportingPct, level, scopeName);

    return {
      level,
      id: id ?? null,
      name: scopeName,
      totalVotes,
      totalPUs,
      reportingPUs,
      reportingPct,
      tallies,
      leadingParty,
      narrative,
    };
  }

  // ─── Wards ────────────────────────────────────────────────────────────────────

  async getWards(lgaId?: string) {
    const lga = lgaId ? await this.lgaRepo.findOne({ where: { id: lgaId } }) : null;
    const wards = lgaId
      ? await this.wardRepo.find({ where: { lga_id: lgaId } })
      : await this.wardRepo.find();

    const parties = await this.partyRepo.find();
    const lgas = await this.lgaRepo.find();
    const lgaMap = new Map(lgas.map((l) => [l.id, l]));

    const wardRows = await Promise.all(
      wards.map(async (ward) => {
        const pus = await this.puRepo.find({ where: { ward_id: ward.id } });
        const puIds = pus.map((p) => p.id);
        const totalPUs = puIds.length;

        if (totalPUs === 0) {
          return {
            ward,
            lga: lgaMap.get(ward.lga_id) ?? null,
            leadingParty: null,
            margin: 0,
            totalPUs,
            reportingPUs: 0,
            reportingPct: 0,
            totalVotes: 0,
          };
        }

        const results = await this.resultRepo.createQueryBuilder('r')
          .where('r.polling_unit_id IN (:...puIds)', { puIds })
          .getMany();

        const reportingPuIds = new Set(results.map((r) => r.polling_unit_id));
        const reportingPUs = reportingPuIds.size;
        const reportingPct = Math.round((reportingPUs / totalPUs) * 100);

        const tallyMap = new Map<string, number>();
        parties.forEach((p) => tallyMap.set(p.id, 0));
        results.forEach((r) => {
          tallyMap.set(r.party_id, (tallyMap.get(r.party_id) ?? 0) + r.votes);
        });

        const totalVotes = Array.from(tallyMap.values()).reduce((a, b) => a + b, 0);
        const sorted = parties
          .map((p) => ({ party: p, votes: tallyMap.get(p.id) ?? 0 }))
          .sort((a, b) => b.votes - a.votes);

        return {
          ward,
          lga: lgaMap.get(ward.lga_id) ?? null,
          leadingParty: sorted[0]?.votes > 0 ? sorted[0].party : null,
          margin: sorted.length >= 2 ? sorted[0].votes - sorted[1].votes : sorted[0]?.votes ?? 0,
          totalPUs,
          reportingPUs,
          reportingPct,
          totalVotes,
        };
      }),
    );

    return { lga, wards: wardRows.sort((a, b) => b.reportingPct - a.reportingPct) };
  }

  // ─── Activity ─────────────────────────────────────────────────────────────────

  async getActivity(lgaId?: string) {
    const lga = lgaId ? await this.lgaRepo.findOne({ where: { id: lgaId } }) : null;
    const wards = lgaId
      ? await this.wardRepo.find({ where: { lga_id: lgaId } })
      : await this.wardRepo.find();

    const activities = await Promise.all(
      wards.map(async (ward) => {
        const metric = await this.activityRepo.findOne({ where: { ward_id: ward.id } });
        return { ward, metric };
      }),
    );

    return { lga, activities: activities.filter((a) => a.metric !== null) };
  }

  // ─── Helpers ──────────────────────────────────────────────────────────────────

  private emptyResponse(level: string, id: string | undefined, name: string, parties: Party[]) {
    return {
      level,
      id: id ?? null,
      name,
      totalVotes: 0,
      totalPUs: 0,
      reportingPUs: 0,
      reportingPct: 0,
      tallies: parties.map((p) => ({ party: p, votes: 0, percentage: 0 })),
      leadingParty: null,
      narrative: 'No results have been reported yet.',
    };
  }

  private buildNarrative(
    tallies: Array<{ party: Party; votes: number; percentage: number }>,
    reportingPct: number,
    level: string,
    scopeName: string,
  ): string {
    if (tallies[0]?.votes === 0) {
      return 'No results have been reported yet. The live feed will begin populating results shortly.';
    }

    const leader = tallies[0];
    const second = tallies[1];
    const alert = reportingPct < 25 ? ' Results are still early — interpret with caution.' : '';

    if (second && second.votes > 0) {
      return (
        `With ${reportingPct}% of polling units reporting in ${scopeName}, ` +
        `${leader.party.short_code} leads with ${leader.percentage}% ` +
        `to ${second.party.short_code}'s ${second.percentage}%.` +
        alert
      );
    }

    return (
      `With ${reportingPct}% of polling units reporting in ${scopeName}, ` +
      `${leader.party.short_code} is currently leading with ${leader.votes.toLocaleString()} votes.` +
      alert
    );
  }
}
