import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('lgas')
export class Lga {
  @PrimaryColumn()
  id: string;

  @Column()
  name: string;
}
