import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { Party } from '../entities/party.entity';
import { Lga } from '../entities/lga.entity';
import { Ward } from '../entities/ward.entity';
import { PollingUnit } from '../entities/polling-unit.entity';
import { ResultRecord } from '../entities/result-record.entity';
import { ActivityMetric } from '../entities/activity-metric.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Party, Lga, Ward, PollingUnit, ResultRecord, ActivityMetric])],
  controllers: [DashboardController],
  providers: [DashboardService],
  exports: [DashboardService],
})
export class DashboardModule {}
