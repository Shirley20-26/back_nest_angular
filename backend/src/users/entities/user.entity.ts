import {
  Column,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
  Relation,
} from 'typeorm';
import { Persona } from '../../persona/entities/persona.entity.js';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar' })
  email: string;

  // Se guarda encriptado con bcryptjs, nunca en texto plano
  @Column({ type: 'varchar' })
  password: string;

  // Relación 1 a 1 (lado inverso): un usuario tiene una persona.
  // Relation<> evita el error de importación circular en proyectos ESM.
  @OneToOne(() => Persona, (persona) => persona.user, { cascade: true })
  persona: Relation<Persona>;
}
