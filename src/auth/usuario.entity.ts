import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseEntity } from '../common/base.entity.js';

@Entity('usuarios')
export class Usuario extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'idUsuario' })
  idUsuario: number;

  @Column({ length: 60, unique: true })
  username: string;

  @Column({ length: 180, unique: true })
  email: string;

  @Column({ length: 255 })
  password: string;
}
