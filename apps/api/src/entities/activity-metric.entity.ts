import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('activity_metrics')
export class ActivityMetric {
  @PrimaryColumn()
  id: string;

  @Column()
  ward_id: string;

  @Column({ type: 'int' })
  events_conducted: number;

  @Column({ type: 'int' })
  volunteers_active: number;

  @Column({ type: 'int' })
  communities_reached: number;

  @Column({ type: 'float' })
  support_growth: number;
}
