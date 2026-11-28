import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module.js';
import { Pelicula } from '../peliculas/pelicula.entity.js';
import { Sala } from '../salas/sala.entity.js';
import { Funcion } from './funcion.entity.js';
import { FuncionesController } from './funciones.controller.js';
import { FuncionesService } from './funciones.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Funcion, Sala, Pelicula]), AuthModule],
  controllers: [FuncionesController],
  providers: [FuncionesService],
})
export class FuncionesModule {}
