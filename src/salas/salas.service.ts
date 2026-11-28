import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sala } from './sala.entity.js';
import { CreateSalaDto } from './dto/create-sala.dto.js';
import { UpdateSalaDto } from './dto/update-sala.dto.js';

@Injectable()
export class SalasService {
  constructor(
    @InjectRepository(Sala) private readonly salas: Repository<Sala>,
  ) {}

  listar(): Promise<Sala[]> {
    return this.salas.find();
  }

  async buscar(id: number): Promise<Sala> {
    const sala = await this.salas.findOne({
      where: { idSala: id },
      relations: { funciones: true },
    });
    if (!sala) throw new NotFoundException(`La sala con id ${id} no existe`);
    return sala;
  }

  crear(datos: CreateSalaDto): Promise<Sala> {
    return this.salas.save(this.salas.create(datos));
  }

  async actualizar(id: number, datos: UpdateSalaDto): Promise<Sala> {
    const sala = await this.buscar(id);
    Object.assign(sala, datos);
    return this.salas.save(sala);
  }

  async eliminar(id: number): Promise<void> {
    await this.buscar(id);
    await this.salas.softDelete(id);
  }
}
