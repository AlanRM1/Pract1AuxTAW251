import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Genero } from './genero.entity.js';
import { CreateGeneroDto } from './dto/create-genero.dto.js';
import { UpdateGeneroDto } from './dto/update-genero.dto.js';

@Injectable()
export class GenerosService {
  constructor(
    @InjectRepository(Genero) private readonly generos: Repository<Genero>,
  ) {}

  listar(): Promise<Genero[]> {
    return this.generos.find();
  }

  async buscar(id: number): Promise<Genero> {
    const genero = await this.generos.findOne({
      where: { idGenero: id },
      relations: { peliculas: true },
    });
    if (!genero)
      throw new NotFoundException(`El género con id ${id} no existe`);
    return genero;
  }

  crear(datos: CreateGeneroDto): Promise<Genero> {
    return this.generos.save(this.generos.create(datos));
  }

  async actualizar(id: number, datos: UpdateGeneroDto): Promise<Genero> {
    const genero = await this.buscar(id);
    Object.assign(genero, datos);
    return this.generos.save(genero);
  }

  async eliminar(id: number): Promise<void> {
    await this.buscar(id);
    await this.generos.softDelete(id);
  }
}
