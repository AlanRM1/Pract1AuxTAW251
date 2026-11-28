import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Funcion } from './funcion.entity.js';
import { CreateFuncionDto } from './dto/create-funcion.dto.js';
import { UpdateFuncionDto } from './dto/update-funcion.dto.js';
import { Sala } from '../salas/sala.entity.js';
import { Pelicula } from '../peliculas/pelicula.entity.js';

@Injectable()
export class FuncionesService {
  constructor(
    @InjectRepository(Funcion)
    private readonly funciones: Repository<Funcion>,
    @InjectRepository(Sala) private readonly salas: Repository<Sala>,
    @InjectRepository(Pelicula)
    private readonly peliculas: Repository<Pelicula>,
  ) {}

  listar(): Promise<Funcion[]> {
    return this.funciones.find({ relations: { sala: true, pelicula: true } });
  }

  async buscar(id: number): Promise<Funcion> {
    const funcion = await this.funciones.findOne({
      where: { idFuncion: id },
      relations: { sala: true, pelicula: true, boletos: true },
    });
    if (!funcion)
      throw new NotFoundException(`La función con id ${id} no existe`);
    return funcion;
  }

  async crear(datos: CreateFuncionDto): Promise<Funcion> {
    const sala = await this.salas.findOneBy({ idSala: datos.idSala });
    if (!sala)
      throw new NotFoundException(`La sala con id ${datos.idSala} no existe`);
    const pelicula = await this.peliculas.findOneBy({
      idPelicula: datos.idPelicula,
    });
    if (!pelicula)
      throw new NotFoundException(
        `La película con id ${datos.idPelicula} no existe`,
      );
    return this.funciones.save(
      this.funciones.create({
        sala,
        pelicula,
        fechaHora: new Date(datos.fechaHora),
        precio: datos.precio.toFixed(2),
      }),
    );
  }

  async actualizar(id: number, datos: UpdateFuncionDto): Promise<Funcion> {
    const funcion = await this.buscar(id);
    if (datos.idSala !== undefined) {
      const sala = await this.salas.findOneBy({ idSala: datos.idSala });
      if (!sala)
        throw new NotFoundException(`La sala con id ${datos.idSala} no existe`);
      funcion.sala = sala;
    }
    if (datos.idPelicula !== undefined) {
      const pelicula = await this.peliculas.findOneBy({
        idPelicula: datos.idPelicula,
      });
      if (!pelicula)
        throw new NotFoundException(
          `La película con id ${datos.idPelicula} no existe`,
        );
      funcion.pelicula = pelicula;
    }
    if (datos.fechaHora !== undefined)
      funcion.fechaHora = new Date(datos.fechaHora);
    if (datos.precio !== undefined) funcion.precio = datos.precio.toFixed(2);
    return this.funciones.save(funcion);
  }

  async eliminar(id: number): Promise<void> {
    await this.buscar(id);
    await this.funciones.softDelete(id);
  }
}
