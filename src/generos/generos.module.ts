import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module.js';
import { Genero } from './genero.entity.js';
import { GenerosController } from './generos.controller.js';
import { GenerosService } from './generos.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Genero]), AuthModule],
  controllers: [GenerosController],
  providers: [GenerosService],
  exports: [TypeOrmModule],
})
export class GenerosModule {}
