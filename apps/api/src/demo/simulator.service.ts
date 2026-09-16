import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ResultRecord } from '../entities/result-record.entity';
import { EventsGateway } from '../events/events.gateway';
import { SeedService } from './seed.service';
import type { ResultRecord as ResultRecordType } from '@eagle-eye/shared-types';

@Injectable()
export class SimulatorService {
  private readonly logger = new Logger(SimulatorService.name);
  private timer: NodeJS.Timeout | null = null;
  private queue: ResultRecordType[][] = []; // batches grouped by PU

  private puMetadata = new Map<string, { name: string; wardName: string; lgaName: string }>();

  constructor(
    @InjectRepository(ResultRecord) private resultRepo: Repository<ResultRecord>,
    private readonly eventsGateway: EventsGateway,
    private readonly seedService: SeedService,
  ) {}

  start() {
    this.puMetadata = this.seedService.getPuMetadataMap();
    this.buildQueue();
    if (
      process.env.SIMULATOR_PAUSED === 'true' ||
      process.env.SIMULATOR_ENABLED === 'false' ||
      parseInt(process.env.SIMULATOR_INTERVAL_MS ?? '3000', 10) <= 0
    ) {
      this.logger.log(`⏸️ Simulator initialized in paused state — ${this.queue.length} PU batches queued`);
      return;
    }
    this.scheduleNext();
    this.logger.log(`🎬 Live-feed simulator started — ${this.queue.length} PU batches queued`);
  }

  restart() {
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
    this.puMetadata = this.seedService.getPuMetadataMap();
    this.buildQueue();
    if (
      process.env.SIMULATOR_PAUSED === 'true' ||
      process.env.SIMULATOR_ENABLED === 'false' ||
      parseInt(process.env.SIMULATOR_INTERVAL_MS ?? '3000', 10) <= 0
    ) {
      this.logger.log(`⏸️ Simulator restarted in paused state — ${this.queue.length} PU batches queued`);
      return;
    }
    this.scheduleNext();
    this.logger.log(`🔄 Simulator restarted — ${this.queue.length} PU batches queued`);
  }

  pause() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.logger.log('⏸️ Simulator paused.');
  }

  resume() {
    if (this.timer) return;
    this.scheduleNext();
    this.logger.log('▶️ Simulator resumed.');
  }

  private buildQueue() {
    const allResults = this.seedService.getResultsFixture();

    // Group by polling_unit_id
    const byPU = new Map<string, ResultRecordType[]>();
    allResults.forEach((r) => {
      if (!byPU.has(r.polling_unit_id)) byPU.set(r.polling_unit_id, []);
      byPU.get(r.polling_unit_id)!.push(r);
    });

    // Shuffle the PU order (deterministic-ish but not sorted by ID)
    const batches = Array.from(byPU.values());
    for (let i = batches.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [batches[i], batches[j]] = [batches[j], batches[i]];
    }

    this.queue = batches;
  }

  private scheduleNext() {
    if (this.queue.length === 0) {
      this.logger.log('✅ Simulator complete — all result records inserted.');
      return;
    }

    if (
      process.env.SIMULATOR_PAUSED === 'true' ||
      process.env.SIMULATOR_ENABLED === 'false'
    ) {
      this.logger.log('⏸️ Simulator is paused via configuration.');
      return;
    }

    const intervalMs = parseInt(process.env.SIMULATOR_INTERVAL_MS ?? '3000', 10);
    if (intervalMs <= 0) {
      this.logger.log('⏸️ Simulator paused (SIMULATOR_INTERVAL_MS <= 0).');
      return;
    }

    // Add slight jitter (±20%) so it doesn't feel mechanical
    const jitter = intervalMs * 0.2 * (Math.random() * 2 - 1);
    const delay = Math.max(500, intervalMs + jitter);

    this.timer = setTimeout(() => this.insertNextBatch(), delay);
  }

  private async insertNextBatch() {
    if (this.queue.length === 0) return;

    const batch = this.queue.shift()!;
    if (batch.length === 0) {
      this.scheduleNext();
      return;
    }

    try {
      await this.resultRepo.upsert(
        batch.map((r) => ({
          ...r,
          reported_at: new Date(r.reported_at),
        })),
        ['id'],
      );

      // Get the ward/lga context for the event payload
      const puId = batch[0].polling_unit_id;
      const meta = this.puMetadata.get(puId);
      const batchVotes = batch.reduce((sum, r) => sum + r.votes, 0);

      this.eventsGateway.emitResultUpdate({
        polling_unit_id: puId,
        ward_id: meta?.wardName ?? '',
        lga_id: meta?.lgaName ?? '',
        pu_name: meta?.name ?? `PU-${puId.replace('pu_', '')}`,
        ward_name: meta?.wardName ?? 'Ward',
        lga_name: meta?.lgaName ?? 'Abia North',
        votes_count: batchVotes,
      } as any);

      this.logger.debug(`Inserted PU batch: ${puId} (${batch.length} records, ${this.queue.length} remaining)`);
    } catch (err) {
      this.logger.error(`Failed to insert batch: ${err}`);
    }

    this.scheduleNext();
  }
}
