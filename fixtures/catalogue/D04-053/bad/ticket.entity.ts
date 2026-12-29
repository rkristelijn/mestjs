// catalogue D04-053, bad form. INTENTIONAL (CWE-639): sequential public id.
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Order {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  total: number;
}
