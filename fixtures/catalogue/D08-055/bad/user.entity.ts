// catalogue D08-055, bad form. INTENTIONAL (CWE-200): secret columns not excluded.
import { Entity, Column } from 'typeorm';
@Entity()
export class User {
  @Column() email: string;
  @Column() passwordHash: string;
  @Column() apiKey: string;
}
