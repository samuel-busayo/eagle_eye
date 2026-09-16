import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ResultRecord } from '../entities/result-record.entity';
import { SimulatorService } from './simulator.service';
import { SeedService } from './seed.service';

@Injectable()
export class DemoService implements OnModuleInit {
  private readonly logger = new Logger(DemoService.name);

  constructor(
    @InjectRepository(ResultRecord) private resultRepo: Repository<ResultRecord>,
    private readonly simulatorService: SimulatorService,
    private readonly seedService: SeedService,
  ) {}

  /** Seed static data on startup, then start the live-feed simulator */
  async onModuleInit() {
    await this.seedService.seedStaticData();
    if (process.env.RESET_RESULTS_ON_STARTUP !== 'false') {
      await this.resultRepo.clear();
      this.logger.log('🧹 Fresh election simulation initialized — 0 ballots tallied in DB.');
    }
    this.simulatorService.start();
  }

  /** Clear results and restart the simulator */
  async reset() {
    await this.resultRepo.clear();
    this.simulatorService.restart();
    this.logger.log('🔄 Demo reset — all ballot records cleared. Simulator restarted from 0.');
    return { message: 'Demo reset. Simulator restarting from 0 ballots.' };
  }

  /** Pause the live-feed simulator */
  pause() {
    this.simulatorService.pause();
    return { message: 'Simulator paused.' };
  }

  /** Resume the live-feed simulator */
  resume() {
    this.simulatorService.resume();
    return { message: 'Simulator resumed.' };
  }
}
