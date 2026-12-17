import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  Relation,
} from 'typeorm';
import { User } from '../../users/entities/user.entity.js';

@Entity()
export class Persona {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar' })
  nombres: string;

  @Column({ type: 'varchar' })
  apellidos: string;

  // Relación 1 a 1 (lado dueño): JoinColumn crea la columna userId en la tabla persona
  @OneToOne(() => User, (user) => user.persona)
  @JoinColumn()
  user: Relation<User>;
}
