import { CreateDateColumn, DeleteDateColumn, UpdateDateColumn } from 'typeorm';

export abstract class BaseEntity {
  @CreateDateColumn({ name: 'creadoEn', type: 'timestamp' })
  creadoEn: Date;

  @UpdateDateColumn({ name: 'actualizadoEn', type: 'timestamp' })
  actualizadoEn: Date;

  @DeleteDateColumn({ name: 'eliminadoEn', type: 'timestamp', nullable: true })
  eliminadoEn: Date | null;
}
