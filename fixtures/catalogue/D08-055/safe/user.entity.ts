// catalogue D08-055, safe form: secret columns excluded and not selected.
import { Entity, Column } from 'typeorm';
import { Exclude } from 'class-transformer';
@Entity()
export class User {
  @Column() email: string;
  @Exclude() @Column({ select: false }) passwordHash: string;
  @Exclude() @Column({ select: false }) apiKey: string;
}
