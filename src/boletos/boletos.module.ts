import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module.js';
import { Boleto } from './boleto.entity.js';
import { BoletosController } from './boletos.controller.js';
import { BoletosService } from './boletos.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Boleto]), AuthModule],
  controllers: [BoletosController],
  providers: [BoletosService],
})
export class BoletosModule {}
