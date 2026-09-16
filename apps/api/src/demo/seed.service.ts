import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';
import * as path from 'path';
import { Party } from '../entities/party.entity';
import { Lga } from '../entities/lga.entity';
import { Ward } from '../entities/ward.entity';
import { PollingUnit } from '../entities/polling-unit.entity';
import { ActivityMetric } from '../entities/activity-metric.entity';
import type { SeedFixture } from '@eagle-eye/shared-types';

@Injectable()
export class SeedService {
  constructor(
    @InjectRepository(Party) private partyRepo: Repository<Party>,
    @InjectRepository(Lga) private lgaRepo: Repository<Lga>,
    @InjectRepository(Ward) private wardRepo: Repository<Ward>,
    @InjectRepository(PollingUnit) private puRepo: Repository<PollingUnit>,
    @InjectRepository(ActivityMetric) private activityRepo: Repository<ActivityMetric>,
  ) {}

  private loadFixture(): SeedFixture {
    // Try project-local path first, then relative
    const candidates = [
      path.join(__dirname, '../../../../packages/seed-data/data/seed.json'),
      path.join(process.cwd(), 'packages/seed-data/data/seed.json'),
    ];
    for (const p of candidates) {
      if (fs.existsSync(p)) return JSON.parse(fs.readFileSync(p, 'utf-8'));
    }
    throw new Error(
      'seed.json not found. Run: cd packages/seed-data && npx ts-node src/generate.ts',
    );
  }

  async seedStaticData() {
    const fixture = this.loadFixture();

    // Upsert so re-runs are idempotent
    await this.partyRepo.upsert(fixture.parties, ['id']);
    await this.lgaRepo.upsert(fixture.lgas, ['id']);
    await this.wardRepo.upsert(fixture.wards, ['id']);
    await this.puRepo.upsert(fixture.pollingUnits, ['id']);
    await this.activityRepo.upsert(fixture.activityMetrics, ['id']);

    console.log(
      `✅ Static seed data loaded: ${fixture.parties.length} parties, ` +
      `${fixture.lgas.length} LGAs, ${fixture.wards.length} wards, ` +
      `${fixture.pollingUnits.length} PUs, ${fixture.activityMetrics.length} activity rows`,
    );
  }

  getResultsFixture() {
    return this.loadFixture().resultRecords;
  }

  getPuMetadataMap(): Map<string, { name: string; wardName: string; lgaName: string }> {
    const fixture = this.loadFixture();
    const lgaMap = new Map(fixture.lgas.map((l) => [l.id, l.name]));
    const wardMap = new Map(
      fixture.wards.map((w) => [w.id, { name: w.name, lgaName: lgaMap.get(w.lga_id) || 'Abia North' }]),
    );
    const puMap = new Map<string, { name: string; wardName: string; lgaName: string }>();
    fixture.pollingUnits.forEach((p) => {
      const wardInfo = wardMap.get(p.ward_id);
      puMap.set(p.id, {
        name: p.name,
        wardName: wardInfo?.name || 'Ward',
        lgaName: wardInfo?.lgaName || 'Abia North',
      });
    });
    return puMap;
  }
}
