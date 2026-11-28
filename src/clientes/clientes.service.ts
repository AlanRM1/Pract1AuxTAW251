import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from './cliente.entity.js';
import { CreateClienteDto } from './dto/create-cliente.dto.js';
import { UpdateClienteDto } from './dto/update-cliente.dto.js';

@Injectable()
export class ClientesService {
  constructor(
    @InjectRepository(Cliente) private readonly clientes: Repository<Cliente>,
  ) {}

  listar(): Promise<Cliente[]> {
    return this.clientes.find();
  }

  async buscar(id: number): Promise<Cliente> {
    const cliente = await this.clientes.findOne({
      where: { idCliente: id },
      relations: { boletos: { funcion: true } },
    });
    if (!cliente)
      throw new NotFoundException(`El cliente con id ${id} no existe`);
    return cliente;
  }

  crear(datos: CreateClienteDto): Promise<Cliente> {
    return this.clientes.save(this.clientes.create(datos));
  }

  async actualizar(id: number, datos: UpdateClienteDto): Promise<Cliente> {
    const cliente = await this.buscar(id);
    Object.assign(cliente, datos);
    return this.clientes.save(cliente);
  }

  async eliminar(id: number): Promise<void> {
    await this.buscar(id);
    await this.clientes.softDelete(id);
  }
}
