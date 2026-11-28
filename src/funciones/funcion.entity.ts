import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { BaseEntity } from '../common/base.entity.js';
import { Boleto } from '../boletos/boleto.entity.js';
import { Pelicula } from '../peliculas/pelicula.entity.js';
import { Sala } from '../salas/sala.entity.js';

@Entity('funciones')
export class Funcion extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'idFuncion' })
  idFuncion: number;

  @ManyToOne(() => Sala, (sala) => sala.funciones, { nullable: false })
  @JoinColumn({ name: 'idSala', referencedColumnName: 'idSala' })
  sala: Relation<Sala>;

  @ManyToOne(() => Pelicula, (pelicula) => pelicula.funciones, {
    nullable: false,
  })
  @JoinColumn({ name: 'idPelicula', referencedColumnName: 'idPelicula' })
  pelicula: Relation<Pelicula>;

  @Column({ type: 'datetime' })
  fechaHora: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precio: string;

  @OneToMany(() => Boleto, (boleto) => boleto.funcion)
  boletos: Relation<Boleto[]>;
}
