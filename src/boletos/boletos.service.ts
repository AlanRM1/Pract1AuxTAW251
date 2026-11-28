import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, EntityManager, Repository } from 'typeorm';
import { Cliente } from '../clientes/cliente.entity.js';
import { Funcion } from '../funciones/funcion.entity.js';
import { Boleto } from './boleto.entity.js';
import { CreateBoletoDto } from './dto/create-boleto.dto.js';
import { UpdateBoletoDto } from './dto/update-boleto.dto.js';

@Injectable()
export class BoletosService {
  constructor(
    @InjectRepository(Boleto) private readonly boletos: Repository<Boleto>,
    private readonly fuenteDatos: DataSource,
  ) {}

  listar(): Promise<Boleto[]> {
    return this.boletos.find({
      relations: { funcion: true, cliente: true },
    });
  }

  async buscar(id: number): Promise<Boleto> {
    const boleto = await this.boletos.findOne({
      where: { idBoleto: id },
      relations: { funcion: true, cliente: true },
    });
    if (!boleto)
      throw new NotFoundException(`El boleto con id ${id} no existe`);
    return boleto;
  }

  crear(datos: CreateBoletoDto): Promise<Boleto> {
    return this.fuenteDatos.transaction(async (gestor) => {
      const funcion = await this.bloquearFuncion(gestor, datos.idFuncion);
      const cliente = await gestor.getRepository(Cliente).findOneBy({
        idCliente: datos.idCliente,
      });
      if (!cliente)
        throw new NotFoundException(
          `El cliente con id ${datos.idCliente} no existe`,
        );
      this.validarAsiento(datos.numeroAsiento, funcion.sala.capacidad);
      await this.validarDisponibilidad(
        gestor,
        funcion.idFuncion,
        datos.numeroAsiento,
      );
      const boleto = gestor.getRepository(Boleto).create({
        funcion,
        cliente,
        numeroAsiento: datos.numeroAsiento,
        precioPagado:
          datos.precioPagado?.toFixed(2) ?? funcion.precio.toString(),
      });
      return gestor.getRepository(Boleto).save(boleto);
    });
  }

  actualizar(id: number, datos: UpdateBoletoDto): Promise<Boleto> {
    return this.fuenteDatos.transaction(async (gestor) => {
      const repoBoletos = gestor.getRepository(Boleto);
      const boleto = await repoBoletos.findOne({
        where: { idBoleto: id },
        relations: { funcion: true, cliente: true },
        lock: { mode: 'pessimistic_write' },
      });
      if (!boleto)
        throw new NotFoundException(`El boleto con id ${id} no existe`);

      const idFuncion = datos.idFuncion ?? boleto.funcion.idFuncion;
      const funcion = await this.bloquearFuncion(gestor, idFuncion);
      const cliente =
        datos.idCliente === undefined
          ? boleto.cliente
          : await gestor.getRepository(Cliente).findOneBy({
              idCliente: datos.idCliente,
            });
      if (!cliente)
        throw new NotFoundException(
          `El cliente con id ${datos.idCliente} no existe`,
        );

      const numeroAsiento = datos.numeroAsiento ?? boleto.numeroAsiento;
      this.validarAsiento(numeroAsiento, funcion.sala.capacidad);
      await this.validarDisponibilidad(
        gestor,
        funcion.idFuncion,
        numeroAsiento,
        boleto.idBoleto,
      );

      boleto.funcion = funcion;
      boleto.cliente = cliente;
      boleto.numeroAsiento = numeroAsiento;
      if (datos.precioPagado !== undefined)
        boleto.precioPagado = datos.precioPagado.toFixed(2);
      return repoBoletos.save(boleto);
    });
  }

  async eliminar(id: number): Promise<void> {
    await this.buscar(id);
    await this.boletos.softDelete(id);
  }

  private async bloquearFuncion(
    gestor: EntityManager,
    idFuncion: number,
  ): Promise<Funcion> {
    const funcion = await gestor.getRepository(Funcion).findOne({
      where: { idFuncion },
      relations: { sala: true },
      lock: { mode: 'pessimistic_write' },
    });
    if (!funcion)
      throw new NotFoundException(`La función con id ${idFuncion} no existe`);
    return funcion;
  }

  private validarAsiento(numeroAsiento: number, capacidad: number): void {
    if (numeroAsiento < 1 || numeroAsiento > capacidad) {
      throw new BadRequestException(
        `El asiento debe estar entre 1 y ${capacidad} para esta sala`,
      );
    }
  }

  private async validarDisponibilidad(
    gestor: EntityManager,
    idFuncion: number,
    numeroAsiento: number,
    excluirId?: number,
  ): Promise<void> {
    const consulta = gestor
      .getRepository(Boleto)
      .createQueryBuilder('boleto')
      .innerJoin('boleto.funcion', 'funcion')
      .where('funcion.idFuncion = :idFuncion', { idFuncion })
      .andWhere('boleto.numeroAsiento = :numeroAsiento', { numeroAsiento });
    if (excluirId !== undefined)
      consulta.andWhere('boleto.idBoleto != :excluirId', { excluirId });
    const ocupado = await consulta.getOne();
    if (ocupado) {
      throw new BadRequestException(
        `El asiento ${numeroAsiento} ya está ocupado para la función ${idFuncion}`,
      );
    }
  }
}
