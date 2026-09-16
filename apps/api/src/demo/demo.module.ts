import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DemoController } from './demo.controller';
import { DemoService } from './demo.service';
import { SimulatorService } from './simulator.service';
import { SeedService } from './seed.service';
import { Party } from '../entities/party.entity';
import { Lga } from '../entities/lga.entity';
import { Ward } from '../entities/ward.entity';
import { PollingUnit } from '../entities/polling-unit.entity';
import { ResultRecord } from '../entities/result-record.entity';
import { ActivityMetric } from '../entities/activity-metric.entity';
import { EventsGateway } from '../events/events.gateway';

@Module({
  imports: [TypeOrmModule.forFeature([Party, Lga, Ward, PollingUnit, ResultRecord, ActivityMetric])],
  controllers: [DemoController],
  providers: [DemoService, SimulatorService, SeedService, EventsGateway],
})
export class DemoModule {}
