import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('polling_units')
export class PollingUnit {
  @PrimaryColumn()
  id: string;

  @Column()
  ward_id: string;

  @Column()
  name: string;

  @Column({ type: 'int' })
  registered_voters: number;
}
