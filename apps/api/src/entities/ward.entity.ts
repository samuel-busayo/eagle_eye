import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('wards')
export class Ward {
  @PrimaryColumn()
  id: string;

  @Column()
  lga_id: string;

  @Column()
  name: string;

  @Column({ type: 'varchar', length: 20 })
  baseline_classification: string; // 'strong' | 'competitive' | 'weak'
}
