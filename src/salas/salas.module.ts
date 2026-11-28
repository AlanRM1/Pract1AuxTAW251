import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module.js';
import { Sala } from './sala.entity.js';
import { SalasController } from './salas.controller.js';
import { SalasService } from './salas.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Sala]), AuthModule],
  controllers: [SalasController],
  providers: [SalasService],
})
export class SalasModule {}
