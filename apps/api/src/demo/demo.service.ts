import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ResultRecord } from '../entities/result-record.entity';
import { SimulatorService } from './simulator.service';
import { SeedService } from './seed.service';

@Injectable()
export class DemoService implements OnModuleInit {
  constructor(
    @InjectRepository(ResultRecord) private resultRepo: Repository<ResultRecord>,
    private readonly simulatorService: SimulatorService,
    private readonly seedService: SeedService,
  ) {}

  /** Seed static data on startup, then start the live-feed simulator */
  async onModuleInit() {
    await this.seedService.seedStaticData();
    this.simulatorService.start();
  }

  /** Clear results and restart the simulator */
  async reset() {
    await this.resultRepo.clear();
    this.simulatorService.restart();
    return { message: 'Demo reset. Simulator restarting.' };
  }
}
