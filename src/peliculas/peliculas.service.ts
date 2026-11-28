import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Genero } from '../generos/genero.entity.js';
import { Pelicula } from './pelicula.entity.js';
import { AsignarGenerosDto } from './dto/asignar-generos.dto.js';
import { CreatePeliculaDto } from './dto/create-pelicula.dto.js';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto.js';

@Injectable()
export class PeliculasService {
  constructor(
    @InjectRepository(Pelicula)
    private readonly peliculas: Repository<Pelicula>,
    @InjectRepository(Genero) private readonly generos: Repository<Genero>,
  ) {}

  listar(): Promise<Pelicula[]> {
    return this.peliculas.find({ relations: { generos: true } });
  }

  async buscar(id: number): Promise<Pelicula> {
    const pelicula = await this.peliculas.findOne({
      where: { idPelicula: id },
      relations: { generos: true, funciones: true },
    });
    if (!pelicula)
      throw new NotFoundException(`La película con id ${id} no existe`);
    return pelicula;
  }

  async crear(datos: CreatePeliculaDto): Promise<Pelicula> {
    const pelicula = this.peliculas.create({
      titulo: datos.titulo,
      sinopsis: datos.sinopsis,
      duracionMin: datos.duracionMin,
      clasificacion: datos.clasificacion,
      generos: datos.idGeneros ? await this.buscarGeneros(datos.idGeneros) : [],
    });
    return this.peliculas.save(pelicula);
  }

  async actualizar(id: number, datos: UpdatePeliculaDto): Promise<Pelicula> {
    const pelicula = await this.buscar(id);
    const { titulo, sinopsis, duracionMin, clasificacion } = datos;
    Object.assign(pelicula, { titulo, sinopsis, duracionMin, clasificacion });
    return this.peliculas.save(pelicula);
  }

  async eliminar(id: number): Promise<void> {
    await this.buscar(id);
    await this.peliculas.softDelete(id);
  }

  async asignarGeneros(
    idPelicula: number,
    datos: AsignarGenerosDto,
  ): Promise<Pelicula> {
    const pelicula = await this.buscar(idPelicula);
    const nuevos = await this.buscarGeneros(datos.idGeneros);
    const porId = new Map(
      [...pelicula.generos, ...nuevos].map((genero) => [
        genero.idGenero,
        genero,
      ]),
    );
    pelicula.generos = [...porId.values()];
    return this.peliculas.save(pelicula);
  }

  async quitarGenero(idPelicula: number, idGenero: number): Promise<Pelicula> {
    const pelicula = await this.buscar(idPelicula);
    const genero = await this.generos.findOneBy({ idGenero });
    if (!genero)
      throw new NotFoundException(`El género con id ${idGenero} no existe`);
    pelicula.generos = pelicula.generos.filter(
      (actual) => actual.idGenero !== idGenero,
    );
    return this.peliculas.save(pelicula);
  }

  private async buscarGeneros(ids: number[]): Promise<Genero[]> {
    const unicos = [...new Set(ids)];
    const generos = await this.generos.findBy({ idGenero: In(unicos) });
    const encontrados = new Set(generos.map((genero) => genero.idGenero));
    const faltante = unicos.find((id) => !encontrados.has(id));
    if (faltante !== undefined)
      throw new NotFoundException(`El género con id ${faltante} no existe`);
    return generos;
  }
}
