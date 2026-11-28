import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { BaseEntity } from '../common/base.entity.js';
import { Pelicula } from '../peliculas/pelicula.entity.js';

@Entity('generos')
export class Genero extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'idGenero' })
  idGenero: number;

  @Column({ length: 80 })
  nombre: string;

  @Column({ type: 'text' })
  descripcion: string;

  @ManyToMany(() => Pelicula, (pelicula) => pelicula.generos)
  peliculas: Relation<Pelicula[]>;
}
