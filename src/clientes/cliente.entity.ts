import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { BaseEntity } from '../common/base.entity.js';
import { Boleto } from '../boletos/boleto.entity.js';

@Entity('clientes')
export class Cliente extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'idCliente' })
  idCliente: number;

  @Column({ length: 100 })
  nombres: string;

  @Column({ length: 80 })
  paterno: string;

  @Column({ length: 80 })
  materno: string;

  @Column({ length: 180 })
  email: string;

  @OneToMany(() => Boleto, (boleto) => boleto.cliente)
  boletos: Relation<Boleto[]>;
}
