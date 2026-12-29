// catalogue D08-055, bad form. INTENTIONAL (CWE-200): token column selectable and serialised.
import { Entity, Column } from 'typeorm';
@Entity()
export class Account {
  @Column()
  token: string;

  @Column()
  ssn: string;
}
