import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('parties')
export class Party {
  @PrimaryColumn()
  id: string;

  @Column()
  name: string;

  @Column()
  short_code: string;

  @Column()
  color_hex: string;
}
