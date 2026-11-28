import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { BaseEntity } from '../common/base.entity.js';
import { Cliente } from '../clientes/cliente.entity.js';
import { Funcion } from '../funciones/funcion.entity.js';

@Entity('boletos')
@Index('IDX_boleto_funcion_asiento', ['funcion', 'numeroAsiento'])
export class Boleto extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'idBoleto' })
  idBoleto: number;

  @ManyToOne(() => Funcion, (funcion) => funcion.boletos, { nullable: false })
  @JoinColumn({ name: 'idFuncion', referencedColumnName: 'idFuncion' })
  funcion: Relation<Funcion>;

  @ManyToOne(() => Cliente, (cliente) => cliente.boletos, { nullable: false })
  @JoinColumn({ name: 'idCliente', referencedColumnName: 'idCliente' })
  cliente: Relation<Cliente>;

  @Column({ type: 'int' })
  numeroAsiento: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precioPagado: string;
}
