import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('result_records')
export class ResultRecord {
  @PrimaryColumn()
  id: string;

  @Column()
  polling_unit_id: string;

  @Column()
  party_id: string;

  @Column({ type: 'int' })
  votes: number;

  @Column({ type: 'timestamptz' })
  reported_at: Date;
}
