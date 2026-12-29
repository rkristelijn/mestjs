// catalogue D08-055, safe form: non-secret column names only.
import { Entity, Column } from 'typeorm';
@Entity()
export class Account {
  @Column()
  displayName: string;

  @Column()
  tokenCount: number;
}
