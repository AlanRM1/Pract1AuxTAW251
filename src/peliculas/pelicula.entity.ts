import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { BaseEntity } from '../common/base.entity.js';
import { Funcion } from '../funciones/funcion.entity.js';
import { Genero } from '../generos/genero.entity.js';

@Entity('peliculas')
export class Pelicula extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'idPelicula' })
  idPelicula: number;

  @Column({ length: 180 })
  titulo: string;

  @Column({ type: 'text' })
  sinopsis: string;

  @Column({ type: 'int' })
  duracionMin: number;

  @Column({ length: 10 })
  clasificacion: string;

  @ManyToMany(() => Genero, (genero) => genero.peliculas)
  @JoinTable({
    name: 'pelicula_genero',
    joinColumn: { name: 'idPelicula', referencedColumnName: 'idPelicula' },
    inverseJoinColumn: { name: 'idGenero', referencedColumnName: 'idGenero' },
  })
  generos: Relation<Genero[]>;

  @OneToMany(() => Funcion, (funcion) => funcion.pelicula)
  funciones: Relation<Funcion[]>;
}
