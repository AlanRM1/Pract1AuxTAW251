import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { BaseEntity } from '../common/base.entity.js';
import { Funcion } from '../funciones/funcion.entity.js';

@Entity('salas')
export class Sala extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'idSala' })
  idSala: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ type: 'int' })
  capacidad: number;

  @Column({ length: 10 })
  tipo: string;

  @OneToMany(() => Funcion, (funcion) => funcion.sala)
  funciones: Relation<Funcion[]>;
}
