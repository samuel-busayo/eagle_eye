import 'dotenv/config';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { DemoModule } from './demo/demo.module';
import { EventsGateway } from './events/events.gateway';
import { Party } from './entities/party.entity';
import { Lga } from './entities/lga.entity';
import { Ward } from './entities/ward.entity';
import { PollingUnit } from './entities/polling-unit.entity';
import { ResultRecord } from './entities/result-record.entity';
import { ActivityMetric } from './entities/activity-metric.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL ?? 'postgresql://eagle:eagle2027@localhost:5432/eagleeye',
      entities: [Party, Lga, Ward, PollingUnit, ResultRecord, ActivityMetric],
      synchronize: true, // fine for demo — creates tables automatically
      logging: false,
    }),
    AuthModule,
    DashboardModule,
    DemoModule,
  ],
  providers: [EventsGateway],
  exports: [EventsGateway],
})
export class AppModule {}
